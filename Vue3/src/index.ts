import { install } from './components'

export * from './components'
export * from './composables/useTheme'
export { FOCUSABLE_SELECTOR, useOverlay } from './composables/useOverlay'
export type { UseOverlayOptions } from './composables/useOverlay'

/** Vue plugin entry: `app.use(NkUI)` registers every NKUI component. */
export const NkUI = { install }

export default NkUI
