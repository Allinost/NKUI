#!/usr/bin/env node
/**
 * NKUI design token sync.
 *
 * Source of truth: AllPublic/tokens/design-tokens.json
 * Generated targets (Vue3 reference implementation):
 *   - Vue3/src/styles/_theme.css
 *   - Vue3/src/styles/_tokens.scss
 *
 * Usage:
 *   node scripts/sync-tokens.mjs            # write generated files
 *   node scripts/sync-tokens.mjs --check    # fail if generated files are out of date
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const sourcePath = resolve(root, 'AllPublic/tokens/design-tokens.json')
const tokens = JSON.parse(readFileSync(sourcePath, 'utf8')).nkui

const OUT = {
  themeCss: resolve(root, 'Vue3/src/styles/_theme.css'),
  tokensScss: resolve(root, 'Vue3/src/styles/_tokens.scss'),
}

const check = process.argv.includes('--check')

function fail(message) {
  console.error(`[tokens] ${message}`)
  process.exit(1)
}

function hexToRgb(hex) {
  if (typeof hex !== 'string') fail(`expected hex color, got ${JSON.stringify(hex)}`)
  let value = hex.replace('#', '')
  if (/^[0-9a-f]{3}$/i.test(value)) {
    value = value.split('').map((c) => c + c).join('')
  }
  if (!/^[0-9a-f]{6}$/i.test(value)) fail(`invalid hex color: ${hex}`)
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  ]
}

function rgbTuple(hex) {
  return hexToRgb(hex).join(', ')
}

function refTarget(ref, color) {
  if (!ref.startsWith('ref:')) return null
  const path = ref.slice(4).split('.')
  if (path[0] === 'primary' && color[path[0]]?.[path[1]]) {
    return { cssVar: `--nk-color-primary-${path[1]}`, hex: color[path[0]][path[1]] }
  }
  if (path[0] === 'neutral' && color[path[0]]?.[path[1]]) {
    return { cssVar: `--nk-color-neutral-${path[1]}`, hex: color[path[0]][path[1]] }
  }
  if (path[0] === 'semantic' && color.semantic?.[path[1]]) {
    return { cssVar: `--nk-color-${path[1]}`, hex: color.semantic[path[1]] }
  }
  if (path[0] === 'accent' && color.accent?.[path[1]]) {
    const suffix = path[1] === 'base' ? '' : `-${path[1]}`
    return { cssVar: `--nk-color-accent${suffix}`, hex: color.accent[path[1]] }
  }
  fail(`unresolved token reference: ${ref}`)
}

function resolveCss(value, color) {
  const target = refTarget(value, color)
  return target ? `var(${target.cssVar})` : value
}

function resolveHex(value, color) {
  const target = refTarget(value, color)
  return target ? target.hex : value
}

function line(decl) {
  return `  ${decl};`
}

function buildThemeCss() {
  const light = tokens.color.light
  const dark = tokens.color.dark
  const out = []

  out.push('/* NKUI Design Tokens — CSS Custom Properties */')
  out.push('/* AUTO-GENERATED from AllPublic/tokens/design-tokens.json via `npm run tokens`. */')
  out.push('/* Light mode (default) */')
  out.push(':root {')
  out.push('  color-scheme: light;')
  out.push('  /* Runtime-adjustable geometry / effects / fill tokens */')
  for (const key of ['none', 'sm', 'md', 'lg', 'xl', 'full']) {
    out.push(line(`--nk-radius-${key}: ${tokens.radius[key]}`))
  }
  for (const key of ['sm', 'md', 'lg']) {
    out.push(line(`--nk-blur-${key}: ${tokens.blur[key]}`))
  }
  for (const key of ['primary', 'accent', 'success', 'warning', 'danger', 'info', 'neutral']) {
    out.push(line(`--nk-fill-${key}: ${resolveCss(light.fill[key], light)}`))
  }
  out.push(line(`--nk-color-control-thumb: ${light.controlThumb}`))
  out.push(line(`--nk-tooltip-bg: ${light.tooltip.bg}`))
  out.push(line(`--nk-tooltip-color: ${light.tooltip.color}`))
  out.push(line(`--nk-tooltip-border: ${light.tooltip.border}`))
  out.push('')
  out.push('  /* Scrollbar & native controls */')
  out.push(line(`--nk-scrollbar-track: ${light.scrollbar.track}`))
  out.push(line(`--nk-scrollbar-thumb: ${light.scrollbar.thumb}`))
  out.push(line(`--nk-scrollbar-thumb-hover: ${light.scrollbar.thumbHover}`))
  out.push(line(`--nk-glass-bg: ${light.glass.bg}`))
  out.push(line(`--nk-glass-border: ${light.glass.border}`))
  out.push('')

  const primaryShades = Object.keys(light.primary)
  for (const shade of primaryShades) {
    out.push(line(`--nk-color-primary-${shade}: ${light.primary[shade]}`))
  }
  out.push('')
  out.push(line(`--nk-color-primary-500-rgb: ${rgbTuple(light.primary[500])}`))
  out.push(line(`--nk-color-primary-600-rgb: ${rgbTuple(light.primary[600])}`))
  out.push('')

  for (const shade of Object.keys(light.neutral)) {
    out.push(line(`--nk-color-neutral-${shade}: ${light.neutral[shade]}`))
  }
  out.push('')

  out.push(line(`--nk-color-accent: ${light.accent.base}`))
  out.push(line(`--nk-color-accent-light: ${light.accent.light}`))
  out.push(line(`--nk-color-accent-dark: ${light.accent.dark}`))
  out.push(line(`--nk-color-accent-gradient: ${light.accent.gradient}`))
  out.push('')

  out.push(line(`--nk-color-success: ${light.semantic.success}`))
  out.push(line(`--nk-color-warning: ${light.semantic.warning}`))
  out.push(line(`--nk-color-error: ${light.semantic.error}`))
  out.push(line(`--nk-color-info: ${light.semantic.info}`))
  out.push('')

  out.push(line(`--nk-color-success-rgb: ${rgbTuple(light.semantic.success)}`))
  out.push(line(`--nk-color-warning-rgb: ${rgbTuple(light.semantic.warning)}`))
  out.push(line(`--nk-color-error-rgb: ${rgbTuple(light.semantic.error)}`))
  out.push(line(`--nk-color-info-rgb: ${rgbTuple(light.semantic.info)}`))
  out.push('')

  const onKeys = ['primary', 'success', 'warning', 'error', 'info', 'accent', 'neutral']
  for (const key of onKeys) {
    out.push(line(`--nk-color-on-${key}: ${light.on[key]}`))
  }
  out.push('')

  out.push(line(`--nk-toast-bg-rgb: ${light.toast.bgRgb}`))
  out.push(line(`--nk-toast-text: ${light.toast.text}`))
  out.push('')

  for (const key of ['sm', 'md', 'lg', 'xl']) {
    out.push(line(`--nk-shadow-${key}: ${tokens.shadow.light[key]}`))
  }
  out.push('')
  for (const key of ['sm', 'md', 'lg', 'xl']) {
    out.push(line(`--nk-shadow-${key}-rgb: 0,0,0`))
  }
  out.push('}')
  out.push('')

  out.push('/* Dark mode — NKUI attribute + VitePress class */')
  out.push('.dark,')
  out.push('[data-theme="dark"] {')
  out.push('  color-scheme: dark;')
  out.push('')
  out.push(line(`--nk-scrollbar-thumb: ${dark.scrollbar.thumb}`))
  out.push(line(`--nk-scrollbar-thumb-hover: ${dark.scrollbar.thumbHover}`))
  out.push(line(`--nk-glass-bg: ${dark.glass.bg}`))
  out.push(line(`--nk-glass-border: ${dark.glass.border}`))
  out.push('')
  out.push('  /* Dark solid fills: deeper, desaturated surfaces with light foreground */')
  for (const key of ['primary', 'accent', 'success', 'warning', 'danger', 'info', 'neutral']) {
    out.push(line(`--nk-fill-${key}: ${resolveHex(dark.fill[key], dark)}`))
  }
  out.push(line(`--nk-color-control-thumb: ${dark.controlThumb}`))
  out.push(line(`--nk-tooltip-bg: ${dark.tooltip.bg}`))
  out.push(line(`--nk-tooltip-color: ${dark.tooltip.color}`))
  out.push(line(`--nk-tooltip-border: ${dark.tooltip.border}`))
  out.push('')
  out.push('  /* Primary accent scale (dark): 50-300 are deep tints, 400+ are readable accents */')
  for (const shade of primaryShades) {
    out.push(line(`--nk-color-primary-${shade}: ${dark.primary[shade]}`))
  }
  out.push('')
  out.push(line(`--nk-color-primary-500-rgb: ${rgbTuple(dark.primary[500])}`))
  out.push(line(`--nk-color-primary-600-rgb: ${rgbTuple(dark.primary[600])}`))
  out.push('')

  for (const shade of Object.keys(dark.neutral)) {
    out.push(line(`--nk-color-neutral-${shade}: ${dark.neutral[shade]}`))
  }
  out.push('')

  out.push(line(`--nk-color-accent: ${dark.accent.base}`))
  out.push(line(`--nk-color-accent-light: ${dark.accent.light}`))
  out.push(line(`--nk-color-accent-dark: ${dark.accent.dark}`))
  out.push(line(`--nk-color-accent-gradient: ${dark.accent.gradient}`))
  out.push('')

  out.push(line(`--nk-color-success: ${dark.semantic.success}`))
  out.push(line(`--nk-color-warning: ${dark.semantic.warning}`))
  out.push(line(`--nk-color-error: ${dark.semantic.error}`))
  out.push(line(`--nk-color-info: ${dark.semantic.info}`))
  out.push('')

  out.push(line(`--nk-color-success-rgb: ${rgbTuple(dark.semantic.success)}`))
  out.push(line(`--nk-color-warning-rgb: ${rgbTuple(dark.semantic.warning)}`))
  out.push(line(`--nk-color-error-rgb: ${rgbTuple(dark.semantic.error)}`))
  out.push(line(`--nk-color-info-rgb: ${rgbTuple(dark.semantic.info)}`))
  out.push('')

  for (const key of onKeys) {
    out.push(line(`--nk-color-on-${key}: ${dark.on[key]}`))
  }
  out.push('')

  out.push(line(`--nk-toast-bg-rgb: ${dark.toast.bgRgb}`))
  out.push(line(`--nk-toast-text: ${dark.toast.text}`))
  out.push('')

  for (const key of ['sm', 'md', 'lg', 'xl']) {
    out.push(line(`--nk-shadow-${key}: ${tokens.shadow.dark[key]}`))
  }
  out.push('}')
  out.push('')

  return out.join('\n')
}

function buildTokensScss() {
  const out = []
  const color = 'var'

  out.push('// NKUI Design Tokens — SCSS Variables')
  out.push('// AUTO-GENERATED from AllPublic/tokens/design-tokens.json via `npm run tokens`.')
  out.push('// Color & Shadow values reference CSS custom properties for runtime dark mode switching')
  out.push('')

  out.push('// Color (delegated to CSS vars for runtime theme switching)')
  for (const shade of Object.keys(tokens.color.light.primary)) {
    const name = `$nk-color-primary-${shade}`.padEnd(24)
    out.push(`${name}: ${color}(--nk-color-primary-${shade});`)
  }
  out.push('')
  for (const shade of Object.keys(tokens.color.light.neutral)) {
    const name = `$nk-color-neutral-${shade}`.padEnd(24)
    out.push(`${name}: ${color}(--nk-color-neutral-${shade});`)
  }
  out.push('')
  out.push('$nk-color-accent: var(--nk-color-accent);')
  out.push('$nk-color-accent-light: var(--nk-color-accent-light);')
  out.push('$nk-color-accent-dark: var(--nk-color-accent-dark);')
  out.push('$nk-color-accent-gradient: var(--nk-color-accent-gradient);')
  out.push('')
  for (const key of ['success', 'warning', 'error', 'info']) {
    const name = `$nk-color-${key}`.padEnd(20)
    out.push(`${name}: var(--nk-color-${key});`)
  }
  out.push('')
  out.push('// Foreground colors for use on solid color backgrounds (theme-aware contrast)')
  for (const key of ['primary', 'success', 'warning', 'error', 'info', 'accent', 'neutral']) {
    const name = `$nk-color-on-${key}`.padEnd(22)
    out.push(`${name}: var(--nk-color-on-${key});`)
  }
  out.push('')

  out.push('// Font (unchanged between themes)')
  out.push(`$nk-font-family-sans: ${tokens.font.family.sans};`)
  out.push(`$nk-font-family-mono: ${tokens.font.family.mono};`)
  out.push('')
  for (const key of ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl']) {
    const name = `$nk-font-size-${key}`.padEnd(20)
    out.push(`${name}: ${tokens.font.size[key]};`)
  }
  out.push('')
  for (const key of ['regular', 'medium', 'semibold', 'bold']) {
    const name = `$nk-font-weight-${key}`.padEnd(24)
    out.push(`${name}: ${tokens.font.weight[key]};`)
  }
  out.push('')
  for (const key of ['tight', 'normal', 'relaxed']) {
    const name = `$nk-line-height-${key}`.padEnd(23)
    out.push(`${name}: ${tokens.font.lineHeight[key]};`)
  }
  out.push('')

  out.push('// Spacing (unchanged)')
  for (const key of ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']) {
    const name = `$nk-spacing-${key}`.padEnd(18)
    out.push(`${name}: ${tokens.spacing[key]};`)
  }
  out.push('')

  out.push('// Radius (delegated to CSS vars for runtime theme customization)')
  for (const key of ['none', 'sm', 'md', 'lg', 'xl', 'full']) {
    const name = `$nk-radius-${key}`.padEnd(18)
    out.push(`${name}: var(--nk-radius-${key});`)
  }
  out.push('')

  out.push('// Shadow (delegated to CSS vars)')
  for (const key of ['sm', 'md', 'lg', 'xl']) {
    const name = `$nk-shadow-${key}`.padEnd(16)
    out.push(`${name}: var(--nk-shadow-${key});`)
  }
  out.push('')

  out.push('// Blur (delegated to CSS vars for runtime glassmorphism customization)')
  for (const key of ['sm', 'md', 'lg']) {
    const name = `$nk-blur-${key}`.padEnd(15)
    out.push(`${name}: var(--nk-blur-${key});`)
  }
  out.push('')

  out.push('// Theme-aware fill tokens (solid color or configured gradient)')
  for (const key of ['primary', 'accent', 'success', 'warning', 'danger', 'info', 'neutral']) {
    const name = `$nk-fill-${key}`.padEnd(22)
    out.push(`${name}: var(--nk-fill-${key});`)
  }
  out.push('$nk-color-control-thumb: var(--nk-color-control-thumb);')
  out.push('$nk-tooltip-bg: var(--nk-tooltip-bg);')
  out.push('$nk-tooltip-color: var(--nk-tooltip-color);')
  out.push('$nk-tooltip-border: var(--nk-tooltip-border);')
  out.push('')

  out.push('// Z-index (unchanged)')
  for (const key of ['dropdown', 'sticky', 'fixed', 'modal', 'popover', 'tooltip', 'toast']) {
    const name = `$nk-z-${key}`.padEnd(14)
    out.push(`${name}: ${tokens.zIndex[key]};`)
  }
  out.push('')

  out.push('// Opacity (unchanged)')
  for (const key of ['disabled', 'secondary', 'medium', 'high']) {
    const name = `$nk-opacity-${key}`.padEnd(22)
    out.push(`${name}: ${tokens.opacity[key]};`)
  }
  out.push('')

  out.push('// Transition (unchanged)')
  for (const key of ['fast', 'normal', 'slow']) {
    const name = `$nk-duration-${key}`.padEnd(21)
    out.push(`${name}: ${tokens.duration[key]};`)
  }
  out.push(`$nk-easing-ease: ${tokens.easing.ease};`)
  out.push('')

  out.push('// ---- 统一断点（max-width，桌面优先）：@include respond-to(md) → ≤768px ----')
  for (const key of ['xs', 'sm', 'md', 'lg', 'xl']) {
    const name = `$nk-bp-${key}`.padEnd(12)
    out.push(`${name}: ${tokens.breakpoint[key]};`)
  }
  out.push('')
  out.push('@mixin respond-to($bp) {')
  out.push('  @if $bp == xs {')
  out.push('    @media (max-width: $nk-bp-xs) { @content; }')
  out.push('  } @else if $bp == sm {')
  out.push('    @media (max-width: $nk-bp-sm) { @content; }')
  out.push('  } @else if $bp == md {')
  out.push('    @media (max-width: $nk-bp-md) { @content; }')
  out.push('  } @else if $bp == lg {')
  out.push('    @media (max-width: $nk-bp-lg) { @content; }')
  out.push('  } @else if $bp == xl {')
  out.push('    @media (max-width: $nk-bp-xl) { @content; }')
  out.push('  } @else {')
  out.push('    @error "未知断点: #{$bp}";')
  out.push('  }')
  out.push('}')
  out.push('')

  return out.join('\n')
}

const outputs = new Map([
  [OUT.themeCss, buildThemeCss()],
  [OUT.tokensScss, buildTokensScss()],
])

if (check) {
  const stale = []
  for (const [file, content] of outputs) {
    let current = ''
    try {
      current = readFileSync(file, 'utf8')
    } catch {
      stale.push(file)
      continue
    }
    const normalize = (text) => text.replace(/\r\n/g, '\n')
    if (normalize(current) !== normalize(content)) stale.push(file)
  }
  if (stale.length) {
    console.error('[tokens] generated files are out of date:')
    for (const file of stale) console.error(`  - ${file.replace(root + '/', '').replace(/\\/g, '/')}`)
    console.error('Run `npm run tokens` to regenerate them from AllPublic/tokens/design-tokens.json.')
    process.exit(1)
  }
  console.log('[tokens] Vue3 token artifacts are in sync with design-tokens.json.')
} else {
  for (const [file, content] of outputs) {
    writeFileSync(file, content, 'utf8')
    console.log(`[tokens] wrote ${file.replace(root + '/', '').replace(/\\/g, '/')}`)
  }
}
