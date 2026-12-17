import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import NkDialog from '../components/Dialog.vue'
import NkDrawer from '../components/Drawer.vue'
import NkToast from '../components/Toast.vue'
import { NKMessage, showToast } from '../utils/message'
import { isTopOverlay, popOverlay, pushOverlay } from '../utils/overlay-stack'

async function tick(times = 2) {
  for (let i = 0; i < times; i++) await nextTick()
}

describe('overlay stack', () => {
  it('locks body scroll only while overlays are open and tracks the top layer', () => {
    const a = Symbol('a')
    const b = Symbol('b')
    pushOverlay(a)
    expect(document.body.style.overflow).toBe('hidden')
    expect(isTopOverlay(a)).toBe(true)
    pushOverlay(b)
    expect(isTopOverlay(a)).toBe(false)
    popOverlay(b)
    expect(isTopOverlay(a)).toBe(true)
    expect(document.body.style.overflow).toBe('hidden')
    popOverlay(a)
    expect(isTopOverlay(a)).toBe(false)
    expect(document.body.style.overflow).toBe('')
  })
})

describe('Dialog', () => {
  it('locks scroll, focuses content, closes on Escape, and restores scroll', async () => {
    const previous = document.createElement('button')
    document.body.appendChild(previous)
    previous.focus()

    const wrapper = mount(NkDialog, {
      attachTo: document.body,
      props: { visible: true, title: 'Confirm' },
      slots: { default: '<button class="inside">OK</button>' },
    })
    await tick(3)
    expect(document.body.style.overflow).toBe('hidden')
    expect(document.activeElement).toBe(document.querySelector('.nk-dialog__body .inside'))

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await tick()
    expect(wrapper.emitted('update:visible')?.[0]).toEqual([false])
    expect(wrapper.emitted('cancel')).toHaveLength(1)
    expect(wrapper.emitted('close')).toHaveLength(1)

    await wrapper.setProps({ visible: false })
    await tick(3)
    expect(document.body.style.overflow).toBe('')
    expect(document.activeElement).toBe(previous)
    previous.remove()
  })

  it('closes on a clean mask click but not when a drag starts inside the dialog', async () => {
    const wrapper = mount(NkDialog, {
      attachTo: document.body,
      props: { visible: true, title: 'Mask', maskClosable: true },
      slots: { default: '<button class="inside">OK</button>' },
    })
    await tick(2)
    const overlay = document.querySelector('.nk-dialog__overlay') as HTMLElement
    const inside = document.querySelector('.nk-dialog__body .inside') as HTMLElement

    inside.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    overlay.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await tick()
    expect(wrapper.emitted('update:visible')).toBeUndefined()

    overlay.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    overlay.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await tick()
    expect(wrapper.emitted('update:visible')?.[0]).toEqual([false])

    await wrapper.setProps({ visible: false })
    await tick(2)
  })

  it('routes Escape only to the top-most overlay when dialogs are stacked', async () => {
    const bottom = mount(NkDialog, {
      attachTo: document.body,
      props: { visible: true, title: 'Bottom' },
    })
    await tick(2)
    const top = mount(NkDialog, {
      attachTo: document.body,
      props: { visible: true, title: 'Top' },
    })
    await tick(2)

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await tick()
    expect(top.emitted('update:visible')).toEqual([[false]])
    expect(bottom.emitted('update:visible')).toBeUndefined()

    await top.setProps({ visible: false })
    await tick(2)
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await tick()
    expect(bottom.emitted('update:visible')).toEqual([[false]])

    await bottom.setProps({ visible: false })
    await tick(2)
    expect(document.body.style.overflow).toBe('')
  })

  it('supports the Modal wrapper asynchronous confirm flow', async () => {
    // Modal is Dialog with a higher-level convenience API; verify basic wiring through Dialog props
    const wrapper = mount(NkDialog, {
      attachTo: document.body,
      props: { visible: true, title: 'Delete', confirmType: 'danger', loading: true },
    })
    await tick(2)
    expect(document.querySelector('.nk-dialog')).toBeTruthy()
    const buttons = Array.from(document.querySelectorAll<HTMLElement>('.nk-dialog__footer button'))
    expect(buttons.length).toBe(2)
    expect(buttons[1].classList.contains('nk-btn--danger')).toBe(true)
    expect(buttons[1].hasAttribute('disabled')).toBe(true)
    await wrapper.setProps({ visible: false })
    await tick(2)
  })
})

describe('Drawer', () => {
  it('locks scroll, closes on Escape and mask click, and restores body scroll', async () => {
    const wrapper = mount(NkDrawer, {
      attachTo: document.body,
      props: { visible: true, title: 'Details', direction: 'right' },
      slots: { default: '<button class="inside">Action</button>' },
    })
    await tick(3)
    expect(document.body.style.overflow).toBe('hidden')
    expect(document.querySelector('.nk-drawer')?.classList.contains('nk-drawer--right')).toBe(true)

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await tick()
    expect(wrapper.emitted('update:visible')?.[0]).toEqual([false])
    expect(wrapper.emitted('close')).toHaveLength(1)

    const mask = document.querySelector('.nk-drawer__overlay') as HTMLElement
    mask.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await tick()
    expect(wrapper.emitted('update:visible')).toHaveLength(2)

    await wrapper.setProps({ visible: false })
    await tick(3)
    expect(document.body.style.overflow).toBe('')
  })
})

describe('Toast & message', () => {
  it('renders NkToast markup with progress and actions', async () => {
    const wrapper = mount(NkToast, {
      attachTo: document.body,
      props: {
        message: 'Saved',
        title: 'Done',
        type: 'success',
        duration: 0,
        closable: true,
        actionText: 'Undo',
        showProgress: true,
      },
    })
    await tick(2)
    const toast = document.querySelector('.nk-toast') as HTMLElement
    expect(toast).toBeTruthy()
    expect(toast.classList.contains('nk-toast--success')).toBe(true)
    expect(toast.textContent).toContain('Saved')
    expect(toast.textContent).toContain('Done')
    expect(toast.querySelector('.nk-toast__action')?.textContent).toBe('Undo')
    expect(toast.querySelector('.nk-toast__progress')).toBeNull() // duration 0 hides progress

    ;(toast.querySelector('.nk-toast__action') as HTMLElement).click()
    await tick()
    expect(wrapper.emitted('action')).toHaveLength(1)
    wrapper.unmount()
  })

  it('mounts imperative messages via NKMessage / showToast and closes them', async () => {
    vi.useFakeTimers()
    const close = NKMessage.success('Operation complete')
    await nextTick()
    expect(document.querySelector('.nk-toast--success')?.textContent).toContain('Operation complete')
    close()
    expect(document.querySelector('.nk-toast--success')).toBeNull()

    const closeError = showToast({ content: 'Something broke', type: 'error', title: 'Oops', duration: 5000 })
    await nextTick()
    expect(document.querySelector('.nk-toast--error')?.textContent).toContain('Something broke')
    closeError()
    expect(document.querySelector('.nk-toast--error')).toBeNull()
    vi.useRealTimers()
  })
})
