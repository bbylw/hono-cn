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
    note: '先使用请求的 Content-Length；未设置时会流式读取请求体，超过 maxSize 时调用 onError。maxSize 是必填项，没有默认值。在 Bun 上如需接收大于 Bun.serve 默认上限（128MiB）的请求，还要同步调大 maxRequestBodySize。',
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
    note: '缓存由所有客户端共享。按用户区分响应时请设置 vary: "Cookie"，或对个人化响应使用 Cache-Control: private / no-store。若希望缓存命中时对 If-None-Match 返回 304，请把 etag() 注册在 cache() 之前。Deno 环境需要设置 wait: true。',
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
    note: '默认使用强校验；设置 weak: true 时会在 ETag 前加上 W/ 前缀。可用 retainedHeaders 配合 RETAINED_304_HEADERS 控制 304 响应保留哪些请求头。',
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
    alg: 'HS256',
    verification: {
      iss: 'my-trusted-issuer',
      aud: 'my-api',
    },
  })
)

app.get('/admin', (c) => {
  const payload = c.get('jwtPayload') // 令牌的 payload
  return c.json({ ok: true, user: payload.sub })
})`,
    note: 'alg 是必填项，请显式指定校验算法。verification 可校验 iss、aud、nbf、iat、exp 等声明；typ 选项用于限定令牌类型（例如 OAuth 2.0 访问令牌的 at+jwt），设置后带有其他 typ 的令牌会被拒绝。验证失败时抛出 401 HTTPException，并携带 WWW-Authenticate 头。',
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

app.get('/', (c) => {
  const lang = c.get('language') // 检测到的语言
  return c.text(\`检测到的语言：\${lang}\`)
})`,
    note: '默认按 querystring、cookie、header 的顺序检测（可用 order 调整），并把结果缓存到 cookie。fallbackLanguage 必须包含在 supportedLanguages 中；当检测到的代码不在支持列表时，会逐级截断子标签匹配（如 zh-Hant-CN → zh-Hant → zh）。',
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
    example: `// 默认读取表单中的 _method 字段
app.use('/posts', methodOverride({ app }))

app.delete('/posts', (c) => c.text('已删除'))

// 也可以改用请求头或查询参数（取值为字符串）
app.use(
  '/posts',
  methodOverride({ app, header: 'X-METHOD-OVERRIDE' })
)
app.use('/posts', methodOverride({ app, query: '_method' }))`,
    note: 'form 选项可自定义表单字段名，默认是 _method。覆盖到 GET 或 HEAD 时会丢弃请求体。',
  },
  {
    slug: 'mount',
    label: 'Mount',
    href: '/docs/middleware/mount',
    description:
      '把使用其他框架（或另一个 Hono 实例）的应用挂载到当前应用中，替代已废弃的 app.mount()。',
    import: "import { mount } from 'hono/mount'",
    example: `import { Router as IttyRouter } from 'itty-router'
import { Hono } from 'hono'
import { mount } from 'hono/mount'

const ittyRouter = IttyRouter()
ittyRouter.get('/hello', () => new Response('Hello from itty-router'))

const app = new Hono()
app.all('/itty-router/*', mount(ittyRouter.handle))`,
    note: '通过 app.all() 注册，路径需以 /* 结尾。默认会从 URL 中去掉匹配到的路径前缀，并以 handler(request, c.env, c.executionCtx) 调用被挂载的应用；可用 optionHandler 自定义传入参数，用 replaceRequest 控制传入的 Request（设为 false 表示原样传入）。',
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
    note: '生成方式默认为 crypto.randomUUID()（Node.js 20 及以上；@hono/node-server 会自动提供全局 crypto）。若请求已携带默认的 X-Request-Id 请求头，中间件会沿用该值，也可用 generator 自定义生成方式。',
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
    note: '可用 overwrite: false 保留处理器已经设置的请求头；配合 NONCE 或自定义生成函数可在 CSP 中使用 nonce；permissionsPolicy 用于配置 Permissions-Policy。',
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
  timeout(
    5000,
    () => new HTTPException(504, { message: 'Gateway Timeout' })
  )
)`,
    note: '第二个参数可以是异常工厂函数或 HTTPException 实例；建议使用工厂函数，避免复用创建时捕获的错误堆栈。超时中间件不能与流式响应一起使用，需要在流内部用 setTimeout 与 stream.close 自行计时关闭。',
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
