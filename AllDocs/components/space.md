# Space 间距

控制子元素间距的布局组件。

## 基础用法

<ClientOnly>
<Demo>
  <Space>
    <Button size="sm">按钮 A</Button>
    <Button size="sm">按钮 B</Button>
    <Button size="sm">按钮 C</Button>
  </Space>
</Demo>
</ClientOnly>

## 垂直排列

<ClientOnly>
<Demo>
  <Space vertical>
    <Button size="sm" block>行一</Button>
    <Button size="sm" block>行二</Button>
  </Space>
</Demo>
</ClientOnly>

## 间距尺寸

<ClientOnly>
<Demo>
  <Space size="xl">
    <Button size="sm">左</Button>
    <Button size="sm">右</Button>
  </Space>
</Demo>
</ClientOnly>

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| direction | `'horizontal' \| 'vertical'` | `'horizontal'` | 排列方向 |
| vertical | `boolean` | `false` | 垂直排列（`direction="vertical"` 的简写，二者等价） |
| size | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl' \| '3xl' \| number` | `'md'` | 间距大小，数字时为像素值 |
| align | `'start' \| 'center' \| 'end' \| 'baseline' \| 'stretch'` | `'start'` | 交叉轴对齐 |
| wrap | `boolean` | `false` | 水平排列时是否允许自动换行（窄屏按钮组建议开启） |
| inline | `boolean` | `false` | 是否使用 `span` 行内元素渲染 |
