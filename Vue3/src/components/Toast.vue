<template>
  <Teleport to="body">
    <Transition name="nk-toast-fade">
      <div
        v-if="visible"
        class="nk-toast"
        :class="[
          `nk-toast--${type}`,
          `nk-toast--${position}`,
          { 'nk-toast--paused': paused, 'nk-toast--closable': closable },
        ]"
        :style="toastStyle"
        role="status"
        aria-live="polite"
        @mouseenter="onMouseEnter"
        @mouseleave="onMouseLeave"
      >
        <span v-if="type !== 'text'" class="nk-toast__icon">
          <nk-loading v-if="type === 'loading'" size="sm" />
          <nk-icon v-else :name="iconName" size="sm" />
        </span>
        <span class="nk-toast__content">
          <span v-if="title" class="nk-toast__title">{{ title }}</span>
          <span class="nk-toast__message">{{ message }}</span>
        </span>
        <button
          v-if="actionText"
          type="button"
          class="nk-toast__action"
          @click="onAction"
        >{{ actionText }}</button>
        <button
          v-if="closable"
          type="button"
          class="nk-toast__close"
          aria-label="关闭提示"
          @click="close"
        >
          <nk-icon name="close" size="xs" />
        </button>
        <span
          v-if="showProgress && duration > 0 && type !== 'loading'"
          class="nk-toast__progress"
          :style="{ animationDuration: `${duration}ms` }"
        />
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import NkIcon from './Icon.vue'
import NkLoading from './Loading.vue'

defineOptions({ name: 'NkToast' })

const props = withDefaults(defineProps<{
  message?: string
  title?: string
  type?: 'info' | 'success' | 'warning' | 'error' | 'loading' | 'text'
  duration?: number
  position?: 'top' | 'center' | 'bottom' | 'top-right' | 'bottom-right'
  top?: number
  closable?: boolean
  actionText?: string
  showProgress?: boolean
  pauseOnHover?: boolean
}>(), {
  message: '',
  title: '',
  type: 'info',
  duration: 2500,
  position: 'top',
  top: 32,
  closable: false,
  actionText: '',
  showProgress: false,
  pauseOnHover: true,
})

const emit = defineEmits<{
  close: []
  action: []
}>()

const visible = ref(true)
const paused = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null
let leaveTimer: ReturnType<typeof setTimeout> | null = null
let remaining = props.duration
let startedAt = 0
let closed = false

const iconName = computed(() => {
  const map: Record<string, string> = {
    info: 'info',
    success: 'success',
    warning: 'warning',
    error: 'error',
  }
  return map[props.type] || 'info'
})

const toastStyle = computed(() => {
  if (props.position === 'top' || props.position === 'top-right') {
    return { top: `${props.top}px` }
  }
  if (props.position === 'bottom-right') {
    return { bottom: `${props.top}px` }
  }
  return {}
})

function schedule() {
  if (!(props.duration > 0) || props.type === 'loading' || closed) return
  if (timer) clearTimeout(timer)
  startedAt = Date.now()
  timer = setTimeout(finish, Math.max(0, remaining))
}

function finish() {
  if (closed) return
  closed = true
  if (timer) clearTimeout(timer)
  timer = null
  visible.value = false
  leaveTimer = setTimeout(() => emit('close'), 260)
}

function close() {
  finish()
}

function onAction() {
  emit('action')
}

function onMouseEnter() {
  if (!props.pauseOnHover || closed) return
  if (!timer) return
  clearTimeout(timer)
  timer = null
  remaining = Math.max(0, remaining - (Date.now() - startedAt))
  paused.value = true
}

function onMouseLeave() {
  if (!props.pauseOnHover || closed) return
  paused.value = false
  if (remaining > 0) schedule()
  else finish()
}

onMounted(schedule)

watch(() => props.duration, (value) => {
  if (closed) return
  remaining = value
  paused.value = false
  schedule()
})

onUnmounted(() => {
  if (timer) clearTimeout(timer)
  if (leaveTimer) clearTimeout(leaveTimer)
})
</script>

<style lang="scss" scoped>
.nk-toast {
  position: fixed;
  z-index: $nk-z-toast;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  min-width: 220px;
  max-width: min(440px, calc(100vw - 24px));
  padding: 12px 14px;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-300 55%, transparent);
  border-radius: $nk-radius-lg;
  background: color-mix(in srgb, $nk-color-neutral-0 90%, transparent);
  color: $nk-color-neutral-800;
  font-size: $nk-font-size-sm;
  line-height: 1.55;
  box-shadow: $nk-shadow-lg;
  backdrop-filter: blur($nk-blur-lg) saturate(140%);
  -webkit-backdrop-filter: blur($nk-blur-lg) saturate(140%);
  pointer-events: auto;
  overflow: hidden;
  box-sizing: border-box;

  &--top { top: 32px; left: 50%; transform: translateX(-50%); }
  &--center { top: 50%; left: 50%; transform: translate(-50%, -50%); }
  &--bottom { bottom: 32px; left: 50%; transform: translateX(-50%); }
  &--top-right { top: 32px; right: 24px; }
  &--bottom-right { right: 24px; bottom: 24px; }

  &--info { border-color: color-mix(in srgb, $nk-color-info 26%, transparent); }
  &--success { border-color: color-mix(in srgb, $nk-color-success 28%, transparent); }
  &--warning { border-color: color-mix(in srgb, $nk-color-warning 32%, transparent); }
  &--error { border-color: color-mix(in srgb, $nk-color-error 28%, transparent); }

  &__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border-radius: $nk-radius-full;
    background: color-mix(in srgb, $nk-color-primary-500 12%, transparent);
    color: $nk-color-primary-600;
    margin-top: 1px;
  }

  &--info &__icon {
    background: color-mix(in srgb, $nk-color-info 14%, transparent);
    color: $nk-color-info;
  }

  &--success &__icon {
    background: color-mix(in srgb, $nk-color-success 14%, transparent);
    color: $nk-color-success;
  }

  &--warning &__icon {
    background: color-mix(in srgb, $nk-color-warning 16%, transparent);
    color: $nk-color-warning;
  }

  &--error &__icon {
    background: color-mix(in srgb, $nk-color-error 14%, transparent);
    color: $nk-color-error;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;
    min-width: 0;
    padding-top: 2px;
  }

  &__title {
    font-size: $nk-font-size-sm;
    font-weight: $nk-font-weight-semibold;
    color: $nk-color-neutral-900;
    line-height: 1.4;
  }

  &__message {
    color: $nk-color-neutral-700;
    overflow-wrap: anywhere;
  }

  &__action {
    align-self: center;
    flex-shrink: 0;
    padding: 3px 8px;
    border: 1px solid color-mix(in srgb, $nk-color-primary-500 35%, transparent);
    border-radius: $nk-radius-md;
    background: color-mix(in srgb, $nk-color-primary-500 8%, transparent);
    color: $nk-color-primary-600;
    font-family: inherit;
    font-size: $nk-font-size-xs;
    font-weight: $nk-font-weight-medium;
    cursor: pointer;
    transition: background 0.15s ease;

    &:hover {
      background: color-mix(in srgb, $nk-color-primary-500 16%, transparent);
    }
  }

  &__close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    margin-top: 1px;
    flex-shrink: 0;
    border: none;
    border-radius: $nk-radius-full;
    background: transparent;
    color: $nk-color-neutral-400;
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease;

    &:hover {
      background: $nk-color-neutral-100;
      color: $nk-color-neutral-800;
    }
  }

  &__progress {
    position: absolute;
    left: 0;
    bottom: 0;
    height: 2px;
    width: 100%;
    transform-origin: left center;
    background: linear-gradient(90deg, var(--nk-color-primary-500), var(--nk-color-accent));
    animation-name: nk-toast-progress;
    animation-timing-function: linear;
    animation-fill-mode: forwards;

    .nk-toast--info & { background: $nk-color-info; }
    .nk-toast--success & { background: $nk-color-success; }
    .nk-toast--warning & { background: $nk-color-warning; }
    .nk-toast--error & { background: $nk-color-error; }
    .nk-toast--paused & { animation-play-state: paused; }
  }

  &--paused &__progress {
    animation-play-state: paused;
  }

  &--text {
    padding: 10px 14px;
  }

  @media (max-width: 640px) {
    &--top,
    &--bottom {
      left: 12px;
      right: 12px;
      transform: none;
      max-width: none;
    }

    &--top { top: 12px; }
    &--bottom { bottom: 12px; }

    &--top-right,
    &--bottom-right {
      left: 12px;
      right: 12px;
      max-width: none;
    }

    &--top-right { top: 12px; }
    &--bottom-right { bottom: 12px; }
  }
}

@keyframes nk-toast-progress {
  from { transform: scaleX(1); }
  to { transform: scaleX(0); }
}

.nk-toast-fade-enter-active { transition: opacity 0.22s ease, translate 0.22s ease; }
.nk-toast-fade-leave-active { transition: opacity 0.2s ease, translate 0.2s ease; }
.nk-toast-fade-enter-from,
.nk-toast-fade-leave-to {
  opacity: 0;
  translate: 0 -6px;
}

@media (prefers-reduced-motion: reduce) {
  .nk-toast-fade-enter-active,
  .nk-toast-fade-leave-active {
    transition: none;
  }
}
</style>
