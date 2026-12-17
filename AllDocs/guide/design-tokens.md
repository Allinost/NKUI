# 设计语言

## 设计哲学

NKUI 的设计体系遵循"实用、一致、高效"三大原则：

- **实用** — 每个组件解决真实场景问题，不堆砌无意义的样式变化
- **一致** — 跨平台保持相同的外观与交互，降低用户学习成本
- **高效** — Token 驱动开发，减少重复决策，提高团队协作效率

## Design Token

所有 Token 以 JSON 格式维护在 `AllPublic/tokens/design-tokens.json`，作为单一事实来源。Token 分为 `color.light` / `color.dark` 两套语义以及排版、间距、圆角、模糊、阴影、断点、层级、动效等分组。

```bash
# 修改 JSON 后重新生成 Vue3 样式产物
npm run tokens

# CI 中校验生成文件是否与 JSON 同步
npm run tokens:check
```

Vue3 生成产物：

- `Vue3/src/styles/_theme.css` — 运行时 CSS 变量（浅色 `:root` + 深色 `.dark, [data-theme="dark"]`）
- `Vue3/src/styles/_tokens.scss` — SCSS 变量别名（全部映射到 CSS 变量，支持运行时换肤）

### 色彩

| Token | 浅色值 | 深色值 | 用途 |
|-------|--------|--------|------|
| `$nk-color-primary-500` | `#2196F3` | `#60A5FA` | 强调主色（文字 / 图标 / 边框） |
| `$nk-color-primary-50 ~ 900` | Material 浅色色阶 | 深色反向色阶 | 主色梯度 |
| `$nk-color-accent` | `#701e5f` | `#C084B6` | 品牌强调色（文字 / 图标） |
| `$nk-color-accent-gradient` | `#8b2b7a → #551a47` | `#A84B94 → #8B2B7A` | 品牌渐变 |
| `$nk-color-success` | `#4CAF50` | `#4ADE80` | 成功色（强调） |
| `$nk-color-warning` | `#FF9800` | `#FBBF24` | 警告色（强调） |
| `$nk-color-error` | `#F44336` | `#F87171` | 错误色（强调） |
| `$nk-color-info` | `#2196F3` | `#38BDF8` | 信息色（强调） |
| `$nk-color-neutral-0` | `#FFFFFF` | `#121212` | 最底层背景 |
| `$nk-color-neutral-900` | `#212121` | `#EBEBEB` | 主要文字 |

#### 实心填充与前景色

组件中的实心按钮、标签、徽标、头像、开关轨道、进度条等使用 `--nk-fill-*`，避免用强调色直接做大面积背景：

| Token | 浅色 | 深色 | 说明 |
|-------|------|------|------|
| `$nk-fill-primary` | `var(--nk-color-primary-500)` | `#2563EB` | 主色实心填充 |
| `$nk-fill-accent` | `var(--nk-color-accent)` | `#7A2569` | 品牌色实心填充 |
| `$nk-fill-success` | `var(--nk-color-success)` | `#15803D` | 成功实心填充 |
| `$nk-fill-warning` | `var(--nk-color-warning)` | `#B45309` | 警告实心填充 |
| `$nk-fill-danger` | `var(--nk-color-error)` | `#DC2626` | 危险实心填充 |
| `$nk-fill-info` | `var(--nk-color-info)` | `#0369A1` | 信息实心填充 |
| `$nk-fill-neutral` | `var(--nk-color-neutral-800)` | `#3F3F46` | 中性实心填充 |

每个填充 token 搭配 `--nk-color-on-primary / success / warning / error / info / accent / neutral` 前景色；深色模式下统一使用白色前景，自定义主题则由 `useTheme.ts` 按对比度自动推导。

`$nk-fill-primary` / `$nk-fill-accent` 在运行时可能是 `linear-gradient(...)`，因此实心背景应直接使用 `background: $nk-fill-primary`，不要再用 `color-mix()` 二次混色。

### 字体

| Token | 值 |
|-------|-----|
| `$nk-font-family-sans` | `-apple-system, BlinkMacSystemFont, 'Segoe UI', …` |
| `$nk-font-family-mono` | `'SF Mono', 'Fira Code', …` |
| `$nk-font-size-base` | `14px` |
| `$nk-font-size-lg` | `16px` |
| `$nk-font-size-xl` | `20px` |

### 间距

| Token | 值 |
|-------|-----|
| `$nk-spacing-xs` | `4px` |
| `$nk-spacing-sm` | `8px` |
| `$nk-spacing-md` | `12px` |
| `$nk-spacing-lg` | `16px` |
| `$nk-spacing-xl` | `24px` |
| `$nk-spacing-2xl` | `32px` |
| `$nk-spacing-3xl` | `48px` |

基础单位 `4px`，所有间距均为其倍数。

### 圆角 / 模糊 / 阴影

| Token | 默认值 | 运行时定制 |
|-------|--------|------------|
| `$nk-radius-sm / md / lg / xl` | `4px / 8px / 12px / 16px` | `--nk-radius-*` 随主题配置缩放 |
| `$nk-blur-sm / md / lg` | `4px / 8px / 16px` | `--nk-blur-*` 控制毛玻璃强度 |
| `$nk-shadow-sm / md / lg / xl` | 浅色多层柔和阴影 | 深色使用更强不透明度；`--nk-shadow-*` 可调强度 |

### 完整变量列表

- 原始 Token：`AllPublic/tokens/design-tokens.json`
- Vue3 CSS 变量：`Vue3/src/styles/_theme.css`
- Vue3 SCSS 变量：`Vue3/src/styles/_tokens.scss`

> 微信小程序、Flutter、Kotlin、iOS 的常量文件将按同一 JSON 结构逐步迁移到统一生成流程。

## 组件规范

详见 [AllDesign/02-Components](https://github.com/Allinost/NKUI/tree/main/AllDesign/02-Components)，包含 30 个组件的：

- **API 定义** — props、slots、events
- **视觉规范** — 尺寸、颜色、状态
- **行为说明** — 交互逻辑、边界情况
