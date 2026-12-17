// Library build entry: bundles base styles (theme variables + reset) together with the API.
// Source consumers importing `@nkui/vue` resolve `src/index.ts` and opt into styles themselves.
import './styles/index.scss'

export * from './index'
export { default } from './index'
