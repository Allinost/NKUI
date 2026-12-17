<template>
  <Teleport to="body">
    <Transition name="nk-dialog-fade">
      <div
        v-if="visible"
        class="nk-dialog__overlay"
        @mousedown.self="onMaskMouseDown"
        @click.self="onMaskClick"
      >
        <div
          ref="dialogRef"
          class="nk-dialog"
          :class="[`nk-dialog--${size}`]"
          :style="dialogStyle"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="hasTitle ? titleId : undefined"
          :aria-label="hasTitle ? undefined : '对话框'"
          tabindex="-1"
        >
          <div class="nk-dialog__header">
            <div :id="titleId" class="nk-dialog__title-text">
              <slot name="title">{{ title }}</slot>
            </div>
            <button
              v-if="closable"
              type="button"
              class="nk-dialog__close"
              aria-label="关闭"
              @click="onCancel"
            >
              <nk-icon name="close" size="sm" />
            </button>
          </div>
          <div class="nk-dialog__body">
            <slot />
          </div>
          <div v-if="!$slots.footer" class="nk-dialog__footer">
            <nk-button v-if="cancelText" variant="outline" size="md" @click="onCancel">{{ cancelText }}</nk-button>
            <nk-button :type="confirmType" :loading="loading" size="md" @click="onConfirm">{{ confirmText }}</nk-button>
          </div>
          <div v-else class="nk-dialog__footer">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, nextTick, onBeforeUnmount, ref, useSlots, watch } from 'vue'
import NkIcon from './Icon.vue'
import NkButton from './Button.vue'
import { isTopOverlay, popOverlay, pushOverlay } from '../utils/overlay-stack'

defineOptions({ name: 'NkDialog' })

const props = withDefaults(defineProps<{
  visible?: boolean
  title?: string
  width?: string | number
  closable?: boolean
  maskClosable?: boolean
  closeOnEsc?: boolean
  confirmText?: string
  cancelText?: string
  confirmType?: 'primary' | 'success' | 'warning' | 'danger' | 'neutral' | 'accent'
  loading?: boolean
  size?: 'sm' | 'md' | 'lg'
}>(), {
  visible: false,
  title: '',
  closable: true,
  maskClosable: true,
  closeOnEsc: true,
  confirmText: '确认',
  cancelText: '取消',
  confirmType: 'primary',
  loading: false,
  size: 'md',
})

const emit = defineEmits<{
  'update:visible': [value: boolean]
  confirm: []
  cancel: []
  close: []
}>()

const slots = useSlots()
const sizeMap: Record<string, string> = { sm: '320px', md: '420px', lg: '560px' }
const dialogStyle = computed(() => ({
  width:
    props.width === undefined || props.width === ''
      ? sizeMap[props.size] || '420px'
      : typeof props.width === 'number'
        ? `${props.width}px`
        : props.width,
}))

const hasTitle = computed(() => !!props.title || !!slots.title)

let uid = 0
const instance = getCurrentInstance()
const titleId = `nk-dialog-title-${instance ? instance.uid : ++uid}`

const dialogRef = ref<HTMLElement | null>(null)
let previouslyFocused: HTMLElement | null = null
const overlayId = Symbol('nk-dialog')

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

function focusableItems(): HTMLElement[] {
  const root = dialogRef.value
  if (!root) return []
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement,
  )
}

function onKeydown(event: KeyboardEvent) {
  if (!props.visible) return
  // 多层浮层叠加时只有最上层响应 Esc / Tab。
  if (!isTopOverlay(overlayId)) return
  if (event.key === 'Escape') {
    // 当前弹窗内的下拉选择器展开时，Esc 先交给选择器收起下拉，不关闭弹窗。
    if (dialogRef.value?.querySelector('.nk-select--open')) return
    if (!props.closeOnEsc) return
    event.stopPropagation()
    onCancel()
    return
  }
  if (event.key !== 'Tab') return
  const items = focusableItems()
  if (!items.length) {
    event.preventDefault()
    dialogRef.value?.focus()
    return
  }
  const first = items[0]
  const last = items[items.length - 1]
  const active = document.activeElement as HTMLElement | null
  if (!event.shiftKey && active === last) {
    event.preventDefault()
    first.focus()
  } else if (event.shiftKey && (active === first || !dialogRef.value?.contains(active))) {
    event.preventDefault()
    last.focus()
  }
}

function activate() {
  previouslyFocused = document.activeElement as HTMLElement | null
  pushOverlay(overlayId)
  nextTick(() => {
    const root = dialogRef.value
    if (!root) return
    // 优先聚焦内容区首个控件，避免默认聚焦到右上角关闭按钮。
    const target =
      root.querySelector<HTMLElement>(`.nk-dialog__body ${FOCUSABLE.split(',').join(', .nk-dialog__body ')}`) ||
      root.querySelector<HTMLElement>(FOCUSABLE) ||
      root
    target.focus({ preventScroll: true })
  })
  document.addEventListener('keydown', onKeydown, true)
}

function deactivate() {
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
  () => props.visible,
  (visible) => {
    if (visible) activate()
    else deactivate()
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (props.visible) deactivate()
})

function onConfirm() {
  emit('confirm')
}
function onCancel() {
  emit('cancel')
  emit('close')
  emit('update:visible', false)
}

// Only treat a click as a mask click when the pointer press also started on the
// mask. This prevents closing the dialog when text is selected inside the dialog
// and the mouse is released outside of it.
const maskPressed = ref(false)
function onMaskMouseDown() {
  maskPressed.value = true
}
function onMaskClick() {
  if (props.maskClosable && maskPressed.value) onCancel()
  maskPressed.value = false
}
</script>

<style lang="scss" scoped>
.nk-dialog__overlay {
  position: fixed;
  inset: 0;
  background: color-mix(in srgb, #0f172a 55%, transparent);
  backdrop-filter: blur($nk-blur-md) saturate(120%);
  -webkit-backdrop-filter: blur($nk-blur-md) saturate(120%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  z-index: $nk-z-modal;
}

.nk-dialog {
  background: $nk-color-neutral-0;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-300 55%, transparent);
  border-radius: $nk-radius-xl;
  box-shadow:
    0 24px 80px color-mix(in srgb, #0f172a 28%, transparent),
    0 8px 24px color-mix(in srgb, #0f172a 18%, transparent);
  max-width: min(90vw, calc(100vw - 48px));
  max-height: 86vh;
  max-height: min(86vh, calc(100dvh - 48px));
  min-width: 0;
  display: flex;
  flex-direction: column;
  outline: none;
  overflow: hidden;

  &:focus-visible {
    box-shadow: 0 24px 80px color-mix(in srgb, #0f172a 28%, transparent), 0 0 0 3px color-mix(in srgb, $nk-color-primary-500 55%, transparent);
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $nk-spacing-md;
    padding: 18px 24px;
    flex-shrink: 0;
    border-bottom: 1px solid color-mix(in srgb, $nk-color-neutral-200 75%, transparent);
    background: linear-gradient(180deg, color-mix(in srgb, $nk-color-primary-50 42%, $nk-color-neutral-0), $nk-color-neutral-0);
  }

  &__title-text {
    flex: 1;
    min-width: 0;
    font-size: $nk-font-size-lg;
    font-weight: $nk-font-weight-semibold;
    color: $nk-color-neutral-900;
    letter-spacing: -0.01em;
    overflow-wrap: anywhere;
  }

  &__close {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border: none;
    background: transparent;
    cursor: pointer;
    color: $nk-color-neutral-400;
    border-radius: $nk-radius-full;
    transition: all $nk-duration-fast;

    &:hover {
      background: $nk-color-neutral-100;
      color: $nk-color-neutral-700;
      transform: rotate(90deg);
    }

    &:focus-visible {
      outline: 2px solid $nk-color-primary-400;
      outline-offset: 2px;
    }
  }

  &__body {
    padding: 20px 24px;
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior: contain;
    flex: 1;
    min-height: 0;
    color: $nk-color-neutral-700;
    font-size: $nk-font-size-base;
    line-height: $nk-line-height-relaxed;
    scrollbar-width: thin;
    scrollbar-color: color-mix(in srgb, $nk-color-neutral-400 45%, transparent) transparent;

    &::-webkit-scrollbar { width: 8px; height: 8px; }
    &::-webkit-scrollbar-track { background: transparent; }
    &::-webkit-scrollbar-thumb {
      background: color-mix(in srgb, $nk-color-neutral-400 45%, transparent);
      border-radius: $nk-radius-full;
      border: 2px solid transparent;
      background-clip: padding-box;
    }
  }

  &__footer {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    flex-wrap: wrap;
    flex-shrink: 0;
    gap: 10px;
    padding: 14px 24px;
    border-top: 1px solid color-mix(in srgb, $nk-color-neutral-200 75%, transparent);
    background: color-mix(in srgb, $nk-color-neutral-50 70%, $nk-color-neutral-0);
  }
}

@media (max-width: 640px) {
  .nk-dialog__overlay {
    padding: 12px;
  }

  .nk-dialog {
    max-width: calc(100vw - 24px);
    max-height: calc(100vh - 24px);
    max-height: calc(100dvh - 24px);
    border-radius: 14px;

    &__header {
      padding: 14px 16px;
    }

    &__body {
      padding: 16px;
      font-size: $nk-font-size-sm + 1px;
      line-height: 1.65;
    }

    &__footer {
      padding: 12px 16px;
      gap: 8px;

      :deep(.nk-btn) {
        flex: 1 1 0;
        min-width: 0;
      }
    }

    &__close {
      width: 28px;
      height: 28px;
    }
  }
}

@media (max-height: 820px) {
  .nk-dialog__overlay {
    padding: 16px;
  }

  .nk-dialog {
    max-height: calc(100vh - 32px);
    max-height: calc(100dvh - 32px);

    &__header {
      padding: 12px 20px;
    }

    &__body {
      padding: 14px 20px;
      line-height: 1.6;
    }

    &__footer {
      padding: 10px 20px;
    }
  }
}

.nk-dialog-fade-enter-active { transition: opacity 0.22s ease; }
.nk-dialog-fade-leave-active { transition: opacity 0.18s ease; }
.nk-dialog-fade-enter-from,
.nk-dialog-fade-leave-to { opacity: 0; }

.nk-dialog-fade-enter-active .nk-dialog {
  animation: nk-dialog-enter 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (prefers-reduced-motion: reduce) {
  .nk-dialog-fade-enter-active,
  .nk-dialog-fade-leave-active {
    transition: none;
  }

  .nk-dialog-fade-enter-active .nk-dialog {
    animation: none;
  }
}

@keyframes nk-dialog-enter {
  from { transform: translateY(12px) scale(0.97); opacity: 0; }
  to { transform: translateY(0) scale(1); opacity: 1; }
}
</style>
