import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { viteStaticCopy } from 'vite-plugin-static-copy'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    viteStaticCopy({
      targets: [
        {
          src: 'dist/index.html', // 构建完成后的 index.html
          dest: '', // 复制到 dist 根目录
          rename: '404.html', // 重命名为 404.html
        },
      ],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  base: './dist/', // 部署在任意目录时推荐使用 './'
  build: {
    outDir: 'dist', // 打包输出目录
    emptyOutDir: true,
  },
})
