# Toolbar 工具栏

用于页面或表格上方的筛选、操作按钮排列；窄屏自动换行，带 `.nk-toolbar__field` 的输入类控件会占满整行。

## 基础用法

<ClientOnly>
<Demo>
  <Toolbar align="between">
    <Space wrap>
      <Input class="nk-toolbar__field" placeholder="搜索名称" prefix-icon="search" clearable />
      <Input class="nk-toolbar__field" placeholder="状态筛选" />
    </Space>
    <Button type="primary" size="sm">查询</Button>
  </Toolbar>
  <Toolbar align="end">
    <Button variant="outline" size="sm">重置</Button>
    <Button size="sm">保存</Button>
  </Toolbar>
</Demo>
</ClientOnly>

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| align | `'start' \| 'end' \| 'between'` | `'start'` | 主轴对齐方式 |

## 布局说明

- 子元素默认 `min-width: 0; max-width: 100%`，内容不撑破容器。
- 给输入类控件添加 `class="nk-toolbar__field"`：桌面端宽度由 `--nk-toolbar-field-width` 控制（默认 `220px`），≤ 640px 时自动占满整行。
- 可直接在外部样式或内联样式中覆盖 `--nk-toolbar-field-width`。
