import { defineConfig } from 'vite'
import devServer from '@hono/vite-dev-server'
import build from '@hono/vite-build/vercel'

export default defineConfig({
  build: {
    // public/ 由 vercel 适配器复制到 .vercel/output/static，关闭 Vite 默认拷贝
    copyPublicDir: false,
  },
  plugins: [
    // 本地开发：vite dev 直接运行 Hono 应用（HMR）
    devServer({
      entry: 'src/index.tsx',
    }),
    // 生产构建：生成 Vercel Build Output（.vercel/output）
    build({
      entry: 'src/index.tsx',
      emptyOutDir: true,
    }),
  ],
})
