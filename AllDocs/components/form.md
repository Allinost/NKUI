# Form 表单

用于组织表单字段、统一管理校验规则与提交/重置行为。

## 基础用法

<ClientOnly>
<Demo>
  <Form :model="model" :rules="rules" label-position="left" @submit="onSubmit">
    <FormItem label="用户名" prop="name" required>
      <Input v-model="model.name" placeholder="请输入用户名" />
    </FormItem>
    <FormItem label="邮箱" prop="email" required help="用于接收通知">
      <Input v-model="model.email" placeholder="请输入邮箱" />
    </FormItem>
    <FormItem label="备注" prop="remark">
      <Textarea v-model="model.remark" placeholder="选填" />
    </FormItem>
    <Toolbar>
      <Button native-type="submit">提交</Button>
      <Button variant="outline" type="button" @click="reset">重置</Button>
    </Toolbar>
  </Form>
</Demo>
</ClientOnly>

<script setup>
import { reactive } from 'vue'
const model = reactive({ name: '', email: '', remark: '' })
const rules = {
  name: [{ required: true, message: '请输入用户名' }],
  email: [
    { required: true, message: '请输入邮箱' },
    { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '邮箱格式不正确' },
  ],
}
function reset() {
  model.name = ''
  model.email = ''
  model.remark = ''
}
function onSubmit(value) {
  console.log('submit', value)
}
</script>

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model | `Record<string, any>` | — | 表单数据对象 |
| rules | `FormRules` | `{}` | 校验规则，按字段名配置 |
| label-width | `string` | `'96px'` | `label-position="left"` 时的标签宽度 |
| label-position | `'top' \| 'left'` | `'top'` | 标签位置，窄屏下 `left` 会自动回退为上下结构 |
| scroll-to-error | `boolean` | `true` | 提交校验失败时滚动并聚焦到第一个错误字段 |

### 规则类型

```ts
interface FormRule {
  required?: boolean
  message?: string
  min?: number
  max?: number
  pattern?: RegExp
  validator?: (value: any, model: Record<string, any>) => string | boolean | null | undefined | Promise<string | boolean | null | undefined>
}

type FormRules = Record<string, FormRule | FormRule[]>
```

| 事件 | 参数 | 说明 |
|------|------|------|
| submit | `(model: Record<string, any>)` | 校验通过后提交 |
| validate | `(prop: string, valid: boolean)` | 单个字段校验完成 |

| 方法（ref） | 说明 |
|-------------|------|
| `validate()` | 校验全部配置了规则的字段，返回 `Promise<boolean>` |
| `validateField(prop)` | 校验单个字段 |
| `clearValidate(prop?)` | 清除指定字段或全部错误 |
| `resetFields()` | 重置模型为初始快照并清除错误 |

## 交互说明

- 字段失焦时校验；字段已有错误时，输入会即时重新校验。`validator` 支持返回 Promise 实现异步校验。
- 提交校验失败时默认滚动并聚焦到第一个错误字段，可设置 `:scroll-to-error="false"` 关闭。
- `FormItem` 会通过注入把错误状态传给内部的 `Input` / `Textarea` / `Select`，自动显示错误边框与 `aria-invalid`。
- 表单内的按钮建议使用 `native-type="submit"` 或 `type="button"`，避免误提交。
