# NKUI

现代、精致、高性能、可定制化的跨平台 UI 模板与组件库。

Vue3 是 NKUI 的参考实现与设计语言的落地基准；共享 Design Token 与规范沉淀在 `AllPublic/`、`AllDesign/`，后续平台（微信小程序、Flutter、Kotlin Compose、iOS SwiftUI）按同一套 Token、组件契约和文档结构逐步对齐。

## 特性

- **统一设计语言**：色彩、字体、间距、圆角、模糊、阴影、动效全部 Token 化，`AllPublic/tokens/design-tokens.json` 为单一事实来源。
- **完整主题系统**：浅色 / 深色模式、纯色与渐变品牌色、语义色、圆角 / 模糊 / 阴影运行时调节，配置持久化并自动推导高对比前景色。
- **深浅两套语义分工**：`--nk-color-*` 用于文字、图标、边框等强调元素；`--nk-fill-*` 用于实心填充，深色模式下自动压暗，避免大面积过亮。
- **63 个 Vue3 组件**：覆盖基础、表单、展示、导航、反馈、页面模板与高级组件，全部 TypeScript 类型完备。
- **可发布形态**：Vue3 支持应用 Demo 构建与库构建（ES Module + 样式 + `.d.ts`）。
- **质量保障**：Vitest 单元测试、token 漂移校验、类型检查、CI 工作流。
- **完整文档**：VitePress 站点覆盖组件 API、交互演示、设计 Token 与平台接入。

## 目录结构

```
NKUI/
├── AllDesign/          # 设计规范：视觉语言 + 组件 API / 行为规范
├── AllDocs/            # VitePress 文档站（组件演示、指南、平台接入）
├── AllPublic/          # 共享公共资源
│   └── tokens/         # design-tokens.json（单一事实来源）
├── Vue3/               # Vue3 参考实现（组件库 + 全组件演示模板）
├── Miniprogram/        # 微信小程序组件库
├── Flutter/            # Flutter 组件库
├── Kotlin/             # Kotlin Compose Multiplatform
├── iOS/                # iOS SwiftUI
├── scripts/            # Token 同步、发布脚本
└── .github/workflows/  # CI 与文档部署
```

## 快速开始

```bash
# 根目录安装依赖（npm workspaces）
npm install

# 启动 Vue3 组件中心 / 演示模板
npm run dev

# 启动文档站
npm run dev -w @nkui/docs
```

### 校验与构建

```bash
npm run tokens        # 从 design-tokens.json 生成 Vue3 token 文件
npm run tokens:check  # 校验生成文件是否与 JSON 同步
npm run typecheck     # Vue3 类型检查
npm run test          # Vue3 单元测试（Vitest）
npm run build:lib     # 构建 @nkui/vue（dist-lib: ESM + style.css + types）
npm run build:docs    # 构建 VitePress 文档站
npm run check         # tokens:check + typecheck + test
```

## Vue3 作为参考实现

`Vue3/` 不仅是组件库，也是 NKUI 设计系统的可执行规范：

- **Token 流程**：只修改 `AllPublic/tokens/design-tokens.json`，再执行 `npm run tokens` 生成 `Vue3/src/styles/_theme.css` 与 `_tokens.scss`；`tokens:check` 会在 CI 中阻止漂移。
- **主题契约**：CSS 变量是运行时主题的唯一切换面；实心填充使用 `--nk-fill-*`，前景色使用配套的 `--nk-color-on-*`，自定义主题通过 `useTheme.ts` 推导。
- **交互基础**：`useOverlay` 统一浮层滚动锁定、顶层判定、焦点陷阱与焦点还原；`overlay-stack` 管理多层叠加，供 Dialog / Drawer / Modal 及后续浮层复用。
- **组件导出**：`src/index.ts` 同时提供具名导出、默认插件（`app.use(NkUI)`）与完整 TypeScript 类型；`@nkui/vue/style.css` 提供独立样式入口。
- **测试基线**：核心工具（主题推导、Token 同步）、组件（Button / Input / Switch / Form / Select 等）与浮层行为（Dialog / Drawer / Toast）均有单测覆盖。

### 新平台移植清单

后续平台实现建议按以下顺序与 Vue3 对齐：

1. 从 `design-tokens.json` 生成该平台的颜色、字体、间距、圆角、阴影常量（浅色 + 深色）。
2. 对齐主题契约：强调色与实心填充分离、高对比前景色推导规则一致。
3. 先实现基础表单与反馈组件，再实现业务模板组件；API 命名保持与 Vue3 语义一致。
4. 为组件行为补齐测试（至少覆盖关键状态与浮层交互）。
5. 在 `AllDocs/platform/` 添加接入指南，并在文档中标注与 Vue3 的差异。

## 文档

- 文档站：<https://allinost.github.io/NKUI/>
- 组件文档：`AllDocs/components/`
- 设计规范：`AllDesign/`
- 平台指南：`AllDocs/platform/vue3.md`

## 发布

```bash
# 创建版本 tag 并推送，触发 GitHub Actions 部署文档
./scripts/release.ps1 -Version 1.0.0-alpha
```

## License

[MIT](./LICENSE)
