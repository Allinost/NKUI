<template>
  <div
    class="nk-statistic-card"
    :class="[`nk-statistic-card--${color}`, { 'nk-statistic-card--loading': loading }]"
  >
    <div class="nk-statistic-card__head">
      <div class="nk-statistic-card__meta">
        <span class="nk-statistic-card__title">{{ title }}</span>
        <span v-if="subtitle" class="nk-statistic-card__subtitle">{{ subtitle }}</span>
      </div>
      <span v-if="icon" class="nk-statistic-card__icon">
        <nk-icon :name="icon" size="md" />
      </span>
    </div>

    <div v-if="loading" class="nk-statistic-card__skeleton">
      <span class="nk-statistic-card__skeleton-line nk-statistic-card__skeleton-line--value" />
      <span class="nk-statistic-card__skeleton-line nk-statistic-card__skeleton-line--trend" />
    </div>

    <template v-else>
      <div class="nk-statistic-card__value-row">
        <span v-if="prefix" class="nk-statistic-card__affix">{{ prefix }}</span>
        <span class="nk-statistic-card__value">{{ formattedValue }}</span>
        <span v-if="suffix" class="nk-statistic-card__affix">{{ suffix }}</span>
      </div>

      <div class="nk-statistic-card__foot">
        <div v-if="trend !== undefined && trend !== null" class="nk-statistic-card__trend-wrap">
          <span
            class="nk-statistic-card__trend"
            :class="`nk-statistic-card__trend--${trendDirection}`"
          >
            <svg v-if="trendDirection !== 'flat'" class="nk-statistic-card__trend-icon" viewBox="0 0 12 12" aria-hidden="true">
              <path
                v-if="trendDirection === 'up'"
                d="M6 2.5 10 8H2L6 2.5Z"
                fill="currentColor"
              />
              <path
                v-else
                d="M6 9.5 2 4h8L6 9.5Z"
                fill="currentColor"
              />
            </svg>
            <span>{{ trendPrefix }}{{ formattedTrend }}</span>
          </span>
          <span v-if="trendLabel" class="nk-statistic-card__trend-label">{{ trendLabel }}</span>
        </div>
        <span v-else-if="footnote" class="nk-statistic-card__footnote">{{ footnote }}</span>

        <svg
          v-if="sparkline && sparkline.length > 1"
          class="nk-statistic-card__spark"
          viewBox="0 0 120 36"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient :id="gradientId" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="currentColor" stop-opacity="0.28" />
              <stop offset="100%" stop-color="currentColor" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path :d="sparkArea" :fill="`url(#${gradientId})`" />
          <path :d="sparkPath" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import NkIcon from './Icon.vue'

defineOptions({ name: 'NkStatisticCard' })

type StatisticColor = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'accent'

const props = withDefaults(defineProps<{
  title: string
  subtitle?: string
  value: number | string
  prefix?: string
  suffix?: string
  precision?: number
  trend?: number
  trendLabel?: string
  footnote?: string
  icon?: string
  color?: StatisticColor
  sparkline?: number[]
  loading?: boolean
  animated?: boolean
}>(), {
  precision: 0,
  color: 'primary',
  loading: false,
  animated: true,
})

let uid = 0
const instance = getCurrentInstance()
const gradientId = `nk-statistic-gradient-${instance ? instance.uid : ++uid}`

const numericTarget = computed(() => (typeof props.value === 'number' ? props.value : null))
const displayNumber = ref(numericTarget.value ?? 0)
let rafId = 0

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

function animateTo(target: number, from = 0) {
  if (rafId) cancelAnimationFrame(rafId)
  if (!props.animated || typeof window === 'undefined') {
    displayNumber.value = target
    return
  }
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  if (reduced || from === target) {
    displayNumber.value = target
    return
  }
  const duration = 620
  const start = performance.now()
  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / duration)
    displayNumber.value = from + (target - from) * easeOutCubic(progress)
    if (progress < 1) rafId = requestAnimationFrame(tick)
    else {
      displayNumber.value = target
      rafId = 0
    }
  }
  rafId = requestAnimationFrame(tick)
}

onMounted(() => {
  if (numericTarget.value !== null) animateTo(numericTarget.value)
})

watch(numericTarget, (target, old) => {
  if (target !== null) animateTo(target, old ?? 0)
})

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
})

const formattedValue = computed(() => {
  if (typeof props.value === 'string') return props.value
  const value = displayNumber.value
  const digits = Math.min(20, Math.max(0, props.precision))
  try {
    return new Intl.NumberFormat('zh-CN', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(value)
  } catch {
    return value.toFixed(digits)
  }
})

const trendDirection = computed<'up' | 'down' | 'flat'>(() => {
  if (props.trend === undefined || props.trend === null || props.trend === 0) return 'flat'
  return props.trend > 0 ? 'up' : 'down'
})

const trendPrefix = computed(() => (trendDirection.value === 'up' ? '+' : trendDirection.value === 'down' ? '-' : ''))

const formattedTrend = computed(() => {
  if (props.trend === undefined || props.trend === null) return ''
  const abs = Math.abs(props.trend)
  return `${abs % 1 === 0 ? abs.toFixed(0) : abs.toFixed(1)}%`
})

const sparkPoints = computed(() => {
  const data = props.sparkline
  if (!data || data.length < 2) return []
  const width = 120
  const height = 36
  const padding = 3
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  return data.map((point, index) => {
    const x = padding + (index / (data.length - 1)) * (width - padding * 2)
    const y = height - padding - ((point - min) / range) * (height - padding * 2)
    return [Number(x.toFixed(1)), Number(y.toFixed(1))] as const
  })
})

const sparkPath = computed(() =>
  sparkPoints.value.map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x},${y}`).join(' '),
)

const sparkArea = computed(() => {
  if (!sparkPath.value) return ''
  return `${sparkPath.value} L117,33 L3,33 Z`
})
</script>

<style lang="scss" scoped>
.nk-statistic-card {
  --nk-stat-color: #{$nk-color-primary-500};

  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px 20px;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-300 55%, transparent);
  border-radius: $nk-radius-xl;
  background:
    radial-gradient(120% 120% at 100% 0%, color-mix(in srgb, var(--nk-stat-color) 12%, transparent) 0%, transparent 60%),
    $nk-color-neutral-0;
  overflow: hidden;
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0 auto auto 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg, var(--nk-stat-color), transparent 70%);
    opacity: 0.85;
  }

  &:hover {
    transform: translateY(-2px);
    border-color: color-mix(in srgb, var(--nk-stat-color) 40%, $nk-color-neutral-300);
    box-shadow: 0 14px 32px color-mix(in srgb, var(--nk-stat-color) 14%, transparent);
  }

  &--success { --nk-stat-color: #{$nk-color-success}; }
  &--warning { --nk-stat-color: #{$nk-color-warning}; }
  &--danger { --nk-stat-color: #{$nk-color-error}; }
  &--info { --nk-stat-color: #{$nk-color-info}; }
  &--accent { --nk-stat-color: #{$nk-color-accent}; }

  &__head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  &__meta {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  &__title {
    font-size: $nk-font-size-sm;
    font-weight: $nk-font-weight-medium;
    color: $nk-color-neutral-600;
    letter-spacing: 0.01em;
  }

  &__subtitle {
    font-size: $nk-font-size-xs;
    color: $nk-color-neutral-400;
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    border-radius: $nk-radius-lg;
    background: color-mix(in srgb, var(--nk-stat-color) 14%, transparent);
    color: var(--nk-stat-color);
  }

  &__value-row {
    display: flex;
    align-items: baseline;
    gap: 4px;
    min-width: 0;
  }

  &__value {
    font-size: 28px;
    font-weight: $nk-font-weight-semibold;
    line-height: 1.15;
    letter-spacing: -0.02em;
    color: $nk-color-neutral-900;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }

  &__affix {
    font-size: $nk-font-size-sm;
    color: $nk-color-neutral-500;
    font-weight: $nk-font-weight-medium;
  }

  &__foot {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 12px;
    min-height: 34px;
  }

  &__trend-wrap {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  &__trend {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 2px 7px;
    border-radius: $nk-radius-full;
    font-size: $nk-font-size-xs;
    font-weight: $nk-font-weight-semibold;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;

    &--up {
      color: $nk-color-success;
      background: color-mix(in srgb, $nk-color-success 12%, transparent);
    }

    &--down {
      color: $nk-color-error;
      background: color-mix(in srgb, $nk-color-error 12%, transparent);
    }

    &--flat {
      color: $nk-color-neutral-500;
      background: color-mix(in srgb, $nk-color-neutral-500 12%, transparent);
    }
  }

  &__trend-icon {
    width: 10px;
    height: 10px;
  }

  &__trend-label,
  &__footnote {
    font-size: $nk-font-size-xs;
    color: $nk-color-neutral-500;
  }

  &__spark {
    width: 108px;
    height: 36px;
    flex-shrink: 0;
    color: var(--nk-stat-color);
    overflow: visible;
  }

  &--loading {
    pointer-events: none;
  }

  &__skeleton {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__skeleton-line {
    display: block;
    border-radius: $nk-radius-sm;
    background: linear-gradient(90deg, $nk-color-neutral-100 25%, $nk-color-neutral-200 50%, $nk-color-neutral-100 75%);
    background-size: 200% 100%;
    animation: nk-stat-shimmer 1.5s ease infinite;

    &--value { width: 58%; height: 28px; }
    &--trend { width: 36%; height: 14px; }
  }
}

@keyframes nk-stat-shimmer {
  to { background-position: -200% 0; }
}

@media (max-width: 480px) {
  .nk-statistic-card {
    padding: 16px;

    &__value { font-size: 24px; }
    &__spark { width: 84px; }
  }
}

@media (prefers-reduced-motion: reduce) {
  .nk-statistic-card,
  .nk-statistic-card__skeleton-line {
    transition: none;
    animation: none;
  }
}
</style>
