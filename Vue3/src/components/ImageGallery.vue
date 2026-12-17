<template>
  <div class="nk-image-gallery" :class="{ 'nk-image-gallery--dense': columnCount > 3 }" :style="gridStyle">
    <div
      v-for="(img, idx) in visibleImages"
      :key="idx"
      class="nk-image-gallery__item"
      role="button"
      tabindex="0"
      :aria-label="`预览图片 ${idx + 1}`"
      @click="openPreview(idx)"
      @keydown.enter.prevent="openPreview(idx)"
      @keydown.space.prevent="openPreview(idx)"
    >
      <img
        :src="getImageUrl(img)"
        :alt="getImageAlt(img)"
        class="nk-image-gallery__img"
        loading="lazy"
      />
      <div v-if="hasMore && idx === visibleImages.length - 1" class="nk-image-gallery__more">
        +{{ resolvedImages.length - visibleImages.length }}
      </div>
    </div>
  </div>

  <Teleport to="body">
    <div v-if="previewVisible" class="nk-image-gallery__preview-mask" role="dialog" aria-modal="true" aria-label="图片预览" @click.self="closePreview">
      <button ref="closeBtnRef" type="button" class="nk-image-gallery__preview-close" aria-label="关闭预览" @click="closePreview">
        <svg viewBox="0 0 16 16" width="20" height="20"><path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/></svg>
      </button>
      <button
        v-if="resolvedImages.length > 1"
        type="button"
        class="nk-image-gallery__preview-nav nk-image-gallery__preview-nav--prev"
        aria-label="上一张"
        @click="previewIndex = (previewIndex - 1 + resolvedImages.length) % resolvedImages.length"
      >
        <svg viewBox="0 0 16 16" width="24" height="24"><path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/></svg>
      </button>
      <button
        v-if="resolvedImages.length > 1"
        type="button"
        class="nk-image-gallery__preview-nav nk-image-gallery__preview-nav--next"
        aria-label="下一张"
        @click="previewIndex = (previewIndex + 1) % resolvedImages.length"
      >
        <svg viewBox="0 0 16 16" width="24" height="24"><path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/></svg>
      </button>
      <img
        :src="getImageUrl(resolvedImages[previewIndex])"
        :alt="getImageAlt(resolvedImages[previewIndex])"
        class="nk-image-gallery__preview-img"
        @click="resolvedImages.length > 1 && (previewIndex = (previewIndex + 1) % resolvedImages.length)"
      />
      <div class="nk-image-gallery__preview-counter">
        {{ previewIndex + 1 }} / {{ resolvedImages.length }}
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onBeforeUnmount } from 'vue'
import { pushOverlay, popOverlay } from '../utils/overlay-stack'

defineOptions({ name: 'NkImageGallery' })

export interface GalleryImage {
  url: string
  alt?: string
}

const props = withDefaults(defineProps<{
  images: (string | GalleryImage)[]
  columns?: number
  gap?: string
  maxCount?: number
  preview?: boolean
}>(), {
  columns: 4,
  gap: '8px',
  preview: true,
})

const resolvedImages = computed(() =>
  props.images.map(img => typeof img === 'string' ? { url: img, alt: '' } : img)
)

const visibleImages = computed(() => {
  if (props.maxCount && props.maxCount > 0) return resolvedImages.value.slice(0, props.maxCount)
  return resolvedImages.value
})

const hasMore = computed(() => resolvedImages.value.length > visibleImages.value.length)

const columnCount = computed(() => {
  const count = visibleImages.value.length || props.columns
  return Math.max(1, Math.min(props.columns, count))
})

function getImageUrl(img: GalleryImage) { return img.url }
function getImageAlt(img: GalleryImage) { return img.alt ?? '' }

const gridStyle = computed(() => ({
  '--nk-gallery-columns': String(columnCount.value),
  gap: props.gap,
}))

const previewVisible = ref(false)
const previewIndex = ref(0)
const closeBtnRef = ref<HTMLButtonElement | null>(null)
const overlayId = Symbol('nk-image-gallery-preview')
let previousFocus: HTMLElement | null = null

function openPreview(idx: number) {
  if (!props.preview) return
  if (idx < 0 || idx >= visibleImages.value.length) return
  previousFocus = document.activeElement as HTMLElement | null
  previewIndex.value = idx
  previewVisible.value = true
}

function closePreview() {
  previewVisible.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.stopPropagation()
    closePreview()
  }
}

watch(previewVisible, async (value) => {
  if (value) {
    pushOverlay(overlayId)
    document.addEventListener('keydown', onKeydown)
    await nextTick()
    closeBtnRef.value?.focus({ preventScroll: true })
  } else {
    popOverlay(overlayId)
    document.removeEventListener('keydown', onKeydown)
    const target = previousFocus
    previousFocus = null
    if (target && document.contains(target)) target.focus({ preventScroll: true })
  }
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  if (previewVisible.value) popOverlay(overlayId)
})
</script>

<style lang="scss" scoped>
.nk-image-gallery {
  display: grid;
  grid-template-columns: repeat(var(--nk-gallery-columns, 4), minmax(0, 1fr));
  overflow: hidden;
  border-radius: $nk-radius-md;

  &__item {
    position: relative;
    aspect-ratio: 1;
    overflow: hidden;
    border-radius: $nk-radius-sm;
    cursor: pointer;
    transition: opacity $nk-duration-fast $nk-easing-ease;

    &:hover {
      opacity: 0.85;
    }

    &:focus-visible {
      outline: 2px solid $nk-color-primary-500;
      outline-offset: 2px;
    }
  }

  @media (max-width: 640px) {
    &--dense {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  &__img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  &__more {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.5);
    color: #fff;
    font-size: $nk-font-size-xl;
    font-weight: $nk-font-weight-bold;
  }

  &__preview-mask {
    position: fixed;
    inset: 0;
    z-index: $nk-z-modal;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.85);
    cursor: pointer;
  }

  &__preview-img {
    max-width: 90vw;
    max-height: 90vh;
    object-fit: contain;
    cursor: default;
    border-radius: $nk-radius-sm;
    user-select: none;
  }

  &__preview-close {
    position: absolute;
    top: $nk-spacing-lg;
    right: $nk-spacing-lg;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: $nk-radius-full;
    background: rgba(255, 255, 255, 0.15);
    color: #fff;
    cursor: pointer;
    transition: background $nk-duration-fast $nk-easing-ease;

    &:hover {
      background: rgba(255, 255, 255, 0.3);
    }
  }

  &__preview-nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: $nk-radius-full;
    background: rgba(255, 255, 255, 0.15);
    color: #fff;
    cursor: pointer;
    transition: background $nk-duration-fast $nk-easing-ease;

    &:hover {
      background: rgba(255, 255, 255, 0.3);
    }

    &--prev { left: $nk-spacing-lg; }
    &--next { right: $nk-spacing-lg; }
  }

  &__preview-counter {
    position: absolute;
    bottom: $nk-spacing-lg;
    left: 50%;
    transform: translateX(-50%);
    padding: $nk-spacing-xs $nk-spacing-md;
    border-radius: $nk-radius-full;
    background: rgba(0, 0, 0, 0.5);
    color: #fff;
    font-size: $nk-font-size-sm;
  }
}
</style>
