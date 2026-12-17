import { createApp } from 'vue'
import ToastComp from '../components/Toast.vue'

export type MessageType = 'info' | 'success' | 'warning' | 'error' | 'loading' | 'text'
export type ToastPosition = 'top' | 'center' | 'bottom' | 'top-right' | 'bottom-right'

export interface MessageOptions {
  content: string
  title?: string
  type?: MessageType
  duration?: number
  position?: ToastPosition
  closable?: boolean
  actionText?: string
  onAction?: () => void
  showProgress?: boolean
  pauseOnHover?: boolean
  onClose?: () => void
}

export type MessageFn = (options: string | MessageOptions) => () => void

interface ToastEntry {
  id: number
  position: ToastPosition
  close: () => void
}

let activeToasts: ToastEntry[] = []
let nextId = 0
const TOAST_GAP = 12
const TOAST_HEIGHT = 64

function removeToast(id: number) {
  activeToasts = activeToasts.filter((t) => t.id !== id)
}

function createMessage(type: MessageType): MessageFn {
  return (options: string | MessageOptions) => {
    const opts = typeof options === 'string'
      ? { content: options, type }
      : { ...options, type: options.type || type }
    return showMessage(opts)
  }
}

function showMessage(options: MessageOptions): () => void {
  const container = document.createElement('div')
  document.body.appendChild(container)

  const id = ++nextId
  const position: ToastPosition = options.position || 'top'
  const siblings = activeToasts.filter((t) => t.position === position).length
  const offset = 24 + siblings * (TOAST_HEIGHT + TOAST_GAP)
  let cleaned = false

  const cleanup = () => {
    if (cleaned) return
    cleaned = true
    removeToast(id)
    if (container.isConnected) container.remove()
    try { app.unmount() } catch { /* ignore */ }
  }

  const app = createApp(ToastComp, {
    message: options.content,
    title: options.title || '',
    type: options.type || 'info',
    duration: options.duration ?? (options.type === 'error' || options.type === 'warning' ? 5000 : 3000),
    position,
    top: offset,
    closable: options.closable ?? false,
    actionText: options.actionText || '',
    showProgress: options.showProgress ?? false,
    pauseOnHover: options.pauseOnHover ?? true,
    onClose: () => {
      options.onClose?.()
      removeToast(id)
      setTimeout(cleanup, 300)
    },
    onAction: () => {
      options.onAction?.()
    },
  })

  app.mount(container)

  const entry: ToastEntry = {
    id,
    position,
    close: () => {
      cleanup()
    },
  }
  activeToasts.push(entry)

  return () => entry.close()
}

export const NKMessage = {
  info: createMessage('info'),
  success: createMessage('success'),
  warning: createMessage('warning'),
  error: createMessage('error'),
  loading: createMessage('loading'),
}

export function showToast(options: string | MessageOptions) {
  const opts = typeof options === 'string' ? { content: options, type: 'info' as MessageType } : options
  return showMessage(opts)
}
