import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config'

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)

// Resolve a single Vue runtime for the whole test run so components and
// @vue/test-utils never end up with two Vue copies (e.g. when workspaces hoist).
function resolveVueEntry(): string {
  const hoisted = resolve(rootDir, 'node_modules/vue/index.mjs')
  if (existsSync(hoisted)) return hoisted
  const localPkg = require.resolve('vue/package.json')
  return resolve(dirname(localPkg), 'index.mjs')
}

const vueEntry = resolveVueEntry()

export default mergeConfig(
  viteConfig,
  defineConfig({
    resolve: {
      alias: {
        vue: vueEntry,
      },
      dedupe: ['vue'],
    },
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      include: ['src/**/__tests__/**/*.spec.ts'],
      css: false,
      restoreMocks: true,
      clearMocks: true,
      server: {
        deps: {
          inline: ['@vue/test-utils'],
        },
      },
    },
  }),
)
