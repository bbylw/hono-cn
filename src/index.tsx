import { Hono } from 'hono'
import { logger } from 'hono/logger'
import { readFile } from 'node:fs/promises'

import Home from './pages/home'
import DocsIntro from './pages/docs'
import Motivation from './pages/docs/concepts/motivation'
import Routers from './pages/docs/concepts/routers'
import Benchmarks from './pages/docs/concepts/benchmarks'
import WebStandard from './pages/docs/concepts/web-standard'
import MiddlewareConcept from './pages/docs/concepts/middleware'
import DevExperience from './pages/docs/concepts/developer-experience'
import Stacks from './pages/docs/concepts/stacks'
import Basic from './pages/docs/getting-started/basic'
import Runtimes from './pages/docs/getting-started/runtimes'
import ApiHono from './pages/docs/api/hono'
import ApiRouting from './pages/docs/api/routing'
import ApiContext from './pages/docs/api/context'
import ApiRequest from './pages/docs/api/request'
import ApiException from './pages/docs/api/exception'
import ApiPresets from './pages/docs/api/presets'
import GuideCreateHono from './pages/docs/guides/create-hono'
import GuideMiddleware from './pages/docs/guides/middleware'
import GuideHelpers from './pages/docs/guides/helpers'
import GuideJsx from './pages/docs/guides/jsx'
import GuideTesting from './pages/docs/guides/testing'
import GuideValidation from './pages/docs/guides/validation'
import GuideRpc from './pages/docs/guides/rpc'
import GuideBestPractices from './pages/docs/guides/best-practices'
import GuideFaq from './pages/docs/guides/faq'
import HelperCookie from './pages/docs/helpers/cookie'
import HelperHtml from './pages/docs/helpers/html'
import HelperCss from './pages/docs/helpers/css'
import HelperFactory from './pages/docs/helpers/factory'
import HelperJwt from './pages/docs/helpers/jwt'
import HelperSsg from './pages/docs/helpers/ssg'
import HelperStreaming from './pages/docs/helpers/streaming'
import HelperWebsocket from './pages/docs/helpers/websocket'
import HelperTesting from './pages/docs/helpers/testing'
import HelperDev from './pages/docs/helpers/dev'
import MiddlewareIndex from './pages/docs/middleware'
import ThirdParty from './pages/docs/middleware/third-party'
import MiddlewareDetail from './pages/docs/middleware/detail'
import { MIDDLEWARES } from './pages/docs/middleware/data'

const app = new Hono()

app.use('*', logger())

// 本地开发时由该路由提供样式；部署到 Vercel 时 public/styles.css 作为静态资源优先返回
app.get('/styles.css', async (c) => {
  const styles = await readFile(new URL('../public/styles.css', import.meta.url), 'utf-8')
  return c.body(styles, 200, {
    'Content-Type': 'text/css; charset=utf-8',
    'Cache-Control': 'public, max-age=3600',
  })
})

app.get('/', (c) => c.html(<Home path="/" />))

app.get('/docs/', (c) => c.html(<DocsIntro path="/docs/" />))

// 概念
app.get('/docs/concepts/motivation', (c) => c.html(<Motivation path={c.req.path} />))
app.get('/docs/concepts/routers', (c) => c.html(<Routers path={c.req.path} />))
app.get('/docs/concepts/benchmarks', (c) => c.html(<Benchmarks path={c.req.path} />))
app.get('/docs/concepts/web-standard', (c) => c.html(<WebStandard path={c.req.path} />))
app.get('/docs/concepts/middleware', (c) => c.html(<MiddlewareConcept path={c.req.path} />))
app.get('/docs/concepts/developer-experience', (c) => c.html(<DevExperience path={c.req.path} />))
app.get('/docs/concepts/stacks', (c) => c.html(<Stacks path={c.req.path} />))

// 快速开始
app.get('/docs/getting-started/basic', (c) => c.html(<Basic path={c.req.path} />))
app.get('/docs/getting-started/runtimes', (c) => c.html(<Runtimes path={c.req.path} />))

// API
app.get('/docs/api/hono', (c) => c.html(<ApiHono path={c.req.path} />))
app.get('/docs/api/routing', (c) => c.html(<ApiRouting path={c.req.path} />))
app.get('/docs/api/context', (c) => c.html(<ApiContext path={c.req.path} />))
app.get('/docs/api/request', (c) => c.html(<ApiRequest path={c.req.path} />))
app.get('/docs/api/exception', (c) => c.html(<ApiException path={c.req.path} />))
app.get('/docs/api/presets', (c) => c.html(<ApiPresets path={c.req.path} />))

// 指南
app.get('/docs/guides/create-hono', (c) => c.html(<GuideCreateHono path={c.req.path} />))
app.get('/docs/guides/middleware', (c) => c.html(<GuideMiddleware path={c.req.path} />))
app.get('/docs/guides/helpers', (c) => c.html(<GuideHelpers path={c.req.path} />))
app.get('/docs/guides/jsx', (c) => c.html(<GuideJsx path={c.req.path} />))
app.get('/docs/guides/testing', (c) => c.html(<GuideTesting path={c.req.path} />))
app.get('/docs/guides/validation', (c) => c.html(<GuideValidation path={c.req.path} />))
app.get('/docs/guides/rpc', (c) => c.html(<GuideRpc path={c.req.path} />))
app.get('/docs/guides/best-practices', (c) => c.html(<GuideBestPractices path={c.req.path} />))
app.get('/docs/guides/faq', (c) => c.html(<GuideFaq path={c.req.path} />))

// 帮助器
app.get('/docs/helpers/cookie', (c) => c.html(<HelperCookie path={c.req.path} />))
app.get('/docs/helpers/html', (c) => c.html(<HelperHtml path={c.req.path} />))
app.get('/docs/helpers/css', (c) => c.html(<HelperCss path={c.req.path} />))
app.get('/docs/helpers/factory', (c) => c.html(<HelperFactory path={c.req.path} />))
app.get('/docs/helpers/jwt', (c) => c.html(<HelperJwt path={c.req.path} />))
app.get('/docs/helpers/ssg', (c) => c.html(<HelperSsg path={c.req.path} />))
app.get('/docs/helpers/streaming', (c) => c.html(<HelperStreaming path={c.req.path} />))
app.get('/docs/helpers/websocket', (c) => c.html(<HelperWebsocket path={c.req.path} />))
app.get('/docs/helpers/testing', (c) => c.html(<HelperTesting path={c.req.path} />))
app.get('/docs/helpers/dev', (c) => c.html(<HelperDev path={c.req.path} />))

// 中间件
app.get('/docs/middleware/', (c) => c.html(<MiddlewareIndex path="/docs/middleware/" />))
app.get('/docs/middleware/third-party', (c) => c.html(<ThirdParty path={c.req.path} />))
MIDDLEWARES.forEach((m) => {
  app.get(m.href, (c) => c.html(<MiddlewareDetail path={m.href} doc={m} />))
})

// 友好的重定向
app.get('/docs/intro', (c) => c.redirect('/docs/', 301))
app.get('/docs/getting-started/install', (c) => c.redirect('/docs/getting-started/basic', 301))
app.get('/docs/getting-started/first-app', (c) => c.redirect('/docs/getting-started/basic', 301))
app.get('/docs/getting-started/cloudflare-workers', (c) => c.redirect('/docs/getting-started/runtimes', 301))

app.notFound((c) =>
  c.html(
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8" />
        <title>404 - Hono 中文文档</title>
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <div style="max-width:640px;margin:120px auto;text-align:center;padding:0 24px">
          <div style="font-size:80px;line-height:1">🔥</div>
          <h1 style="font-size:42px;margin:16px 0">404 — 页面未找到</h1>
          <p style="color:var(--text-soft)">你访问的页面不存在或已被移动。</p>
          <a class="btn btn-primary" href="/" style="display:inline-flex">返回首页</a>
        </div>
      </body>
    </html>,
    404
  )
)

export default app