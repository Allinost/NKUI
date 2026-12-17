import { reactive, ref } from 'vue'

export type Theme = 'light' | 'dark'

export interface ThemeConfig {
  /** 主要色（纯色） */
  primary: string
  primaryGradient: boolean
  primaryGradientEnd: string
  primaryGradientAngle: number
  /** 次要色 / 强调色 */
  accent: string
  accentGradient: boolean
  accentGradientEnd: string
  accentGradientAngle: number
  /** 语义色 */
  success: string
  warning: string
  danger: string
  info: string
  /** 圆角缩放倍率：默认 1，0 为直角 */
  radiusScale: number
  /** 高斯模糊强度（对应 --nk-blur-md，单位 px） */
  blur: number
  /** 阴影强度倍率：默认 1，0 为无阴影 */
  shadow: number
}

export const defaultThemeConfig: ThemeConfig = {
  primary: '#2196F3',
  primaryGradient: false,
  primaryGradientEnd: '#701E5F',
  primaryGradientAngle: 135,
  accent: '#701E5F',
  accentGradient: false,
  accentGradientEnd: '#8B2B7A',
  accentGradientAngle: 135,
  success: '#4CAF50',
  warning: '#FF9800',
  danger: '#F44336',
  info: '#2196F3',
  radiusScale: 1,
  blur: 8,
  shadow: 1,
}

const THEME_STORAGE_KEY = 'nkui-theme'
const CONFIG_STORAGE_KEY = 'nkui-theme-config'

const theme = ref<Theme>('light')
const themeConfig = reactive<ThemeConfig>({ ...defaultThemeConfig })

const PRIMARY_SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const

const MANAGED_VARS = [
  ...PRIMARY_SHADES.map((shade) => `--nk-color-primary-${shade}`),
  '--nk-color-primary-500-rgb',
  '--nk-color-primary-600-rgb',
  '--nk-color-on-primary',
  '--nk-fill-primary',
  '--nk-fill-success',
  '--nk-fill-warning',
  '--nk-fill-danger',
  '--nk-fill-info',
  '--nk-fill-neutral',
  '--nk-color-accent',
  '--nk-color-accent-light',
  '--nk-color-accent-dark',
  '--nk-color-accent-gradient',
  '--nk-color-on-accent',
  '--nk-fill-accent',
  '--nk-color-success',
  '--nk-color-success-rgb',
  '--nk-color-on-success',
  '--nk-color-warning',
  '--nk-color-warning-rgb',
  '--nk-color-on-warning',
  '--nk-color-error',
  '--nk-color-error-rgb',
  '--nk-color-on-error',
  '--nk-color-info',
  '--nk-color-info-rgb',
  '--nk-color-on-info',
  '--nk-radius-sm',
  '--nk-radius-md',
  '--nk-radius-lg',
  '--nk-radius-xl',
  '--nk-blur-sm',
  '--nk-blur-md',
  '--nk-blur-lg',
  '--nk-shadow-sm',
  '--nk-shadow-md',
  '--nk-shadow-lg',
  '--nk-shadow-xl',
]

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function normalizeHex(input: string): string | null {
  if (typeof input !== 'string') return null
  let value = input.trim().toLowerCase()
  if (!value.startsWith('#')) value = `#${value}`
  if (/^#[0-9a-f]{3}$/.test(value)) {
    value = `#${value[1]}${value[1]}${value[2]}${value[2]}${value[3]}${value[3]}`
  }
  return /^#[0-9a-f]{6}$/.test(value) ? value : null
}

function hexToRgb(hex: string): [number, number, number] {
  const value = normalizeHex(hex) || '#000000'
  return [
    parseInt(value.slice(1, 3), 16),
    parseInt(value.slice(3, 5), 16),
    parseInt(value.slice(5, 7), 16),
  ]
}

function rgbToHex(r: number, g: number, b: number): string {
  const channel = (v: number) =>
    Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')
  return `#${channel(r)}${channel(g)}${channel(b)}`
}

/** 将 colorB 按 weight（0~1）混入 colorA */
function mixHex(colorA: string, colorB: string, weight: number): string {
  const a = hexToRgb(colorA)
  const b = hexToRgb(colorB)
  const t = clamp(weight, 0, 1)
  return rgbToHex(
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  )
}

function rgbTuple(hex: string): string {
  return hexToRgb(hex).join(', ')
}

function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const c = channel / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrastRatio(colorA: string, colorB: string): number {
  const a = luminance(colorA)
  const b = luminance(colorB)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

function pickOnColor(hex: string, _isDark = false): string {
  // Pick whichever foreground has stronger WCAG contrast against the fill
  return contrastRatio(hex, '#ffffff') >= contrastRatio(hex, '#121212') ? '#ffffff' : '#121212'
}

function pickOnGradient(start: string, end: string): string {
  // Pick the foreground with the better worst-case contrast across both stops
  const score = (fg: string) => Math.min(contrastRatio(start, fg), contrastRatio(end, fg))
  return score('#ffffff') >= score('#121212') ? '#ffffff' : '#121212'
}

function buildPrimaryPalette(base: string, isDark: boolean): Record<number, string> {
  const white = '#ffffff'
  const black = '#000000'
  if (isDark) {
    const p500 = mixHex(base, white, 0.2)
    return {
      50: mixHex(base, '#121212', 0.78),
      100: mixHex(base, '#121212', 0.64),
      200: mixHex(base, '#121212', 0.5),
      300: mixHex(base, '#121212', 0.32),
      400: base,
      500: p500,
      600: mixHex(base, white, 0.32),
      700: mixHex(base, white, 0.48),
      800: mixHex(base, white, 0.64),
      900: mixHex(base, white, 0.8),
    }
  }
  return {
    50: mixHex(base, white, 0.88),
    100: mixHex(base, white, 0.72),
    200: mixHex(base, white, 0.55),
    300: mixHex(base, white, 0.36),
    400: mixHex(base, white, 0.16),
    500: base,
    600: mixHex(base, black, 0.12),
    700: mixHex(base, black, 0.24),
    800: mixHex(base, black, 0.36),
    900: mixHex(base, black, 0.48),
  }
}

function buildShadow(isDark: boolean, scale: number) {
  if (scale <= 0) {
    return {
      sm: 'none',
      md: 'none',
      lg: 'none',
      xl: 'none',
    }
  }
  const a = (base: number) => clamp(base * scale, 0, 1).toFixed(3)
  if (isDark) {
    return {
      sm: `0 1px 3px rgba(0,0,0,${a(0.4)}), 0 1px 2px rgba(0,0,0,${a(0.6)})`,
      md: `0 4px 8px rgba(0,0,0,${a(0.5)}), 0 2px 4px rgba(0,0,0,${a(0.4)})`,
      lg: `0 10px 20px rgba(0,0,0,${a(0.6)}), 0 4px 8px rgba(0,0,0,${a(0.5)})`,
      xl: `0 20px 30px rgba(0,0,0,${a(0.7)}), 0 10px 15px rgba(0,0,0,${a(0.5)})`,
    }
  }
  return {
    sm: `0 1px 2px rgba(0,0,0,${a(0.06)}), 0 1px 3px rgba(0,0,0,${a(0.1)})`,
    md: `0 4px 6px rgba(0,0,0,${a(0.07)}), 0 2px 4px rgba(0,0,0,${a(0.06)})`,
    lg: `0 10px 15px rgba(0,0,0,${a(0.1)}), 0 4px 6px rgba(0,0,0,${a(0.05)})`,
    xl: `0 20px 25px rgba(0,0,0,${a(0.1)}), 0 10px 10px rgba(0,0,0,${a(0.04)})`,
  }
}

export function isDefaultThemeConfig(): boolean {
  return (Object.keys(defaultThemeConfig) as (keyof ThemeConfig)[]).every(
    (key) => themeConfig[key] === defaultThemeConfig[key],
  )
}

function clearCustomVars() {
  const root = document.documentElement
  MANAGED_VARS.forEach((name) => root.style.removeProperty(name))
}

export function applyThemeConfig() {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  clearCustomVars()
  if (isDefaultThemeConfig()) return

  const isDark = theme.value === 'dark'

  // Primary palette / gradient
  const primaryChanged =
    themeConfig.primary !== defaultThemeConfig.primary ||
    themeConfig.primaryGradient !== defaultThemeConfig.primaryGradient ||
    themeConfig.primaryGradientEnd !== defaultThemeConfig.primaryGradientEnd ||
    themeConfig.primaryGradientAngle !== defaultThemeConfig.primaryGradientAngle
  if (primaryChanged) {
    const base = normalizeHex(themeConfig.primary) || defaultThemeConfig.primary
    const palette = buildPrimaryPalette(base, isDark)
    PRIMARY_SHADES.forEach((shade) => {
      root.style.setProperty(`--nk-color-primary-${shade}`, palette[shade])
    })
    root.style.setProperty('--nk-color-primary-500-rgb', rgbTuple(palette[500]))
    root.style.setProperty('--nk-color-primary-600-rgb', rgbTuple(palette[600]))
    const darkFill = mixHex(base, '#000000', 0.28)
    if (themeConfig.primaryGradient) {
      const end = normalizeHex(themeConfig.primaryGradientEnd) || defaultThemeConfig.primaryGradientEnd
      const startColor = isDark ? mixHex(base, '#000000', 0.22) : base
      const endColor = isDark ? mixHex(end, '#000000', 0.22) : end
      root.style.setProperty(
        '--nk-fill-primary',
        `linear-gradient(${themeConfig.primaryGradientAngle}deg, ${startColor}, ${endColor})`,
      )
      root.style.setProperty('--nk-color-on-primary', pickOnGradient(startColor, endColor))
    } else {
      root.style.setProperty(
        '--nk-fill-primary',
        isDark ? darkFill : 'var(--nk-color-primary-500)',
      )
      root.style.setProperty('--nk-color-on-primary', pickOnColor(isDark ? darkFill : base))
    }
  }

  // Accent / secondary
  const accentChanged =
    themeConfig.accent !== defaultThemeConfig.accent ||
    themeConfig.accentGradient !== defaultThemeConfig.accentGradient ||
    themeConfig.accentGradientEnd !== defaultThemeConfig.accentGradientEnd ||
    themeConfig.accentGradientAngle !== defaultThemeConfig.accentGradientAngle
  if (accentChanged) {
    const base = normalizeHex(themeConfig.accent) || defaultThemeConfig.accent
    const accentText = isDark ? mixHex(base, '#ffffff', 0.16) : base
    const accentLight = mixHex(base, '#ffffff', 0.28)
    const accentDark = mixHex(base, '#000000', 0.22)
    const end = normalizeHex(themeConfig.accentGradientEnd) || defaultThemeConfig.accentGradientEnd
    const gradientStart = isDark ? mixHex(base, '#000000', 0.2) : base
    const gradientEnd = isDark ? mixHex(end, '#000000', 0.2) : end
    const gradient = themeConfig.accentGradient
      ? `linear-gradient(${themeConfig.accentGradientAngle}deg, ${gradientStart}, ${gradientEnd})`
      : `linear-gradient(135deg, ${accentLight}, ${accentDark})`
    const fillAccent = isDark ? mixHex(base, '#000000', 0.26) : 'var(--nk-color-accent)'
    root.style.setProperty('--nk-color-accent', accentText)
    root.style.setProperty('--nk-color-accent-light', accentLight)
    root.style.setProperty('--nk-color-accent-dark', accentDark)
    root.style.setProperty('--nk-color-accent-gradient', gradient)
    root.style.setProperty(
      '--nk-color-on-accent',
      themeConfig.accentGradient
        ? pickOnGradient(gradientStart, gradientEnd)
        : pickOnColor(isDark ? fillAccent : base),
    )
    root.style.setProperty(
      '--nk-fill-accent',
      themeConfig.accentGradient ? gradient : fillAccent,
    )
  }

  // Semantic colors
  const semantic: {
    key: 'success' | 'warning' | 'danger' | 'info'
    colorVar: string
    fillVar: string
    rgbVar: string
    onVar: string
  }[] = [
    { key: 'success', colorVar: '--nk-color-success', fillVar: '--nk-fill-success', rgbVar: '--nk-color-success-rgb', onVar: '--nk-color-on-success' },
    { key: 'warning', colorVar: '--nk-color-warning', fillVar: '--nk-fill-warning', rgbVar: '--nk-color-warning-rgb', onVar: '--nk-color-on-warning' },
    { key: 'danger', colorVar: '--nk-color-error', fillVar: '--nk-fill-danger', rgbVar: '--nk-color-error-rgb', onVar: '--nk-color-on-error' },
    { key: 'info', colorVar: '--nk-color-info', fillVar: '--nk-fill-info', rgbVar: '--nk-color-info-rgb', onVar: '--nk-color-on-info' },
  ]
  semantic.forEach(({ key, colorVar, fillVar, rgbVar, onVar }) => {
    if (themeConfig[key] !== defaultThemeConfig[key]) {
      const raw = normalizeHex(themeConfig[key]) || defaultThemeConfig[key]
      if (isDark) {
        const color = mixHex(raw, '#ffffff', 0.14)
        const fill = mixHex(raw, '#000000', 0.3)
        root.style.setProperty(colorVar, color)
        root.style.setProperty(fillVar, fill)
        root.style.setProperty(rgbVar, rgbTuple(color))
        root.style.setProperty(onVar, pickOnColor(fill, isDark))
      } else {
        root.style.setProperty(colorVar, raw)
        root.style.setProperty(rgbVar, rgbTuple(raw))
        root.style.setProperty(onVar, pickOnColor(raw, isDark))
      }
    }
  })

  // Radius scale
  const scale = clamp(Number(themeConfig.radiusScale) || 0, 0, 2)
  if (scale !== 1) {
    root.style.setProperty('--nk-radius-sm', `${4 * scale}px`)
    root.style.setProperty('--nk-radius-md', `${8 * scale}px`)
    root.style.setProperty('--nk-radius-lg', `${12 * scale}px`)
    root.style.setProperty('--nk-radius-xl', `${16 * scale}px`)
  }

  // Blur
  const blur = clamp(Number(themeConfig.blur), 0, 40)
  if (blur !== defaultThemeConfig.blur) {
    root.style.setProperty('--nk-blur-sm', `${blur * 0.5}px`)
    root.style.setProperty('--nk-blur-md', `${blur}px`)
    root.style.setProperty('--nk-blur-lg', `${blur * 2}px`)
  }

  // Shadows
  const shadow = clamp(Number(themeConfig.shadow), 0, 3)
  if (shadow !== 1) {
    const shadows = buildShadow(isDark, shadow)
    root.style.setProperty('--nk-shadow-sm', shadows.sm)
    root.style.setProperty('--nk-shadow-md', shadows.md)
    root.style.setProperty('--nk-shadow-lg', shadows.lg)
    root.style.setProperty('--nk-shadow-xl', shadows.xl)
  }
}

function persistConfig() {
  if (typeof localStorage === 'undefined') return
  try {
    if (isDefaultThemeConfig()) localStorage.removeItem(CONFIG_STORAGE_KEY)
    else localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify({ ...themeConfig }))
  } catch { /* ignore storage failures */ }
}

function loadConfig() {
  if (typeof localStorage === 'undefined') return
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw) as Partial<ThemeConfig>
    if (!parsed || typeof parsed !== 'object') return
    const colorKeys: (keyof ThemeConfig)[] = [
      'primary', 'primaryGradientEnd', 'accent', 'accentGradientEnd',
      'success', 'warning', 'danger', 'info',
    ]
    colorKeys.forEach((key) => {
      if (typeof parsed[key] === 'string') {
        const normalized = normalizeHex(parsed[key] as string)
        if (normalized) (themeConfig as any)[key] = normalized
      }
    })
    if (typeof parsed.primaryGradient === 'boolean') themeConfig.primaryGradient = parsed.primaryGradient
    if (typeof parsed.accentGradient === 'boolean') themeConfig.accentGradient = parsed.accentGradient
    if (typeof parsed.primaryGradientAngle === 'number') themeConfig.primaryGradientAngle = clamp(parsed.primaryGradientAngle, 0, 360)
    if (typeof parsed.accentGradientAngle === 'number') themeConfig.accentGradientAngle = clamp(parsed.accentGradientAngle, 0, 360)
    if (typeof parsed.radiusScale === 'number') themeConfig.radiusScale = clamp(parsed.radiusScale, 0, 2)
    if (typeof parsed.blur === 'number') themeConfig.blur = clamp(parsed.blur, 0, 40)
    if (typeof parsed.shadow === 'number') themeConfig.shadow = clamp(parsed.shadow, 0, 3)
  } catch { /* ignore invalid stored config */ }
}

export function updateThemeConfig(partial: Partial<ThemeConfig>) {
  const next: Partial<ThemeConfig> = { ...partial }
  const colorKeys: (keyof ThemeConfig)[] = [
    'primary', 'primaryGradientEnd', 'accent', 'accentGradientEnd',
    'success', 'warning', 'danger', 'info',
  ]
  colorKeys.forEach((key) => {
    const value = next[key]
    if (typeof value === 'string') {
      const normalized = normalizeHex(value)
      if (normalized) (next as any)[key] = normalized
      else delete next[key]
    }
  })
  if (typeof next.primaryGradientAngle === 'number') {
    next.primaryGradientAngle = clamp(next.primaryGradientAngle, 0, 360)
  }
  if (typeof next.accentGradientAngle === 'number') {
    next.accentGradientAngle = clamp(next.accentGradientAngle, 0, 360)
  }
  if (typeof next.radiusScale === 'number') next.radiusScale = clamp(next.radiusScale, 0, 2)
  if (typeof next.blur === 'number') next.blur = clamp(next.blur, 0, 40)
  if (typeof next.shadow === 'number') next.shadow = clamp(next.shadow, 0, 3)

  Object.assign(themeConfig, next)
  persistConfig()
  applyThemeConfig()
}

export function resetThemeConfig() {
  Object.assign(themeConfig, { ...defaultThemeConfig })
  persistConfig()
  applyThemeConfig()
}

function applyTheme(t: Theme) {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', t)
  }
  theme.value = t
  if (typeof localStorage !== 'undefined') {
    try { localStorage.setItem(THEME_STORAGE_KEY, t) } catch { /* ignore */ }
  }
  applyThemeConfig()
}

function toggleTheme() {
  applyTheme(theme.value === 'light' ? 'dark' : 'light')
}

function initTheme() {
  if (typeof document === 'undefined') return
  loadConfig()
  let stored: Theme | null = null
  try { stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null } catch { /* ignore */ }
  if (stored === 'light' || stored === 'dark') {
    applyTheme(stored)
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark')
  } else {
    applyTheme('light')
  }
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
    try {
      if (!localStorage.getItem(THEME_STORAGE_KEY)) applyTheme(event.matches ? 'dark' : 'light')
    } catch { /* ignore */ }
  })
}

if (typeof document !== 'undefined') {
  initTheme()
}

export function useTheme() {
  return {
    theme,
    isDark: () => theme.value === 'dark',
    toggleTheme,
    setTheme: applyTheme,
    themeConfig,
    updateThemeConfig,
    resetThemeConfig,
    isDefaultThemeConfig,
  }
}
