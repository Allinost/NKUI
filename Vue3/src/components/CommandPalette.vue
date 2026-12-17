<template>
  <Teleport to="body">
    <Transition name="nk-command-fade">
      <div
        v-if="open"
        class="nk-command__overlay"
        @mousedown.self="onOverlayMouseDown"
        @click.self="onOverlayClick"
      >
        <div
          ref="dialogRef"
          class="nk-command"
          role="dialog"
          aria-modal="true"
          aria-label="命令面板"
          tabindex="-1"
          @keydown="onDialogKeydown"
        >
          <div class="nk-command__search">
            <nk-icon name="search" size="md" class="nk-command__search-icon" />
            <input
              ref="inputRef"
              v-model="query"
              class="nk-command__input"
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-autocomplete="list"
              :aria-controls="listId"
              :aria-activedescendant="activeEntry ? optionId(activeEntry.key) : undefined"
              :placeholder="placeholder"
              autocomplete="off"
              spellcheck="false"
              @keydown="onInputKeydown"
            />
            <kbd class="nk-command__kbd nk-command__esc">ESC</kbd>
          </div>

          <div :id="listId" class="nk-command__body" role="listbox" aria-label="命令列表">
            <template v-if="filtered.length">
              <div v-for="group in grouped" :key="group.name" class="nk-command__group">
                <div class="nk-command__group-title">{{ group.name }}</div>
                <button
                  v-for="entry in group.entries"
                  :id="optionId(entry.key)"
                  :key="entry.key"
                  type="button"
                  class="nk-command__item"
                  :class="{
                    'nk-command__item--active': entry.key === activeKey,
                    'nk-command__item--disabled': entry.item.disabled,
                  }"
                  role="option"
                  :aria-selected="entry.key === activeKey"
                  :aria-disabled="entry.item.disabled || undefined"
                  :disabled="entry.item.disabled"
                  @mouseenter="setActiveByKey(entry.key)"
                  @click="choose(entry)"
                >
                  <span class="nk-command__item-icon">
                    <nk-icon v-if="entry.item.icon" :name="entry.item.icon" size="sm" />
                  </span>
                  <span class="nk-command__item-text">
                    <span class="nk-command__item-label">{{ entry.item.label }}</span>
                    <span v-if="entry.item.description" class="nk-command__item-desc">{{ entry.item.description }}</span>
                  </span>
                  <kbd v-if="entry.item.shortcut" class="nk-command__kbd">{{ entry.item.shortcut }}</kbd>
                </button>
              </div>
            </template>
            <div v-else class="nk-command__empty">
              <span class="nk-command__empty-icon">
                <nk-icon name="search" size="lg" />
              </span>
              <span>{{ emptyText }}</span>
              <span v-if="query" class="nk-command__empty-query">“{{ query }}”</span>
            </div>
          </div>

          <div class="nk-command__footer">
            <span class="nk-command__hint"><kbd class="nk-command__kbd">↑</kbd><kbd class="nk-command__kbd">↓</kbd> 选择</span>
            <span class="nk-command__hint"><kbd class="nk-command__kbd">↵</kbd> 打开</span>
            <span class="nk-command__hint"><kbd class="nk-command__kbd">esc</kbd> 关闭</span>
            <span v-if="shortcutEnabled" class="nk-command__hint nk-command__hint--shortcut">
              全局快捷键 <kbd class="nk-command__kbd">⌘ K</kbd>
            </span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import NkIcon from './Icon.vue'
import { isTopOverlay, popOverlay, pushOverlay } from '../utils/overlay-stack'

defineOptions({ name: 'NkCommandPalette' })

type CommandItem = {
  id?: string | number
  label: string
  description?: string
  group?: string
  icon?: string
  keywords?: string[]
  shortcut?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<{
  modelValue?: boolean
  items?: CommandItem[]
  placeholder?: string
  emptyText?: string
  closeOnSelect?: boolean
  shortcutEnabled?: boolean
}>(), {
  modelValue: false,
  items: () => [],
  placeholder: '输入关键词搜索命令...',
  emptyText: '没有找到匹配的命令',
  closeOnSelect: true,
  shortcutEnabled: true,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  select: [item: CommandItem]
  search: [query: string]
}>()

let uid = 0
const instance = getCurrentInstance()
const baseId = `nk-command-${instance ? instance.uid : ++uid}`
const listId = `${baseId}-list`
const optionId = (key: string) => `${baseId}-option-${key.replace(/[^a-zA-Z0-9_-]/g, '-')}`

const open = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:modelValue', value),
})

const dialogRef = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)
const query = ref('')
const activeIndex = ref(0)
const overlayId = Symbol('nk-command-palette')
const maskPressed = ref(false)
let previousFocus: HTMLElement | null = null

const normalized = computed(() =>
  props.items.map((item, index) => ({
    item,
    key: String(item.id ?? `item-${index}`),
  })),
)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return normalized.value
  return normalized.value.filter(({ item }) => {
    const haystack = [item.label, item.description, item.group, ...(item.keywords || [])]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
})

const grouped = computed(() => {
  const map = new Map<string, typeof filtered.value>()
  for (const entry of filtered.value) {
    const groupName = entry.item.group || '通用'
    if (!map.has(groupName)) map.set(groupName, [])
    map.get(groupName)!.push(entry)
  }
  return Array.from(map.entries()).map(([name, entries]) => ({ name, entries }))
})

function firstEnabledIndex(list = filtered.value): number {
  const index = list.findIndex((entry) => !entry.item.disabled)
  return index >= 0 ? index : 0
}

const activeEntry = computed(() => filtered.value[activeIndex.value] || null)
const activeKey = computed(() => activeEntry.value?.key ?? '')

function setActiveByKey(key: string) {
  const index = filtered.value.findIndex((entry) => entry.key === key)
  if (index < 0) return
  if (filtered.value[index].item.disabled) return
  activeIndex.value = index
}

function moveActive(step: 1 | -1) {
  const list = filtered.value
  if (!list.length) return
  let next = activeIndex.value
  for (let i = 0; i < list.length; i++) {
    next = (next + step + list.length) % list.length
    if (!list[next].item.disabled) {
      activeIndex.value = next
      return
    }
  }
}

function jumpActive(toEnd: boolean) {
  const list = filtered.value
  if (!list.length) return
  if (toEnd) {
    for (let i = list.length - 1; i >= 0; i--) {
      if (!list[i].item.disabled) {
        activeIndex.value = i
        return
      }
    }
  } else {
    activeIndex.value = firstEnabledIndex(list)
  }
}

function scrollActiveIntoView() {
  nextTick(() => {
    const entry = activeEntry.value
    if (!entry) return
    document.getElementById(optionId(entry.key))?.scrollIntoView({ block: 'nearest' })
  })
}

function choose(entry: { item: CommandItem; key: string }) {
  if (entry.item.disabled) return
  emit('select', entry.item)
  if (props.closeOnSelect) open.value = false
}

function onInputKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    moveActive(1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    moveActive(-1)
  } else if (event.key === 'Home') {
    event.preventDefault()
    jumpActive(false)
  } else if (event.key === 'End') {
    event.preventDefault()
    jumpActive(true)
  } else if (event.key === 'Enter') {
    event.preventDefault()
    if (activeEntry.value) choose(activeEntry.value)
  }
}

function focusableItems(): HTMLElement[] {
  const root = dialogRef.value
  if (!root) return []
  return Array.from(
    root.querySelectorAll<HTMLElement>(
      'input:not([disabled]), button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => el.offsetParent !== null)
}

function trapTab(event: KeyboardEvent) {
  const items = focusableItems()
  if (!items.length) {
    event.preventDefault()
    dialogRef.value?.focus()
    return
  }
  const first = items[0]
  const last = items[items.length - 1]
  const active = document.activeElement as HTMLElement | null
  if (!event.shiftKey && active === last) {
    event.preventDefault()
    first.focus()
  } else if (event.shiftKey && (active === first || !dialogRef.value?.contains(active))) {
    event.preventDefault()
    last.focus()
  }
}

function onDocumentKeydown(event: KeyboardEvent) {
  const isShortcut =
    props.shortcutEnabled &&
    (event.metaKey || event.ctrlKey) &&
    !event.altKey &&
    event.key.toLowerCase() === 'k'
  if (isShortcut) {
    event.preventDefault()
    open.value = !open.value
    return
  }
  if (!open.value) return
  if (!isTopOverlay(overlayId)) return
  if (event.key === 'Escape') {
    event.preventDefault()
    event.stopPropagation()
    open.value = false
    return
  }
  if (event.key === 'Tab') trapTab(event)
}

function onDialogKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    // handled by document capture listener
    event.stopPropagation()
  }
}

function onOverlayMouseDown() {
  maskPressed.value = true
}

function onOverlayClick() {
  if (maskPressed.value) open.value = false
  maskPressed.value = false
}

watch(query, (value) => {
  activeIndex.value = firstEnabledIndex()
  emit('search', value)
  scrollActiveIntoView()
})

watch(filtered, () => {
  if (activeIndex.value >= filtered.value.length) {
    activeIndex.value = firstEnabledIndex()
  }
})

watch(activeIndex, scrollActiveIntoView)

watch(open, async (value) => {
  if (value) {
    previousFocus = document.activeElement as HTMLElement | null
    pushOverlay(overlayId)
    query.value = ''
    activeIndex.value = firstEnabledIndex()
    await nextTick()
    inputRef.value?.focus({ preventScroll: true })
    inputRef.value?.select()
    scrollActiveIntoView()
  } else {
    popOverlay(overlayId)
    const target = previousFocus
    previousFocus = null
    if (target && document.contains(target)) target.focus({ preventScroll: true })
  }
})

onMounted(() => {
  document.addEventListener('keydown', onDocumentKeydown, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onDocumentKeydown, true)
  if (open.value) popOverlay(overlayId)
})

defineExpose({
  open: () => { open.value = true },
  close: () => { open.value = false },
})
</script>

<style lang="scss" scoped>
.nk-command__overlay {
  position: fixed;
  inset: 0;
  z-index: $nk-z-modal + 12;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 11vh 16px 16px;
  background: color-mix(in srgb, #0f172a 48%, transparent);
  backdrop-filter: blur($nk-blur-md) saturate(120%);
  -webkit-backdrop-filter: blur($nk-blur-md) saturate(120%);
}

.nk-command {
  width: min(640px, 100%);
  max-height: min(70vh, 560px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: $nk-color-neutral-0;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-300 60%, transparent);
  border-radius: $nk-radius-xl;
  box-shadow:
    0 32px 90px color-mix(in srgb, #0f172a 32%, transparent),
    0 8px 24px color-mix(in srgb, #0f172a 14%, transparent);
  outline: none;
}

.nk-command__search {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid color-mix(in srgb, $nk-color-neutral-200 80%, transparent);
  background: linear-gradient(180deg, color-mix(in srgb, $nk-color-primary-50 26%, $nk-color-neutral-0), $nk-color-neutral-0);
}

.nk-command__search-icon {
  color: $nk-color-neutral-400;
  flex-shrink: 0;
}

.nk-command__input {
  flex: 1;
  min-width: 0;
  height: 28px;
  border: none;
  outline: none;
  background: transparent;
  color: $nk-color-neutral-900;
  font-family: inherit;
  font-size: $nk-font-size-lg;
  line-height: 1.4;

  &::placeholder {
    color: $nk-color-neutral-400;
  }
}

.nk-command__body {
  flex: 1;
  min-height: 120px;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 8px;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, $nk-color-neutral-400 45%, transparent) transparent;

  &::-webkit-scrollbar { width: 6px; height: 6px; }
  &::-webkit-scrollbar-thumb {
    background: color-mix(in srgb, $nk-color-neutral-400 45%, transparent);
    border-radius: $nk-radius-full;
  }
}

.nk-command__group + .nk-command__group {
  margin-top: 6px;
}

.nk-command__group-title {
  padding: 8px 10px 5px;
  font-size: $nk-font-size-xs;
  font-weight: $nk-font-weight-semibold;
  color: $nk-color-neutral-400;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.nk-command__item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 9px 10px;
  border: 1px solid transparent;
  border-radius: $nk-radius-md;
  background: transparent;
  color: $nk-color-neutral-700;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;

  &--active,
  &:hover:not(:disabled) {
    background: color-mix(in srgb, $nk-color-primary-500 9%, $nk-color-neutral-0);
    border-color: color-mix(in srgb, $nk-color-primary-500 22%, transparent);
    color: $nk-color-neutral-900;
  }

  &--disabled,
  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid $nk-color-primary-400;
    outline-offset: -2px;
  }
}

.nk-command__item-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  border-radius: $nk-radius-md;
  background: color-mix(in srgb, $nk-color-neutral-100 80%, transparent);
  color: $nk-color-neutral-500;
  transition: background 0.14s ease, color 0.14s ease;
}

.nk-command__item--active .nk-command__item-icon,
.nk-command__item:hover:not(:disabled) .nk-command__item-icon {
  background: color-mix(in srgb, $nk-color-primary-500 16%, transparent);
  color: $nk-color-primary-600;
}

.nk-command__item-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.nk-command__item-label {
  font-size: $nk-font-size-base;
  font-weight: $nk-font-weight-medium;
  color: inherit;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nk-command__item-desc {
  font-size: $nk-font-size-xs;
  color: $nk-color-neutral-500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nk-command__kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-300 70%, transparent);
  border-radius: $nk-radius-sm;
  background: $nk-color-neutral-50;
  color: $nk-color-neutral-500;
  font-family: $nk-font-family-mono;
  font-size: 10px;
  line-height: 1;
  white-space: nowrap;
}

.nk-command__esc {
  height: 22px;
  padding: 0 6px;
  letter-spacing: 0.02em;
}

.nk-command__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 40px 16px;
  color: $nk-color-neutral-500;
  font-size: $nk-font-size-sm;
  text-align: center;
}

.nk-command__empty-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  margin-bottom: 4px;
  border-radius: $nk-radius-full;
  background: $nk-color-neutral-100;
  color: $nk-color-neutral-400;
}

.nk-command__empty-query {
  color: $nk-color-neutral-400;
  font-size: $nk-font-size-xs;
  overflow-wrap: anywhere;
}

.nk-command__footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 14px;
  padding: 9px 14px;
  border-top: 1px solid color-mix(in srgb, $nk-color-neutral-200 80%, transparent);
  background: color-mix(in srgb, $nk-color-neutral-50 70%, $nk-color-neutral-0);
}

.nk-command__hint {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: $nk-font-size-xs;
  color: $nk-color-neutral-500;

  &--shortcut {
    margin-left: auto;
  }
}

.nk-command-fade-enter-active,
.nk-command-fade-leave-active {
  transition: opacity 0.18s ease;
}

.nk-command-fade-enter-active .nk-command,
.nk-command-fade-leave-active .nk-command {
  transition: transform 0.18s ease, opacity 0.18s ease;
}

.nk-command-fade-enter-from,
.nk-command-fade-leave-to {
  opacity: 0;

  .nk-command {
    transform: translateY(-8px) scale(0.98);
    opacity: 0;
  }
}

@media (max-width: 640px) {
  .nk-command__overlay {
    padding: 8vh 10px 10px;
  }

  .nk-command {
    max-height: 76vh;
    border-radius: 14px;
  }

  .nk-command__search {
    padding: 12px 12px;
  }

  .nk-command__input {
    font-size: $nk-font-size-base;
  }

  .nk-command__hint--shortcut {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nk-command-fade-enter-active,
  .nk-command-fade-leave-active,
  .nk-command__item,
  .nk-command__item-icon {
    transition: none;
  }
}
</style>
