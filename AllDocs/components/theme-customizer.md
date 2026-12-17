# ThemeCustomizer 主题定制

运行时主题与视觉参数配置面板，支持主要色 / 次要色 / 语义色、纯色与渐变、圆角、高斯模糊、阴影强度调节，配置自动持久化到本地。

## 基础用法

<ClientOnly>
<Demo>
  <Space wrap>
    <Button @click="open = true">打开主题定制</Button>
    <span style="font-size:12px;color:#888">支持主题预设、渐变与效果参数</span>
  </Space>
</Demo>
</ClientOnly>

<ClientOnly>
  <ThemeCustomizer v-model="open" />
</ClientOnly>

<script setup>
import { ref } from 'vue'
const open = ref(false)
</script>

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `boolean` | `false` | 是否显示配置抽屉（支持 `v-model`） |

| Event | 参数 | 说明 |
|-------|------|------|
| update:modelValue | `(visible: boolean)` | 显示状态变化 |

## 可配置项

| 配置项 | 字段 | 说明 |
|--------|------|------|
| 外观模式 | `theme` | 浅色 / 深色切换，对应 `data-theme` |
| 主要色 | `primary` | 纯色或 `linear-gradient` 渐变（结束色 + 角度） |
| 次要色 | `accent` | 纯色或渐变，用于强调与次级视觉 |
| 语义色 | `success` / `warning` / `danger` / `info` | 并可自动生成高对比前景 `on-*` 色 |
| 圆角 | `radiusScale` | `0 ~ 1.6` 缩放 `--nk-radius-sm/md/lg/xl` |
| 高斯模糊 | `blur` | `0 ~ 24px`，控制 `--nk-blur-sm/md/lg` |
| 阴影强度 | `shadow` | `0 ~ 3` 倍率，控制 `--nk-shadow-sm/md/lg/xl` |

## 编程式使用

```ts
import { useTheme } from '@/composables/useTheme'

const { theme, setTheme, toggleTheme, themeConfig, updateThemeConfig, resetThemeConfig } = useTheme()

// 切换主题
setTheme('dark')

// 配置品牌主色与渐变
updateThemeConfig({
  primary: '#7C3AED',
  primaryGradient: true,
  primaryGradientEnd: '#2563EB',
  primaryGradientAngle: 135,
  accent: '#EC4899',
  radiusScale: 1.25,
  blur: 16,
  shadow: 1.4,
})

// 恢复默认主题
resetThemeConfig()
```

## 运行时 CSS 变量

- 颜色：`--nk-color-primary-50 ~ 900`、`--nk-color-on-primary`、`--nk-color-accent*`、`--nk-color-success/warning/error/info`
- 渐变填充：`--nk-fill-primary`、`--nk-fill-accent`、`--nk-color-accent-gradient`
- 几何与效果：`--nk-radius-*`、`--nk-blur-*`、`--nk-shadow-*`

主题配置保存于 `localStorage`（`nkui-theme` / `nkui-theme-config`），页面刷新后保持。
