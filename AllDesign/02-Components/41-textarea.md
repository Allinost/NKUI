# Textarea 文本域

多行文本输入控件，与 Input 共享尺寸、主题、错误态与表单联动规范。

## 设计规范

### 尺寸

| Size | 字号 | 内边距 | 圆角 |
|------|------|--------|------|
| sm | 12px | 8px 10px | 8px |
| md（默认） | 14px | 10px 12px | 8px |
| lg | 16px | 12px 16px | 12px |

### 状态

- 默认：`neutral-300` 边框，`neutral-0` 背景
- 悬浮：边框变为 `neutral-400`
- 聚焦：`primary-500` 边框 + 3px 14% 透明度光圈
- 错误：`error` 边框 + 3% 背景混合
- 禁用：`neutral-100` 背景，透明度/光标禁用态

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `string` | `''` | 绑定值 |
| size | `'sm' \| 'md' \| 'lg'` | `'md'` | 尺寸 |
| rows | `number` | `3` | 默认行数 |
| placeholder | `string` | `''` | 占位文本 |
| label | `string` | `''` | 标签文字 |
| clearable | `boolean` | `false` | 可清除 |
| disabled / readonly | `boolean` | `false` | 禁用 / 只读 |
| error | `string` | `''` | 错误文案（独立使用时展示边框与提示） |
| maxlength | `number` | — | 最大长度 |
| name / autocomplete / id | `string` | — | 原生属性透传 |

## 表单联动

在 `FormItem` 内使用时，会自动继承其 `id`、`error` 状态与无障碍属性，无需手动绑定 `error`。
