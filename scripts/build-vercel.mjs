// 构建 Vercel Build Output（https://vercel.com/docs/build-output-api/v3）
// 产出 .vercel/output：自包含 Node 函数 + 静态资源 + 路由配置
import { build } from 'esbuild'
import { cp, mkdir, rm, writeFile } from 'node:fs/promises'

// 0) 清理旧产物
await rm('.vercel/output', { recursive: true, force: true })
await mkdir('.vercel/output/functions/index.func', { recursive: true })
await mkdir('.vercel/output/static', { recursive: true })

// 1) 将应用打包为单个 Node 函数
await build({
  entryPoints: ['src/vercel.ts'],
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node22',
  outfile: '.vercel/output/functions/index.func/index.mjs',
  jsx: 'automatic',
  jsxImportSource: 'hono/jsx',
  logLevel: 'warning',
})

// 2) 函数运行时配置
await writeFile(
  '.vercel/output/functions/index.func/.vc-config.json',
  JSON.stringify(
    {
      runtime: 'nodejs22.x',
      handler: 'index.mjs',
      launcherType: 'Nodejs',
      shouldAddHelpers: false,
    },
    null,
    2
  )
)

// 3) 静态资源（样式表由 Vercel 边缘直接返回，不经过函数）
await cp('public/styles.css', '.vercel/output/static/styles.css')

// 4) 路由配置：优先匹配静态文件，其余全部交给函数
await writeFile(
  '.vercel/output/config.json',
  JSON.stringify(
    {
      version: 3,
      routes: [
        { handle: 'filesystem' },
        { src: '/(.*)', dest: '/index' },
      ],
    },
    null,
    2
  )
)

console.log('Vercel build output ready: .vercel/output')
