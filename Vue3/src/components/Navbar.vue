<template>
  <header
    ref="rootRef"
    class="nk-navbar"
    :class="{ 'nk-navbar--sticky': sticky, 'nk-navbar--mobile-open': mobileOpen }"
  >
    <div class="nk-navbar__inner">
      <div class="nk-navbar__brand">
        <slot name="brand">
          <span class="nk-navbar__brand-mark">
            <img v-if="logo" :src="logo" alt="" />
            <nk-icon v-else :name="icon || 'layers'" size="md" />
          </span>
          <span class="nk-navbar__title">{{ title }}</span>
        </slot>
      </div>

      <nav class="nk-navbar__nav" aria-label="主导航">
        <div v-for="item in items" :key="item.key" class="nk-navbar__entry">
          <button
            type="button"
            class="nk-navbar__link"
            :class="{
              'nk-navbar__link--active': isActive(item.key),
              'nk-navbar__link--disabled': item.disabled,
              'nk-navbar__link--open': openKey === item.key,
            }"
            :disabled="item.disabled"
            :aria-expanded="item.children?.length ? openKey === item.key : undefined"
            :aria-haspopup="item.children?.length ? 'menu' : undefined"
            @click="onItemClick(item)"
          >
            <nk-icon v-if="item.icon" :name="item.icon" size="sm" />
            <span>{{ item.label }}</span>
            <span v-if="item.badge !== undefined && item.badge !== null" class="nk-navbar__badge">{{ item.badge }}</span>
            <nk-icon v-if="item.children?.length" class="nk-navbar__chevron" name="arrow-left" size="xs" />
          </button>

          <Transition name="nk-navbar-drop">
            <div
              v-if="item.children?.length && openKey === item.key && !mobileOpen"
              class="nk-navbar__dropdown"
              role="menu"
            >
              <button
                v-for="child in item.children"
                :key="child.key"
                type="button"
                class="nk-navbar__dropdown-item"
                :class="{
                  'nk-navbar__dropdown-item--active': isActive(child.key),
                  'nk-navbar__dropdown-item--disabled': child.disabled,
                }"
                :disabled="child.disabled"
                role="menuitem"
                @click="selectItem(child)"
              >
                <span class="nk-navbar__dropdown-icon">
                  <nk-icon v-if="child.icon" :name="child.icon" size="sm" />
                </span>
                <span class="nk-navbar__dropdown-text">
                  <span class="nk-navbar__dropdown-label">{{ child.label }}</span>
                  <span v-if="child.description" class="nk-navbar__dropdown-desc">{{ child.description }}</span>
                </span>
              </button>
            </div>
          </Transition>
        </div>
      </nav>

      <div class="nk-navbar__actions">
        <slot name="actions" />
        <button
          v-if="items.length"
          type="button"
          class="nk-navbar__menu-btn"
          :aria-label="mobileOpen ? '关闭导航菜单' : '打开导航菜单'"
          :aria-expanded="mobileOpen"
          @click="mobileOpen = !mobileOpen"
        >
          <nk-icon :name="mobileOpen ? 'close' : 'menu'" size="md" />
        </button>
      </div>
    </div>

    <Transition name="nk-navbar-mobile">
      <div v-if="mobileOpen" class="nk-navbar__mobile">
        <div v-for="item in items" :key="item.key" class="nk-navbar__mobile-group">
          <button
            type="button"
            class="nk-navbar__mobile-link"
            :class="{
              'nk-navbar__mobile-link--active': isActive(item.key),
              'nk-navbar__mobile-link--disabled': item.disabled,
              'nk-navbar__mobile-link--open': mobileExpandedKey === item.key,
            }"
            :disabled="item.disabled"
            @click="onMobileItemClick(item)"
          >
            <nk-icon v-if="item.icon" :name="item.icon" size="sm" />
            <span class="nk-navbar__mobile-label">{{ item.label }}</span>
            <span v-if="item.badge !== undefined && item.badge !== null" class="nk-navbar__badge">{{ item.badge }}</span>
            <nk-icon v-if="item.children?.length" class="nk-navbar__chevron" name="arrow-left" size="xs" />
          </button>
          <div v-if="item.children?.length && mobileExpandedKey === item.key" class="nk-navbar__mobile-children">
            <button
              v-for="child in item.children"
              :key="child.key"
              type="button"
              class="nk-navbar__mobile-child"
              :class="{ 'nk-navbar__mobile-child--active': isActive(child.key) }"
              :disabled="child.disabled"
              @click="selectItem(child)"
            >
              <nk-icon v-if="child.icon" :name="child.icon" size="sm" />
              <span>{{ child.label }}</span>
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import NkIcon from './Icon.vue'

defineOptions({ name: 'NkNavbar' })

export interface NavbarItem {
  key: string | number
  label: string
  description?: string
  icon?: string
  badge?: string | number
  disabled?: boolean
  children?: NavbarItem[]
}

const props = withDefaults(defineProps<{
  items?: NavbarItem[]
  modelValue?: string | number
  title?: string
  icon?: string
  logo?: string
  sticky?: boolean
}>(), {
  items: () => [],
  title: 'NKUI',
  icon: 'layers',
  sticky: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  select: [item: NavbarItem]
}>()

const rootRef = ref<HTMLElement | null>(null)
const internalValue = ref<string | number | undefined>(props.modelValue)
const openKey = ref<string | number | null>(null)
const mobileOpen = ref(false)
const mobileExpandedKey = ref<string | number | null>(null)

watch(() => props.modelValue, (value) => { internalValue.value = value })

function isActive(key: string | number) {
  return internalValue.value === key
}

function selectItem(item: NavbarItem) {
  if (item.disabled) return
  internalValue.value = item.key
  openKey.value = null
  mobileOpen.value = false
  emit('update:modelValue', item.key)
  emit('select', item)
}

function onItemClick(item: NavbarItem) {
  if (item.disabled) return
  if (item.children?.length) {
    openKey.value = openKey.value === item.key ? null : item.key
    return
  }
  selectItem(item)
}

function onMobileItemClick(item: NavbarItem) {
  if (item.disabled) return
  if (item.children?.length) {
    mobileExpandedKey.value = mobileExpandedKey.value === item.key ? null : item.key
    return
  }
  selectItem(item)
}

function onDocumentPointerDown(event: PointerEvent) {
  if (!openKey.value && !mobileOpen.value) return
  const target = event.target as Node | null
  if (target && rootRef.value && !rootRef.value.contains(target)) {
    openKey.value = null
    mobileOpen.value = false
  }
}

function onDocumentKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  if (openKey.value) openKey.value = null
  if (mobileOpen.value) mobileOpen.value = false
}

watch(mobileOpen, (value) => {
  if (!value) mobileExpandedKey.value = null
})

onMounted(() => {
  document.addEventListener('pointerdown', onDocumentPointerDown)
  document.addEventListener('keydown', onDocumentKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  document.removeEventListener('keydown', onDocumentKeydown)
})
</script>

<style lang="scss" scoped>
.nk-navbar {
  position: relative;
  width: 100%;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-200 88%, transparent);
  border-radius: $nk-radius-xl;
  background: color-mix(in srgb, $nk-color-neutral-0 86%, transparent);
  backdrop-filter: blur($nk-blur-lg) saturate(140%);
  -webkit-backdrop-filter: blur($nk-blur-lg) saturate(140%);
  box-shadow: $nk-shadow-sm;
  z-index: 10;

  &--sticky {
    position: sticky;
    top: 0;
    z-index: $nk-z-sticky;
  }

  &__inner {
    display: flex;
    align-items: center;
    gap: 16px;
    min-height: 58px;
    padding: 0 16px;
  }

  &__brand {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  &__brand-mark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: $nk-radius-md;
    background: $nk-fill-primary;
    color: $nk-color-on-primary;
    overflow: hidden;
    flex-shrink: 0;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }

  &__title {
    font-size: $nk-font-size-base;
    font-weight: $nk-font-weight-bold;
    color: $nk-color-neutral-900;
    white-space: nowrap;
  }

  &__nav {
    display: flex;
    align-items: center;
    gap: 4px;
    flex: 1;
    min-width: 0;
  }

  &__entry {
    position: relative;
  }

  &__link {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 36px;
    padding: 0 12px;
    border: 1px solid transparent;
    border-radius: $nk-radius-full;
    background: transparent;
    color: $nk-color-neutral-600;
    font-family: inherit;
    font-size: $nk-font-size-sm;
    font-weight: $nk-font-weight-medium;
    white-space: nowrap;
    cursor: pointer;
    transition: background 0.16s ease, color 0.16s ease, border-color 0.16s ease;

    &:hover:not(:disabled) {
      background: color-mix(in srgb, $nk-color-neutral-100 80%, transparent);
      color: $nk-color-neutral-900;
    }

    &:focus-visible {
      outline: 2px solid $nk-color-primary-500;
      outline-offset: 1px;
    }

    &--active {
      background: color-mix(in srgb, $nk-color-primary-500 11%, transparent);
      border-color: color-mix(in srgb, $nk-color-primary-500 20%, transparent);
      color: $nk-color-primary-600;

      &::after {
        content: '';
        position: absolute;
        left: 50%;
        bottom: -11px;
        width: 18px;
        height: 2px;
        transform: translateX(-50%);
        border-radius: $nk-radius-full;
        background: $nk-fill-primary;
      }
    }

    &--disabled,
    &:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
  }

  &__chevron {
    transform: rotate(-90deg);
    transition: transform 0.2s ease;
    opacity: 0.65;
  }

  &__link--open &__chevron,
  &__mobile-link--open &__chevron {
    transform: rotate(90deg);
  }

  &__badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 18px;
    height: 16px;
    padding: 0 5px;
    border-radius: $nk-radius-full;
    background: $nk-fill-primary;
    color: $nk-color-on-primary;
    font-size: 10px;
    font-weight: 600;
    line-height: 1;
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-left: auto;
    flex-shrink: 0;
  }

  &__menu-btn {
    display: none;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border: 1px solid color-mix(in srgb, $nk-color-neutral-300 65%, transparent);
    border-radius: $nk-radius-md;
    background: transparent;
    color: $nk-color-neutral-700;
    cursor: pointer;

    &:hover {
      background: $nk-color-neutral-100;
    }
  }

  &__dropdown {
    position: absolute;
    top: calc(100% + 8px);
    left: 0;
    min-width: 220px;
    padding: 6px;
    border: 1px solid color-mix(in srgb, $nk-color-neutral-300 55%, transparent);
    border-radius: $nk-radius-lg;
    background: color-mix(in srgb, $nk-color-neutral-0 94%, transparent);
    backdrop-filter: blur($nk-blur-lg);
    -webkit-backdrop-filter: blur($nk-blur-lg);
    box-shadow: $nk-shadow-lg;
    z-index: $nk-z-dropdown;
  }

  &__dropdown-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    width: 100%;
    padding: 8px 10px;
    border: none;
    border-radius: $nk-radius-md;
    background: transparent;
    color: $nk-color-neutral-700;
    font-family: inherit;
    text-align: left;
    cursor: pointer;
    transition: background 0.14s ease, color 0.14s ease;

    &:hover:not(:disabled) {
      background: color-mix(in srgb, $nk-color-primary-500 8%, transparent);
      color: $nk-color-neutral-900;
    }

    &--active {
      background: color-mix(in srgb, $nk-color-primary-500 11%, transparent);
      color: $nk-color-primary-600;
    }

    &--disabled,
    &:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
  }

  &__dropdown-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    flex-shrink: 0;
    border-radius: $nk-radius-sm;
    background: color-mix(in srgb, $nk-color-neutral-100 80%, transparent);
    color: $nk-color-neutral-500;
  }

  &__dropdown-item--active &__dropdown-icon {
    background: color-mix(in srgb, $nk-color-primary-500 16%, transparent);
    color: $nk-color-primary-600;
  }

  &__dropdown-text {
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-width: 0;
  }

  &__dropdown-label {
    font-size: $nk-font-size-sm;
    font-weight: $nk-font-weight-medium;
    white-space: nowrap;
  }

  &__dropdown-desc {
    font-size: $nk-font-size-xs;
    color: $nk-color-neutral-500;
    line-height: 1.45;
    overflow-wrap: anywhere;
  }

  &__mobile {
    display: none;
    padding: 8px 10px 12px;
    border-top: 1px solid color-mix(in srgb, $nk-color-neutral-200 75%, transparent);
  }

  &__mobile-group + &__mobile-group {
    margin-top: 2px;
  }

  &__mobile-link {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    height: 40px;
    padding: 0 10px;
    border: none;
    border-radius: $nk-radius-md;
    background: transparent;
    color: $nk-color-neutral-700;
    font-family: inherit;
    font-size: $nk-font-size-base;
    text-align: left;
    cursor: pointer;

    &:hover:not(:disabled) {
      background: $nk-color-neutral-100;
    }

    &--active {
      background: color-mix(in srgb, $nk-color-primary-500 11%, transparent);
      color: $nk-color-primary-600;
      font-weight: $nk-font-weight-medium;
    }

  }

  &__mobile-label {
    flex: 1;
    min-width: 0;
  }

  &__mobile-children {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 2px 0 4px 18px;
    padding-left: 12px;
    border-left: 1px solid color-mix(in srgb, $nk-color-neutral-200 80%, transparent);
  }

  &__mobile-child {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 34px;
    padding: 0 8px;
    border: none;
    border-radius: $nk-radius-sm;
    background: transparent;
    color: $nk-color-neutral-600;
    font-family: inherit;
    font-size: $nk-font-size-sm;
    text-align: left;
    cursor: pointer;

    &--active {
      color: $nk-color-primary-600;
      background: color-mix(in srgb, $nk-color-primary-500 8%, transparent);
      font-weight: $nk-font-weight-medium;
    }
  }

  @media (max-width: 820px) {
    &__nav {
      display: none;
    }

    &__menu-btn {
      display: inline-flex;
    }

    &--mobile-open &__mobile {
      display: block;
    }

    &__inner {
      min-height: 54px;
      padding: 0 12px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &__link,
    &__chevron,
    &__dropdown-item {
      transition: none;
    }
  }
}

.nk-navbar-drop-enter-active,
.nk-navbar-drop-leave-active {
  transition: opacity 0.16s ease, transform 0.16s ease;
}

.nk-navbar-drop-enter-from,
.nk-navbar-drop-leave-to {
  opacity: 0;
  transform: translateY(-4px) scale(0.98);
}

.nk-navbar-mobile-enter-active,
.nk-navbar-mobile-leave-active {
  transition: opacity 0.18s ease;
}

.nk-navbar-mobile-enter-from,
.nk-navbar-mobile-leave-to {
  opacity: 0;
}
</style>
