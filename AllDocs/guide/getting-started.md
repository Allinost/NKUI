# 快速开始

## 项目简介

NKUI 是一套跨平台统一设计系统的 UI 组件库。目前 **Vue3** 与 **微信小程序** 提供完整组件，**Flutter** 已提供 Button / Input / Tag / Badge / Card / Space / Divider / Avatar / Switch / Loading / Empty 等基础组件并支持深浅色主题；Kotlin Compose Multiplatform、iOS SwiftUI 仍在筹备中。

Vue3 是 NKUI 的参考实现：共享 Token 先落地到 Vue3，再按同一契约向其他平台同步。

### 目录结构

```
NKUI/
├── AllDesign/          # 统一设计规范（可视化语言 + 组件规范）
├── AllDocs/            # 文档站点（VitePress，即本网站）
├── AllPublic/          # 共享公共资源
│   └── tokens/         # 设计 Token 单一事实来源
├── Vue3/               # Vue3 参考实现（组件库 + 演示模板）
├── Miniprogram/        # 微信小程序组件库
├── Flutter/            # Flutter 基础组件库（持续完善）
├── Kotlin/             # Kotlin Compose Multiplatform（筹备中）
├── iOS/                # iOS SwiftUI 组件库（筹备中）
└── scripts/            # Token 同步、发布脚本
```

---

## Vue3 接入

### 安装与开发

```bash
# 在仓库根目录安装依赖（npm workspaces）
npm install

# 启动 Vue3 组件中心 / 演示模板
npm run dev
```

也可以只运行 Vue3 目录下的脚本：

```bash
cd Vue3
npm run dev
```

### 使用组件

```vue
<script setup lang="ts">
import { NkButton, NkSpace } from '@nkui/vue'
</script>

<template>
  <NkSpace>
    <NkButton type="primary">主要按钮</NkButton>
    <NkButton type="success">成功按钮</NkButton>
    <NkButton type="warning">警告按钮</NkButton>
    <NkButton type="danger">危险按钮</NkButton>
  </NkSpace>
</template>
```

> 仓库内 `@nkui/vue` 默认指向源码入口（`Vue3/src/index.ts`），便于开发与热更新；请在应用入口引入基础样式 `import '@nkui/vue/styles'`。如需消费构建产物，先执行 `npm run build:lib`，再改用 `Vue3/dist-lib/index.js` 与 `@nkui/vue/style.css`（或 `dist-lib/style.css`）。

### 全局注册

```ts
import { createApp } from 'vue'
import NkUI from '@nkui/vue'
import '@nkui/vue/styles'
import App from './App.vue'

const app = createApp(App)
app.use(NkUI)
app.mount('#app')
```

### 库构建与校验

```bash
npm run build:lib     # 输出 Vue3/dist-lib：index.js + style.css + types/
npm run typecheck     # vue-tsc 类型检查
npm run test          # Vitest 单元测试
npm run tokens:check  # 校验设计 Token 产物是否同步
npm run check         # tokens:check + typecheck + test
```

库构建产物映射：

| 入口 | 路径 |
|------|------|
| ES Module | `Vue3/dist-lib/index.js` |
| 样式 | `Vue3/dist-lib/style.css` |
| 类型声明 | `Vue3/dist-lib/types/index.d.ts` |

---

## 微信小程序接入

### 使用组件

```json
// app.json
{
  "usingComponents": {
    "nk-button": "/components/nk-button/nk-button"
  }
}
```

```xml
<!-- pages/index/index.wxml -->
<nk-button type="primary">主要按钮</nk-button>
<nk-button type="success">成功按钮</nk-button>
```

所有组件均以 `nk-` 前缀命名，遵循小程序组件规范。

---

## 平台对比

| 特性 | Vue3 | 微信小程序 |
|------|------|-----------|
| 组件数量 | 63 个导出组件 | 48 个组件目录 |
| 样式方案 | SCSS + CSS 变量 Token | WXSS + tokens.wxss |
| 注册方式 | 按需导入 / 全局安装 | app.json usingComponents |
| 响应式 | 内置断点与移动端布局 | rpx 自适应 |
| 单元测试 | Vitest（核心组件 / 主题 / 浮层） | — |
| 构建工具 | Vite（Demo + Library） | 微信开发者工具 |

## 设计 Token

所有设计 Token 统一维护在 `AllPublic/tokens/design-tokens.json`，包含浅色 / 深色色彩、实心填充、语义前景色、排版、间距、圆角、模糊、阴影、断点、层级与动效等完整定义：

```bash
npm run tokens        # 生成 Vue3/src/styles/_theme.css 与 _tokens.scss
npm run tokens:check  # 校验生成产物是否与 JSON 一致
```

当前 Vue3 产物由脚本生成并纳入 CI 校验；其他平台按同一 JSON 结构逐步对齐。
