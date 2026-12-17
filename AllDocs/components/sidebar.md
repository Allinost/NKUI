# Sidebar 侧边栏

中后台侧边导航组件，支持分组、嵌套子菜单、徽标、折叠图标模式、品牌 Logo 与底部插槽。

## 基础用法

<ClientOnly>
<Demo>
  <div style="max-width:260px">
    <Sidebar v-model="active" :items="items" logo="/nkui-hero.svg" title="NKUI Admin" v-model:collapsed="collapsed" />
  </div>
</Demo>
</ClientOnly>

<script setup>
import { ref } from 'vue'
const active = ref('dashboard')
const collapsed = ref(false)
const items = [
  { key: 'dashboard', label: '工作台', icon: 'home', group: '概览' },
  { key: 'analytics', label: '数据分析', icon: 'chart', group: '概览', badge: 'NEW' },
  {
    key: 'users',
    label: '用户管理',
    icon: 'user',
    group: '业务管理',
    children: [
      { key: 'users-list', label: '用户列表' },
      { key: 'users-role', label: '角色权限' },
    ],
  },
  { key: 'orders', label: '订单中心', icon: 'layers', group: '业务管理', badge: 12 },
  { key: 'settings', label: '系统设置', icon: 'settings', group: '系统' },
]
</script>

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| items | `SidebarItem[]` | `[]` | 菜单项，可通过 `group` 分组 |
| modelValue | `string \| number` | — | 当前激活项 key（支持 `v-model`） |
| title | `string` | `'NKUI'` | 品牌标题 |
| logo | `string` | — | 品牌 Logo 图片地址 |
| icon | `string` | `'layers'` | 无 Logo 时的品牌图标 |
| width | `string` | `'240px'` | 展开宽度 |
| collapsedWidth | `string` | `'64px'` | 折叠宽度 |
| collapsed | `boolean` | `false` | 是否折叠（支持 `v-model:collapsed`） |
| collapsible | `boolean` | `true` | 是否显示折叠按钮 |
| defaultExpandedKeys | `(string \| number)[]` | `[]` | 默认展开的父级 key |

```ts
interface SidebarItem {
  key: string | number
  label: string
  icon?: string
  badge?: string | number
  group?: string
  disabled?: boolean
  children?: SidebarItem[]
}
```

| 事件 | 参数 | 说明 |
|------|------|------|
| update:modelValue | `(key)` | 激活项变化 |
| update:collapsed | `(collapsed)` | 折叠状态变化 |
| select | `(item)` | 选中菜单项 |
| toggle | `(item)` | 展开/收起子菜单 |

| 插槽 | 作用域参数 | 说明 |
|------|-----------|------|
| header | `{ collapsed }` | 自定义品牌区 |
| footer | `{ collapsed }` | 底部用户信息 / 操作区 |
