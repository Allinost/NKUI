import { describe, expect, it, vi } from 'vitest'
import * as publicApi from '../index'
import NkUI, { install, NkButton, NkModal, NkToast, NkTable } from '../index'
import { addIcon, getIcon, hasIcon, listIcons, removeIcon } from '../utils/icon-registry'

const COMPONENT_EXPORTS = [
  'NkButton', 'NkInput', 'NkTextarea', 'NkIcon', 'NkTag', 'NkBadge', 'NkLoading',
  'NkSwitch', 'NkCheckbox', 'NkRadio', 'NkDivider', 'NkSpace', 'NkAvatar', 'NkCard',
  'NkEmpty', 'NkSkeleton', 'NkDialog', 'NkDrawer', 'NkSelect', 'NkTooltip',
  'NkPopover', 'NkTabs', 'NkBreadcrumb', 'NkPagination', 'NkRow', 'NkCol', 'NkProgress',
  'NkProfileCard', 'NkLogin', 'NkRegister', 'NkProfile', 'NkList', 'NkListItem',
  'NkTopNav', 'NkBottomTab', 'NkCalendar', 'NkFileUpload', 'NkImageUpload',
  'NkVideoPlayer', 'NkImageGallery', 'NkWeather', 'NkImageCarousel', 'NkPdfViewer',
  'NkMarkdownViewer', 'NkMusicPlayer', 'NkProductCard', 'NkProductList', 'NkTodoTask',
  'NkTodoTaskList', 'NkTable', 'NkForm', 'NkFormItem', 'NkPageHeader', 'NkToolbar',
  'NkStatisticCard', 'NkSteps', 'NkTimeline', 'NkCommandPalette', 'NkThemeCustomizer',
  'NkSidebar', 'NkNavbar', 'NkModal', 'NkToast',
]

describe('public API', () => {
  it('exports all 63 components from the package root', () => {
    expect(COMPONENT_EXPORTS).toHaveLength(63)
    for (const name of COMPONENT_EXPORTS) {
      expect((publicApi as Record<string, unknown>)[name], `missing export ${name}`).toBeTruthy()
    }
    expect(NkButton).toBeTruthy()
    expect(NkTable).toBeTruthy()
  })

  it('exposes plugin install and helper utilities', () => {
    expect(typeof install).toBe('function')
    expect(NkUI.install).toBe(install)
    expect(typeof publicApi.NKMessage.success).toBe('function')
    expect(typeof publicApi.showToast).toBe('function')
    expect(typeof publicApi.addIcon).toBe('function')
    expect(typeof publicApi.useTheme).toBe('function')
  })

  it('registers every component through app.use / install', () => {
    const app = { component: vi.fn() }
    install(app as any)
    const registered = app.component.mock.calls.map(([name]) => name)
    expect(registered).toHaveLength(63)
    expect(new Set(registered).size).toBe(63)
    expect(registered).toEqual(expect.arrayContaining(['NkButton', 'NkModal', 'NkToast', 'NkThemeCustomizer']))

    const app2 = { component: vi.fn() }
    NkUI.install(app2 as any)
    expect(app2.component).toHaveBeenCalledTimes(63)
    expect(NkModal.name).toBe('NkModal')
    expect(NkToast.name).toBe('NkToast')
  })
})

describe('icon registry', () => {
  it('ships built-in icons and supports custom registration', () => {
    expect(hasIcon('search')).toBe(true)
    expect(getIcon('search')).toContain('<svg')
    expect(listIcons()).toEqual(expect.arrayContaining(['home', 'close', 'check', 'sun', 'moon']))

    addIcon('custom-test-icon', '<svg viewBox="0 0 16 16"></svg>')
    expect(hasIcon('custom-test-icon')).toBe(true)
    expect(getIcon('custom-test-icon')).toContain('<svg')
    expect(listIcons()).toContain('custom-test-icon')
    expect(removeIcon('custom-test-icon')).toBe(true)
    expect(hasIcon('custom-test-icon')).toBe(false)
    expect(removeIcon('custom-test-icon')).toBe(false)
  })
})
