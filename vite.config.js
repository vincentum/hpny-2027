import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { config } from './src/config.js'

// ชื่อ repo บน GitHub: ตอน build ใน GitHub Actions จะอ่านชื่อจริงให้เอง
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'hpny-2027'

export default defineConfig({
  base: `/${repo}/`,
  plugins: [
    vue(),
    {
      name: 'page-title',
      transformIndexHtml: (html) => html.replaceAll('%PAGE_TITLE%', config.pageTitle),
    },
  ],
  build: {
    target: ['es2020', 'safari14', 'chrome87'],
  },
})
