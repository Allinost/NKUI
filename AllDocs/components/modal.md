# Modal 高级弹窗

基于 Dialog 封装的语义化确认弹窗，支持状态图标、异步确认 loading、失败时保持打开以及危险操作配色。

## 基础用法

<ClientOnly>
<Demo>
  <Space wrap>
    <Button type="danger" variant="outline" @click="open = true">删除确认</Button>
    <Button type="primary" @click="openSuccess = true">成功提示</Button>
  </Space>
</Demo>
</ClientOnly>

<ClientOnly>
  <Modal
    v-model="open"
    title="删除确认"
    type="danger"
    confirm-text="确认删除"
    :before-confirm="beforeConfirm"
    @confirm="onConfirm"
  >
    <p>确定要删除该配置吗？此操作不可恢复。</p>
  </Modal>
  <Modal
    v-model="openSuccess"
    title="操作成功"
    type="success"
    content="数据已成功同步到所有节点。"
    :show-cancel="false"
    confirm-text="知道了"
  />
</ClientOnly>

<script setup>
import { ref } from 'vue'
const open = ref(false)
const openSuccess = ref(false)
function beforeConfirm() {
  return new Promise((resolve) => setTimeout(() => resolve(true), 800))
}
function onConfirm() {
  console.log('confirmed')
}
</script>

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `boolean` | `false` | 是否显示（支持 `v-model`） |
| title | `string` | `'确认操作'` | 标题 |
| content | `string` | `''` | 内容文本，也可使用默认插槽 |
| type | `'default' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 语义类型，影响图标与确认按钮颜色 |
| size | `'sm' \| 'md' \| 'lg'` | `'md'` | 尺寸 |
| width | `string \| number` | — | 自定义宽度 |
| confirmText / cancelText | `string` | `'确认'` / `'取消'` | 按钮文案 |
| showCancel | `boolean` | `true` | 是否显示取消按钮 |
| closeOnConfirm | `boolean` | `true` | 确认后是否自动关闭 |
| loading | `boolean` | `false` | 外部控制的确认 loading |
| beforeConfirm | `() => boolean \| void \| Promise<boolean \| void>` | — | 确认前异步钩子，返回 `false` 或抛错时保持打开 |

| 事件 | 说明 |
|------|------|
| update:modelValue | 显示状态变化 |
| confirm | 确认完成 |
| cancel | 取消 |
| close | 关闭 |

| 插槽 | 说明 |
|------|------|
| default | 弹窗内容（可包含多段说明） |
| title | 自定义标题 |
| footer | 自定义底部操作区 |
