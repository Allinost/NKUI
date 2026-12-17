<template>
  <ul class="nk-timeline">
    <li
      v-for="(item, index) in items"
      :key="index"
      class="nk-timeline__item"
      :class="[`nk-timeline__item--${item.type || 'primary'}`, { 'nk-timeline__item--last': index === items.length - 1 }]"
      :style="item.color ? { '--nk-timeline-color': item.color } : undefined"
    >
      <div class="nk-timeline__rail">
        <span class="nk-timeline__dot">
          <nk-icon v-if="item.icon" :name="item.icon" size="xs" />
          <span v-else class="nk-timeline__dot-core" />
        </span>
        <span v-if="index !== items.length - 1" class="nk-timeline__line" />
      </div>
      <div class="nk-timeline__content">
        <div class="nk-timeline__header">
          <span class="nk-timeline__title">{{ item.title }}</span>
          <span v-if="item.time" class="nk-timeline__time">{{ item.time }}</span>
        </div>
        <p v-if="item.content" class="nk-timeline__text">{{ item.content }}</p>
        <slot name="item" :item="item" :index="index" />
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
import NkIcon from './Icon.vue'

defineOptions({ name: 'NkTimeline' })

export type TimelineItemType = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'

interface TimelineItem {
  title: string
  content?: string
  time?: string
  icon?: string
  type?: TimelineItemType
  color?: string
}

withDefaults(defineProps<{
  items?: TimelineItem[]
}>(), {
  items: () => [],
})
</script>

<style lang="scss" scoped>
.nk-timeline {
  --nk-timeline-color: #{$nk-color-primary-500};

  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;

  &__item {
    display: flex;
    gap: 12px;
    min-width: 0;

    &--success { --nk-timeline-color: #{$nk-color-success}; }
    &--warning { --nk-timeline-color: #{$nk-color-warning}; }
    &--danger { --nk-timeline-color: #{$nk-color-error}; }
    &--info { --nk-timeline-color: #{$nk-color-info}; }
    &--neutral { --nk-timeline-color: #{$nk-color-neutral-500}; }
  }

  &__rail {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex-shrink: 0;
    width: 26px;
  }

  &__dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border-radius: $nk-radius-full;
    border: 1px solid color-mix(in srgb, var(--nk-timeline-color) 35%, transparent);
    background: color-mix(in srgb, var(--nk-timeline-color) 12%, $nk-color-neutral-0);
    color: var(--nk-timeline-color);
    box-sizing: border-box;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  &__item:hover &__dot {
    transform: scale(1.06);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--nk-timeline-color) 12%, transparent);
  }

  &__dot-core {
    width: 8px;
    height: 8px;
    border-radius: $nk-radius-full;
    background: var(--nk-timeline-color);
  }

  &__line {
    flex: 1;
    width: 2px;
    min-height: 18px;
    margin: 4px 0;
    border-radius: $nk-radius-full;
    background: linear-gradient(
      to bottom,
      color-mix(in srgb, var(--nk-timeline-color) 45%, transparent),
      $nk-color-neutral-200 70%
    );
  }

  &__content {
    flex: 1;
    min-width: 0;
    padding: 2px 0 22px;
  }

  &__item--last &__content {
    padding-bottom: 0;
  }

  &__header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 4px 12px;
  }

  &__title {
    font-size: $nk-font-size-base;
    font-weight: $nk-font-weight-medium;
    color: $nk-color-neutral-900;
    line-height: 1.45;
    overflow-wrap: anywhere;
  }

  &__time {
    font-size: $nk-font-size-xs;
    color: $nk-color-neutral-400;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  &__text {
    margin: 4px 0 0;
    font-size: $nk-font-size-sm;
    line-height: $nk-line-height-relaxed;
    color: $nk-color-neutral-600;
    overflow-wrap: anywhere;
  }

  @media (prefers-reduced-motion: reduce) {
    &__dot { transition: none; }
  }
}
</style>
