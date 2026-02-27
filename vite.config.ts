import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { crx } from '@crxjs/vite-plugin'
import manifest from './src/manifest.json' with { type: 'json' }
import { readFileSync } from 'fs'
import { resolve } from 'path'

// 读取版本号
const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'))
const version = pkg.version

export default defineConfig({
  plugins: [
    vue(),
    crx({ manifest }),
  ],
  build: {
    outDir: `dist-${version}`,
    emptyOutDir: true,
  },
})
