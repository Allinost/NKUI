import { nextTick, onBeforeUnmount, watch, type Ref } from 'vue'
import { isTopOverlay, popOverlay, pushOverlay } from '../utils/overlay-stack'

export const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

const FOCUSABLE_LIST = FOCUSABLE_SELECTOR.split(',').map((part) => part.trim())

export interface UseOverlayOptions {
  /** Reactive open state of the overlay. */
  visible: () => boolean
  /** Root element that traps focus and receives initial fallback focus. */
  root: Ref<HTMLElement | null>
  /** Called when Escape is pressed on the top-most overlay. */
  onClose: () => void
  /** Whether Escape should close the overlay (defaults to true). */
  closeOnEsc?: () => boolean
  /** Optional guard: return true to let an inner widget handle Escape first. */
  skipEscape?: () => boolean
  /** Optional selector for the preferred area to receive initial focus. */
  preferredFocusArea?: string
}

/**
 * Shared behavior for modal overlays (Dialog, Drawer, future Modal/Sheet):
 * - global scroll lock via `overlay-stack`
 * - only the top-most overlay reacts to Escape / Tab
 * - focus moves into the overlay on open and returns to the trigger on close
 * - Escape closes unless disabled or an inner dropdown consumes it
 */
export function useOverlay(options: UseOverlayOptions) {
  const overlayId = Symbol('nk-overlay')
  let previouslyFocused: HTMLElement | null = null
  let active = false

  function focusableItems(): HTMLElement[] {
    const root = options.root.value
    if (!root) return []
    return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
      (el) => el.offsetParent !== null || el === document.activeElement,
    )
  }

  function initialFocusTarget(root: HTMLElement): HTMLElement | null {
    if (options.preferredFocusArea) {
      const scoped = FOCUSABLE_LIST.map((s) => `${options.preferredFocusArea} ${s}`).join(', ')
      const preferred = root.querySelector<HTMLElement>(scoped)
      if (preferred) return preferred
    }
    return root.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)
  }

  function onKeydown(event: KeyboardEvent) {
    if (!options.visible()) return
    if (!isTopOverlay(overlayId)) return

    if (event.key === 'Escape') {
      if (options.skipEscape?.()) return
      if (options.closeOnEsc && !options.closeOnEsc()) return
      event.stopPropagation()
      options.onClose()
      return
    }

    if (event.key !== 'Tab') return
    const items = focusableItems()
    if (!items.length) {
      event.preventDefault()
      options.root.value?.focus()
      return
    }
    const first = items[0]
    const last = items[items.length - 1]
    const activeEl = document.activeElement as HTMLElement | null
    if (!event.shiftKey && activeEl === last) {
      event.preventDefault()
      first.focus()
    } else if (event.shiftKey && (activeEl === first || !options.root.value?.contains(activeEl))) {
      event.preventDefault()
      last.focus()
    }
  }

  function activate() {
    if (active) return
    active = true
    previouslyFocused = document.activeElement as HTMLElement | null
    pushOverlay(overlayId)
    nextTick(() => {
      const root = options.root.value
      if (!root) return
      // JSDOM reports offsetParent as null, so don't filter the fallback target here.
      const target = initialFocusTarget(root) || root
      target.focus({ preventScroll: true })
    })
    document.addEventListener('keydown', onKeydown, true)
  }

  function deactivate() {
    if (!active) return
    active = false
    popOverlay(overlayId)
    document.removeEventListener('keydown', onKeydown, true)
    const target = previouslyFocused
    previouslyFocused = null
    nextTick(() => {
      if (target && typeof target.focus === 'function' && document.contains(target)) {
        target.focus({ preventScroll: true })
      }
    })
  }

  watch(
    () => options.visible(),
    (visible) => {
      if (visible) activate()
      else deactivate()
    },
    { immediate: true },
  )

  onBeforeUnmount(deactivate)

  return { overlayId, focusableItems }
}
