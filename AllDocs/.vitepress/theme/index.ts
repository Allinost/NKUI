import DefaultTheme from 'vitepress/theme'
import type { App } from 'vue'
import './style.css'

// Sync VitePress `.dark` class with NKUI's `data-theme` attribute
if (typeof window !== 'undefined') {
  const html = document.documentElement
  function syncTheme() {
    html.setAttribute('data-theme', html.classList.contains('dark') ? 'dark' : 'light')
  }
  syncTheme()
  new MutationObserver(syncTheme).observe(html, { attributes: true, attributeFilter: ['class'] })
}

import NkButton from '../../../Vue3/src/components/Button.vue'
import NkInput from '../../../Vue3/src/components/Input.vue'
import NkTextarea from '../../../Vue3/src/components/Textarea.vue'
import NkIcon from '../../../Vue3/src/components/Icon.vue'
import NkTag from '../../../Vue3/src/components/Tag.vue'
import NkBadge from '../../../Vue3/src/components/Badge.vue'
import NkLoading from '../../../Vue3/src/components/Loading.vue'
import NkSwitch from '../../../Vue3/src/components/Switch.vue'
import NkCheckbox from '../../../Vue3/src/components/Checkbox.vue'
import NkRadio from '../../../Vue3/src/components/Radio.vue'
import NkDivider from '../../../Vue3/src/components/Divider.vue'
import NkSpace from '../../../Vue3/src/components/Space.vue'
import NkAvatar from '../../../Vue3/src/components/Avatar.vue'
import NkCard from '../../../Vue3/src/components/Card.vue'
import NkEmpty from '../../../Vue3/src/components/Empty.vue'
import NkSkeleton from '../../../Vue3/src/components/Skeleton.vue'
import NkDialog from '../../../Vue3/src/components/Dialog.vue'
import NkDrawer from '../../../Vue3/src/components/Drawer.vue'
import NkSelect from '../../../Vue3/src/components/Select.vue'
import NkTooltip from '../../../Vue3/src/components/Tooltip.vue'
import NkPopover from '../../../Vue3/src/components/Popover.vue'
import NkTabs from '../../../Vue3/src/components/Tabs.vue'
import NkBreadcrumb from '../../../Vue3/src/components/Breadcrumb.vue'
import NkPagination from '../../../Vue3/src/components/Pagination.vue'
import NkRow from '../../../Vue3/src/components/Row.vue'
import NkCol from '../../../Vue3/src/components/Col.vue'
import NkProgress from '../../../Vue3/src/components/Progress.vue'
import NkProfileCard from '../../../Vue3/src/components/ProfileCard.vue'
import NkLogin from '../../../Vue3/src/components/Login.vue'
import NkRegister from '../../../Vue3/src/components/Register.vue'
import NkProfile from '../../../Vue3/src/components/Profile.vue'
import NkList from '../../../Vue3/src/components/List.vue'
import NkListItem from '../../../Vue3/src/components/ListItem.vue'
import NkTopNav from '../../../Vue3/src/components/TopNav.vue'
import NkBottomTab from '../../../Vue3/src/components/BottomTab.vue'
import NkCalendar from '../../../Vue3/src/components/Calendar.vue'
import NkFileUpload from '../../../Vue3/src/components/FileUpload.vue'
import NkImageUpload from '../../../Vue3/src/components/ImageUpload.vue'
import NkVideoPlayer from '../../../Vue3/src/components/VideoPlayer.vue'
import NkImageGallery from '../../../Vue3/src/components/ImageGallery.vue'
import NkWeather from '../../../Vue3/src/components/Weather.vue'
import NkImageCarousel from '../../../Vue3/src/components/ImageCarousel.vue'
import NkPdfViewer from '../../../Vue3/src/components/PdfViewer.vue'
import NkMarkdownViewer from '../../../Vue3/src/components/MarkdownViewer.vue'
import NkMusicPlayer from '../../../Vue3/src/components/MusicPlayer.vue'
import NkProductCard from '../../../Vue3/src/components/ProductCard.vue'
import NkProductList from '../../../Vue3/src/components/ProductList.vue'
import NkTodoTask from '../../../Vue3/src/components/TodoTask.vue'
import NkTodoTaskList from '../../../Vue3/src/components/TodoTaskList.vue'
import NkTable from '../../../Vue3/src/components/Table.vue'
import NkForm from '../../../Vue3/src/components/Form.vue'
import NkFormItem from '../../../Vue3/src/components/FormItem.vue'
import NkPageHeader from '../../../Vue3/src/components/PageHeader.vue'
import NkToolbar from '../../../Vue3/src/components/Toolbar.vue'
import NkStatisticCard from '../../../Vue3/src/components/StatisticCard.vue'
import NkSteps from '../../../Vue3/src/components/Steps.vue'
import NkTimeline from '../../../Vue3/src/components/Timeline.vue'
import NkCommandPalette from '../../../Vue3/src/components/CommandPalette.vue'
import NkThemeCustomizer from '../../../Vue3/src/components/ThemeCustomizer.vue'
import NkSidebar from '../../../Vue3/src/components/Sidebar.vue'
import NkNavbar from '../../../Vue3/src/components/Navbar.vue'
import NkModal from '../../../Vue3/src/components/Modal.vue'
import { addIcon } from '../../../Vue3/src/utils/icon-registry'
import { NKMessage, showToast } from '../../../Vue3/src/utils/message'
import '../../../Vue3/src/styles/_theme.css'
import DemoBlock from './components/DemoBlock.vue'

const icons: Record<string, string> = {
  close: '<svg viewBox="0 0 16 16"><path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/></svg>',
  check: '<svg viewBox="0 0 16 16"><path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/></svg>',
  info: '<svg viewBox="0 0 16 16"><path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zM7.5 6h1a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5zM8 4.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>',
  warning: '<svg viewBox="0 0 16 16"><path d="M7.938 2.016a.13.13 0 0 1 .124 0l6.857 11.857c.077.133-.019.287-.14.287H1.22c-.12 0-.216-.154-.14-.287L7.938 2.016zM8 5.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 1 0V6a.5.5 0 0 0-.5-.5zM8 10.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>',
  error: '<svg viewBox="0 0 16 16"><path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zM5.854 5.146a.5.5 0 1 1 .708-.708L8 6.293l1.646-1.647a.5.5 0 1 1 .708.708L8.707 7l1.647 1.646a.5.5 0 1 1-.708.708L8 7.707l-1.646 1.647a.5.5 0 1 1-.708-.708L7.293 7 5.854 5.854z"/></svg>',
  success: '<svg viewBox="0 0 16 16"><path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm3.646 4.646-4 4a.5.5 0 0 1-.708 0l-2-2a.5.5 0 1 1 .708-.708L7.5 8.293l3.646-3.647a.5.5 0 0 1 .708.708z"/></svg>',
  'arrow-left': '<svg viewBox="0 0 16 16"><path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/></svg>',
  'arrow-right': '<svg viewBox="0 0 16 16"><path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/></svg>',
  sun: '<svg viewBox="0 0 16 16"><path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z"/></svg>',
  moon: '<svg viewBox="0 0 16 16"><path d="M6 .278a.768.768 0 0 1 .08.858 7.208 7.208 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277.527 0 1.04-.055 1.533-.16a.787.787 0 0 1 .81.316.733.733 0 0 1-.031.893A8.349 8.349 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.752.752 0 0 1 6 .278z"/></svg>',
  upload: '<svg viewBox="0 0 16 16"><path d="M8 1a1 1 0 0 1 1 1v6h3a1 1 0 0 1 .7 1.7l-4 4a1 1 0 0 1-1.4 0l-4-4A1 1 0 0 1 4 8h3V2a1 1 0 0 1 1-1z"/></svg>',
  file: '<svg viewBox="0 0 16 16"><path d="M4 1h5.5L13 4.5V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zm6.5 4H10V2.5L10.5 5z"/></svg>',
  plus: '<svg viewBox="0 0 16 16"><path d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2z"/></svg>',
  home: '<svg viewBox="0 0 16 16"><path d="M8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4.5a.5.5 0 0 0 .5-.5v-4h2v4a.5.5 0 0 0 .5.5H14a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.354 1.146z"/></svg>',
  search: '<svg viewBox="0 0 16 16"><path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/></svg>',
  user: '<svg viewBox="0 0 16 16"><path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/><path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"/></svg>',
  refresh: '<svg viewBox="0 0 16 16"><path fill-rule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z"/><path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z"/></svg>',
  clock: '<svg viewBox="0 0 16 16"><path d="M8 3.5a.5.5 0 0 1 .5.5V8a.5.5 0 0 1-.5.5H5a.5.5 0 0 1 0-1h2.5V4a.5.5 0 0 1 .5-.5z"/><path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8z"/></svg>',
  bell: '<svg viewBox="0 0 16 16"><path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2z"/><path d="M8 1.918l-.797.161A4.002 4.002 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4.002 4.002 0 0 0-3.203-3.92L8 1.917zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 1 0 1 1 1.99 0A5.002 5.002 0 0 1 13 6c0 .88.32 4.2 1.22 6z"/></svg>',
  star: '<svg viewBox="0 0 16 16"><path d="M8 1.5l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.3l-3.8 2 .7-4.3-3.1-3 4.3-.6L8 1.5z"/></svg>',
  layers: '<svg viewBox="0 0 16 16"><path d="M8 1l7 4-7 4-7-4 7-4zm0 1.7L3.4 5 8 7.3 12.6 5 8 2.7zM1 8l7 4 7-4 .9 1.5-7.9 4.5-7.9-4.5L1 8zm0 3l7 4 7-4 .9 1.5-7.9 4.5-7.9-4.5L1 11z"/></svg>',
  chart: '<svg viewBox="0 0 16 16"><path d="M2 10h2v4H2v-4zm3.3-3h2v7h-2V7zm3.4-4h2v11h-2V3zM12 6h2v8h-2V6z"/></svg>',
  shield: '<svg viewBox="0 0 16 16"><path d="M8 1l6 2v5c0 3.5-2.5 6-6 7-3.5-1-6-3.5-6-7V3l6-2zm0 1.6L3.5 4v4c0 2.5 1.7 4.5 4.5 5.4 2.8-.9 4.5-2.9 4.5-5.4V4L8 2.6z"/></svg>',
  grid: '<svg viewBox="0 0 16 16"><path d="M2 2h5v5H2V2zm1.5 1.5v2h2v-2h-2zM9 2h5v5H9V2zm1.5 1.5v2h2v-2h-2zM2 9h5v5H2V9zm1.5 1.5v2h2v-2h-2zM9 9h5v5H9V9zm1.5 1.5v2h2v-2h-2z"/></svg>',
  box: '<svg viewBox="0 0 16 16"><path d="M8 1l6 3v8l-6 3-6-3V4l6-3zm0 1.7L3.7 4.6 8 6.5l4.3-1.9L8 2.7zM3 5.6v5.6l4 2V7.6l-4-2zm10 0-4 2v5.6l4-2V5.6z"/></svg>',
  image: '<svg viewBox="0 0 16 16"><path d="M2 3h12v10H2V3zm1.5 1.5v7h9v-7h-9zm1.5 1h2v2H5V5.5zm3 3.5l1.5-2 1.5 2 1.5-1 1 1.5H5l2.5-2.5z"/></svg>',
  link: '<svg viewBox="0 0 16 16"><path d="M6.5 3A3.5 3.5 0 0 0 3 6.5c0 .6.2 1.2.4 1.7l1.1-1.1a2 2 0 0 1-.5-1.3A2.5 2.5 0 0 1 6.5 4H8V3H6.5zm3 0H8v1h1.5A2.5 2.5 0 0 1 12 6.5c0 .5-.2 1-.5 1.3l1.1 1.1c.3-.5.4-1.1.4-1.7A3.5 3.5 0 0 0 9.5 3zM5 7l-1 1 2 2 1-1-2-2zm4 0-2 2 1 1 2-2-1-1zm-3 3-1 1 1 1 1-1-1-1z"/></svg>',
  settings: '<svg viewBox="0 0 16 16"><path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM8 7a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/><path d="M6.8 1h2.4l.4 1.6 1.2.7 1.6-.5 1.2 2.1-1.2 1.2v1.4l1.2 1.2-1.2 2.1-1.6-.5-1.2.7-.4 1.6H6.8l-.4-1.6-1.2-.7-1.6.5-1.2-2.1 1.2-1.2V5.3L2.4 4.1 3.6 2l1.6.5 1.2-.7L6.8 1z"/></svg>',
  menu: '<svg viewBox="0 0 16 16"><path d="M2 3.5h12v1.5H2zM2 7.25h12v1.5H2zM2 11h12v1.5H2z"/></svg>',
}
Object.entries(icons).forEach(([name, svg]) => addIcon(name, svg))

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: App }) {
    const componentMap: [any, string][] = [
      [NkButton, 'Button'],       [NkInput, 'Input'], [NkTextarea, 'Textarea'], [NkIcon, 'Icon'],
      [NkTag, 'Tag'], [NkBadge, 'Badge'], [NkLoading, 'Loading'],
      [NkSwitch, 'Switch'], [NkCheckbox, 'Checkbox'], [NkRadio, 'Radio'],
      [NkDivider, 'Divider'], [NkSpace, 'Space'],
      [NkAvatar, 'Avatar'], [NkCard, 'Card'],
      [NkEmpty, 'Empty'], [NkSkeleton, 'Skeleton'],
      [NkDialog, 'Dialog'], [NkDrawer, 'Drawer'],
      [NkSelect, 'Select'], [NkTooltip, 'Tooltip'], [NkPopover, 'Popover'],
      [NkTabs, 'Tabs'], [NkBreadcrumb, 'Breadcrumb'], [NkPagination, 'Pagination'],
      [NkRow, 'Row'], [NkCol, 'Col'], [NkProgress, 'Progress'],
      [NkLogin, 'Login'], [NkRegister, 'Register'], [NkProfile, 'Profile'],
      [NkList, 'List'], [NkListItem, 'ListItem'],
      [NkProfileCard, 'ProfileCard'], [NkTopNav, 'TopNav'], [NkBottomTab, 'BottomTab'],
      [NkCalendar, 'Calendar'], [NkFileUpload, 'FileUpload'], [NkImageUpload, 'ImageUpload'],
      [NkVideoPlayer, 'VideoPlayer'], [NkImageGallery, 'ImageGallery'], [NkWeather, 'Weather'],
      [NkImageCarousel, 'ImageCarousel'], [NkPdfViewer, 'PdfViewer'], [NkMarkdownViewer, 'MarkdownViewer'],
      [NkMusicPlayer, 'MusicPlayer'],
      [NkProductCard, 'ProductCard'], [NkProductList, 'ProductList'],
      [NkTodoTask, 'TodoTask'], [NkTodoTaskList, 'TodoTaskList'],
      [NkTable, 'Table'], [NkForm, 'Form'], [NkFormItem, 'FormItem'],
      [NkPageHeader, 'PageHeader'], [NkToolbar, 'Toolbar'],
      [NkStatisticCard, 'StatisticCard'], [NkSteps, 'Steps'],
      [NkTimeline, 'Timeline'], [NkCommandPalette, 'CommandPalette'],
      [NkThemeCustomizer, 'ThemeCustomizer'],
      [NkSidebar, 'Sidebar'], [NkNavbar, 'Navbar'], [NkModal, 'Modal'],
    ]
    componentMap.forEach(([comp, name]) => app.component(name, comp))
    app.component('Demo', DemoBlock)
    app.config.globalProperties.$NKMessage = NKMessage
    app.config.globalProperties.$showToast = showToast
  },
}
