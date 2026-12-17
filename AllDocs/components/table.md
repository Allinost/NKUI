# Table 表格

数据表格组件，支持排序、选择、加载态、空状态与窄屏卡片式响应布局。

## 基础用法

<ClientOnly>
<Demo>
  <Table :columns="columns" :data="data" />
</Demo>
</ClientOnly>

## 选择与自定义单元格

<ClientOnly>
<Demo>
  <Table v-model:selection="selected" :columns="columns" :data="data" selectable striped bordered row-clickable>
    <template #cell-role="{ row }">
      <Tag size="sm" :type="row.role === '管理员' ? 'primary' : 'neutral'" variant="light">{{ row.role }}</Tag>
    </template>
  </Table>
  <p style="margin-top:8px;font-size:12px">已选择 {{ selected.length }} 项</p>
</Demo>
</ClientOnly>

<script setup>
import { ref } from 'vue'
const columns = [
  { key: 'name', title: '姓名', sortable: true },
  { key: 'role', title: '角色' },
  { key: 'score', title: '评分', align: 'right', sortable: true },
]
const data = [
  { id: 1, name: '张三', role: '管理员', score: 98 },
  { id: 2, name: '李四', role: '编辑', score: 86 },
  { id: 3, name: '王五', role: '访客', score: 72 },
]
const selected = ref([])
</script>

## 响应式行为

默认 `responsive` 开启：宽度 ≤ 640px 时表格会转换为卡片列表，每个单元格左侧显示列标题（`data-label`）；选择列会显示独立的“全选”工具条。

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| columns | `NkTableColumn[]` | — | 列配置 |
| data | `any[]` | `[]` | 行数据 |
| rowKey | `string` | `'id'` | 行唯一键 |
| loading | `boolean` | `false` | 加载态；无数据时显示骨架行，有数据时覆盖加载遮罩 |
| emptyText | `string` | `'暂无数据'` | 空状态文案 |
| size | `'sm' \| 'md'` | `'md'` | 尺寸 |
| striped | `boolean` | `false` | 斑马纹 |
| bordered | `boolean` | `false` | 显示竖向分隔线 |
| selectable | `boolean` | `false` | 显示选择列，配合 `v-model:selection` |
| selection | `any[]` | `[]` | 已选行 |
| remoteSort | `boolean` | `false` | 远程排序（组件不自动排序） |
| sortCycle | `boolean` | `false` | 排序循环：升序 → 降序 → 取消排序 |
| rowSelectable | `(row) => boolean` | — | 控制某一行是否可勾选，不可勾选行会从全选范围排除 |
| rowClickable | `boolean` | `false` | 行可点击样式 |
| responsive | `boolean` | `true` | 窄屏卡片布局 |
| skeletonRows | `number` | `4` | 加载骨架行数 |

```ts
interface NkTableColumn {
  key: string
  title: string
  width?: number | string
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
  formatter?: (row: any) => string | number | null | undefined
}
```

| 事件 | 参数 | 说明 |
|------|------|------|
| update:selection | `(rows: any[])` | 选择变化 |
| sort-change | `({ key, order })` | 排序变化，`order` 为 `'asc' \| 'desc'` |
| row-click | `(row, index)` | 行点击 |

| Slot | 说明 |
|------|------|
| `cell-{key}` | 自定义某列单元格，作用域参数 `{ row, index, value }` |
| empty | 自定义空状态 |

## 交互说明

- 可排序表头支持鼠标点击与键盘 `Enter` / `Space`，并输出 `aria-sort`。
- 移动端卡片模式保留“全选”操作条，避免表头隐藏后无法全选。
