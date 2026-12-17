<template>
  <form
    ref="formRef"
    class="nk-form"
    :class="`nk-form--${labelPosition}`"
    novalidate
    @submit.prevent="onSubmit"
  >
    <slot />
  </form>
</template>

<script setup lang="ts">
import { nextTick, provide, reactive, ref, onMounted } from 'vue'
import { NK_FORM_KEY, getByPath, runRules, type FormRules } from '../utils/form'

defineOptions({ name: 'NkForm' })

const props = withDefaults(defineProps<{
  model: Record<string, any>
  rules?: FormRules
  labelWidth?: string
  labelPosition?: 'top' | 'left'
  scrollToError?: boolean
}>(), {
  rules: () => ({}),
  labelWidth: '96px',
  labelPosition: 'top',
  scrollToError: true,
})

const emit = defineEmits<{
  submit: [model: Record<string, any>]
  validate: [prop: string, valid: boolean]
}>()

const formRef = ref<HTMLFormElement | null>(null)
const errors = reactive<Record<string, string>>({})
let initialSnapshot: Record<string, any> = {}

function snapshot(): Record<string, any> {
  return JSON.parse(JSON.stringify(props.model))
}

async function validateField(prop: string): Promise<boolean> {
  const rules = props.rules[prop]
  const list = rules ? (Array.isArray(rules) ? rules : [rules]) : []
  const message = await runRules(getByPath(props.model, prop), list, props.model)
  errors[prop] = message
  emit('validate', prop, !message)
  return !message
}

async function validate(): Promise<boolean> {
  const results = await Promise.all(Object.keys(props.rules).map((prop) => validateField(prop)))
  return results.every(Boolean)
}

function clearValidate(prop?: string) {
  if (prop) {
    delete errors[prop]
    return
  }
  Object.keys(errors).forEach((key) => delete errors[key])
}

function resetFields() {
  Object.keys(props.model).forEach((key) => delete props.model[key])
  Object.assign(props.model, JSON.parse(JSON.stringify(initialSnapshot)))
  clearValidate()
}

async function onSubmit() {
  const valid = await validate()
  if (valid) {
    emit('submit', props.model)
    return
  }
  if (!props.scrollToError) return
  await nextTick()
  const root = formRef.value
  const firstError = root?.querySelector<HTMLElement>('.nk-form-item--error')
  if (!firstError) return
  firstError.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  const target = firstError.querySelector<HTMLElement>(
    'input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [role="combobox"], button:not([disabled])',
  )
  target?.focus({ preventScroll: true })
}

provide(NK_FORM_KEY, reactive({
  get model() { return props.model },
  get rules() { return props.rules },
  get labelWidth() { return props.labelWidth },
  get labelPosition() { return props.labelPosition },
  errors,
  validateField,
}))

onMounted(() => {
  initialSnapshot = snapshot()
})

defineExpose({ validate, validateField, clearValidate, resetFields })
</script>

<style lang="scss" scoped>
.nk-form {
  display: flex;
  flex-direction: column;
  gap: $nk-spacing-md;
}
</style>
