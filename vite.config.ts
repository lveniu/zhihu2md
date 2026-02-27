import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { crx } from '@crxjs/vite-plugin'
import manifest from './src/manifest.json' with { type: 'json' }
import { readFileSync } from 'fs'
import { resolve } from 'path'

// 读取版本号
const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'))
const version = pkg.version.replace(/\./g, '-') // 将版本号中的 . 替换为 -

export default defineConfig({
  plugins: [
    vue(),
    crx({ manifest }),
  ],
  build: {
    outDir: `dist-${pkg.version}`,
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // 在文件名中添加版本号前缀
        chunkFileNames: `assets/[name]-v${version}-[hash].js`,
        entryFileNames: `assets/[name]-v${version}-[hash].js`,
        assetFileNames: `assets/[name]-v${version}-[hash].[ext]`,
      },
    },
  },
})
