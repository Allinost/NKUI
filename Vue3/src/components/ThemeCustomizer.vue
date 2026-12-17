<template>
  <Drawer
    :visible="modelValue"
    title="主题定制"
    direction="right"
    size="md"
    @update:visible="emit('update:modelValue', $event)"
  >
    <div class="nk-theme-customizer">
      <p class="nk-theme-customizer__intro">
        实时调整品牌色、渐变、圆角、毛玻璃模糊与阴影强度，配置会自动保存到本地。
      </p>

      <section class="tcg-section">
        <div class="tcg-section__head">
          <span class="tcg-section__title">外观模式</span>
        </div>
        <div class="tcg-segmented" role="group" aria-label="外观模式">
          <button
            type="button"
            class="tcg-segmented__item"
            :class="{ 'tcg-segmented__item--active': theme === 'light' }"
            @click="setTheme('light')"
          >浅色</button>
          <button
            type="button"
            class="tcg-segmented__item"
            :class="{ 'tcg-segmented__item--active': theme === 'dark' }"
            @click="setTheme('dark')"
          >深色</button>
        </div>
      </section>

      <section class="tcg-section">
        <div class="tcg-section__head">
          <span class="tcg-section__title">主题预设</span>
        </div>
        <div class="tcg-presets">
          <button
            v-for="preset in presets"
            :key="preset.name"
            type="button"
            class="tcg-preset"
            :class="{ 'tcg-preset--active': isPresetActive(preset) }"
            :title="preset.name"
            @click="applyPreset(preset)"
          >
            <span class="tcg-preset__swatch" :style="{ background: presetSwatch(preset) }" />
            <span class="tcg-preset__name">{{ preset.name }}</span>
          </button>
        </div>
      </section>

      <section class="tcg-section">
        <div class="tcg-section__head">
          <span class="tcg-section__title">主要色</span>
          <span class="tcg-section__value">{{ config.primary.toUpperCase() }}</span>
        </div>
        <div class="tcg-color-row">
          <input
            type="color"
            class="tcg-color-input"
            :value="config.primary"
            aria-label="选择主要色"
            @input="onColorInput('primary', $event)"
          />
          <input
            type="text"
            class="tcg-hex-input"
            :value="config.primary"
            maxlength="7"
            spellcheck="false"
            aria-label="主要色十六进制值"
            @change="onHexChange('primary', $event)"
          />
        </div>
        <div class="tcg-switch-row">
          <span>渐变填充</span>
          <Switch
            size="sm"
            :model-value="config.primaryGradient"
            @update:model-value="updateThemeConfig({ primaryGradient: $event })"
          />
        </div>
        <div v-if="config.primaryGradient" class="tcg-gradient">
          <div class="tcg-gradient__row">
            <span class="tcg-label">结束色</span>
            <input
              type="color"
              class="tcg-color-input tcg-color-input--sm"
              :value="config.primaryGradientEnd"
              aria-label="主要色渐变结束色"
              @input="onColorInput('primaryGradientEnd', $event)"
            />
            <span class="tcg-section__value">{{ config.primaryGradientEnd.toUpperCase() }}</span>
          </div>
          <div class="tcg-gradient__row">
            <span class="tcg-label">角度</span>
            <input
              type="range"
              class="tcg-range tcg-range--inline"
              min="0"
              max="360"
              step="1"
              :value="config.primaryGradientAngle"
              aria-label="主要色渐变角度"
              @input="onNumberInput('primaryGradientAngle', $event)"
            />
            <span class="tcg-section__value">{{ config.primaryGradientAngle }}°</span>
          </div>
        </div>
        <div class="tcg-preview-bar" :style="{ background: primaryPreview }" />
      </section>

      <section class="tcg-section">
        <div class="tcg-section__head">
          <span class="tcg-section__title">次要色</span>
          <span class="tcg-section__value">{{ config.accent.toUpperCase() }}</span>
        </div>
        <div class="tcg-color-row">
          <input
            type="color"
            class="tcg-color-input"
            :value="config.accent"
            aria-label="选择次要色"
            @input="onColorInput('accent', $event)"
          />
          <input
            type="text"
            class="tcg-hex-input"
            :value="config.accent"
            maxlength="7"
            spellcheck="false"
            aria-label="次要色十六进制值"
            @change="onHexChange('accent', $event)"
          />
        </div>
        <div class="tcg-switch-row">
          <span>渐变填充</span>
          <Switch
            size="sm"
            :model-value="config.accentGradient"
            @update:model-value="updateThemeConfig({ accentGradient: $event })"
          />
        </div>
        <div v-if="config.accentGradient" class="tcg-gradient">
          <div class="tcg-gradient__row">
            <span class="tcg-label">结束色</span>
            <input
              type="color"
              class="tcg-color-input tcg-color-input--sm"
              :value="config.accentGradientEnd"
              aria-label="次要色渐变结束色"
              @input="onColorInput('accentGradientEnd', $event)"
            />
            <span class="tcg-section__value">{{ config.accentGradientEnd.toUpperCase() }}</span>
          </div>
          <div class="tcg-gradient__row">
            <span class="tcg-label">角度</span>
            <input
              type="range"
              class="tcg-range tcg-range--inline"
              min="0"
              max="360"
              step="1"
              :value="config.accentGradientAngle"
              aria-label="次要色渐变角度"
              @input="onNumberInput('accentGradientAngle', $event)"
            />
            <span class="tcg-section__value">{{ config.accentGradientAngle }}°</span>
          </div>
        </div>
        <div class="tcg-preview-bar" :style="{ background: accentPreview }" />
      </section>

      <section class="tcg-section">
        <div class="tcg-section__head">
          <span class="tcg-section__title">语义色</span>
        </div>
        <div class="tcg-semantic-grid">
          <label v-for="item in semanticItems" :key="item.key" class="tcg-semantic">
            <input
              type="color"
              class="tcg-color-input tcg-color-input--sm"
              :value="config[item.key]"
              :aria-label="`选择${item.label}色`"
              @input="onColorInput(item.key, $event)"
            />
            <span class="tcg-semantic__label">{{ item.label }}</span>
            <span class="tcg-semantic__hex">{{ config[item.key].toUpperCase() }}</span>
          </label>
        </div>
      </section>

      <section class="tcg-section">
        <div class="tcg-section__head">
          <span class="tcg-section__title">圆角</span>
          <span class="tcg-section__value">{{ config.radiusScale.toFixed(2) }}×</span>
        </div>
        <input
          type="range"
          class="tcg-range"
          min="0"
          max="1.6"
          step="0.05"
          :value="config.radiusScale"
          aria-label="圆角缩放"
          @input="onNumberInput('radiusScale', $event)"
        />
        <div class="tcg-radius-preview">
          <span v-for="n in 3" :key="n" class="tcg-radius-preview__box" :style="{ borderRadius: radiusPreview(n) }">R{{ n }}</span>
        </div>
      </section>

      <section class="tcg-section">
        <div class="tcg-section__head">
          <span class="tcg-section__title">高斯模糊</span>
          <span class="tcg-section__value">{{ config.blur }}px</span>
        </div>
        <input
          type="range"
          class="tcg-range"
          min="0"
          max="24"
          step="1"
          :value="config.blur"
          aria-label="高斯模糊强度"
          @input="onNumberInput('blur', $event)"
        />
        <div class="tcg-blur-preview">
          <span class="tcg-blur-preview__blob tcg-blur-preview__blob--a" />
          <span class="tcg-blur-preview__blob tcg-blur-preview__blob--b" />
          <span class="tcg-blur-preview__glass" :style="{ backdropFilter: `blur(${config.blur}px)`, WebkitBackdropFilter: `blur(${config.blur}px)` }">
            毛玻璃面板
          </span>
        </div>
      </section>

      <section class="tcg-section">
        <div class="tcg-section__head">
          <span class="tcg-section__title">阴影强度</span>
          <span class="tcg-section__value">{{ Math.round(config.shadow * 100) }}%</span>
        </div>
        <input
          type="range"
          class="tcg-range"
          min="0"
          max="2"
          step="0.1"
          :value="config.shadow"
          aria-label="阴影强度"
          @input="onNumberInput('shadow', $event)"
        />
        <div class="tcg-shadow-preview">
          <div class="tcg-shadow-preview__card" :style="{ boxShadow: shadowPreview }">Shadow Preview</div>
        </div>
      </section>

      <div class="nk-theme-customizer__footer">
        <Button variant="outline" block @click="handleReset">恢复默认主题</Button>
      </div>
    </div>
  </Drawer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Drawer from './Drawer.vue'
import Switch from './Switch.vue'
import Button from './Button.vue'
import { normalizeHex, useTheme, type ThemeConfig } from '../composables/useTheme'

defineOptions({ name: 'NkThemeCustomizer' })

type ColorKey = 'primary' | 'primaryGradientEnd' | 'accent' | 'accentGradientEnd' | 'success' | 'warning' | 'danger' | 'info'
type NumberKey = 'primaryGradientAngle' | 'accentGradientAngle' | 'radiusScale' | 'blur' | 'shadow'

type ThemePreset = {
  name: string
  primary: string
  accent: string
  primaryGradient?: boolean
  primaryGradientEnd?: string
  primaryGradientAngle?: number
  accentGradient?: boolean
  accentGradientEnd?: string
  accentGradientAngle?: number
}

withDefaults(defineProps<{
  modelValue?: boolean
}>(), {
  modelValue: false,
})

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

const { theme, setTheme, themeConfig: config, updateThemeConfig, resetThemeConfig } = useTheme()

const presets: ThemePreset[] = [
  { name: '经典蓝', primary: '#2196F3', accent: '#701E5F' },
  {
    name: '星云紫',
    primary: '#7C3AED',
    accent: '#EC4899',
    primaryGradient: true,
    primaryGradientEnd: '#2563EB',
    accentGradient: true,
    accentGradientEnd: '#F97316',
  },
  { name: '翡翠', primary: '#10B981', accent: '#0EA5E9' },
  {
    name: '日落',
    primary: '#F97316',
    accent: '#DB2777',
    primaryGradient: true,
    primaryGradientEnd: '#F43F5E',
    primaryGradientAngle: 120,
    accentGradient: true,
    accentGradientEnd: '#7C3AED',
    accentGradientAngle: 120,
  },
  { name: '玫瑰', primary: '#E11D48', accent: '#9333EA' },
  {
    name: '极光',
    primary: '#06B6D4',
    accent: '#8B5CF6',
    primaryGradient: true,
    primaryGradientEnd: '#3B82F6',
    accentGradient: true,
    accentGradientEnd: '#22D3EE',
  },
]

const semanticItems: { key: 'success' | 'warning' | 'danger' | 'info'; label: string }[] = [
  { key: 'success', label: '成功' },
  { key: 'warning', label: '警告' },
  { key: 'danger', label: '危险' },
  { key: 'info', label: '信息' },
]

const primaryPreview = computed(() => {
  if (config.primaryGradient) {
    return `linear-gradient(${config.primaryGradientAngle}deg, ${config.primary}, ${config.primaryGradientEnd})`
  }
  return config.primary
})

const accentPreview = computed(() => {
  if (config.accentGradient) {
    return `linear-gradient(${config.accentGradientAngle}deg, ${config.accent}, ${config.accentGradientEnd})`
  }
  return config.accent
})

const shadowPreview = computed(() => {
  if (config.shadow <= 0) return 'none'
  return `0 10px 24px rgba(0, 0, 0, ${(0.18 * config.shadow).toFixed(3)})`
})

function presetSwatch(preset: ThemePreset) {
  if (preset.primaryGradient) {
    return `linear-gradient(${preset.primaryGradientAngle ?? 135}deg, ${preset.primary}, ${preset.primaryGradientEnd ?? preset.accent})`
  }
  return `linear-gradient(135deg, ${preset.primary} 0%, ${preset.primary} 55%, ${preset.accent} 100%)`
}

function isPresetActive(preset: ThemePreset) {
  return (
    config.primary === preset.primary &&
    config.accent === preset.accent &&
    config.primaryGradient === !!preset.primaryGradient &&
    config.accentGradient === !!preset.accentGradient
  )
}

function applyPreset(preset: ThemePreset) {
  updateThemeConfig({
    primary: preset.primary,
    accent: preset.accent,
    primaryGradient: !!preset.primaryGradient,
    primaryGradientEnd: preset.primaryGradientEnd || preset.accent,
    primaryGradientAngle: preset.primaryGradientAngle ?? 135,
    accentGradient: !!preset.accentGradient,
    accentGradientEnd: preset.accentGradientEnd || preset.primary,
    accentGradientAngle: preset.accentGradientAngle ?? 135,
  })
}

function onColorInput(key: ColorKey, event: Event) {
  const value = (event.target as HTMLInputElement).value
  updateThemeConfig({ [key]: value } as Partial<ThemeConfig>)
}

function onHexChange(key: ColorKey, event: Event) {
  const input = event.target as HTMLInputElement
  const normalized = normalizeHex(input.value)
  if (normalized) {
    updateThemeConfig({ [key]: normalized } as Partial<ThemeConfig>)
    input.value = normalized
  } else {
    input.value = config[key]
  }
}

function onNumberInput(key: NumberKey, event: Event) {
  const value = Number((event.target as HTMLInputElement).value)
  if (!Number.isNaN(value)) {
    updateThemeConfig({ [key]: value } as Partial<ThemeConfig>)
  }
}

function radiusPreview(level: number) {
  const bases = [4, 8, 12, 16]
  return `${bases[level] * config.radiusScale}px`
}

function handleReset() {
  resetThemeConfig()
}
</script>

<style lang="scss" scoped>
.nk-theme-customizer {
  display: flex;
  flex-direction: column;
  gap: 18px;

  &__intro {
    margin: 0;
    font-size: $nk-font-size-sm;
    line-height: 1.65;
    color: $nk-color-neutral-500;
  }

  &__footer {
    padding-top: 4px;
  }
}

.tcg-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-200 85%, transparent);
  border-radius: $nk-radius-lg;
  background: color-mix(in srgb, $nk-color-neutral-50 60%, $nk-color-neutral-0);

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  &__title {
    font-size: $nk-font-size-sm;
    font-weight: $nk-font-weight-semibold;
    color: $nk-color-neutral-800;
  }

  &__value {
    font-size: $nk-font-size-xs;
    color: $nk-color-neutral-500;
    font-family: $nk-font-family-mono;
    font-variant-numeric: tabular-nums;
  }
}

.tcg-segmented {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
  padding: 3px;
  border-radius: $nk-radius-md;
  background: $nk-color-neutral-100;

  &__item {
    height: 30px;
    border: none;
    border-radius: calc(#{$nk-radius-md} - 2px);
    background: transparent;
    color: $nk-color-neutral-600;
    font-family: inherit;
    font-size: $nk-font-size-sm;
    font-weight: $nk-font-weight-medium;
    cursor: pointer;
    transition: all 0.16s ease;

    &--active {
      background: $nk-color-neutral-0;
      color: $nk-color-primary-600;
      box-shadow: $nk-shadow-sm;
      font-weight: $nk-font-weight-semibold;
    }
  }
}

.tcg-presets {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.tcg-preset {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 6px 4px;
  border: 1px solid transparent;
  border-radius: $nk-radius-md;
  background: transparent;
  cursor: pointer;
  color: $nk-color-neutral-600;
  font-family: inherit;
  transition: border-color 0.16s ease, background 0.16s ease;

  &:hover {
    background: $nk-color-neutral-100;
  }

  &--active {
    border-color: color-mix(in srgb, $nk-color-primary-500 50%, transparent);
    background: color-mix(in srgb, $nk-color-primary-500 8%, transparent);
    color: $nk-color-neutral-900;
  }

  &__swatch {
    width: 100%;
    height: 28px;
    border-radius: $nk-radius-md;
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
  }

  &__name {
    font-size: 11px;
    white-space: nowrap;
  }
}

.tcg-color-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tcg-color-input {
  width: 42px;
  height: 34px;
  padding: 0;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-300 75%, transparent);
  border-radius: $nk-radius-md;
  background: transparent;
  cursor: pointer;
  overflow: hidden;

  &::-webkit-color-swatch-wrapper { padding: 2px; }
  &::-webkit-color-swatch { border: none; border-radius: calc(#{$nk-radius-md} - 2px); }
  &::-moz-color-swatch { border: none; border-radius: calc(#{$nk-radius-md} - 2px); }

  &--sm {
    width: 32px;
    height: 26px;
  }
}

.tcg-hex-input {
  flex: 1;
  min-width: 0;
  height: 34px;
  padding: 0 10px;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-300 75%, transparent);
  border-radius: $nk-radius-md;
  background: $nk-color-neutral-0;
  color: $nk-color-neutral-800;
  font-family: $nk-font-family-mono;
  font-size: $nk-font-size-sm;
  outline: none;
  text-transform: uppercase;

  &:focus {
    border-color: $nk-color-primary-500;
    box-shadow: 0 0 0 3px color-mix(in srgb, $nk-color-primary-500 14%, transparent);
  }
}

.tcg-switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: $nk-font-size-sm;
  color: $nk-color-neutral-700;
}

.tcg-gradient {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  border-radius: $nk-radius-md;
  background: color-mix(in srgb, $nk-color-neutral-100 65%, transparent);

  &__row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
}

.tcg-label {
  font-size: $nk-font-size-xs;
  color: $nk-color-neutral-500;
  white-space: nowrap;
}

.tcg-range {
  width: 100%;
  height: 4px;
  accent-color: var(--nk-color-primary-500);
  cursor: pointer;

  &--inline {
    flex: 1;
    min-width: 0;
  }
}

.tcg-preview-bar {
  height: 34px;
  border-radius: $nk-radius-md;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
  transition: background 0.2s ease;
}

.tcg-semantic-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.tcg-semantic {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-200 85%, transparent);
  border-radius: $nk-radius-md;
  background: $nk-color-neutral-0;
  cursor: pointer;

  &__label {
    font-size: $nk-font-size-xs;
    color: $nk-color-neutral-700;
  }

  &__hex {
    margin-left: auto;
    font-size: 10px;
    color: $nk-color-neutral-400;
    font-family: $nk-font-family-mono;
  }
}

.tcg-radius-preview {
  display: flex;
  gap: 10px;

  &__box {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    height: 42px;
    border: 1px solid color-mix(in srgb, $nk-color-primary-500 28%, transparent);
    background: color-mix(in srgb, $nk-color-primary-500 10%, transparent);
    color: $nk-color-primary-600;
    font-size: $nk-font-size-xs;
    font-weight: 600;
    transition: border-radius 0.2s ease;
  }
}

.tcg-blur-preview {
  position: relative;
  height: 76px;
  border-radius: $nk-radius-lg;
  overflow: hidden;
  background: linear-gradient(135deg, #6366f1, #ec4899 55%, #f59e0b);

  &__blob {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.75);

    &--a { width: 46px; height: 46px; top: 8px; left: 22%; }
    &--b { width: 34px; height: 34px; bottom: 6px; right: 24%; background: #22d3ee; }
  }

  &__glass {
    position: absolute;
    inset: 14px 26px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(255, 255, 255, 0.45);
    border-radius: $nk-radius-lg;
    background: rgba(255, 255, 255, 0.16);
    color: #fff;
    font-size: $nk-font-size-xs;
    font-weight: 500;
    letter-spacing: 0.02em;
  }
}

.tcg-shadow-preview {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  border-radius: $nk-radius-lg;
  background:
    linear-gradient(135deg, color-mix(in srgb, $nk-color-neutral-100 80%, transparent), transparent);

  &__card {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 78%;
    height: 44px;
    border-radius: $nk-radius-md;
    background: $nk-color-neutral-0;
    color: $nk-color-neutral-500;
    font-size: $nk-font-size-xs;
    transition: box-shadow 0.2s ease;
  }
}
</style>
