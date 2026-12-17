# Toolbar 工具栏

页面/表格上方的筛选与操作容器，负责元素间距与窄屏自动换行。

## 设计规范

- 布局：水平 `flex`，`flex-wrap: wrap`，子项间距 `8px`，底部外边距 `12px`
- 子项：`min-width: 0; max-width: 100%`，避免内容撑破容器
- 对齐：`start`（默认）/ `end` / `between`
- 输入类字段：添加 `nk-toolbar__field` 后桌面端宽度默认 `220px`（可通过 `--nk-toolbar-field-width` 覆盖）

## 响应式规则

- 宽度 `≤ 640px` 时：间距收紧为 `4px`，`.nk-toolbar__field` 自动 `width: 100%; flex: 1 1 100%` 独占一行。

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| align | `'start' \| 'end' \| 'between'` | `'start'` | 主轴对齐方式 |

## 使用建议

- 筛选字段较多时配合 `Space wrap` 分组，右侧放置查询/重置按钮。
- 操作按钮统一使用 `size="sm"`（表格工具栏）或 `md`（页面级操作），保持同一工具栏内尺寸一致。
