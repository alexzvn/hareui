import { fileURLToPath } from 'node:url'

import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

import { componentNamesPlugin } from './build/componentNames.ts'
import { componentStylesPlugin } from './build/componentStyles.ts'

export default defineConfig({
  plugins: [vue(), componentNamesPlugin(), componentStylesPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '#build': fileURLToPath(new URL('./build', import.meta.url)),
    },
  },
  test: { environment: 'happy-dom', include: ['test/**/*.spec.ts'], isolate: true },
})
