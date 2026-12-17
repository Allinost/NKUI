# Navbar 导航栏

高级顶部导航栏，支持多级下拉菜单、徽标、操作区插槽、移动端汉堡菜单与毛玻璃吸顶模式。

## 基础用法

<ClientOnly>
<Demo>
  <Navbar v-model="active" :items="items" logo="/nkui-hero.svg" title="NKUI Console">
    <template #actions>
      <Button size="sm" variant="outline">文档</Button>
      <Avatar text="A" size="sm" status="online" />
    </template>
  </Navbar>
</Demo>
</ClientOnly>

<script setup>
import { ref } from 'vue'
const active = ref('overview')
const items = [
  { key: 'overview', label: '概览', icon: 'home' },
  {
    key: 'components',
    label: '组件',
    icon: 'grid',
    children: [
      { key: 'advanced', label: '高级组件', icon: 'star', description: '数据看板与流程组件' },
      { key: 'data', label: '表单与表格', icon: 'layers', description: 'Form / Table 页面模板' },
      { key: 'theme', label: '主题定制', icon: 'settings', description: '品牌色与效果配置' },
    ],
  },
  { key: 'resources', label: '资源', icon: 'file', badge: 3 },
  { key: 'about', label: '关于', icon: 'info' },
]
</script>

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| items | `NavbarItem[]` | `[]` | 导航项，支持 `children` 下拉菜单 |
| modelValue | `string \| number` | — | 当前激活项（支持 `v-model`） |
| title | `string` | `'NKUI'` | 品牌标题 |
| logo | `string` | — | Logo 图片地址 |
| icon | `string` | `'layers'` | 无 Logo 时的品牌图标 |
| sticky | `boolean` | `false` | 是否吸顶固定 |

```ts
interface NavbarItem {
  key: string | number
  label: string
  description?: string
  icon?: string
  badge?: string | number
  disabled?: boolean
  children?: NavbarItem[]
}
```

| 事件 | 参数 | 说明 |
|------|------|------|
| update:modelValue | `(key)` | 激活项变化 |
| select | `(item)` | 选中导航项 |

| 插槽 | 说明 |
|------|------|
| brand | 自定义品牌区 |
| actions | 右侧操作区（搜索、按钮、头像等） |

## 交互说明

- 含 `children` 的导航项点击展开下拉菜单，点击外部或按 `Esc` 关闭。
- 宽度 `≤ 820px` 时隐藏桌面导航，显示汉堡按钮与移动端折叠菜单。
