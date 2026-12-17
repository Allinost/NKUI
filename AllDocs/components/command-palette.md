# CommandPalette 命令面板

全局命令检索面板，支持 `⌘/Ctrl + K` 快捷键、分组展示、关键词过滤、键盘导航与滚动锁定。

## 基础用法

<ClientOnly>
<Demo>
  <Space wrap>
    <Button @click="open = true">打开命令面板</Button>
    <span style="font-size:12px;color:#888">或按 Ctrl / ⌘ + K</span>
  </Space>
</Demo>
</ClientOnly>

<ClientOnly>
  <CommandPalette v-model="open" :items="items" @select="onSelect" />
</ClientOnly>

<script setup>
import { ref } from 'vue'
const open = ref(false)
const items = [
  { id: 'home', label: '返回首页', description: '导航到首页', group: '导航', icon: 'home', shortcut: 'G H' },
  { id: 'theme', label: '切换主题', description: '浅色 / 深色模式', group: '操作', icon: 'sun', keywords: ['theme', 'dark', '主题'] },
  { id: 'copy', label: '复制链接', description: '复制当前页面地址', group: '操作', icon: 'link' },
  { id: 'archived', label: '已归档项目', description: '暂无权限访问', group: '操作', icon: 'file', disabled: true },
]
function onSelect(item) {
  open.value = false
  console.log('selected', item.id)
}
</script>

## API

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `boolean` | `false` | 是否打开（支持 `v-model`） |
| items | `CommandItem[]` | `[]` | 命令列表 |
| placeholder | `string` | `'输入关键词搜索命令...'` | 搜索框占位文本 |
| emptyText | `string` | `'没有找到匹配的命令'` | 无匹配文案 |
| closeOnSelect | `boolean` | `true` | 选中后自动关闭 |
| shortcutEnabled | `boolean` | `true` | 启用 `⌘/Ctrl + K` 全局快捷键 |

```ts
interface CommandItem {
  id?: string | number
  label: string
  description?: string
  group?: string
  icon?: string
  keywords?: string[]
  shortcut?: string
  disabled?: boolean
}
```

| Event | 参数 | 说明 |
|-------|------|------|
| update:modelValue | `(open: boolean)` | 打开 / 关闭 |
| select | `(item: CommandItem)` | 选中命令 |
| search | `(query: string)` | 搜索词变化 |

| 方法（ref） | 说明 |
|-------------|------|
| `open()` | 打开面板 |
| `close()` | 关闭面板 |

## 交互说明

- 打开后自动聚焦输入框，关闭后恢复原焦点并解除页面滚动锁定。
- 支持 `↑` / `↓` 循环切换、`Home` / `End` 跳转、`Enter` 选择、`Esc` 关闭，并跳过禁用项。
- Tab 焦点限制在面板内，`aria-activedescendant` 同步当前高亮项。
