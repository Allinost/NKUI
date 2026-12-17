<template>
  <span class="nk-popover" ref="triggerRef">
    <span
      class="nk-popover__trigger"
      @click="onTriggerClick"
      @mouseenter="onCursorEnter"
      @mouseleave="onCursorLeave"
      @focusin="onFocusIn"
      @focusout="onFocusOut"
    >
      <slot name="reference" />
    </span>
    <Teleport to="body">
      <Transition name="nk-popover-fade">
        <div
          v-if="visible"
          ref="panelRef"
          class="nk-popover__panel"
          :class="`nk-popover__panel--${actualPlacement}`"
          :style="panelStyle"
          role="dialog"
          @mouseenter="onPanelEnter"
          @mouseleave="onPanelLeave"
        >
          <div class="nk-popover__arrow" />
          <div class="nk-popover__content">
            <slot>{{ content }}</slot>
          </div>
        </div>
      </Transition>
    </Teleport>
  </span>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onBeforeUnmount } from 'vue'

defineOptions({ name: 'NkPopover' })

type Placement = 'top' | 'bottom' | 'left' | 'right'

const props = withDefaults(defineProps<{
  trigger?: 'click' | 'hover' | 'focus'
  placement?: Placement
  content?: string
  width?: string | number
  disabled?: boolean
  offset?: number
}>(), {
  trigger: 'click',
  placement: 'bottom',
  width: '200px',
  disabled: false,
  offset: 8,
})

const emit = defineEmits<{ 'visible-change': [visible: boolean] }>()
const visible = ref(false)
const triggerRef = ref<HTMLElement>()
const panelRef = ref<HTMLElement>()
const actualPlacement = ref<Placement>(props.placement)
const coords = ref({ top: 0, left: 0 })

let showTimer: ReturnType<typeof setTimeout> | null = null
let hideTimer: ReturnType<typeof setTimeout> | null = null
let focusTimer: ReturnType<typeof setTimeout> | null = null

const panelStyle = computed(() => ({
  width: typeof props.width === 'number' ? `${props.width}px` : props.width,
  left: `${coords.value.left}px`,
  top: `${coords.value.top}px`,
}))

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), Math.max(min, max))
}

function updatePosition() {
  const trigger = triggerRef.value
  if (!trigger) return
  const rect = trigger.getBoundingClientRect()
  const vw = document.documentElement.clientWidth || window.innerWidth
  const vh = document.documentElement.clientHeight || window.innerHeight
  const panel = panelRef.value
  const pw = panel?.offsetWidth || (typeof props.width === 'number' ? props.width : parseFloat(String(props.width))) || 200
  const ph = panel?.offsetHeight || 48
  const gap = props.offset
  const edge = 8

  let placement = props.placement
  // Flip to the opposite side when there is not enough room in the preferred direction.
  if (placement === 'bottom' && rect.bottom + gap + ph > vh - edge && rect.top - gap - ph >= edge) placement = 'top'
  else if (placement === 'top' && rect.top - gap - ph < edge && rect.bottom + gap + ph <= vh - edge) placement = 'bottom'
  else if (placement === 'right' && rect.right + gap + pw > vw - edge && rect.left - gap - pw >= edge) placement = 'left'
  else if (placement === 'left' && rect.left - gap - pw < edge && rect.right + gap + pw <= vw - edge) placement = 'right'

  let top = 0
  let left = 0
  if (placement === 'top') {
    top = rect.top - gap - ph
    left = rect.left + rect.width / 2 - pw / 2
  } else if (placement === 'bottom') {
    top = rect.bottom + gap
    left = rect.left + rect.width / 2 - pw / 2
  } else if (placement === 'left') {
    left = rect.left - gap - pw
    top = rect.top + rect.height / 2 - ph / 2
  } else {
    left = rect.right + gap
    top = rect.top + rect.height / 2 - ph / 2
  }

  actualPlacement.value = placement
  coords.value = {
    left: clamp(Math.round(left), edge, vw - pw - edge),
    top: clamp(Math.round(top), edge, vh - ph - edge),
  }
}

function clearTimers() {
  if (showTimer) { clearTimeout(showTimer); showTimer = null }
  if (hideTimer) { clearTimeout(hideTimer); hideTimer = null }
}

function onDocumentPointerDown(event: PointerEvent) {
  if (!visible.value) return
  const target = event.target as Node | null
  if (!target) return
  if (triggerRef.value?.contains(target) || panelRef.value?.contains(target)) return
  hide()
}

function onDocumentKeydown(event: KeyboardEvent) {
  if (visible.value && event.key === 'Escape') {
    event.stopPropagation()
    hide()
  }
}

function bindGlobalListeners() {
  document.addEventListener('pointerdown', onDocumentPointerDown)
  document.addEventListener('keydown', onDocumentKeydown, true)
  window.addEventListener('resize', updatePosition)
  window.addEventListener('scroll', updatePosition, true)
}

function unbindGlobalListeners() {
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  document.removeEventListener('keydown', onDocumentKeydown, true)
  window.removeEventListener('resize', updatePosition)
  window.removeEventListener('scroll', updatePosition, true)
}

function show() {
  if (props.disabled || visible.value) return
  visible.value = true
  emit('visible-change', true)
  nextTick(updatePosition)
}

function hide() {
  if (!visible.value) return
  visible.value = false
  emit('visible-change', false)
}

watch(visible, (value) => {
  if (value) bindGlobalListeners()
  else unbindGlobalListeners()
})

function onTriggerClick() {
  if (props.disabled || props.trigger !== 'click') return
  if (visible.value) hide()
  else show()
}

function onCursorEnter() {
  if (props.disabled || props.trigger !== 'hover') return
  clearTimers()
  showTimer = setTimeout(show, 150)
}

function onCursorLeave() {
  if (props.trigger !== 'hover') return
  clearTimers()
  hideTimer = setTimeout(hide, 120)
}

function onPanelEnter() {
  if (props.trigger === 'hover' && hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = null
  }
}

function onPanelLeave() {
  if (props.trigger === 'hover') {
    clearTimers()
    hideTimer = setTimeout(hide, 120)
  }
}

function onFocusIn() {
  if (props.disabled || props.trigger !== 'focus') return
  if (focusTimer) { clearTimeout(focusTimer); focusTimer = null }
  show()
}

function onFocusOut() {
  if (props.trigger !== 'focus') return
  focusTimer = setTimeout(() => {
    const active = document.activeElement
    if (!triggerRef.value?.contains(active) && !panelRef.value?.contains(active)) hide()
  }, 0)
}

onBeforeUnmount(() => {
  clearTimers()
  if (focusTimer) clearTimeout(focusTimer)
  unbindGlobalListeners()
})
</script>

<style lang="scss" scoped>
.nk-popover {
  position: relative;
  display: inline-flex;

  &__trigger {
    display: inline-flex;
    cursor: pointer;
  }

  &__panel {
    position: fixed;
    box-sizing: border-box;
    background: $nk-color-neutral-0;
    border: 1px solid color-mix(in srgb, $nk-color-neutral-300 55%, transparent);
    border-radius: $nk-radius-lg;
    box-shadow:
      0 18px 48px color-mix(in srgb, #0f172a 18%, transparent),
      0 4px 12px color-mix(in srgb, #0f172a 8%, transparent);
    z-index: $nk-z-popover;
    padding: $nk-spacing-md $nk-spacing-lg;
    font-size: $nk-font-size-sm;
    color: $nk-color-neutral-700;
    max-width: calc(100vw - 16px);
    overflow-wrap: anywhere;
  }

  &__arrow {
    position: absolute;
    width: 8px;
    height: 8px;
    background: $nk-color-neutral-0;
    border: 1px solid color-mix(in srgb, $nk-color-neutral-300 55%, transparent);
    transform: rotate(45deg);
    z-index: -1;
  }

  &__panel--bottom &__arrow { top: -5px; left: 50%; margin-left: -4px; }
  &__panel--top &__arrow { bottom: -5px; left: 50%; margin-left: -4px; }
  &__panel--right &__arrow { left: -5px; top: 50%; margin-top: -4px; }
  &__panel--left &__arrow { right: -5px; top: 50%; margin-top: -4px; }

  &__content { position: relative; }
}

.nk-popover-fade-enter-active,
.nk-popover-fade-leave-active { transition: opacity 0.2s; }
.nk-popover-fade-enter-from,
.nk-popover-fade-leave-to { opacity: 0; }
</style>
