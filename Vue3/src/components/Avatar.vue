<template>
  <span
    class="nk-avatar"
    :class="[
      `nk-avatar--${variant}`,
      `nk-avatar--${size}`,
      `nk-avatar--tone-${tone}`,
      { 'nk-avatar--ring': ring, 'nk-avatar--has-status': status && status !== 'none' },
    ]"
  >
    <span class="nk-avatar__inner">
      <img
        v-if="src && !imgError"
        class="nk-avatar__img"
        :src="src"
        :alt="alt || text || ''"
        @error="onError"
      />
      <nk-icon v-else-if="icon" class="nk-avatar__icon" :name="icon" :size="iconSize" />
      <span v-else-if="text" class="nk-avatar__text">{{ text.charAt(0).toUpperCase() }}</span>
      <nk-icon v-else class="nk-avatar__icon" name="user" :size="iconSize" />
    </span>
    <span
      v-if="status && status !== 'none'"
      class="nk-avatar__status"
      :class="`nk-avatar__status--${status}`"
      :title="statusLabel"
      :aria-label="statusLabel"
      role="img"
    />
  </span>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import NkIcon from './Icon.vue'

defineOptions({ name: 'NkAvatar' })

type AvatarStatus = 'online' | 'offline' | 'away' | 'busy' | 'none'

const props = withDefaults(defineProps<{
  src?: string
  alt?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'circle' | 'square'
  icon?: string
  text?: string
  status?: AvatarStatus
  ring?: boolean
}>(), {
  size: 'md',
  variant: 'circle',
  status: 'none',
  ring: false,
})

const emit = defineEmits<{ error: [event: Event] }>()
const imgError = ref(false)

watch(() => props.src, () => { imgError.value = false })

const iconSize = computed(() => {
  const map = {
    xs: 'xs',
    sm: 'sm',
    md: 'md',
    lg: 'lg',
    xl: 'xl',
  } as const
  return map[props.size]
})

const statusLabel = computed(() => {
  const map: Record<string, string> = {
    online: '在线',
    offline: '离线',
    away: '离开',
    busy: '忙碌',
  }
  return map[props.status || ''] || ''
})

const tones = ['primary', 'success', 'warning', 'danger', 'info', 'accent'] as const

const tone = computed(() => {
  const source = props.text || props.alt || props.src || props.icon || 'NK'
  let hash = 0
  for (let i = 0; i < source.length; i++) {
    hash = (hash * 31 + source.charCodeAt(i)) >>> 0
  }
  return tones[hash % tones.length]
})

function onError(e: Event) {
  imgError.value = true
  emit('error', e)
}
</script>

<style lang="scss" scoped>
.nk-avatar {
  --nk-avatar-size: 40px;
  --nk-avatar-icon: 20px;
  --nk-avatar-color: #{$nk-color-primary-500};
  --nk-avatar-on: #{$nk-color-on-primary};

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--nk-avatar-size);
  height: var(--nk-avatar-size);
  flex-shrink: 0;
  vertical-align: middle;

  &--xs { --nk-avatar-size: 24px; --nk-avatar-icon: 12px; }
  &--sm { --nk-avatar-size: 32px; --nk-avatar-icon: 16px; }
  &--md { --nk-avatar-size: 40px; --nk-avatar-icon: 20px; }
  &--lg { --nk-avatar-size: 56px; --nk-avatar-icon: 24px; }
  &--xl { --nk-avatar-size: 80px; --nk-avatar-icon: 32px; }

  &--tone-primary { --nk-avatar-color: #{$nk-color-primary-500}; --nk-avatar-on: #{$nk-color-on-primary}; }
  &--tone-success { --nk-avatar-color: #{$nk-color-success}; --nk-avatar-on: #{$nk-color-on-success}; }
  &--tone-warning { --nk-avatar-color: #{$nk-color-warning}; --nk-avatar-on: #{$nk-color-on-warning}; }
  &--tone-danger { --nk-avatar-color: #{$nk-color-error}; --nk-avatar-on: #{$nk-color-on-error}; }
  &--tone-info { --nk-avatar-color: #{$nk-color-info}; --nk-avatar-on: #{$nk-color-on-info}; }
  &--tone-accent { --nk-avatar-color: #{$nk-color-accent}; --nk-avatar-on: #{$nk-color-on-accent}; }

  &--circle { border-radius: 50%; }
  &--square { border-radius: $nk-radius-md; }

  &__inner {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    border-radius: inherit;
    overflow: hidden;
    background: var(--nk-avatar-color);
    color: var(--nk-avatar-on);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.24),
      0 4px 12px color-mix(in srgb, var(--nk-avatar-color) 28%, transparent);
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.28), transparent 55%);
      pointer-events: none;
    }
  }

  &:hover &__inner {
    transform: translateY(-1px) scale(1.03);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.28),
      0 8px 18px color-mix(in srgb, var(--nk-avatar-color) 34%, transparent);
  }

  &--ring &__inner {
    outline: 2px solid $nk-color-neutral-0;
    outline-offset: 2px;
    box-shadow:
      0 0 0 3px color-mix(in srgb, var(--nk-avatar-color) 34%, transparent),
      0 4px 12px color-mix(in srgb, var(--nk-avatar-color) 28%, transparent);
  }

  &__img {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  &__icon {
    position: relative;
    z-index: 1;
    color: inherit;
  }

  &__text {
    position: relative;
    z-index: 1;
    font-weight: $nk-font-weight-bold;
    line-height: 1;
    font-size: calc(var(--nk-avatar-size) / 2.5);
    letter-spacing: -0.02em;
    user-select: none;
  }

  &__status {
    position: absolute;
    right: 0;
    bottom: 0;
    z-index: 2;
    width: max(9px, calc(var(--nk-avatar-size) * 0.24));
    height: max(9px, calc(var(--nk-avatar-size) * 0.24));
    border-radius: 50%;
    border: 2px solid $nk-color-neutral-0;
    background: $nk-color-neutral-400;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);

    &--online {
      background: $nk-color-success;
      box-shadow: 0 0 0 2px color-mix(in srgb, $nk-color-success 20%, transparent);
      animation: nk-avatar-status-pulse 2.4s ease-out infinite;
    }

    &--away { background: $nk-color-warning; }
    &--busy { background: $nk-color-error; }
    &--offline { background: $nk-color-neutral-400; }
  }

  @media (prefers-reduced-motion: reduce) {
    &__inner,
    &__status--online {
      transition: none;
      animation: none;
    }

    &:hover &__inner {
      transform: none;
    }
  }
}

@keyframes nk-avatar-status-pulse {
  0% { box-shadow: 0 0 0 0 color-mix(in srgb, $nk-color-success 42%, transparent); }
  70% { box-shadow: 0 0 0 5px transparent; }
  100% { box-shadow: 0 0 0 0 transparent; }
}
</style>
