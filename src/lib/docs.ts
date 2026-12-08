export type DocItem = {
  href: string
  label: string
  desc?: string
}

export type DocGroup = {
  title: string
  items: DocItem[]
}

export const SIDEBAR: DocGroup[] = [
  {
    title: '概念',
    items: [
      { href: '/docs/concepts/motivation', label: '理念与动机' },
      { href: '/docs/concepts/routers', label: '路由器' },
      { href: '/docs/concepts/benchmarks', label: '基准测试' },
      { href: '/docs/concepts/web-standard', label: 'Web 标准' },
      { href: '/docs/concepts/middleware', label: '中间件' },
      { href: '/docs/concepts/developer-experience', label: '开发体验' },
      { href: '/docs/concepts/stacks', label: 'Hono 技术栈' },
    ],
  },
  {
    title: '快速开始',
    items: [
      { href: '/docs/getting-started/basic', label: '基础用法' },
      { href: '/docs/getting-started/runtimes', label: '运行时部署' },
      { href: '/docs/getting-started/cloudflare-workers', label: 'Cloudflare Workers' },
      { href: '/docs/getting-started/cloudflare-workers-vite', label: 'Cloudflare Workers + Vite' },
      { href: '/docs/getting-started/cloudflare-pages', label: 'Cloudflare Pages' },
      { href: '/docs/getting-started/deno', label: 'Deno' },
      { href: '/docs/getting-started/bun', label: 'Bun' },
      { href: '/docs/getting-started/fastly', label: 'Fastly Compute' },
      { href: '/docs/getting-started/vercel', label: 'Vercel' },
      { href: '/docs/getting-started/nextjs', label: 'Next.js' },
      { href: '/docs/getting-started/netlify', label: 'Netlify' },
      { href: '/docs/getting-started/aws-lambda', label: 'AWS Lambda' },
      { href: '/docs/getting-started/lambda-edge', label: 'Lambda@Edge' },
      { href: '/docs/getting-started/azure-functions', label: 'Azure Functions' },
      { href: '/docs/getting-started/google-cloud-run', label: 'Google Cloud Run' },
      { href: '/docs/getting-started/supabase-functions', label: 'Supabase Functions' },
      { href: '/docs/getting-started/ali-function-compute', label: 'Ali Function Compute' },
      { href: '/docs/getting-started/cloudbase', label: 'Tencent CloudBase' },
      { href: '/docs/getting-started/webassembly-wasi', label: 'WebAssembly（WASI）' },
      { href: '/docs/getting-started/service-worker', label: 'Service Worker' },
      { href: '/docs/getting-started/nodejs', label: 'Node.js' },
    ],
  },
  {
    title: '智能体',
    items: [
      { href: '/docs/agents/', label: '面向编码智能体的 Hono' },
      { href: '/docs/agents/cli', label: 'Hono CLI' },
    ],
  },
  {
    title: 'API 参考',
    items: [
      { href: '/docs/api/hono', label: 'App（Hono 实例）' },
      { href: '/docs/api/routing', label: '路由' },
      { href: '/docs/api/context', label: 'Context' },
      { href: '/docs/api/request', label: 'HonoRequest' },
      { href: '/docs/api/exception', label: '异常处理' },
      { href: '/docs/api/presets', label: '预设' },
    ],
  },
  {
    title: '指南',
    items: [
      { href: '/docs/guides/create-hono', label: 'create-hono' },
      { href: '/docs/guides/middleware', label: '中间件开发' },
      { href: '/docs/guides/helpers', label: '帮助器（Helpers）' },
      { href: '/docs/guides/jsx', label: 'JSX' },
      { href: '/docs/guides/jsx-dom', label: '客户端组件' },
      { href: '/docs/guides/jsx-signal', label: 'Signals' },
      { href: '/docs/guides/testing', label: '测试' },
      { href: '/docs/guides/validation', label: '验证' },
      { href: '/docs/guides/rpc', label: 'RPC' },
      { href: '/docs/guides/best-practices', label: '最佳实践' },
      { href: '/docs/guides/others', label: '其他' },
      { href: '/docs/guides/examples', label: '示例' },
      { href: '/docs/guides/faq', label: '常见问题' },
      { href: '/docs/guides/migrating-to-v5', label: '迁移到 v5' },
    ],
  },
  {
    title: '帮助器',
    items: [
      { href: '/docs/helpers/accepts', label: 'Accepts' },
      { href: '/docs/helpers/adapter', label: 'Adapter' },
      { href: '/docs/helpers/conninfo', label: 'ConnInfo' },
      { href: '/docs/helpers/cookie', label: 'Cookie' },
      { href: '/docs/helpers/css', label: 'CSS' },
      { href: '/docs/helpers/dev', label: '开发' },
      { href: '/docs/helpers/factory', label: 'Factory' },
      { href: '/docs/helpers/handler', label: 'Handler' },
      { href: '/docs/helpers/html', label: 'html' },
      { href: '/docs/helpers/jwt', label: 'JWT' },
      { href: '/docs/helpers/proxy', label: 'Proxy' },
      { href: '/docs/helpers/route', label: 'Route' },
      { href: '/docs/helpers/ssg', label: 'SSG' },
      { href: '/docs/helpers/streaming', label: '流式传输' },
      { href: '/docs/helpers/testing', label: '测试' },
      { href: '/docs/helpers/websocket', label: 'WebSocket' },
    ],
  },
  {
    title: '中间件',
    items: [
      { href: '/docs/middleware/', label: '内置中间件一览' },
      { href: '/docs/middleware/third-party', label: '第三方中间件' },
    ],
  },
]

export const DOC_INTRO = {
  href: '/docs/',
  label: '简介',
}
