<template>
  <div
    class="nk-select"
    :class="[`nk-select--${size}`, { 'nk-select--disabled': disabled, 'nk-select--open': isOpen, 'nk-select--error': !!fieldError }]"
    ref="rootRef"
  >
    <label v-if="label" class="nk-select__label">{{ label }}</label>
    <div
      ref="triggerRef"
      :id="injectedItem?.id"
      class="nk-select__trigger"
      role="combobox"
      aria-haspopup="listbox"
      :aria-expanded="isOpen"
      :aria-controls="listboxId"
      :aria-invalid="fieldError ? 'true' : undefined"
      :aria-describedby="fieldError && injectedItem ? `${injectedItem.id}-error` : undefined"
      :tabindex="disabled ? -1 : filterable ? undefined : 0"
      @click="toggle"
      @keydown="onTriggerKeydown"
    >
      <input
        v-if="filterable"
        class="nk-select__search"
        :placeholder="displayText || placeholder"
        v-model="searchText"
        @input="onSearch"
        @click.stop="onSearchClick"
        @focus="onSearchFocus"
        :disabled="disabled"
      />
      <span v-else-if="multiple && selectedItems.length" class="nk-select__tags">
        <span v-for="item in selectedItems" :key="item.value" class="nk-select__tag">{{ item.label }}</span>
      </span>
      <span v-else class="nk-select__value" :class="{ 'nk-select__placeholder': !displayText }">
        {{ displayText || placeholder }}
      </span>
      <button
        v-if="clearable && hasValue && !disabled"
        type="button"
        class="nk-select__clear"
        aria-label="清空选择"
        @click.stop="clear"
      >
        <nk-icon name="close" size="xs" />
      </button>
      <span class="nk-select__arrow" :class="{ 'nk-select__arrow--open': isOpen }">
        <nk-icon name="arrow-left" size="xs" />
      </span>
    </div>
    <Teleport to="body">
      <Transition name="nk-select-dropdown">
        <div
          v-if="isOpen"
          ref="dropdownRef"
          :id="listboxId"
          class="nk-select__dropdown"
          :class="[`nk-select__dropdown--${size}`, { 'nk-select__dropdown--up': placement.up }]"
          :style="dropdownStyle"
          role="listbox"
          :aria-multiselectable="multiple || undefined"
        >
          <template v-if="loading">
            <div class="nk-select__empty nk-select__empty--loading">加载中...</div>
          </template>
          <template v-else>
            <div
              v-for="(opt, index) in filteredOptions"
              :key="opt.value"
              class="nk-select__option"
              :class="{
                'nk-select__option--selected': isSelected(opt.value),
                'nk-select__option--disabled': opt.disabled,
                'nk-select__option--active': index === activeIndex,
              }"
              role="option"
              :aria-selected="isSelected(opt.value)"
              :aria-disabled="opt.disabled || undefined"
              @click="select(opt)"
              @mouseenter="activeIndex = index"
            >
              <span>{{ opt.label }}</span>
              <nk-icon v-if="isSelected(opt.value)" name="check" size="sm" />
            </div>
            <div v-if="filteredOptions.length === 0" class="nk-select__empty">{{ emptyText }}</div>
          </template>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount, getCurrentInstance, inject } from 'vue'
import NkIcon from './Icon.vue'
import { NK_FORM_ITEM_KEY } from '../utils/form'

export interface SelectOption {
  label: string
  value: any
  disabled?: boolean
}

defineOptions({ name: 'NkSelect' })

const props = withDefaults(defineProps<{
  modelValue?: any
  options?: SelectOption[]
  multiple?: boolean
  filterable?: boolean
  clearable?: boolean
  placeholder?: string
  label?: string
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  error?: string
  emptyText?: string
}>(), {
  modelValue: undefined,
  options: () => [],
  multiple: false,
  filterable: false,
  clearable: false,
  placeholder: '请选择',
  label: '',
  disabled: false,
  size: 'md',
  loading: false,
  emptyText: '无匹配数据',
})

const emit = defineEmits<{
  'update:modelValue': [value: any]
  change: [value: any]
  'visible-change': [visible: boolean]
}>()

const isOpen = ref(false)
const searchText = ref('')
const rootRef = ref<HTMLElement>()
const triggerRef = ref<HTMLElement>()
const dropdownRef = ref<HTMLElement>()
const activeIndex = ref(-1)
const injectedItem = inject(NK_FORM_ITEM_KEY, null)
const fieldError = computed(() => props.error || injectedItem?.error?.value || '')

let uid = 0
const instance = getCurrentInstance()
const listboxId = `nk-select-listbox-${instance ? instance.uid : ++uid}`

const hasValue = computed(() => {
  if (props.multiple) return (props.modelValue || []).length > 0
  return props.modelValue !== undefined && props.modelValue !== null && props.modelValue !== ''
})

const selectedItems = computed<SelectOption[]>(() => {
  if (!props.multiple) return []
  const selected = Array.isArray(props.modelValue) ? props.modelValue : []
  return selected
    .map((value) => props.options.find((opt) => opt.value === value))
    .filter((opt): opt is SelectOption => !!opt)
})

const displayText = computed(() => {
  if (props.multiple) {
    if (selectedItems.value.length === 0) return ''
    return selectedItems.value.map((opt) => opt.label).join(', ')
  }
  return props.options.find(o => o.value === props.modelValue)?.label || ''
})

const filteredOptions = computed(() => {
  if (!searchText.value) return props.options
  const q = searchText.value.toLowerCase()
  return props.options.filter(o => o.label.toLowerCase().includes(q))
})

const dropdownMaxHeight = 256
const viewportPadding = 8
const dropdownGap = 6
const tick = ref(0)

function recompute() {
  if (isOpen.value) tick.value++
}

// 下拉面板 Teleport 到 body 并使用 fixed 定位，避免被弹窗/抽屉的
// overflow:auto 裁切，同时始终落在视口内（空间不足时向上展开）。
const placement = computed(() => {
  if (!isOpen.value || !triggerRef.value) {
    return { up: false, maxHeight: dropdownMaxHeight, left: viewportPadding, width: 0, top: 0, bottom: 0 }
  }
  void tick.value
  const rect = triggerRef.value.getBoundingClientRect()
  const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0)
  const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0)
  const spaceBelow = vh - rect.bottom - dropdownGap - viewportPadding
  const spaceAbove = rect.top - dropdownGap - viewportPadding
  const up = spaceBelow < dropdownMaxHeight && spaceAbove > spaceBelow
  const available = Math.max(0, up ? spaceAbove : spaceBelow)
  const maxHeight = Math.max(48, Math.min(dropdownMaxHeight, available))
  const width = Math.min(Math.max(rect.width, 0), Math.max(0, vw - viewportPadding * 2))
  const left = Math.min(
    Math.max(rect.left, viewportPadding),
    Math.max(viewportPadding, vw - width - viewportPadding),
  )
  return {
    up,
    maxHeight,
    left,
    width,
    top: rect.bottom + dropdownGap,
    bottom: Math.max(viewportPadding, vh - rect.top + dropdownGap),
  }
})

const dropdownStyle = computed(() => {
  if (!isOpen.value) return {}
  const p = placement.value
  const style: Record<string, string> = {
    left: `${p.left}px`,
    width: `${p.width}px`,
    maxHeight: `${p.maxHeight}px`,
  }
  if (p.up) style.bottom = `${p.bottom}px`
  else style.top = `${p.top}px`
  return style
})

function onDocumentKeydown(event: KeyboardEvent) {
  if (!isOpen.value || event.key !== 'Escape') return
  event.preventDefault()
  event.stopPropagation()
  close()
}

watch(isOpen, (v) => {
  if (v) {
    document.addEventListener('keydown', onDocumentKeydown)
    nextTick(() => {
      recompute()
      moveActiveToSelected()
    })
  } else {
    document.removeEventListener('keydown', onDocumentKeydown)
  }
})

watch(filteredOptions, () => {
  if (activeIndex.value >= filteredOptions.value.length) {
    activeIndex.value = filteredOptions.value.length - 1
  }
})

onMounted(() => {
  window.addEventListener('resize', recompute)
  window.addEventListener('scroll', recompute, true)
  // pointerdown 同时覆盖鼠标、触屏与触控笔。
  document.addEventListener('pointerdown', onDocumentPointerDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', recompute)
  window.removeEventListener('scroll', recompute, true)
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  document.removeEventListener('keydown', onDocumentKeydown)
})

function onDocumentPointerDown(event: PointerEvent) {
  if (!isOpen.value) return
  const target = event.target as Node | null
  if (!target) return
  if (rootRef.value?.contains(target) || dropdownRef.value?.contains(target)) return
  close()
}

function open() {
  if (props.disabled || isOpen.value) return
  isOpen.value = true
  emit('visible-change', true)
  moveActiveToSelected()
}

function close() {
  if (!isOpen.value) return
  isOpen.value = false
  emit('visible-change', false)
  searchText.value = ''
  activeIndex.value = -1
}

function toggle() {
  if (props.disabled) return
  if (isOpen.value) close()
  else open()
}

function moveActiveToSelected() {
  const options = filteredOptions.value
  if (!options.length) {
    activeIndex.value = -1
    return
  }
  const selected = options.findIndex((opt) => isSelected(opt.value))
  activeIndex.value = selected >= 0 ? selected : options.findIndex((opt) => !opt.disabled)
}

function isSelected(value: any) {
  if (props.multiple) return (props.modelValue || []).includes(value)
  return props.modelValue === value
}

function select(opt: SelectOption) {
  if (opt.disabled) return
  if (props.multiple) {
    const current = [...(props.modelValue || [])]
    const idx = current.indexOf(opt.value)
    if (idx >= 0) current.splice(idx, 1)
    else current.push(opt.value)
    emit('update:modelValue', current)
    emit('change', current)
  } else {
    emit('update:modelValue', opt.value)
    emit('change', opt.value)
    close()
  }
}

function clear() {
  const empty = props.multiple
    ? []
    : props.options.some((opt) => opt.value === '')
      ? ''
      : null
  emit('update:modelValue', empty)
  emit('change', empty)
  activeIndex.value = -1
}

function onSearch() {
  activeIndex.value = filteredOptions.value.length ? 0 : -1
}

function onSearchClick() {
  if (!isOpen.value) open()
}

function onSearchFocus() {
  if (!props.disabled && !isOpen.value) open()
}

function scrollActiveIntoView() {
  nextTick(() => {
    const root = dropdownRef.value
    if (!root || activeIndex.value < 0) return
    const options = root.querySelectorAll<HTMLElement>('.nk-select__option')
    options[activeIndex.value]?.scrollIntoView({ block: 'nearest' })
  })
}

function onTriggerKeydown(event: KeyboardEvent) {
  if (props.disabled) return
  const key = event.key
  if (key === 'Escape') {
    if (!isOpen.value) return
    event.stopPropagation()
    close()
    return
  }
  if (key === 'ArrowDown' || key === 'ArrowUp') {
    event.preventDefault()
    if (!isOpen.value) {
      open()
      return
    }
    const total = filteredOptions.value.length
    if (!total) return
    const step = key === 'ArrowDown' ? 1 : -1
    let next = activeIndex.value + step
    if (next < 0) next = total - 1
    if (next >= total) next = 0
    activeIndex.value = next
    scrollActiveIntoView()
    return
  }
  if (key === 'Enter' || key === ' ') {
    // 过滤输入框内的空格用于输入关键词，不拦截。
    if (key === ' ' && props.filterable) return
    event.preventDefault()
    if (!isOpen.value) {
      open()
      return
    }
    const opt = filteredOptions.value[activeIndex.value]
    if (opt) select(opt)
  }
}

watch(() => props.disabled, (v) => {
  if (v) close()
})
</script>

<style lang="scss" scoped>
$sizes: (
  'sm': (height: 30px, font: $nk-font-size-sm, padding: 0 10px, radius: $nk-radius-md),
  'md': (height: 38px, font: $nk-font-size-base, padding: 0 12px, radius: $nk-radius-md),
  'lg': (height: 46px, font: $nk-font-size-lg, padding: 0 16px, radius: $nk-radius-lg),
);

.nk-select {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;

  &__label {
    font-size: $nk-font-size-sm;
    color: $nk-color-neutral-700;
    font-weight: $nk-font-weight-medium;
    line-height: 1.4;
  }

  &--disabled { opacity: $nk-opacity-disabled; pointer-events: none; }

  @each $size, $map in $sizes {
    &--#{$size} &__trigger {
      height: map.get($map, height);
      font-size: map.get($map, font);
      padding: map.get($map, padding);
      border-radius: map.get($map, radius);
    }
  }

  &__trigger {
    display: flex;
    align-items: center;
    border: 1px solid $nk-color-neutral-300;
    background: $nk-color-neutral-0;
    cursor: pointer;
    gap: $nk-spacing-sm;
    transition: border-color $nk-duration-fast, box-shadow $nk-duration-fast, background $nk-duration-fast;

    &:hover { border-color: $nk-color-neutral-400; }

    &:focus-visible {
      outline: none;
      border-color: $nk-color-primary-500;
      box-shadow: 0 0 0 3px color-mix(in srgb, $nk-color-primary-500 14%, transparent);
    }
  }

  &--open &__trigger {
    border-color: $nk-color-primary-500;
    box-shadow: 0 0 0 3px color-mix(in srgb, $nk-color-primary-500 14%, transparent);
  }

  &--error &__trigger {
    border-color: $nk-color-error;
  }

  &__value { flex: 1; min-width: 0; color: $nk-color-neutral-900; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  &__placeholder { color: $nk-color-neutral-400; }

  &__tags {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 4px;
    overflow: hidden;
    flex-wrap: nowrap;
  }

  &__tag {
    display: inline-flex;
    align-items: center;
    max-width: 100%;
    padding: 1px 6px;
    border-radius: $nk-radius-sm;
    background: color-mix(in srgb, $nk-color-primary-500 12%, transparent);
    color: $nk-color-primary-600;
    font-size: $nk-font-size-xs;
    line-height: 1.5;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    flex-shrink: 0;
  }

  &__clear {
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: none;
    padding: 2px;
    border-radius: 50%;
    cursor: pointer;
    color: $nk-color-neutral-400;
    transition: all $nk-duration-fast;
    flex-shrink: 0;

    &:hover {
      background: $nk-color-neutral-100;
      color: $nk-color-neutral-600;
    }

    &:focus-visible {
      outline: 2px solid $nk-color-primary-400;
      outline-offset: 1px;
    }
  }

  &__search {
    flex: 1;
    border: none;
    outline: none;
    background: none;
    font-family: inherit;
    font-size: inherit;
    color: $nk-color-neutral-900;
    min-width: 0;

    &::placeholder { color: $nk-color-neutral-400; }
  }

  &__arrow {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    color: $nk-color-neutral-400;
    transition: transform $nk-duration-fast;
    font-size: 10px;
    transform: rotate(-90deg);

    &--open { transform: rotate(90deg); }
  }

  &__dropdown {
    position: fixed;
    box-sizing: border-box;
    background: $nk-color-neutral-0;
    border: 1px solid color-mix(in srgb, $nk-color-neutral-300 60%, transparent);
    border-radius: $nk-radius-lg;
    box-shadow:
      0 18px 48px color-mix(in srgb, #0f172a 18%, transparent),
      0 4px 12px color-mix(in srgb, #0f172a 8%, transparent);
    max-height: 256px;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 6px;
    z-index: $nk-z-popover;
    scrollbar-width: thin;
    scrollbar-color: color-mix(in srgb, $nk-color-neutral-400 45%, transparent) transparent;

    &::-webkit-scrollbar { width: 6px; height: 6px; }
    &::-webkit-scrollbar-track { background: transparent; }
    &::-webkit-scrollbar-thumb {
      background: color-mix(in srgb, $nk-color-neutral-400 45%, transparent);
      border-radius: $nk-radius-full;
    }
  }

  &__option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 10px;
    font-size: $nk-font-size-sm;
    cursor: pointer;
    border-radius: $nk-radius-md;
    transition: background $nk-duration-fast, color $nk-duration-fast;
    gap: $nk-spacing-sm;

    > span { min-width: 0; overflow-wrap: anywhere; }

    &:hover { background: $nk-color-neutral-100; }
    &--active { background: $nk-color-neutral-100; }
    &--selected {
      color: $nk-color-primary-600;
      font-weight: $nk-font-weight-medium;
      background: color-mix(in srgb, $nk-color-primary-500 10%, transparent);
    }
    &--disabled { opacity: $nk-opacity-disabled; cursor: not-allowed; }
  }

  &__empty {
    padding: $nk-spacing-lg;
    text-align: center;
    color: $nk-color-neutral-400;
    font-size: $nk-font-size-sm;
  }
}

.nk-select__dropdown--sm .nk-select__option { font-size: $nk-font-size-sm; padding: 7px 10px; }
.nk-select__dropdown--md .nk-select__option { font-size: $nk-font-size-base; padding: 9px 10px; }
.nk-select__dropdown--lg .nk-select__option { font-size: $nk-font-size-lg; padding: 10px 12px; }

.nk-select-dropdown-enter-active,
.nk-select-dropdown-leave-active { transition: opacity 0.16s ease, transform 0.16s ease; }
.nk-select-dropdown-enter-from,
.nk-select-dropdown-leave-to { opacity: 0; transform: translateY(-6px) scale(0.98); }
.nk-select__dropdown--up.nk-select-dropdown-enter-from,
.nk-select__dropdown--up.nk-select-dropdown-leave-to { transform: translateY(6px) scale(0.98); }
</style>
