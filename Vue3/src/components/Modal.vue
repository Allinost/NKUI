<template>
  <Dialog
    :visible="modelValue"
    :title="title"
    :width="width"
    :size="size"
    :closable="closable"
    :mask-closable="maskClosable"
    :close-on-esc="closeOnEsc"
    :confirm-text="confirmText"
    :cancel-text="showCancel ? cancelText : ''"
    :confirm-type="resolvedConfirmType"
    :loading="confirmLoading"
    @update:visible="onVisibleUpdate"
    @confirm="onConfirm"
    @cancel="onCancel"
    @close="emit('close')"
  >
    <template v-if="$slots.title" #title>
      <slot name="title" />
    </template>

    <div class="nk-modal__content" :class="[`nk-modal__content--${type}`]">
      <span v-if="iconName" class="nk-modal__icon" :class="[`nk-modal__icon--${type}`]">
        <nk-icon :name="iconName" size="lg" />
      </span>
      <div class="nk-modal__text">
        <slot>{{ content }}</slot>
      </div>
    </div>

    <template v-if="$slots.footer" #footer>
      <slot name="footer" />
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import NkIcon from './Icon.vue'
import Dialog from './Dialog.vue'

defineOptions({ name: 'NkModal' })

const props = withDefaults(defineProps<{
  modelValue?: boolean
  title?: string
  content?: string
  type?: 'default' | 'info' | 'success' | 'warning' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  width?: string | number
  closable?: boolean
  maskClosable?: boolean
  closeOnEsc?: boolean
  confirmText?: string
  cancelText?: string
  showCancel?: boolean
  closeOnConfirm?: boolean
  loading?: boolean
  /** 确认前钩子：返回 false 或 reject 时保持弹窗打开 */
  beforeConfirm?: () => boolean | void | Promise<boolean | void>
}>(), {
  modelValue: false,
  title: '确认操作',
  content: '',
  type: 'default',
  size: 'md',
  closable: true,
  maskClosable: true,
  closeOnEsc: true,
  confirmText: '确认',
  cancelText: '取消',
  showCancel: true,
  closeOnConfirm: true,
  loading: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: []
  cancel: []
  close: []
}>()

const internalLoading = ref(false)
const confirmLoading = computed(() => props.loading || internalLoading.value)

const iconName = computed(() => {
  const map: Record<string, string> = {
    info: 'info',
    success: 'success',
    warning: 'warning',
    danger: 'error',
  }
  return map[props.type] || ''
})

const resolvedConfirmType = computed<'primary' | 'success' | 'warning' | 'danger'>(() => {
  if (props.type === 'danger') return 'danger'
  if (props.type === 'warning') return 'warning'
  if (props.type === 'success') return 'success'
  return 'primary'
})

function onVisibleUpdate(value: boolean) {
  // 异步确认进行中时，禁止通过遮罩 / 关闭按钮 / 取消按钮关闭弹窗
  if (internalLoading.value && !value) return
  emit('update:modelValue', value)
}

async function onConfirm() {
  if (internalLoading.value) return
  if (props.beforeConfirm) {
    internalLoading.value = true
    try {
      const result = await props.beforeConfirm()
      if (result === false) return
    } catch {
      return
    } finally {
      internalLoading.value = false
    }
  }
  emit('confirm')
  if (props.closeOnConfirm) emit('update:modelValue', false)
}

function onCancel() {
  if (internalLoading.value) return
  emit('cancel')
}
</script>

<style lang="scss" scoped>
.nk-modal__content {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-width: 0;

  &--default {
    display: block;
  }
}

.nk-modal__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  border-radius: $nk-radius-full;
  background: color-mix(in srgb, $nk-color-primary-500 12%, transparent);
  color: $nk-color-primary-600;

  &--info {
    background: color-mix(in srgb, $nk-color-info 14%, transparent);
    color: $nk-color-info;
  }

  &--success {
    background: color-mix(in srgb, $nk-color-success 14%, transparent);
    color: $nk-color-success;
  }

  &--warning {
    background: color-mix(in srgb, $nk-color-warning 16%, transparent);
    color: $nk-color-warning;
  }

  &--danger {
    background: color-mix(in srgb, $nk-color-error 14%, transparent);
    color: $nk-color-error;
  }
}

.nk-modal__text {
  flex: 1;
  min-width: 0;
  line-height: 1.7;
  color: $nk-color-neutral-700;
  overflow-wrap: anywhere;

  :deep(p) {
    margin: 0 0 8px;

    &:last-child { margin-bottom: 0; }
  }
}
</style>
