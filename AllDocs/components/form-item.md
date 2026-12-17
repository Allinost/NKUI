# FormItem 表单项

配合 `Form` 使用，负责标签、必填标记、帮助文本、错误提示与字段联动。

## 基础用法

<ClientOnly>
<Demo>
  <Form :model="model" :rules="rules">
    <FormItem label="姓名" prop="name" required>
      <Input v-model="model.name" placeholder="请输入姓名" />
    </FormItem>
    <FormItem label="手机号" prop="phone" help="选填，用于登录验证">
      <Input v-model="model.phone" placeholder="请输入手机号" />
    </FormItem>
  </Form>
</Demo>
</ClientOnly>

<script setup>
import { reactive } from 'vue'
const model = reactive({ name: '', phone: '' })
const rules = {
  name: [{ required: true, message: '请输入姓名' }],
}
</script>

## 独立错误态

<ClientOnly>
<Demo>
  <FormItem label="备注" error="内容不能为空">
    <Input model-value="" placeholder="错误态" />
  </FormItem>
</Demo>
</ClientOnly>

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| label | `string` | — | 标签文本 |
| prop | `string` | — | 对应 `Form.model` 的字段名，支持 `a.b` 路径 |
| required | `boolean` | `false` | 显示必填星号；配置了 `required` 规则时也会自动显示 |
| help | `string` | — | 帮助说明文本 |
| error | `string` | — | 手动指定错误信息，优先级高于 Form 校验结果 |

## 行为说明

- 校验失败时错误信息带 `role="alert"`，并通过注入让内部控件获得 `aria-invalid` 与 `aria-describedby`。
- 标签使用 `for` 关联内部 `Input` / `Textarea`，点击标签可聚焦输入控件。
- 窄屏下 `label-position="left"` 会自动切换为上下布局，避免标签挤压输入区。
