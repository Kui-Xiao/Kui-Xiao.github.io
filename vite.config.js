import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// 部署到 GitHub Pages 用户主页 (kui-xiao.github.io) 时 base 为 '/'
// 若改为项目页部署，把 base 改成 '/<仓库名>/'
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 900,
  },
})
