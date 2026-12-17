# Timeline 时间线

用于展示版本记录、审批流程、活动动态等按时间排列的信息。

## 基础用法

<ClientOnly>
<Demo>
  <Timeline :items="items" />
</Demo>
</ClientOnly>

<script setup>
const items = [
  { title: '发布了 v1.0.0-alpha', content: '完成 Vue3、小程序与 Flutter 基础组件库的首轮架构搭建。', time: '09:30', type: 'primary', icon: 'star' },
  { title: '代码评审通过', content: 'Form 异步校验与 Table 响应式布局已通过评审。', time: '11:15', type: 'success', icon: 'check' },
  { title: '新增高级组件', content: 'CommandPalette、StatisticCard、Steps、Timeline 已加入组件库。', time: '14:20', type: 'info', icon: 'layers' },
  { title: '待处理：主题回归', content: '继续检查深色模式下的图表配色与对比度。', time: '17:00', type: 'warning', icon: 'clock' },
]
</script>

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| items | `TimelineItem[]` | `[]` | 时间线节点 |

```ts
interface TimelineItem {
  title: string
  content?: string
  time?: string
  icon?: string
  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'
  color?: string
}
```

| Slot | 作用域参数 | 说明 |
|------|-----------|------|
| item | `{ item, index }` | 自定义节点下方内容 |
