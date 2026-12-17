<template>
  <aside
    class="nk-sidebar"
    :class="{ 'nk-sidebar--collapsed': isCollapsed }"
    :style="{ width: isCollapsed ? collapsedWidth : width }"
  >
    <div class="nk-sidebar__head">
      <slot name="header" :collapsed="isCollapsed">
        <div class="nk-sidebar__brand">
          <span class="nk-sidebar__brand-mark">
            <img v-if="logo" :src="logo" alt="" />
            <nk-icon v-else :name="icon || 'layers'" size="md" />
          </span>
          <span v-if="!isCollapsed" class="nk-sidebar__brand-text">{{ title }}</span>
        </div>
      </slot>
      <button
        v-if="collapsible"
        type="button"
        class="nk-sidebar__collapse"
        :aria-label="isCollapsed ? '展开侧边栏' : '收起侧边栏'"
        :title="isCollapsed ? '展开侧边栏' : '收起侧边栏'"
        @click="toggleCollapsed"
      >
        <nk-icon class="nk-sidebar__collapse-icon" name="arrow-left" size="xs" />
      </button>
    </div>

    <nav class="nk-sidebar__nav" aria-label="侧边导航">
      <div v-for="group in grouped" :key="group.name || '__default'" class="nk-sidebar__group">
        <div v-if="group.name && !isCollapsed" class="nk-sidebar__group-title">{{ group.name }}</div>
        <div class="nk-sidebar__group-items">
          <div v-for="item in group.items" :key="item.key" class="nk-sidebar__entry">
            <div class="nk-sidebar__row">
              <button
                type="button"
                class="nk-sidebar__item"
                :class="{
                  'nk-sidebar__item--active': isActive(item.key),
                  'nk-sidebar__item--disabled': item.disabled,
                }"
                :disabled="item.disabled"
                :title="isCollapsed ? item.label : undefined"
                :aria-current="isActive(item.key) ? 'page' : undefined"
                @click="onItemClick(item)"
              >
                <span class="nk-sidebar__item-icon">
                  <nk-icon v-if="item.icon" :name="item.icon" size="md" />
                  <span v-else class="nk-sidebar__item-dot" />
                </span>
                <span v-if="!isCollapsed" class="nk-sidebar__item-label">{{ item.label }}</span>
                <span v-if="!isCollapsed && item.badge !== undefined && item.badge !== null" class="nk-sidebar__badge">
                  {{ item.badge }}
                </span>
              </button>
              <button
                v-if="item.children?.length && !isCollapsed"
                type="button"
                class="nk-sidebar__expand"
                :class="{ 'nk-sidebar__expand--open': isExpanded(item.key) }"
                :aria-label="`展开 ${item.label}`"
                :aria-expanded="isExpanded(item.key)"
                @click="toggleExpand(item.key)"
              >
                <nk-icon class="nk-sidebar__expand-icon" name="arrow-left" size="xs" />
              </button>
            </div>

            <div
              v-if="item.children?.length && !isCollapsed && isExpanded(item.key)"
              class="nk-sidebar__children"
            >
              <button
                v-for="child in item.children"
                :key="child.key"
                type="button"
                class="nk-sidebar__child"
                :class="{
                  'nk-sidebar__child--active': isActive(child.key),
                  'nk-sidebar__child--disabled': child.disabled,
                }"
                :disabled="child.disabled"
                :aria-current="isActive(child.key) ? 'page' : undefined"
                @click="selectItem(child)"
              >
                <span class="nk-sidebar__child-dot" />
                <span class="nk-sidebar__child-label">{{ child.label }}</span>
                <span v-if="child.badge !== undefined && child.badge !== null" class="nk-sidebar__badge nk-sidebar__badge--sm">
                  {{ child.badge }}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <div v-if="$slots.footer" class="nk-sidebar__footer">
      <slot name="footer" :collapsed="isCollapsed" />
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import NkIcon from './Icon.vue'

defineOptions({ name: 'NkSidebar' })

export interface SidebarItem {
  key: string | number
  label: string
  icon?: string
  badge?: string | number
  group?: string
  disabled?: boolean
  children?: SidebarItem[]
}

const props = withDefaults(defineProps<{
  items?: SidebarItem[]
  modelValue?: string | number
  title?: string
  icon?: string
  logo?: string
  width?: string
  collapsedWidth?: string
  collapsed?: boolean
  collapsible?: boolean
  defaultExpandedKeys?: (string | number)[]
}>(), {
  items: () => [],
  title: 'NKUI',
  icon: 'layers',
  width: '240px',
  collapsedWidth: '64px',
  collapsed: false,
  collapsible: true,
  defaultExpandedKeys: () => [],
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  'update:collapsed': [value: boolean]
  select: [item: SidebarItem]
  toggle: [item: SidebarItem]
}>()

const internalValue = ref<string | number | undefined>(props.modelValue)
const isCollapsed = ref(props.collapsed)
const expandedKeys = ref<Set<string | number>>(new Set(props.defaultExpandedKeys))

watch(() => props.modelValue, (value) => { internalValue.value = value })
watch(() => props.collapsed, (value) => { isCollapsed.value = value })

// 自动展开当前激活项所在的父级分组
watch(
  () => props.items,
  (items) => {
    const parent = items.find((item) =>
      item.children?.some((child) => child.key === internalValue.value),
    )
    if (parent) expandedKeys.value.add(parent.key)
  },
  { immediate: true, deep: true },
)

const grouped = computed(() => {
  const result: { name: string; items: SidebarItem[] }[] = []
  for (const item of props.items) {
    const name = item.group || ''
    let group = result.find((entry) => entry.name === name)
    if (!group) {
      group = { name, items: [] }
      result.push(group)
    }
    group.items.push(item)
  }
  return result
})

function isActive(key: string | number) {
  return internalValue.value === key
}

function isExpanded(key: string | number) {
  return expandedKeys.value.has(key)
}

function toggleExpand(key: string | number) {
  const next = new Set(expandedKeys.value)
  if (next.has(key)) next.delete(key)
  else next.add(key)
  expandedKeys.value = next
}

function selectItem(item: SidebarItem) {
  if (item.disabled) return
  internalValue.value = item.key
  emit('update:modelValue', item.key)
  emit('select', item)
}

function onItemClick(item: SidebarItem) {
  if (item.disabled) return
  if (item.children?.length) {
    toggleExpand(item.key)
    emit('toggle', item)
  }
  selectItem(item)
}

function toggleCollapsed() {
  isCollapsed.value = !isCollapsed.value
  emit('update:collapsed', isCollapsed.value)
}
</script>

<style lang="scss" scoped>
.nk-sidebar {
  display: flex;
  flex-direction: column;
  min-height: 320px;
  height: 100%;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-200 88%, transparent);
  border-radius: $nk-radius-xl;
  background: color-mix(in srgb, $nk-color-neutral-0 92%, transparent);
  backdrop-filter: blur($nk-blur-md);
  -webkit-backdrop-filter: blur($nk-blur-md);
  box-shadow: $nk-shadow-sm;
  transition: width 0.24s cubic-bezier(0.25, 0.1, 0.25, 1);

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    height: 56px;
    padding: 0 12px 0 14px;
    border-bottom: 1px solid color-mix(in srgb, $nk-color-neutral-200 75%, transparent);
    flex-shrink: 0;
  }

  &__brand {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  &__brand-mark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    flex-shrink: 0;
    border-radius: $nk-radius-md;
    background: $nk-fill-primary;
    color: $nk-color-on-primary;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }

  &__brand-text {
    font-size: $nk-font-size-base;
    font-weight: $nk-font-weight-bold;
    color: $nk-color-neutral-900;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__collapse {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    flex-shrink: 0;
    border: none;
    border-radius: $nk-radius-md;
    background: transparent;
    color: $nk-color-neutral-500;
    cursor: pointer;
    transition: background 0.16s ease, color 0.16s ease, transform 0.2s ease;

    &:hover {
      background: $nk-color-neutral-100;
      color: $nk-color-neutral-900;
    }

    &:focus-visible {
      outline: 2px solid $nk-color-primary-500;
      outline-offset: 1px;
    }
  }

  &--collapsed &__head {
    justify-content: center;
    padding: 0 8px;
    flex-direction: column;
    height: auto;
    padding-top: 12px;
    padding-bottom: 10px;
    gap: 6px;
  }

  &__collapse-icon {
    transition: transform 0.2s ease;
  }

  &--collapsed &__collapse-icon {
    transform: rotate(180deg);
  }

  &__nav {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 10px 10px 14px;
    scrollbar-width: thin;
    scrollbar-color: var(--nk-scrollbar-thumb) var(--nk-scrollbar-track);
  }

  &__group + &__group {
    margin-top: 12px;
  }

  &__group-title {
    padding: 4px 8px 6px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: $nk-color-neutral-400;
  }

  &__group-items {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  &__entry {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  &__row {
    display: flex;
    align-items: center;
    gap: 2px;
  }

  &__item {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 1;
    min-width: 0;
    height: 38px;
    padding: 0 10px;
    border: 1px solid transparent;
    border-radius: $nk-radius-md;
    background: transparent;
    color: $nk-color-neutral-600;
    font-family: inherit;
    font-size: $nk-font-size-sm;
    font-weight: $nk-font-weight-medium;
    text-align: left;
    cursor: pointer;
    transition: background 0.16s ease, color 0.16s ease, border-color 0.16s ease;

    &:hover:not(:disabled) {
      background: color-mix(in srgb, $nk-color-neutral-100 80%, transparent);
      color: $nk-color-neutral-900;
    }

    &:focus-visible {
      outline: 2px solid $nk-color-primary-500;
      outline-offset: -2px;
    }

    &--active {
      background: color-mix(in srgb, $nk-color-primary-500 11%, transparent);
      border-color: color-mix(in srgb, $nk-color-primary-500 20%, transparent);
      color: $nk-color-primary-600;

      &::before {
        content: '';
        position: absolute;
        left: -1px;
        top: 8px;
        bottom: 8px;
        width: 3px;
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

  &__item-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
  }

  &__item-dot {
    width: 6px;
    height: 6px;
    border-radius: $nk-radius-full;
    background: currentColor;
    opacity: 0.55;
  }

  &__item-label {
    flex: 1;
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 20px;
    height: 18px;
    padding: 0 6px;
    border-radius: $nk-radius-full;
    background: color-mix(in srgb, $nk-color-primary-500 14%, transparent);
    color: $nk-color-primary-600;
    font-size: 10px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;

    &--sm {
      height: 16px;
      min-width: 18px;
      padding: 0 5px;
      font-size: 10px;
    }
  }

  &__item--active &__badge {
    background: color-mix(in srgb, $nk-color-primary-500 22%, transparent);
  }

  &__expand {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 30px;
    flex-shrink: 0;
    border: none;
    border-radius: $nk-radius-sm;
    background: transparent;
    color: $nk-color-neutral-400;
    cursor: pointer;
    transition: transform 0.2s ease, background 0.16s ease, color 0.16s ease;

    &:hover {
      background: $nk-color-neutral-100;
      color: $nk-color-neutral-700;
    }
  }

  &__expand-icon {
    transform: rotate(180deg);
    transition: transform 0.2s ease;
  }

  &__expand--open &__expand-icon {
    transform: rotate(270deg);
  }

  &__children {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-left: 18px;
    padding-left: 12px;
    border-left: 1px solid color-mix(in srgb, $nk-color-neutral-200 80%, transparent);
  }

  &__child {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    height: 32px;
    padding: 0 8px;
    border: none;
    border-radius: $nk-radius-sm;
    background: transparent;
    color: $nk-color-neutral-500;
    font-family: inherit;
    font-size: $nk-font-size-sm;
    text-align: left;
    cursor: pointer;
    transition: background 0.16s ease, color 0.16s ease;

    &:hover:not(:disabled) {
      background: color-mix(in srgb, $nk-color-neutral-100 80%, transparent);
      color: $nk-color-neutral-900;
    }

    &--active {
      color: $nk-color-primary-600;
      font-weight: $nk-font-weight-medium;
      background: color-mix(in srgb, $nk-color-primary-500 8%, transparent);
    }

    &--disabled,
    &:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    &:focus-visible {
      outline: 2px solid $nk-color-primary-500;
      outline-offset: -2px;
    }
  }

  &__child-dot {
    width: 5px;
    height: 5px;
    border-radius: $nk-radius-full;
    background: currentColor;
    opacity: 0.55;
    flex-shrink: 0;
  }

  &__child-label {
    flex: 1;
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__footer {
    padding: 10px;
    border-top: 1px solid color-mix(in srgb, $nk-color-neutral-200 75%, transparent);
    flex-shrink: 0;
  }

  &--collapsed &__nav {
    padding: 10px 8px 14px;
  }

  &--collapsed &__item {
    justify-content: center;
    padding: 0;
  }

  &--collapsed &__badge {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    &,
    &__item,
    &__expand nk-icon {
      transition: none;
    }
  }
}
</style>
