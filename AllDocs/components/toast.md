# Toast 消息提示

轻量级消息反馈，支持程序化调用与模板渲染，内置状态图标、进度条、操作按钮、可关闭与多位置展示。

## 使用方式

```ts
import { NKMessage } from './components'

NKMessage.info('这是一条信息')
NKMessage.success('操作成功')
NKMessage.warning('请确认信息')
NKMessage.error('操作失败')
```

<ClientOnly>
<Demo>
  <Space wrap>
    <Button @click="show('info')">Info</Button>
    <Button type="success" @click="show('success')">Success</Button>
    <Button type="warning" @click="show('warning')">Warning</Button>
    <Button type="danger" @click="show('error')">Error</Button>
    <Button variant="outline" @click="showAdvanced">操作 + 进度</Button>
  </Space>
</Demo>
</ClientOnly>

<script setup>
import { NKMessage } from '../../Vue3/src/components'
function show(type) {
  const fn = NKMessage[type]
  if (fn) fn(`这是一条 ${type} 消息`)
}
function showAdvanced() {
  NKMessage.success({
    title: '更新完成',
    content: '组件库已更新到最新版本',
    position: 'top-right',
    duration: 5000,
    closable: true,
    showProgress: true,
    actionText: '撤销',
  })
}
</script>

## API

| 方法 | 说明 |
|------|------|
| `NKMessage.info / success / warning / error / loading` | 对应类型提示，返回关闭函数 |
| `showToast(options)` | 通用调用 |

`NKMessage.xxx` 支持传入字符串或配置对象：

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| content | `string` | — | 提示内容 |
| title | `string` | — | 可选标题 |
| type | `'info' \| 'success' \| 'warning' \| 'error' \| 'loading' \| 'text'` | `'info'` | 类型 |
| duration | `number` | `3000` | 展示时长（ms），0 为不自动关闭 |
| position | `'top' \| 'center' \| 'bottom' \| 'top-right' \| 'bottom-right'` | `'top'` | 展示位置 |
| closable | `boolean` | `false` | 显示关闭按钮 |
| actionText | `string` | — | 操作按钮文案 |
| onAction | `() => void` | — | 点击操作按钮回调 |
| showProgress | `boolean` | `false` | 显示进度条 |
| pauseOnHover | `boolean` | `true` | 悬停暂停自动关闭与进度 |
| onClose | `() => void` | — | 关闭回调 |

组件同样导出为 `NkToast`，可直接在模板中使用，支持 `message`、`title`、`type`、`duration`、`position`、`top`、`closable`、`actionText`、`showProgress`、`pauseOnHover` 等 props。
