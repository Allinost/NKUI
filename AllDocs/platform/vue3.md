# Vue3 平台接入

Vue3 是 NKUI 的参考实现：组件 API、主题契约、Token 流程与测试基线均以本平台为基准，向其他平台移植时按本页约定对齐。

## 项目结构

```
Vue3/
├── src/
│   ├── components/     # 63 个导出组件 + index.ts
│   │   ├── 基础组件：Button / Icon / Tag / Badge / Loading / Divider / Space
│   │   ├── 高级组件：StatisticCard / Steps / Timeline / CommandPalette / ThemeCustomizer
│   │   │              / Sidebar / Navbar / Modal / Toast
│   │   ├── 表单组件：Input / Textarea / Switch / Checkbox / Radio / Select
│   │   │              / Form / FormItem
│   │   ├── 展示组件：Avatar / Card / Empty / Skeleton / Progress / Table
│   │   ├── 导航组件：Tabs / Breadcrumb / Pagination / TopNav / BottomTab
│   │   ├── 页面模板：PageHeader / Toolbar
│   │   ├── 反馈组件：Dialog / Drawer / Toast(Message) / Tooltip / Popover
│   │   ├── 业务组件：Login / Register / Profile / ProfileCard / List / ListItem
│   │   │              / ProductCard / ProductList / TodoTask / TodoTaskList
│   │   ├── 上传/媒体：FileUpload / ImageUpload / VideoPlayer / ImageGallery
│   │   │              / ImageCarousel / MusicPlayer / Weather / PdfViewer / MarkdownViewer
│   │   ├── 布局组件：Row / Col
│   │   └── index.ts    # 批量导出 + install
│   ├── styles/          # 自动生成的 _theme.css / _tokens.scss + reset
│   ├── utils/           # 图标注册、Message、Form、Table、浮层栈
│   ├── composables/     # useTheme（主题推导）/ useOverlay（浮层行为）
│   ├── __tests__/       # Vitest 单元测试
│   ├── test/            # 测试环境 setup
│   ├── index.ts         # 库入口（样式 + 全部导出 + 默认插件）
│   ├── App.vue          # 全组件演示模板
│   └── main.ts          # Demo 应用入口
├── index.html
├── vite.config.ts       # Demo 应用构建
├── vite.lib.config.ts   # 库构建（ESM + style.css）
├── vitest.config.ts
├── tsconfig.json
├── tsconfig.build.json  # 类型声明输出
└── package.json
```

## 技术栈

- **框架**: Vue 3.5（Composition API + `<script setup>`）
- **构建**: Vite 6 + vue-tsc 2
- **样式**: SCSS（Sass 1.77）+ CSS 变量运行时主题
- **测试**: Vitest 5 + @vue/test-utils + jsdom
- **类型**: TypeScript 5.5（ES2022）

## 开发命令

```bash
# 推荐在仓库根目录安装依赖（npm workspaces）
npm install

cd Vue3
npm run dev        # 启动演示模板 (localhost:5173)
npm run build      # 构建演示应用
npm run build:lib  # 构建组件库：dist-lib/index.js + style.css + types/
npm run typecheck  # 类型检查
npm run test       # Vitest watch 模式
npm run test:unit  # 单次运行全部单元测试
```

根目录还提供聚合脚本：`npm run tokens`、`npm run tokens:check`、`npm run check`、`npm run build:docs`。

## 包入口与使用

构建后可用的入口：

| 入口 | 路径 | 说明 |
|------|------|------|
| 组件与工具 | `@nkui/vue` → `src/index.ts` | 63 个组件、插件、组合式函数、类型；源码直连便于 HMR |
| 源码样式 | `@nkui/vue/styles` → `src/styles/index.scss` | 主题变量 + Reset（开发时使用） |
| 构建产物 | `Vue3/dist-lib/index.js` | 库构建 ESM 产物 |
| 构建样式 | `@nkui/vue/style.css` → `Vue3/dist-lib/style.css` | 构建产物样式入口（需先 `npm run build:lib`） |
| 类型声明 | `Vue3/dist-lib/types/index.d.ts` | 库构建产出的完整 TypeScript 声明 |

### 按需导入

```vue
<script setup lang="ts">
import { NkButton, NkSpace } from '@nkui/vue'
</script>

<template>
  <NkSpace>
    <NkButton type="primary">按钮</NkButton>
  </NkSpace>
</template>
```

### 全局注册

```ts
import { createApp } from 'vue'
import NkUI from '@nkui/vue'
import '@nkui/vue/styles'
import App from './App.vue'

createApp(App).use(NkUI).mount('#app')
```

`NkUI` 默认导出与具名导出 `install` 等价，会注册全部组件；`NKMessage` / `showToast` 用于命令式提示，`addIcon` / `getIcon` / `hasIcon` / `listIcons` 用于图标注册与查询。使用构建产物时，将 `@nkui/vue` 替换为 `Vue3/dist-lib/index.js`（或配置别名），并引入 `@nkui/vue/style.css`。

## 主题与 Token 契约

Design Token 的唯一来源是 `AllPublic/tokens/design-tokens.json`；Vue3 的 `_theme.css` 与 `_tokens.scss` 由 `npm run tokens` 生成，CI 通过 `npm run tokens:check` 阻止漂移。

```scss
.demo {
  color: $nk-color-primary-500;       // 强调元素：文字 / 图标 / 边框
  background: $nk-fill-primary;       // 实心填充：可兼容自定义主题渐变
  padding: $nk-spacing-lg;
  border-radius: $nk-radius-md;
  box-shadow: $nk-shadow-md;
}
```

### 两套语义分工

| 用途 | Token | 说明 |
|------|-------|------|
| 强调元素 | `$nk-color-primary-*` / `$nk-color-success/warning/error/info` / `$nk-color-accent` | 浅色较深、深色提亮，保证在表面上的可读性 |
| 实心填充 | `$nk-fill-primary/accent/success/warning/danger/info/neutral` | 浅色回退到语义色；深色使用更沉稳的独立填充色；可为 `linear-gradient(...)` |
| 填充上的前景 | `$nk-color-on-*` | 与对应 fill 配对；自定义主题下由 `pickOnColor` / `pickOnGradient` 按对比度推导 |

运行时主题由 `useTheme()` 管理：

```ts
import { useTheme } from '@nkui/vue'

const { theme, setTheme, toggleTheme, updateThemeConfig, resetThemeConfig } = useTheme()
updateThemeConfig({ primary: '#7C3AED', primaryGradient: true, radiusScale: 1.2, blur: 16 })
```

深色模式下，自定义主要色 / 强调色 / 语义色会分别派生提亮的强调色与压暗的实心填充色；圆角、模糊、阴影通过 `--nk-radius-*` / `--nk-blur-*` / `--nk-shadow-*` 即时生效。

## 浮层基础

`useOverlay` 统一封装 Dialog / Drawer 及后续浮层组件的公共行为：

- 打开时调用 `overlay-stack` 锁定页面滚动，全部关闭后恢复
- 仅最上层浮层响应 `Esc` 与 `Tab`
- 打开后自动将焦点移入内容区，关闭后还原到触发元素
- 支持 `closeOnEsc`、内部组件消费 `Esc`（如下拉展开时先收起下拉）以及首选聚焦区域配置

## 路径别名

```ts
// vite.config.ts
resolve: {
  alias: { '@': resolve(__dirname, 'src') }
}
```

```vue
<script setup>
import { NkButton } from '@/components'
</script>
```

## 当前状态

- 组件数量：63 个导出组件
- 响应式：`Row/Col` 支持 xs / sm / md / lg / xl / xxl 断点；`Table`、`FormItem`、`PageHeader`、`Toolbar` 在 ≤640px 下自动切换移动端布局
- 主题：浅色 / 深色（`data-theme` / `.dark`）+ 运行时定制（纯色 / 渐变 / 圆角 / 毛玻璃 / 阴影）
- 构建状态：✅ Demo 与库构建均通过
- 类型检查：✅ 通过（`npm run typecheck`）
- 单元测试：✅ 通过（`npm run test`）
- Token 校验：✅ 通过（`npm run tokens:check`）
