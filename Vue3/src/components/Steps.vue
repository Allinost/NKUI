<template>
  <div class="nk-steps" :class="[`nk-steps--${direction}`, `nk-steps--${size}`]">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="nk-steps__item"
      :class="[
        `nk-steps__item--${stateOf(item, index)}`,
        {
          'nk-steps__item--clickable': isClickable(item, index),
          'nk-steps__item--disabled': item.disabled,
        },
      ]"
    >
      <button
        type="button"
        class="nk-steps__trigger"
        :disabled="!isClickable(item, index)"
        :aria-current="index === current ? 'step' : undefined"
        @click="go(item, index)"
      >
        <span class="nk-steps__indicator">
          <nk-icon v-if="stateOf(item, index) === 'finish'" name="check" size="xs" />
          <nk-icon v-else-if="stateOf(item, index) === 'error'" name="close" size="xs" />
          <nk-icon v-else-if="item.icon" :name="item.icon" size="xs" />
          <span v-else class="nk-steps__number">{{ index + 1 }}</span>
        </span>
        <span class="nk-steps__content">
          <span class="nk-steps__title">{{ item.title }}</span>
          <span v-if="item.description" class="nk-steps__desc">{{ item.description }}</span>
        </span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import NkIcon from './Icon.vue'

defineOptions({ name: 'NkSteps' })

export type StepStatus = 'wait' | 'process' | 'finish' | 'error'

interface StepItem {
  title: string
  description?: string
  icon?: string
  disabled?: boolean
  status?: StepStatus
}

const props = withDefaults(defineProps<{
  items?: StepItem[]
  modelValue?: number
  direction?: 'horizontal' | 'vertical'
  size?: 'sm' | 'md'
  clickable?: boolean
}>(), {
  items: () => [],
  modelValue: 0,
  direction: 'horizontal',
  size: 'md',
  clickable: true,
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
  change: [value: number]
}>()

const current = computed(() => {
  const max = Math.max(0, props.items.length - 1)
  return Math.min(Math.max(0, props.modelValue), max)
})

function stateOf(item: StepItem, index: number): StepStatus {
  if (item.status) return item.status
  if (index < current.value) return 'finish'
  if (index === current.value) return 'process'
  return 'wait'
}

function isClickable(item: StepItem, index: number): boolean {
  return props.clickable && !item.disabled && index !== current.value
}

function go(item: StepItem, index: number) {
  if (!isClickable(item, index)) return
  emit('update:modelValue', index)
  emit('change', index)
}
</script>

<style lang="scss" scoped>
.nk-steps {
  display: flex;
  width: 100%;

  &--horizontal {
    flex-direction: row;
    align-items: flex-start;
    overflow-x: auto;
    padding: 2px 0 4px;
  }

  &--vertical {
    flex-direction: column;
  }

  &__item {
    position: relative;
    min-width: 0;

    &:not(:last-child)::after {
      content: '';
      position: absolute;
      background: $nk-color-neutral-200;
      transition: background 0.25s ease;
    }
  }

  &--horizontal &__item {
    flex: 1;
    padding: 0 8px;

    &:not(:last-child)::after {
      top: 15px;
      left: calc(50% + 22px);
      width: calc(100% - 44px);
      height: 2px;
    }

    &--finish:not(:last-child)::after {
      background: $nk-color-primary-500;
    }
  }

  &--vertical &__item {
    padding-bottom: 22px;

    &:not(:last-child)::after {
      top: 34px;
      bottom: 2px;
      left: 15px;
      width: 2px;
    }

    &--finish:not(:last-child)::after {
      background: $nk-color-primary-500;
    }
  }

  &--sm &__indicator {
    width: 26px;
    height: 26px;
    font-size: $nk-font-size-xs;
  }

  &--sm.nk-steps--vertical &__item:not(:last-child)::after {
    top: 28px;
    left: 12px;
  }

  &--sm.nk-steps--horizontal &__item:not(:last-child)::after {
    top: 12px;
    left: calc(50% + 18px);
    width: calc(100% - 36px);
  }

  &__trigger {
    display: flex;
    width: 100%;
    padding: 0;
    border: none;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: default;
    text-align: left;

    &:focus-visible {
      outline: none;

      .nk-steps__indicator {
        outline: 2px solid $nk-color-primary-400;
        outline-offset: 2px;
      }
    }
  }

  &--horizontal &__trigger {
    flex-direction: column;
    align-items: center;
    gap: 8px;
    text-align: center;
  }

  &--vertical &__trigger {
    flex-direction: row;
    align-items: flex-start;
    gap: 12px;
  }

  &__item--clickable &__trigger {
    cursor: pointer;

    &:hover .nk-steps__indicator {
      border-color: $nk-color-primary-500;
      color: $nk-color-primary-600;
    }

    &:hover .nk-steps__title {
      color: $nk-color-neutral-900;
    }
  }

  &__indicator {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 32px;
    height: 32px;
    border: 2px solid $nk-color-neutral-300;
    border-radius: $nk-radius-full;
    background: $nk-color-neutral-0;
    color: $nk-color-neutral-500;
    font-size: $nk-font-size-sm;
    font-weight: $nk-font-weight-semibold;
    font-variant-numeric: tabular-nums;
    box-sizing: border-box;
    transition: all 0.22s ease;
  }

  &__item--finish &__indicator {
    border-color: $nk-color-primary-500;
    background: $nk-color-primary-500;
    color: $nk-color-on-primary;
  }

  &__item--process &__indicator {
    border-color: $nk-color-primary-500;
    color: $nk-color-primary-600;
    box-shadow: 0 0 0 4px color-mix(in srgb, $nk-color-primary-500 14%, transparent);
  }

  &__item--error &__indicator {
    border-color: $nk-color-error;
    background: $nk-color-error;
    color: $nk-color-on-error;
  }

  &__item--error &__title {
    color: $nk-color-error;
  }

  &__item--disabled {
    opacity: 0.45;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  &__title {
    font-size: $nk-font-size-sm;
    font-weight: $nk-font-weight-medium;
    color: $nk-color-neutral-700;
    line-height: 1.4;
    transition: color 0.2s ease;
    overflow-wrap: anywhere;
  }

  &__item--process &__title {
    color: $nk-color-neutral-900;
    font-weight: $nk-font-weight-semibold;
  }

  &__item--finish &__title {
    color: $nk-color-neutral-800;
  }

  &__desc {
    font-size: $nk-font-size-xs;
    color: $nk-color-neutral-500;
    line-height: 1.45;
    overflow-wrap: anywhere;
  }

  @media (max-width: 640px) {
    &--horizontal {
      gap: 0;

      .nk-steps__item {
        flex: 1 0 120px;
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &__item::after,
    &__indicator,
    &__title {
      transition: none;
    }
  }
}
</style>
