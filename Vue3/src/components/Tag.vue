<template>
  <span
    class="nk-tag"
    :class="[`nk-tag--${type}`, `nk-tag--${variant}`, `nk-tag--${size}`, { 'nk-tag--round': round }]"
  >
    <slot />
    <button v-if="closable" type="button" class="nk-tag__close" aria-label="关闭" @click="$emit('close')">
      <nk-icon name="close" size="xs" />
    </button>
  </span>
</template>

<script setup lang="ts">
import NkIcon from './Icon.vue'

defineOptions({ name: 'NkTag' })

withDefaults(defineProps<{
  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'accent'
  variant?: 'solid' | 'outline' | 'light'
  size?: 'sm' | 'md' | 'lg'
  closable?: boolean
  round?: boolean
}>(), {
  type: 'primary',
  variant: 'light',
  size: 'md',
  closable: false,
  round: false,
})

defineEmits<{ close: [] }>()
</script>

<style lang="scss" scoped>
$sizes: (
  'sm': (height: 20px, font: $nk-font-size-xs, padding: 0 7px, gap: 2px, radius: 5px),
  'md': (height: 24px, font: $nk-font-size-sm, padding: 0 9px, gap: 4px, radius: 6px),
  'lg': (height: 32px, font: $nk-font-size-base, padding: 0 12px, gap: 4px, radius: 8px),
);

$types: (
  'primary': (color: $nk-color-primary-500, fill: $nk-fill-primary, on: $nk-color-on-primary),
  'success': (color: $nk-color-success, fill: $nk-fill-success, on: $nk-color-on-success),
  'warning': (color: $nk-color-warning, fill: $nk-fill-warning, on: $nk-color-on-warning),
  'danger': (color: $nk-color-error, fill: $nk-fill-danger, on: $nk-color-on-error),
  'info': (color: $nk-color-info, fill: $nk-fill-info, on: $nk-color-on-info),
  'neutral': (color: $nk-color-neutral-600, fill: $nk-fill-neutral, on: $nk-color-on-neutral),
  'accent': (color: $nk-color-accent, fill: $nk-fill-accent, on: $nk-color-on-accent),
);

.nk-tag {
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  font-weight: $nk-font-weight-medium;
  transition: all $nk-duration-fast;

  &--round { border-radius: $nk-radius-full; }

  @each $size, $map in $sizes {
    &--#{$size} {
      height: map.get($map, height);
      font-size: map.get($map, font);
      padding: map.get($map, padding);
      gap: map.get($map, gap);
      border-radius: map.get($map, radius);
    }
  }

  @each $type, $map in $types {
    $color: map.get($map, color);
    $fill: map.get($map, fill);
    $on-color: map.get($map, on);

    &--#{$type} {
      &.nk-tag--solid {
        background: $fill;
        color: $on-color;
      }
      &.nk-tag--outline {
        background: transparent;
        color: color-mix(in srgb, $color 78%, $nk-color-neutral-900);
        border: 1px solid color-mix(in srgb, $color 60%, $nk-color-neutral-300);
      }
      &.nk-tag--light {
        background: color-mix(in srgb, $color 14%, $nk-color-neutral-0);
        color: color-mix(in srgb, $color 78%, $nk-color-neutral-900);
      }
    }
  }

  &__close {
    display: inline-flex;
    align-items: center;
    border: none;
    background: none;
    cursor: pointer;
    padding: 0;
    color: inherit;
    opacity: 0.6;
    transition: opacity $nk-duration-fast;

    &:hover { opacity: 1; }
  }
}
</style>
