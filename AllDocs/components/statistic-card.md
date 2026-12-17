# StatisticCard 统计卡片

面向数据看板与业务概览的指标卡片，支持数字格式化、趋势展示、迷你趋势图、图标与加载骨架。

## 基础用法

<ClientOnly>
<Demo>
  <Row :gutter="16">
    <Col :span="24" :sm="12" :lg="6">
      <StatisticCard
        title="总收入"
        subtitle="本月累计"
        :value="128650"
        prefix="¥"
        :trend="12.5"
        trend-label="较上月"
        icon="chart"
        color="primary"
        :sparkline="[12, 18, 15, 24, 22, 30, 28, 36]"
      />
    </Col>
    <Col :span="24" :sm="12" :lg="6">
      <StatisticCard
        title="活跃用户"
        subtitle="近 7 日"
        :value="8642"
        :trend="-3.2"
        trend-label="较上周"
        icon="user"
        color="success"
        :sparkline="[20, 22, 21, 25, 24, 29, 31, 34]"
      />
    </Col>
    <Col :span="24" :sm="12" :lg="6">
      <StatisticCard
        title="转化率"
        :value="63.8"
        suffix="%"
        :precision="1"
        :trend="0"
        trend-label="保持稳定"
        icon="layers"
        color="warning"
      />
    </Col>
    <Col :span="24" :sm="12" :lg="6">
      <StatisticCard title="加载中" :value="0" loading color="info" />
    </Col>
  </Row>
</Demo>
</ClientOnly>

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | `string` | — | 指标标题（必填） |
| subtitle | `string` | — | 副标题 |
| value | `number \| string` | — | 指标值；数字支持 precision 与千分位格式 |
| prefix / suffix | `string` | — | 前缀 / 后缀 |
| precision | `number` | `0` | 小数位数 |
| trend | `number` | — | 趋势百分比，正数向上、负数向下、0 为持平 |
| trendLabel | `string` | — | 趋势说明文案 |
| footnote | `string` | — | 无趋势时显示的脚注 |
| icon | `string` | — | 右上角图标名 |
| color | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'accent'` | `'primary'` | 主题强调色 |
| sparkline | `number[]` | — | 迷你趋势图数据（至少 2 项） |
| loading | `boolean` | `false` | 加载骨架 |
| animated | `boolean` | `true` | 数值变化动画（尊重 reduced-motion） |
