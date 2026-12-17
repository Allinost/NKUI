# Steps 步骤条

用于展示操作流程、分步表单或任务进度，支持水平 / 垂直方向、完成 / 进行中 / 错误状态与点击切换。

## 基础用法

<ClientOnly>
<Demo>
  <Steps v-model="step" :items="steps" />
  <Toolbar style="margin-top:16px">
    <Button size="sm" variant="outline" :disabled="step === 0" @click="step--">上一步</Button>
    <Button size="sm" :disabled="step === steps.length - 1" @click="step++">下一步</Button>
  </Toolbar>
</Demo>
</ClientOnly>

## 垂直模式与错误状态

<ClientOnly>
<Demo>
  <Steps
    :model-value="1"
    direction="vertical"
    :items="[
      { title: '填写资料', description: '基本信息' },
      { title: '实名认证', description: '认证失败，请重试', status: 'error' },
      { title: '开通服务', description: '选择套餐' },
    ]"
  />
</Demo>
</ClientOnly>

<script setup>
import { ref } from 'vue'
const step = ref(1)
const steps = [
  { title: '填写基础信息', description: '创建账号与组织资料' },
  { title: '配置权限角色', description: '分配管理员与成员' },
  { title: '邀请团队成员', description: '通过邮箱批量邀请' },
  { title: '完成初始化', description: '进入工作台' },
]
</script>

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| items | `StepItem[]` | `[]` | 步骤列表 |
| modelValue | `number` | `0` | 当前步骤索引 |
| direction | `'horizontal' \| 'vertical'` | `'horizontal'` | 排列方向 |
| size | `'sm' \| 'md'` | `'md'` | 尺寸 |
| clickable | `boolean` | `true` | 是否允许点击切换步骤 |

```ts
interface StepItem {
  title: string
  description?: string
  icon?: string
  disabled?: boolean
  status?: 'wait' | 'process' | 'finish' | 'error'
}
```

| Event | 参数 | 说明 |
|-------|------|------|
| update:modelValue | `(index: number)` | 当前步骤变化 |
| change | `(index: number)` | 步骤切换 |

## 响应式与无障碍

- 水平模式在窄屏下支持横向滑动，每个步骤保留最小宽度避免文字挤压。
- 触发按钮支持键盘聚焦，当前步骤输出 `aria-current="step"`；禁用步骤不可点击并降低透明度。
