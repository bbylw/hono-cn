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
      { href: '/docs/guides/testing', label: '测试' },
      { href: '/docs/guides/validation', label: '验证' },
      { href: '/docs/guides/rpc', label: 'RPC' },
      { href: '/docs/guides/best-practices', label: '最佳实践' },
      { href: '/docs/guides/faq', label: '常见问题' },
    ],
  },
  {
    title: '帮助器',
    items: [
      { href: '/docs/helpers/cookie', label: 'Cookie' },
      { href: '/docs/helpers/html', label: 'html' },
      { href: '/docs/helpers/css', label: 'CSS' },
      { href: '/docs/helpers/factory', label: 'Factory' },
      { href: '/docs/helpers/jwt', label: 'JWT' },
      { href: '/docs/helpers/ssg', label: 'SSG' },
      { href: '/docs/helpers/streaming', label: '流式传输' },
      { href: '/docs/helpers/websocket', label: 'WebSocket' },
      { href: '/docs/helpers/testing', label: '测试' },
      { href: '/docs/helpers/dev', label: '开发' },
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
