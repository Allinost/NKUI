<template>
  <span
    class="nk-tooltip"
    ref="triggerRef"
    @mouseenter="show"
    @mouseleave="hide"
    @focusin="show"
    @focusout="hide"
  >
    <slot />
    <Teleport to="body">
      <Transition name="nk-tooltip-fade">
        <span
          v-if="visible && content"
          ref="panelRef"
          class="nk-tooltip__content"
          :class="`nk-tooltip--${actualPlacement}`"
          :style="panelStyle"
          role="tooltip"
        >
          {{ content }}
        </span>
      </Transition>
    </Teleport>
  </span>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onBeforeUnmount } from 'vue'

defineOptions({ name: 'NkTooltip' })

type Placement = 'top' | 'bottom' | 'left' | 'right'

const props = withDefaults(defineProps<{
  content?: string
  placement?: Placement
  delay?: number
  disabled?: boolean
  offset?: number
}>(), {
  placement: 'top',
  delay: 150,
  disabled: false,
  offset: 8,
})

const visible = ref(false)
const triggerRef = ref<HTMLElement>()
const panelRef = ref<HTMLElement>()
const actualPlacement = ref<Placement>(props.placement)
const coords = ref({ top: 0, left: 0 })
let timer: ReturnType<typeof setTimeout> | null = null

const panelStyle = computed(() => ({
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
  const pw = panel?.offsetWidth || 120
  const ph = panel?.offsetHeight || 32
  const gap = props.offset
  const edge = 8

  let placement = props.placement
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

function bindGlobalListeners() {
  window.addEventListener('resize', updatePosition)
  window.addEventListener('scroll', updatePosition, true)
}

function unbindGlobalListeners() {
  window.removeEventListener('resize', updatePosition)
  window.removeEventListener('scroll', updatePosition, true)
}

watch(visible, (value) => {
  if (value) bindGlobalListeners()
  else unbindGlobalListeners()
})

function show() {
  if (props.disabled) return
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    visible.value = true
    nextTick(updatePosition)
  }, props.delay)
}

function hide() {
  if (timer) clearTimeout(timer)
  visible.value = false
}

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
  unbindGlobalListeners()
})
</script>

<style lang="scss" scoped>
.nk-tooltip {
  position: relative;
  display: inline-flex;

  &__content {
    position: fixed;
    box-sizing: border-box;
    padding: 7px 10px;
    background: $nk-color-neutral-900;
    color: $nk-color-neutral-0;
    font-size: $nk-font-size-sm;
    border-radius: $nk-radius-md;
    white-space: normal;
    width: max-content;
    max-width: min(220px, calc(100vw - 16px));
    overflow-wrap: anywhere;
    pointer-events: none;
    z-index: $nk-z-tooltip;
    line-height: 1.4;
    box-shadow: 0 8px 24px color-mix(in srgb, #0f172a 20%, transparent);
  }
}

.nk-tooltip-fade-enter-active,
.nk-tooltip-fade-leave-active { transition: opacity 0.15s; }
.nk-tooltip-fade-enter-from,
.nk-tooltip-fade-leave-to { opacity: 0; }
</style>
