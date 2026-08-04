export type MiddlewareDoc = {
  slug: string
  label: string
  href: string
  description: string
  import: string
  example: string
  note?: string
}

export const MIDDLEWARES: MiddlewareDoc[] = [
  {
    slug: 'basic-auth',
    label: 'Basic Authentication',
    href: '/docs/middleware/basic-auth',
    description:
      '使用 RFC 7617 的 Basic 认证保护路由。客户端必须提供正确的用户名与密码，否则返回 401 响应。',
    import: "import { basicAuth } from 'hono/basic-auth'",
    example: `app.use(
  '/admin/*',
  basicAuth({
    username: 'admin',
    password: 'secret',
  })
)

app.get('/admin', (c) => c.text('You are authorized!'))`,
    note: '认证成功后，会在上下文中设置 user 变量，可在处理器中通过 c.get("user") 获取。',
  },
  {
    slug: 'bearer-auth',
    label: 'Bearer Authentication',
    href: '/docs/middleware/bearer-auth',
    description:
      '验证 Authorization 请求头中是否携带正确的 Bearer 令牌（token）。令牌不匹配时返回 401。',
    import: "import { bearerAuth } from 'hono/bearer-auth'",
    example: `app.use('/api/*', bearerAuth({ token: 'secret-token' }))

app.get('/api/data', (c) => c.text('数据已受保护'))`,
    note: '可以传入一个令牌数组，或一个返回 Promise<boolean> 的验证函数。',
  },
  {
    slug: 'body-limit',
    label: 'Body Limit',
    href: '/docs/middleware/body-limit',
    description:
      '限制请求体的大小，防止恶意的大体积请求拖垮服务。超过限制时返回 413 状态码。',
    import: "import { bodyLimit } from 'hono/body-limit'",
    example: `app.post(
  '/upload',
  bodyLimit({
    maxSize: 1024 * 1024, // 1MB
    onError: (c) => {
      return c.text('文件过大！', 413)
    },
  }),
  (c) => c.text('上传成功')
)`,
  },
  {
    slug: 'cache',
    label: 'Cache',
    href: '/docs/middleware/cache',
    description:
      '根据 Web 标准设置 Cache-Control 请求头，控制响应在客户端与 CDN 层的缓存行为。',
    import: "import { cache } from 'hono/cache'",
    example: `app.get(
  '/static/*',
  cache({
    cacheName: 'my-app',
    cacheControl: 'max-age=3600',
  }),
  (c) => c.text('缓存的内容')
)`,
  },
  {
    slug: 'combine',
    label: 'Combine',
    href: '/docs/middleware/combine',
    description:
      '组合多个中间件，支持 all、unless、some、only 等逻辑，按条件有选择地应用中间件。',
    import: "import { combine } from 'hono/combine'",
    example: `import { combine, some } from 'hono/combine'

app.use(
  '*',
  combine(
    some((c) => c.req.header('x-secret') === 'secret', logger()),
    some((c) => c.req.query('debug') === 'true', prettyJSON())
  )
)`,
  },
  {
    slug: 'compress',
    label: 'Compress',
    href: '/docs/middleware/compress',
    description:
      '自动对响应进行 GZip 压缩，显著减小传输体积。可指定 encoding 为 gzip 或 br（Brotli）。',
    import: "import { compress } from 'hono/compress'",
    example: `app.use(compress())

app.get('/', (c) => c.text('这个响应会被压缩'))`,
    note: '会根据请求头的 Accept-Encoding 自动选择最佳压缩算法。',
  },
  {
    slug: 'context-storage',
    label: 'Context Storage',
    href: '/docs/middleware/context-storage',
    description:
      '把请求对应的 Context 存储到异步本地存储中，让你在任意地方都能访问当前请求的 Context。',
    import: "import { contextStorage } from 'hono/context-storage'",
    example: `app.use(contextStorage())

import { getContext } from 'hono/context-storage'

app.get('/', (c) => {
  setTimeout(() => {
    const ctx = getContext() // 获取当前请求的 Context
    console.log(ctx.req.path)
  }, 1000)
  return c.text('ok')
})`,
  },
  {
    slug: 'cors',
    label: 'CORS',
    href: '/docs/middleware/cors',
    description:
      '处理跨域资源共享（CORS），允许浏览器跨域访问你的 API。支持自定义 origin、方法、请求头等。',
    import: "import { cors } from 'hono/cors'",
    example: `app.use(
  '/api/*',
  cors({
    origin: 'https://example.com',
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowHeaders: ['Content-Type', 'Authorization'],
    maxAge: 3600,
  })
)`,
    note: '开发环境中 origin 可设为 "*" 以允许所有来源。',
  },
  {
    slug: 'csrf',
    label: 'CSRF Protection',
    href: '/docs/middleware/csrf',
    description:
      '跨站请求伪造防护。通过校验请求头来阻止跨站请求，防止 CSRF 攻击。',
    import: "import { csrf } from 'hono/csrf'",
    example: `app.use(csrf())

// 自定义允许的来源
app.use(
  csrf({
    origin: ['https://example.com'],
  })
)`,
  },
  {
    slug: 'etag',
    label: 'ETag',
    href: '/docs/middleware/etag',
    description:
      '为响应自动生成 ETag，配合浏览器缓存实现条件请求，显著减少不必要的传输。',
    import: "import { etag } from 'hono/etag'",
    example: `app.use(etag())

app.get('/', (c) => c.text('带 ETag 的响应'))`,
    note: '默认使用弱校验，可用 weak: false 开启强校验。',
  },
  {
    slug: 'ip-restriction',
    label: 'IP Restriction',
    href: '/docs/middleware/ip-restriction',
    description:
      '根据客户端 IP 地址限制访问，支持 allowlist（白名单）与 denylist（黑名单）模式。',
    import: "import { ipRestriction } from 'hono/ip-restriction'",
    example: `app.use(
  '/admin/*',
  ipRestriction({
    denyList: [],
    allowList: ['192.168.0.0/24', '10.0.0.1'],
    getConnInfo: (c) => c.env?.getConnInfo?.(c) ?? c.get('connInfo'),
  })
)`,
    note: '在 Cloudflare Workers 上通过 getConnInfo 获取客户端真实 IP。',
  },
  {
    slug: 'jsx-renderer',
    label: 'JSX Renderer',
    href: '/docs/middleware/jsx-renderer',
    description:
      '为 JSX 渲染提供默认布局（Layout）中间件，让每个处理器都能返回完整的 HTML 页面。',
    import: "import { jsxRenderer } from 'hono/jsx-renderer'",
    example: `app.use(
  jsxRenderer(({ children, title }) => {
    return (
      <html>
        <head>
          <title>{title ?? '默认标题'}</title>
        </head>
        <body>{children}</body>
      </html>
    )
  })
)

app.get('/', (c) => c.render(<h1>你好，Hono！</h1>))`,
  },
  {
    slug: 'jwk',
    label: 'JWK',
    href: '/docs/middleware/jwk',
    description:
      'JSON Web Key 中间件。允许你使用 JWK（而非共享密钥）来验证 JWT 签名，适合与 OIDC 集成。',
    import: "import { jwk } from 'hono/jwk'",
    example: `app.use(
  '/protected/*',
  jwk({
    jwks_uri: 'https://example.com/.well-known/jwks.json',
  })
)`,
  },
  {
    slug: 'jwt',
    label: 'JWT',
    href: '/docs/middleware/jwt',
    description:
      'JWT 认证中间件。验证 Authorization 头中的 Bearer JWT 令牌，验证通过后在上下文中设置 jwtPayload。',
    import: "import { jwt } from 'hono/jwt'",
    example: `app.use(
  '/admin/*',
  jwt({
    secret: 'my-secret-key',
  })
)

app.get('/admin', (c) => {
  const payload = c.get('jwtPayload') // 令牌的 payload
  return c.json({ ok: true, user: payload.sub })
})`,
    note: '验证失败时抛出 401 HTTPException，并携带 WWW-Authenticate 头。',
  },
  {
    slug: 'logger',
    label: 'Logger',
    href: '/docs/middleware/logger',
    description:
      '访问日志中间件。自动记录每个请求的方法、路径、状态码与耗时，方便调试与监控。',
    import: "import { logger } from 'hono/logger'",
    example: `app.use(logger())

app.get('/', (c) => c.text('Hello!'))`,
    note: '控制台会输出类似 "<-- GET /" 与 "--> GET / 200 5ms" 的日志。',
  },
  {
    slug: 'language',
    label: 'Language',
    href: '/docs/middleware/language',
    description:
      '多语言支持中间件。根据 Accept-Language 请求头与配置的选项自动为请求附加语言信息。',
    import: "import { languageDetector } from 'hono/language'",
    example: `app.use(
  languageDetector({
    supportedLanguages: ['zh', 'en', 'ja'],
    fallbackLanguage: 'zh',
  })
)

app.get('/', (c) => c.text(\`检测到的语言：\${c.req.query('lang') ?? 'zh'}\`))`,
  },
  {
    slug: 'method-not-allowed',
    label: 'Method Not Allowed',
    href: '/docs/middleware/method-not-allowed',
    description:
      '当请求方法不被允许时，自动返回 405 Method Not Allowed 响应，并附带 Allow 响应头。',
    import: "import { methodNotAllowed } from 'hono/method-not-allowed'",
    example: `app.onError(methodNotAllowed())

app.get('/posts', (c) => c.text('GET /posts'))
// POST /posts 将返回 405` ,
  },
  {
    slug: 'method-override',
    label: 'Method Override',
    href: '/docs/middleware/method-override',
    description:
      '允许客户端通过请求头或表单字段覆盖 HTTP 方法，常用于在只支持 GET/POST 的环境中使用 PUT/DELETE。',
    import: "import { methodOverride } from 'hono/method-override'",
    example: `app.use(methodOverride({ app }))

// 通过 X-HTTP-Method-Override: PUT 请求头覆盖方法
// 或通过表单字段 _method=PUT`,
  },
  {
    slug: 'pretty-json',
    label: 'Pretty JSON',
    href: '/docs/middleware/pretty-json',
    description:
      '以格式化、易读的方式输出 JSON 响应（带缩进），方便开发调试时查看返回数据。',
    import: "import { prettyJSON } from 'hono/pretty-json'",
    example: `app.use(prettyJSON({ space: 4 }))

app.get('/json', (c) =>
  c.json({ message: 'Hello', nested: { ok: true } })
)`,
  },
  {
    slug: 'request-id',
    label: 'Request ID',
    href: '/docs/middleware/request-id',
    description:
      '为每个请求生成唯一 ID，并写入请求头与响应头（默认 X-Request-Id），方便日志追踪与排查问题。',
    import: "import { requestId } from 'hono/request-id'",
    example: `app.use(requestId())

app.get('/', (c) => {
  const id = c.get('requestId')
  return c.json({ requestId: id })
})`,
    note: '生成方式默认为 crypto.randomUUID()。',
  },
  {
    slug: 'secure-headers',
    label: 'Secure Headers',
    href: '/docs/middleware/secure-headers',
    description:
      '为响应自动添加安全相关的请求头，如 CSP、X-Content-Type-Options、HSTS、Referrer-Policy 等。',
    import: "import { secureHeaders } from 'hono/secure-headers'",
    example: `app.use(secureHeaders())

app.get('/', (c) => c.text('安全头已添加'))`,
    note: '开箱即用，可自定义 Content-Security-Policy 等头。',
  },
  {
    slug: 'timeout',
    label: 'Timeout',
    href: '/docs/middleware/timeout',
    description:
      '为请求处理设置超时。当处理超时时返回 504 Gateway Timeout，并执行自定义回调。',
    import: "import { timeout } from 'hono/timeout'",
    example: `app.use(
  '/slow/*',
  timeout(5000, (c) => {
    return c.text('处理超时！', 504)
  })
)`,
  },
  {
    slug: 'timing',
    label: 'Timing',
    href: '/docs/middleware/timing',
    description:
      '在 Server-Timing 请求头中记录每个中间件与处理的耗时，配合浏览器 DevTools 分析性能瓶颈。',
    import: "import { timing, setMetric } from 'hono/timing'",
    example: `app.use(timing())

app.get('/', async (c) => {
  const start = performance.now()
  await someHeavyWork()
  setMetric(c, 'heavy-work', performance.now() - start)
  return c.text('done')
})`,
  },
  {
    slug: 'trailing-slash',
    label: 'Trailing Slash',
    href: '/docs/middleware/trailing-slash',
    description:
      '统一处理 URL 末尾的斜杠。可以强制把无斜杠的 URL 重定向到带斜杠的版本，或反之。',
    import: "import { trailingSlash } from 'hono/trailing-slash'",
    example: `app.use(trailingSlash()) // /about -> /about/

// 或
app.use(trimTrailingSlash()) // /about/ -> /about`,
  },
  {
    slug: 'powered-by',
    label: 'Powered By',
    href: '/docs/middleware/powered-by',
    description:
      '在响应中附加 X-Powered-By: Hono 请求头，标识应用使用的框架。',
    import: "import { poweredBy } from 'hono/powered-by'",
    example: `app.use(poweredBy())

app.get('/', (c) => c.text('Hello!'))`,
  },
]
