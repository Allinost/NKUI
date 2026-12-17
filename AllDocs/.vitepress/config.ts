import { defineConfig } from 'vitepress'
import { resolve } from 'path'

export default defineConfig({
  title: 'NKUI',
  description: 'Cross-platform UI Framework with Unified Design System',
  lang: 'zh-CN',
  base: '/',
  head: [
    ['link', { rel: 'icon', href: '/nkui-logo.svg', type: 'image/svg+xml' }],
  ],
  srcExclude: [],
  vite: {
    resolve: {
      alias: {
        '@': resolve(__dirname, '../../Vue3/src'),
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
      silenceDeprecations: ['legacy-js-api'],
      additionalData: `@use "sass:map";\n@use "sass:color";\n@use "sass:list";\n@use "@/styles/tokens" as *;\n`,
        },
      },
    },
  },
  themeConfig: {
    logo: '/nkui-logo.svg',
    siteTitle: 'NKUI',
    nav: [
      { text: '指南', link: '/guide/getting-started', activeMatch: '/guide/' },
      { text: '组件', link: '/components/button', activeMatch: '/components/' },
      { text: '平台', link: '/platform/vue3', activeMatch: '/platform/' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '设计语言', link: '/guide/design-tokens' },
          ],
        },
      ],
      '/components/': [
        {
          text: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Icon 图标', link: '/components/icon' },
            { text: 'Tag 标签', link: '/components/tag' },
            { text: 'Badge 徽标', link: '/components/badge' },
            { text: 'Loading 加载', link: '/components/loading' },
          ],
        },
        {
          text: '表单组件',
          items: [
            { text: 'Input 输入框', link: '/components/input' },
            { text: 'Textarea 文本域', link: '/components/textarea' },
            { text: 'Switch 开关', link: '/components/switch' },
            { text: 'Checkbox 复选框', link: '/components/checkbox' },
            { text: 'Radio 单选框', link: '/components/radio' },
            { text: 'Select 选择器', link: '/components/select' },
            { text: 'Form 表单', link: '/components/form' },
            { text: 'FormItem 表单项', link: '/components/form-item' },
          ],
        },
        {
          text: '展示组件',
          items: [
            { text: 'Avatar 头像', link: '/components/avatar' },
            { text: 'Card 卡片', link: '/components/card' },
            { text: 'Divider 分割线', link: '/components/divider' },
            { text: 'Space 间距', link: '/components/space' },
            { text: 'Grid 栅格', link: '/components/grid' },
            { text: 'Progress 进度条', link: '/components/progress' },
            { text: 'Skeleton 骨架屏', link: '/components/skeleton' },
            { text: 'Empty 空状态', link: '/components/empty' },
            { text: 'Table 表格', link: '/components/table' },
          ],
        },
        {
          text: '导航组件',
          items: [
            { text: 'Tabs 标签页', link: '/components/tabs' },
            { text: 'Breadcrumb 面包屑', link: '/components/breadcrumb' },
            { text: 'Pagination 分页', link: '/components/pagination' },
          ],
        },
        {
          text: '页面模板',
          items: [
            { text: 'PageHeader 页头', link: '/components/page-header' },
            { text: 'Toolbar 工具栏', link: '/components/toolbar' },
          ],
        },
        {
          text: '高级组件',
          items: [
            { text: 'StatisticCard 统计卡片', link: '/components/statistic-card' },
            { text: 'Steps 步骤条', link: '/components/steps' },
            { text: 'Timeline 时间线', link: '/components/timeline' },
            { text: 'CommandPalette 命令面板', link: '/components/command-palette' },
            { text: 'ThemeCustomizer 主题定制', link: '/components/theme-customizer' },
            { text: 'Sidebar 侧边栏', link: '/components/sidebar' },
            { text: 'Navbar 导航栏', link: '/components/navbar' },
          ],
        },
        {
          text: '业务组件',
          items: [
          { text: 'Login 登录表单', link: '/components/login' },
          { text: 'Register 注册表单', link: '/components/register' },
          { text: 'Profile 个人信息', link: '/components/profile' },
            { text: 'List 列表', link: '/components/list' },
            { text: 'ProductCard 商品卡片', link: '/components/product-card' },
            { text: 'ProductList 商品列表', link: '/components/product-list' },
            { text: 'ProfileCard 名片卡', link: '/components/profile-card' },
          { text: 'TopNav 顶部导航', link: '/components/top-nav' },
            { text: 'BottomTab 底部Tab', link: '/components/bottom-tab' },
            { text: 'Calendar 日历', link: '/components/calendar' },
            { text: 'TodoTask 待办任务', link: '/components/todo-task' },
            { text: 'TodoTaskList 待办任务列表', link: '/components/todo-task-list' },
          ],
        },
        {
          text: '上传组件',
          items: [
            { text: 'FileUpload 文件上传', link: '/components/file-upload' },
            { text: 'ImageUpload 图片上传', link: '/components/image-upload' },
          ],
        },
        {
          text: '媒体组件',
          items: [
            { text: 'VideoPlayer 视频播放', link: '/components/video-player' },
            { text: 'ImageGallery 图片画廊', link: '/components/image-gallery' },
          { text: 'Weather 天气', link: '/components/weather' },
          { text: 'ImageCarousel 图片轮播', link: '/components/image-carousel' },
          { text: 'MusicPlayer 音乐播放', link: '/components/music-player' },
        ],
      },
      {
        text: '文档组件',
        items: [
          { text: 'PdfViewer PDF阅读', link: '/components/pdf-viewer' },
          { text: 'MarkdownViewer Markdown阅读', link: '/components/markdown-viewer' },
        ],
      },
        {
          text: '反馈组件',
          items: [
            { text: 'Dialog 对话框', link: '/components/dialog' },
            { text: 'Modal 高级弹窗', link: '/components/modal' },
            { text: 'Drawer 抽屉', link: '/components/drawer' },
            { text: 'Toast 消息提示', link: '/components/toast' },
            { text: 'Tooltip 文字提示', link: '/components/tooltip' },
            { text: 'Popover 弹出框', link: '/components/popover' },
          ],
        },
      ],
      '/platform/': [
        {
          text: '平台接入',
          items: [
            { text: 'Vue3', link: '/platform/vue3' },
            { text: '微信小程序', link: '/platform/miniprogram' },
          ],
        },
      ],
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Allinost/NKUI' },
    ],
    footer: {
      message: 'Apache-2.0 License',
      copyright: 'Copyright 2026 NKUI',
    },
  },
})
