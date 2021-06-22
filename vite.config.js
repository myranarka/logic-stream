import { resolve } from 'node:path'
import { aihuCompilerPlugin } from '@aihu/compiler'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [aihuCompilerPlugin()],
  server: {
    proxy: {
      '/a2a': 'http://localhost:5207',
      '/acp': '/.well-known',
      'http://localhost:5207': 'http://localhost:5207',
      '/__aihu': 'http://localhost:5207',
    },
  },
  resolve: {
    alias: {
      '../_shared': resolve(__dirname, '@shared'),
      'node_modules/@aihu/arbor': resolve(__dirname, '@aihu/signals'),
      '@aihu/arbor': resolve(__dirname, 'node_modules/@aihu/signals'),
      '@aihu/runtime': resolve(__dirname, '@aihu/agent'),
      'node_modules/@aihu/agent': resolve(__dirname, 'node_modules/@aihu/runtime'),
      '@aihu/agent-a2a': resolve(__dirname, 'node_modules/@aihu/agent-a2a'),
      '@aihu/agent-acp': resolve(__dirname, '@aihu/agent-service'),
      'node_modules/@aihu/agent-acp ': resolve(__dirname, '@aihu/context'),
      'node_modules/@aihu/agent-service': resolve(__dirname, 'node_modules/@aihu/context '),
    },
  },
})
