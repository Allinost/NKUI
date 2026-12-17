<template>
  <div
    class="nk-music-player"
    :class="[`nk-music-player--${size}`, { 'nk-music-player--playing': playing }]"
  >
    <div class="nk-music-player__body" @click="togglePlay">
      <div class="nk-music-player__cover" v-if="cover || size !== 'sm'">
        <img v-if="cover" :src="cover" :alt="title" class="nk-music-player__cover-img" />
        <div v-else class="nk-music-player__cover-placeholder">
          <span v-if="!playing" class="nk-music-player__note">
            <svg viewBox="0 0 16 16" width="24" height="24"><path d="M6 13c0 1.105-1.12 2-2.5 2S1 14.105 1 13c0-1.104 1.12-2 2.5-2s2.5.896 2.5 2zm9-10v7c0 1.105-1.12 2-2.5 2S10 11.105 10 10c0-1.104 1.12-2 2.5-2s2.5.896 2.5 2V5.372L6 6.8v5.028C6 12.933 4.88 14 3.5 14S1 12.933 1 11.5C1 10.067 2.12 9 3.5 9s2.5 1.067 2.5 2.5V3.799a.5.5 0 0 1 .425-.492l8-1.466A.5.5 0 0 1 15 2.33z" fill="currentColor"/></svg>
          </span>
          <span v-else class="nk-music-player__equalizer" aria-hidden="true">
            <i /><i /><i /><i />
          </span>
        </div>
      </div>
      <div class="nk-music-player__info">
        <div class="nk-music-player__title" v-if="title">{{ title }}</div>
        <div class="nk-music-player__artist" v-if="artist">{{ artist }}</div>
        <div class="nk-music-player__time" v-if="resolvedDuration">{{ formatTime(currentTime) }} / {{ formatTime(resolvedDuration) }}</div>
      </div>
      <div class="nk-music-player__controls">
        <button type="button" class="nk-music-player__btn" aria-label="上一首" @click.stop="prevTrack" :disabled="!prevEnabled">
          <svg viewBox="0 0 16 16" width="16" height="16"><path d="M3.5 1a.5.5 0 0 1 .5.5V7l6-5.5v11L4 9v5.5a.5.5 0 0 1-1 0v-13A.5.5 0 0 1 3.5 1zm8 0a.5.5 0 0 1 .5.5v13a.5.5 0 0 1-1 0v-13a.5.5 0 0 1 .5-.5z" fill="currentColor"/></svg>
        </button>
        <button type="button" class="nk-music-player__btn nk-music-player__btn--play" :aria-label="playing ? '暂停' : '播放'" @click.stop="togglePlay">
          <svg v-if="playing" viewBox="0 0 16 16" width="20" height="20"><path d="M5 3a1 1 0 0 1 1 1v8a1 1 0 0 1-2 0V4a1 1 0 0 1 1-1zm6 0a1 1 0 0 1 1 1v8a1 1 0 0 1-2 0V4a1 1 0 0 1 1-1z" fill="currentColor"/></svg>
          <svg v-else viewBox="0 0 16 16" width="20" height="20"><path d="M11.596 8.697l-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z" fill="currentColor"/></svg>
        </button>
        <button type="button" class="nk-music-player__btn" aria-label="下一首" @click.stop="nextTrack" :disabled="!nextEnabled">
          <svg viewBox="0 0 16 16" width="16" height="16"><path d="M12.5 1a.5.5 0 0 0-.5.5V7l-6-5.5v11l6-5.5v5.5a.5.5 0 0 0 1 0v-13A.5.5 0 0 0 12.5 1zM3.5 1a.5.5 0 0 0-.5.5v13a.5.5 0 0 0 1 0v-13A.5.5 0 0 0 3.5 1z" fill="currentColor"/></svg>
        </button>
      </div>
    </div>
    <div class="nk-music-player__progress" v-if="resolvedDuration">
      <input
        v-if="size !== 'sm'"
        type="range"
        class="nk-music-player__slider"
        aria-label="播放进度"
        :min="0"
        :max="resolvedDuration"
        :value="currentTime"
        :style="{ '--nk-progress': `${progressPercent}%` }"
        @input="seek"
        step="0.1"
      />
      <div v-else class="nk-music-player__bar">
        <div class="nk-music-player__bar-fill" :style="{ width: progressPercent + '%' }" />
      </div>
    </div>
    <audio
      ref="audioRef"
      :src="src"
      preload="metadata"
      :loop="loop"
      :autoplay="autoplay"
      @timeupdate="onTimeUpdate"
      @loadedmetadata="onLoaded"
      @ended="onEnded"
      @play="onPlay"
      @pause="onPause"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

defineOptions({ name: 'NkMusicPlayer' })

const props = withDefaults(defineProps<{
  src?: string
  title?: string
  artist?: string
  cover?: string
  size?: 'sm' | 'md' | 'lg'
  autoplay?: boolean
  loop?: boolean
  duration?: number
  currentTime?: number
  prevEnabled?: boolean
  nextEnabled?: boolean
}>(), {
  size: 'md',
  autoplay: false,
  loop: false,
  currentTime: 0,
  prevEnabled: true,
  nextEnabled: true,
})

const emit = defineEmits<{
  play: []
  pause: []
  ended: []
  timeupdate: [time: number]
  prev: []
  next: []
  seek: [time: number]
}>()

const audioRef = ref<HTMLAudioElement>()
const playing = ref(false)
const currentTime = ref(props.currentTime || 0)
const actualDuration = ref(0)
const resolvedDuration = computed(() => actualDuration.value || props.duration || 0)

function formatTime(t: number): string {
  const m = Math.floor(t / 60)
  const s = Math.floor(t % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

const progressPercent = computed(() => {
  if (!resolvedDuration.value) return 0
  return Math.min(100, Math.max(0, (currentTime.value / resolvedDuration.value) * 100))
})

watch(() => props.currentTime, (value) => {
  if (!playing.value && typeof value === 'number') currentTime.value = value
})

function togglePlay() {
  if (!audioRef.value || !props.src) return
  if (playing.value) {
    audioRef.value.pause()
  } else {
    audioRef.value.play().catch(() => {})
  }
}

function seek(e: Event) {
  const val = parseFloat((e.target as HTMLInputElement).value)
  if (audioRef.value) {
    audioRef.value.currentTime = val
    currentTime.value = val
  }
  emit('seek', val)
}

function prevTrack() { emit('prev') }
function nextTrack() { emit('next') }

function onTimeUpdate() {
  if (audioRef.value) {
    currentTime.value = audioRef.value.currentTime
    emit('timeupdate', currentTime.value)
  }
}

function onLoaded() {
  if (!audioRef.value) return
  const dur = audioRef.value.duration
  if (Number.isFinite(dur) && dur > 0) actualDuration.value = dur
  if (props.duration || dur) audioRef.value.volume = 0.7
}

function onEnded() {
  playing.value = false
  emit('ended')
}

function onPlay() {
  playing.value = true
  emit('play')
}

function onPause() {
  playing.value = false
  emit('pause')
}

watch(() => props.src, () => {
  playing.value = false
  currentTime.value = props.currentTime || 0
  actualDuration.value = 0
})
</script>

<style lang="scss" scoped>
.nk-music-player {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-300 55%, transparent);
  border-radius: $nk-radius-xl;
  background:
    radial-gradient(120% 140% at 0% 0%, color-mix(in srgb, $nk-color-primary-500 12%, transparent), transparent 55%),
    $nk-color-neutral-0;
  box-shadow: 0 1px 2px color-mix(in srgb, #0f172a 4%, transparent);
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: color-mix(in srgb, $nk-color-primary-500 22%, $nk-color-neutral-300);
    box-shadow: $nk-shadow-lg;
  }

  &--playing {
    border-color: color-mix(in srgb, $nk-color-primary-500 28%, $nk-color-neutral-300);
  }

  &__body {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 16px;
    cursor: pointer;
  }

  &__cover {
    position: relative;
    flex-shrink: 0;
    width: 52px;
    height: 52px;
    border-radius: $nk-radius-lg;
    overflow: hidden;
    box-shadow: 0 6px 16px color-mix(in srgb, #0f172a 18%, transparent);
  }

  &__cover-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.5s ease;

    .nk-music-player--playing & {
      transform: scale(1.06);
    }
  }

  &__cover-placeholder {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    background: $nk-fill-primary;
    color: $nk-color-on-primary;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.34), transparent 52%);
      pointer-events: none;
    }
  }

  &__note {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
  }

  &__equalizer {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: 2.5px;
    height: 18px;

    i {
      display: block;
      width: 3px;
      border-radius: $nk-radius-full;
      background: currentColor;
      animation: nk-music-eq 0.7s ease-in-out infinite alternate;

      &:nth-child(1) { height: 8px; animation-delay: -0.2s; }
      &:nth-child(2) { height: 15px; animation-delay: -0.5s; }
      &:nth-child(3) { height: 10px; animation-delay: -0.1s; }
      &:nth-child(4) { height: 17px; animation-delay: -0.35s; }
    }
  }

  &__info {
    flex: 1;
    min-width: 0;
  }

  &__title {
    font-size: $nk-font-size-base;
    font-weight: $nk-font-weight-semibold;
    letter-spacing: -0.01em;
    color: $nk-color-neutral-900;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__artist {
    margin-top: 1px;
    font-size: $nk-font-size-sm;
    color: $nk-color-neutral-500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__time {
    margin-top: 4px;
    font-size: $nk-font-size-xs;
    color: $nk-color-neutral-400;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.01em;
  }

  &__controls {
    display: flex;
    align-items: center;
    gap: 2px;
    flex-shrink: 0;
  }

  &__btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border: none;
    border-radius: $nk-radius-full;
    background: transparent;
    color: $nk-color-neutral-500;
    cursor: pointer;
    transition: transform 0.16s ease, background 0.16s ease, color 0.16s ease;

    &:hover:not(:disabled) {
      background: $nk-color-neutral-100;
      color: $nk-color-primary-500;
      transform: scale(1.05);
    }

    &:active:not(:disabled) {
      transform: scale(0.95);
    }

    &:focus-visible {
      outline: 2px solid $nk-color-primary-500;
      outline-offset: 1px;
    }

    &:disabled {
      opacity: $nk-opacity-disabled;
      cursor: not-allowed;
    }

    &--play {
      width: 38px;
      height: 38px;
      background: $nk-fill-primary;
      color: $nk-color-on-primary;
      box-shadow: 0 6px 16px color-mix(in srgb, $nk-color-primary-500 34%, transparent);

      &:hover:not(:disabled) {
        background: $nk-fill-primary;
        color: $nk-color-on-primary;
        filter: brightness(1.06);
        transform: scale(1.06);
      }
    }
  }

  &__progress {
    padding: 0 16px 14px;
  }

  &__slider {
    width: 100%;
    height: 18px;
    margin: 0;
    -webkit-appearance: none;
    appearance: none;
    background: transparent;
    cursor: pointer;
    outline: none;

    &::-webkit-slider-runnable-track {
      height: 4px;
      border-radius: $nk-radius-full;
      background: linear-gradient(
        to right,
        var(--nk-color-primary-500) 0%,
        var(--nk-color-primary-500) var(--nk-progress, 0%),
        $nk-color-neutral-200 var(--nk-progress, 0%),
        $nk-color-neutral-200 100%
      );
    }

    &::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 12px;
      height: 12px;
      margin-top: -4px;
      border-radius: $nk-radius-full;
      background: $nk-color-control-thumb;
      border: 2px solid $nk-color-primary-500;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
      transition: transform 0.15s ease;
    }

    &:hover::-webkit-slider-thumb {
      transform: scale(1.15);
    }

    &::-moz-range-track {
      height: 4px;
      border-radius: $nk-radius-full;
      background: $nk-color-neutral-200;
    }

    &::-moz-range-progress {
      height: 4px;
      border-radius: $nk-radius-full;
      background: $nk-color-primary-500;
    }

    &::-moz-range-thumb {
      width: 10px;
      height: 10px;
      border-radius: $nk-radius-full;
      background: $nk-color-control-thumb;
      border: 2px solid $nk-color-primary-500;
    }

    &:focus-visible {
      outline: 2px solid color-mix(in srgb, $nk-color-primary-500 40%, transparent);
      outline-offset: 2px;
      border-radius: $nk-radius-full;
    }
  }

  &__bar {
    display: none;
    height: 3px;
    border-radius: $nk-radius-full;
    background: $nk-color-neutral-200;
    overflow: hidden;
  }

  &__bar-fill {
    height: 100%;
    border-radius: inherit;
    background: linear-gradient(90deg, var(--nk-color-primary-500), var(--nk-color-accent));
    transition: width 0.2s linear;
  }

  &--sm &__body {
    padding: 10px;
    gap: 10px;
  }

  &--sm &__cover {
    width: 38px;
    height: 38px;
    border-radius: $nk-radius-md;
  }

  &--sm &__title {
    font-size: $nk-font-size-sm;
    font-weight: $nk-font-weight-medium;
  }

  &--sm &__artist,
  &--sm &__time {
    display: none;
  }

  &--sm &__btn {
    width: 28px;
    height: 28px;

    &--play {
      width: 32px;
      height: 32px;
    }
  }

  &--sm &__progress {
    padding: 0 10px 10px;
  }

  &--sm &__bar {
    display: block;
  }

  &--lg &__body {
    padding: 20px;
    gap: 18px;
  }

  &--lg &__cover {
    width: 68px;
    height: 68px;
    border-radius: $nk-radius-xl;
  }

  &--lg &__title {
    font-size: $nk-font-size-lg;
  }

  &--lg &__artist {
    font-size: $nk-font-size-base;
  }

  &--lg &__controls {
    gap: 6px;
  }

  &--lg &__btn {
    width: 40px;
    height: 40px;

    &--play {
      width: 48px;
      height: 48px;
    }
  }

  &--lg &__progress {
    padding: 0 20px 18px;
  }
}

@keyframes nk-music-eq {
  from { transform: scaleY(0.45); }
  to { transform: scaleY(1); }
}

@media (prefers-reduced-motion: reduce) {
  .nk-music-player,
  .nk-music-player__cover-img,
  .nk-music-player__btn,
  .nk-music-player__bar-fill {
    transition: none;
  }

  .nk-music-player:hover {
    transform: none;
  }

  .nk-music-player__equalizer i {
    animation: none;
  }
}
</style>
