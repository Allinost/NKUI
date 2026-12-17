import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent, nextTick, reactive } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import NkButton from '../components/Button.vue'
import NkInput from '../components/Input.vue'
import NkSwitch from '../components/Switch.vue'
import NkCheckbox from '../components/Checkbox.vue'
import NkRadio from '../components/Radio.vue'
import NkForm from '../components/Form.vue'
import NkFormItem from '../components/FormItem.vue'
import NkSelect from '../components/Select.vue'

describe('Button', () => {
  it('renders variants and blocks clicks while loading', async () => {
    const wrapper = mount(NkButton, {
      props: { type: 'danger', variant: 'outline', size: 'sm', block: true, round: true },
      slots: { default: 'Save' },
    })
    expect(wrapper.classes()).toEqual(expect.arrayContaining([
      'nk-btn', 'nk-btn--danger', 'nk-btn--outline', 'nk-btn--sm', 'nk-btn--block', 'nk-btn--round',
    ]))
    expect(wrapper.text()).toBe('Save')

    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)

    await wrapper.setProps({ loading: true })
    expect(wrapper.find('.nk-btn__spinner').exists()).toBe(true)
    expect(wrapper.attributes('disabled')).toBeDefined()
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })
})

describe('Input', () => {
  it('supports v-model and clearable', async () => {
    const wrapper = mount(NkInput, {
      props: { modelValue: 'hello', clearable: true },
      attrs: { 'onUpdate:modelValue': (value: string) => wrapper.setProps({ modelValue: value }) },
    })
    const input = wrapper.find('input')
    expect((input.element as HTMLInputElement).value).toBe('hello')

    await input.setValue('world')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['world'])
    expect(wrapper.props('modelValue')).toBe('world')

    await wrapper.find('.nk-input__clear').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([''])
    expect(wrapper.emitted('clear')).toHaveLength(1)
  })

  it('shows error text and disables the native input', async () => {
    const wrapper = mount(NkInput, { props: { error: 'Required', disabled: true } })
    expect(wrapper.find('.nk-input__error').text()).toBe('Required')
    expect(wrapper.find('input').attributes('disabled')).toBeDefined()
    expect(wrapper.find('input').attributes('aria-invalid')).toBe('true')
  })
})

describe('selection controls', () => {
  it('Switch emits boolean updates and exposes checked state', async () => {
    const wrapper = mount(NkSwitch, {
      props: { modelValue: false },
      attrs: { 'onUpdate:modelValue': (value: boolean) => wrapper.setProps({ modelValue: value }) },
    })
    expect(wrapper.classes()).not.toContain('nk-switch--checked')
    await wrapper.find('input').setValue(true)
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([true])
    expect(wrapper.classes()).toContain('nk-switch--checked')
  })

  it('Checkbox emits both update and change events', async () => {
    const wrapper = mount(NkCheckbox, { props: { modelValue: false } })
    await wrapper.find('input').setValue(true)
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true])
    expect(wrapper.emitted('change')?.[0]).toEqual([true])
    await wrapper.setProps({ modelValue: true })
    expect(wrapper.classes()).toContain('nk-checkbox--checked')
  })

  it('Radio selects an option and marks the checked item', async () => {
    const wrapper = mount(NkRadio, { props: { modelValue: 'a', value: 'b' } })
    await wrapper.find('input').setValue(true)
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b'])
    await wrapper.setProps({ modelValue: 'b' })
    expect(wrapper.classes()).toContain('nk-radio--checked')
  })
})

describe('Form', () => {
  it('validates on submit, shows errors and submits when valid', async () => {
    const Host = defineComponent({
      components: { NkForm, NkFormItem, NkInput },
      setup() {
        const model = reactive({ name: '' })
        const rules = { name: [{ required: true, message: 'Name is required' }] }
        return { model, rules }
      },
      template: `
        <NkForm :model="model" :rules="rules" :scroll-to-error="false" @submit="$emit('submitted', $event)">
          <NkFormItem prop="name" label="Name">
            <NkInput v-model="model.name" />
          </NkFormItem>
        </NkForm>
      `,
    })
    const wrapper = mount(Host)
    await wrapper.find('form').trigger('submit')
    await flushPromises()
    expect(wrapper.find('.nk-form-item__error').text()).toBe('Name is required')
    expect(wrapper.emitted('submitted')).toBeUndefined()

    await wrapper.find('input').setValue('Ada')
    await wrapper.find('form').trigger('submit')
    await flushPromises()
    expect(wrapper.find('.nk-form-item__error').exists()).toBe(false)
    expect(wrapper.emitted('submitted')?.[0]?.[0]).toEqual({ name: 'Ada' })
  })
})

describe('Select', () => {
  it('opens the listbox, selects an option and clears it', async () => {
    const wrapper = mount(NkSelect, {
      attachTo: document.body,
      props: {
        modelValue: '',
        clearable: true,
        options: [
          { label: 'Option A', value: 'a' },
          { label: 'Option B', value: 'b' },
          { label: 'Disabled', value: 'c', disabled: true },
        ],
      },
      attrs: { 'onUpdate:modelValue': (value: string | null) => wrapper.setProps({ modelValue: value ?? '' }) },
    })

    await wrapper.find('.nk-select__trigger').trigger('click')
    await nextTick()
    expect(wrapper.emitted('visible-change')?.[0]).toEqual([true])
    const options = Array.from(document.body.querySelectorAll<HTMLElement>('.nk-select__option'))
    expect(options).toHaveLength(3)

    options[1].click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['b'])
    expect(wrapper.find('.nk-select__value').text()).toBe('Option B')
    expect(document.body.querySelector('.nk-select__dropdown')).toBeNull()

    await wrapper.find('.nk-select__clear').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([null])
  })
})
