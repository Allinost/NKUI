<template>
  <div
    class="nk-textarea"
    :class="[
      `nk-textarea--${size}`,
      { 'nk-textarea--disabled': disabled, 'nk-textarea--error': !!fieldError, 'nk-textarea--focused': isFocused }
    ]"
  >
    <label v-if="label" class="nk-textarea__label" :for="resolvedId">{{ label }}</label>
    <div class="nk-textarea__wrapper">
      <textarea
        :id="resolvedId"
        ref="textareaRef"
        class="nk-textarea__inner"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :maxlength="maxlength"
        :rows="rows"
        :name="name"
        :autocomplete="autocomplete"
        :aria-invalid="fieldError ? 'true' : undefined"
        :aria-describedby="fieldError ? `${resolvedId}-error` : undefined"
        @input="onInput"
        @focus="onFocus"
        @blur="onBlur"
      />
      <button
        v-if="clearable && modelValue && !disabled"
        type="button"
        class="nk-textarea__clear"
        aria-label="清空"
        @click="onClear"
      >
        <nk-icon name="close" size="xs" />
      </button>
    </div>
    <p v-if="error" :id="`${resolvedId}-error`" class="nk-textarea__error" role="alert">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, inject, getCurrentInstance } from 'vue'
import NkIcon from './Icon.vue'
import { NK_FORM_ITEM_KEY } from '../utils/form'

defineOptions({ name: 'NkTextarea' })

let textareaIdCounter = 0

const props = withDefaults(defineProps<{
  modelValue?: string
  size?: 'sm' | 'md' | 'lg'
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  clearable?: boolean
  error?: string
  label?: string
  maxlength?: number
  rows?: number
  name?: string
  autocomplete?: string
  id?: string
}>(), {
  modelValue: '',
  size: 'md',
  placeholder: '',
  disabled: false,
  readonly: false,
  clearable: false,
  rows: 3,
  name: '',
  autocomplete: '',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  clear: []
}>()

const isFocused = ref(false)
const textareaRef = ref<HTMLTextAreaElement>()
const textareaId = `nk-textarea-${getCurrentInstance() ? getCurrentInstance()!.uid : ++textareaIdCounter}`
const injectedItem = inject(NK_FORM_ITEM_KEY, null)
const resolvedId = computed(() => props.id || injectedItem?.id || textareaId)
const fieldError = computed(() => props.error || injectedItem?.error?.value || '')

function onInput(e: Event) {
  emit('update:modelValue', (e.target as HTMLTextAreaElement).value)
}

function onFocus(e: FocusEvent) {
  isFocused.value = true
  emit('focus', e)
}

function onBlur(e: FocusEvent) {
  isFocused.value = false
  emit('blur', e)
}

function onClear() {
  emit('update:modelValue', '')
  emit('clear')
  textareaRef.value?.focus()
}
</script>

<style lang="scss" scoped>
$sizes: (
  'sm': (font: $nk-font-size-sm, padding: 8px 10px, radius: $nk-radius-md),
  'md': (font: $nk-font-size-base, padding: 10px 12px, radius: $nk-radius-md),
  'lg': (font: $nk-font-size-lg, padding: 12px 16px, radius: $nk-radius-lg),
);

.nk-textarea {
  display: flex;
  flex-direction: column;
  gap: 4px;

  &__label {
    font-size: $nk-font-size-sm;
    color: $nk-color-neutral-700;
    font-weight: $nk-font-weight-medium;
    line-height: 1.4;
  }

  &__wrapper {
    display: flex;
    align-items: flex-start;
    border: 1px solid $nk-color-neutral-300;
    background: $nk-color-neutral-0;
    border-radius: $nk-radius-md;
    transition: border-color $nk-duration-fast $nk-easing-ease, box-shadow $nk-duration-fast $nk-easing-ease, background $nk-duration-fast;

    &:hover {
      border-color: $nk-color-neutral-400;
    }
  }

  &--focused &__wrapper {
    border-color: $nk-color-primary-500;
    box-shadow: 0 0 0 3px color-mix(in srgb, $nk-color-primary-500 14%, transparent);
  }

  &--error &__wrapper {
    border-color: $nk-color-error;
    background: color-mix(in srgb, $nk-color-error 3%, $nk-color-neutral-0);

    &:hover { border-color: $nk-color-error; }
  }

  &--focused.nk-textarea--error &__wrapper {
    box-shadow: 0 0 0 3px color-mix(in srgb, $nk-color-error 14%, transparent);
  }

  &--disabled &__wrapper {
    background: $nk-color-neutral-100;
    border-color: $nk-color-neutral-200;
    cursor: not-allowed;
  }

  @each $size, $map in $sizes {
    &--#{$size} &__inner {
      font-size: map.get($map, font);
      padding: map.get($map, padding);
      border-radius: map.get($map, radius);
    }
  }

  &__inner {
    flex: 1;
    border: none;
    outline: none;
    background: transparent;
    font-family: inherit;
    color: $nk-color-neutral-900;
    min-width: 0;
    min-height: 60px;
    resize: vertical;
    line-height: $nk-line-height-normal;

    &::placeholder {
      color: $nk-color-neutral-400;
    }

    &:disabled {
      color: $nk-color-neutral-500;
      cursor: not-allowed;
    }
  }

  &__clear {
    display: flex;
    align-items: center;
    border: none;
    background: none;
    cursor: pointer;
    color: $nk-color-neutral-400;
    padding: 8px;
    flex-shrink: 0;

    &:hover { color: $nk-color-neutral-600; }
  }

  &__error {
    font-size: $nk-font-size-xs;
    color: $nk-color-error;
  }
}
</style>
