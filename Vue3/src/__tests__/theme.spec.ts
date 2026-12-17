import { beforeEach, describe, expect, it } from 'vitest'
import {
  applyThemeConfig,
  defaultThemeConfig,
  isDefaultThemeConfig,
  normalizeHex,
  resetThemeConfig,
  useTheme,
} from '../composables/useTheme'

const { setTheme, themeConfig } = useTheme()
const root = document.documentElement
const cssVar = (name: string) => root.style.getPropertyValue(name).trim()

beforeEach(() => {
  resetThemeConfig()
  setTheme('light')
  localStorage.clear()
  root.removeAttribute('style')
})

describe('useTheme utilities', () => {
  it('normalizes hex colors', () => {
    expect(normalizeHex('#abc')).toBe('#aabbcc')
    expect(normalizeHex('ABC')).toBe('#aabbcc')
    expect(normalizeHex('#112233')).toBe('#112233')
    expect(normalizeHex('red')).toBeNull()
    expect(normalizeHex('')).toBeNull()
  })

  it('clears managed variables when reset to default', () => {
    expect(isDefaultThemeConfig()).toBe(true)
    resetThemeConfig()
    expect(cssVar('--nk-fill-primary')).toBe('')
    expect(cssVar('--nk-color-primary-500')).toBe('')
  })

  it('derives solid fill tokens separately from accent colors in dark mode', () => {
    setTheme('dark')
    useTheme().updateThemeConfig({ primary: '#2563EB' })

    // Accent is lightened for readability on dark surfaces, fill is darkened for solid areas
    expect(cssVar('--nk-color-primary-500')).not.toBe('#2563EB')
    expect(cssVar('--nk-fill-primary')).toBe('#1b47a9')
    expect(cssVar('--nk-color-on-primary')).toBe('#ffffff')
    expect(cssVar('--nk-color-primary-500-rgb')).toBe('81, 130, 239')
  })

  it('keeps light mode solid fills wired to the primary scale and picks readable text', () => {
    useTheme().updateThemeConfig({ primary: '#facc15' })
    expect(cssVar('--nk-color-primary-500')).toBe('#facc15')
    expect(cssVar('--nk-fill-primary')).toBe('var(--nk-color-primary-500)')
    expect(cssVar('--nk-color-on-primary')).toBe('#121212')
  })

  it('handles gradient fills and picks text with worst-case contrast', () => {
    useTheme().updateThemeConfig({
      primary: '#facc15',
      primaryGradient: true,
      primaryGradientEnd: '#fde047',
      primaryGradientAngle: 120,
    })
    expect(cssVar('--nk-fill-primary')).toBe('linear-gradient(120deg, #facc15, #fde047)')
    expect(cssVar('--nk-color-on-primary')).toBe('#121212')

    useTheme().updateThemeConfig({
      accent: '#db2777',
      accentGradient: true,
      accentGradientEnd: '#7c3aed',
      accentGradientAngle: 120,
    })
    expect(cssVar('--nk-fill-accent')).toBe('linear-gradient(120deg, #db2777, #7c3aed)')
    expect(cssVar('--nk-color-on-accent')).toBe('#ffffff')
  })

  it('derives semantic accent, fill and foreground colors in dark mode', () => {
    setTheme('dark')
    useTheme().updateThemeConfig({ success: '#22c55e' })
    expect(cssVar('--nk-color-success')).toBe('#41cd75')
    expect(cssVar('--nk-fill-success')).toBe('#188a42')
    expect(cssVar('--nk-color-on-success')).toBe('#ffffff')
    expect(cssVar('--nk-color-success-rgb')).toBe('65, 205, 117')
  })

  it('applies geometry and effect tokens and resets them', () => {
    useTheme().updateThemeConfig({ radiusScale: 2, blur: 16, shadow: 0 })
    expect(cssVar('--nk-radius-sm')).toBe('8px')
    expect(cssVar('--nk-radius-xl')).toBe('32px')
    expect(cssVar('--nk-blur-md')).toBe('16px')
    expect(cssVar('--nk-blur-lg')).toBe('32px')
    expect(cssVar('--nk-shadow-sm')).toBe('none')
    expect(cssVar('--nk-shadow-xl')).toBe('none')

    resetThemeConfig()
    expect(isDefaultThemeConfig()).toBe(true)
    expect(cssVar('--nk-radius-sm')).toBe('')
    expect(themeConfig.primary).toBe(defaultThemeConfig.primary)
  })

  it('persists custom theme config and removes it on reset', () => {
    useTheme().updateThemeConfig({ primary: '#123456' })
    expect(JSON.parse(localStorage.getItem('nkui-theme-config') || '{}').primary).toBe('#123456')
    resetThemeConfig()
    expect(localStorage.getItem('nkui-theme-config')).toBeNull()
    applyThemeConfig()
  })
})
