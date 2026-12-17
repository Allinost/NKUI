# PageHeader 页头

页面级标题区域，组合面包屑、标题、标签、描述与操作按钮，窄屏自动换行。

## 基础用法

<ClientOnly>
<Demo>
  <PageHeader title="用户管理" description="管理平台用户、角色与权限">
    <template #breadcrumb>
      <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '用户管理' }]" />
    </template>
    <template #tags>
      <Tag type="success" size="sm">运行中</Tag>
    </template>
    <template #actions>
      <Button variant="outline">导出</Button>
      <Button>新建用户</Button>
    </template>
  </PageHeader>
</Demo>
</ClientOnly>

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | `string` | — | 页面标题（必填） |
| description | `string` | `''` | 描述文本；也可使用 `description` 插槽 |

| Slot | 说明 |
|------|------|
| breadcrumb | 顶部面包屑区域 |
| tags | 标题旁标签区域 |
| description | 自定义描述内容 |
| actions | 右侧操作区；≤ 640px 时自动占满一行并均分按钮宽度 |

## 样式说明

- 标题行与描述支持自动换行。
- 操作区使用 `flex-wrap`，窄屏下每个操作子项自适应拉伸，避免溢出。
