import type { Hono } from 'hono'
import { logger } from 'hono/logger'

import Home from './pages/home.js'
import DocsIntro from './pages/docs/index.js'
import AgentsIndex from './pages/docs/agents/index.js'
import AgentsCli from './pages/docs/agents/cli.js'
import Motivation from './pages/docs/concepts/motivation.js'
import Routers from './pages/docs/concepts/routers.js'
import Benchmarks from './pages/docs/concepts/benchmarks.js'
import WebStandard from './pages/docs/concepts/web-standard.js'
import MiddlewareConcept from './pages/docs/concepts/middleware.js'
import DevExperience from './pages/docs/concepts/developer-experience.js'
import Stacks from './pages/docs/concepts/stacks.js'
import Basic from './pages/docs/getting-started/basic.js'
import Runtimes from './pages/docs/getting-started/runtimes.js'
import CloudflareWorkers from './pages/docs/getting-started/cloudflare-workers.js'
import CloudflareWorkersVite from './pages/docs/getting-started/cloudflare-workers-vite.js'
import CloudflarePages from './pages/docs/getting-started/cloudflare-pages.js'
import Deno from './pages/docs/getting-started/deno.js'
import Bun from './pages/docs/getting-started/bun.js'
import Fastly from './pages/docs/getting-started/fastly.js'
import Vercel from './pages/docs/getting-started/vercel.js'
import Nextjs from './pages/docs/getting-started/nextjs.js'
import Netlify from './pages/docs/getting-started/netlify.js'
import AwsLambda from './pages/docs/getting-started/aws-lambda.js'
import LambdaEdge from './pages/docs/getting-started/lambda-edge.js'
import AzureFunctions from './pages/docs/getting-started/azure-functions.js'
import GoogleCloudRun from './pages/docs/getting-started/google-cloud-run.js'
import SupabaseFunctions from './pages/docs/getting-started/supabase-functions.js'
import AliFunctionCompute from './pages/docs/getting-started/ali-function-compute.js'
import Cloudbase from './pages/docs/getting-started/cloudbase.js'
import WebAssemblyWasi from './pages/docs/getting-started/webassembly-wasi.js'
import ServiceWorker from './pages/docs/getting-started/service-worker.js'
import Nodejs from './pages/docs/getting-started/nodejs.js'
import ApiHono from './pages/docs/api/hono.js'
import ApiRouting from './pages/docs/api/routing.js'
import ApiContext from './pages/docs/api/context.js'
import ApiRequest from './pages/docs/api/request.js'
import ApiException from './pages/docs/api/exception.js'
import ApiPresets from './pages/docs/api/presets.js'
import GuideCreateHono from './pages/docs/guides/create-hono.js'
import GuideMiddleware from './pages/docs/guides/middleware.js'
import GuideHelpers from './pages/docs/guides/helpers.js'
import GuideJsx from './pages/docs/guides/jsx.js'
import GuideTesting from './pages/docs/guides/testing.js'
import GuideValidation from './pages/docs/guides/validation.js'
import GuideRpc from './pages/docs/guides/rpc.js'
import GuideBestPractices from './pages/docs/guides/best-practices.js'
import GuideOthers from './pages/docs/guides/others.js'
import GuideExamples from './pages/docs/guides/examples.js'
import GuideFaq from './pages/docs/guides/faq.js'
import GuideJsxDom from './pages/docs/guides/jsx-dom.js'
import GuideJsxSignal from './pages/docs/guides/jsx-signal.js'
import GuideMigratingToV5 from './pages/docs/guides/migrating-to-v5.js'
import HelperCookie from './pages/docs/helpers/cookie.js'
import HelperAccepts from './pages/docs/helpers/accepts.js'
import HelperAdapter from './pages/docs/helpers/adapter.js'
import HelperConnInfo from './pages/docs/helpers/conninfo.js'
import HelperProxy from './pages/docs/helpers/proxy.js'
import HelperRoute from './pages/docs/helpers/route.js'
import HelperHtml from './pages/docs/helpers/html.js'
import HelperCss from './pages/docs/helpers/css.js'
import HelperFactory from './pages/docs/helpers/factory.js'
import HelperHandler from './pages/docs/helpers/handler.js'
import HelperJwt from './pages/docs/helpers/jwt.js'
import HelperSsg from './pages/docs/helpers/ssg.js'
import HelperStreaming from './pages/docs/helpers/streaming.js'
import HelperWebsocket from './pages/docs/helpers/websocket.js'
import HelperTesting from './pages/docs/helpers/testing.js'
import HelperDev from './pages/docs/helpers/dev.js'
import MiddlewareIndex from './pages/docs/middleware/index.js'
import ThirdParty from './pages/docs/middleware/third-party.js'
import MiddlewareDetail from './pages/docs/middleware/detail.js'
import { MIDDLEWARES } from './pages/docs/middleware/data.js'

export const registerRoutes = (app: Hono) => {
  app.use('*', logger())

  app.get('/', (c) => c.html(<Home path="/" />))

  app.get('/docs/', (c) => c.html(<DocsIntro path="/docs/" />))

  // 智能体
  app.get('/docs/agents/', (c) => c.html(<AgentsIndex path="/docs/agents/" />))
  app.get('/docs/agents/cli', (c) => c.html(<AgentsCli path={c.req.path} />))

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
  app.get('/docs/getting-started/cloudflare-workers', (c) => c.html(<CloudflareWorkers path={c.req.path} />))
  app.get('/docs/getting-started/cloudflare-workers-vite', (c) => c.html(<CloudflareWorkersVite path={c.req.path} />))
  app.get('/docs/getting-started/cloudflare-pages', (c) => c.html(<CloudflarePages path={c.req.path} />))
  app.get('/docs/getting-started/deno', (c) => c.html(<Deno path={c.req.path} />))
  app.get('/docs/getting-started/bun', (c) => c.html(<Bun path={c.req.path} />))
  app.get('/docs/getting-started/fastly', (c) => c.html(<Fastly path={c.req.path} />))
  app.get('/docs/getting-started/vercel', (c) => c.html(<Vercel path={c.req.path} />))
  app.get('/docs/getting-started/nextjs', (c) => c.html(<Nextjs path={c.req.path} />))
  app.get('/docs/getting-started/netlify', (c) => c.html(<Netlify path={c.req.path} />))
  app.get('/docs/getting-started/aws-lambda', (c) => c.html(<AwsLambda path={c.req.path} />))
  app.get('/docs/getting-started/lambda-edge', (c) => c.html(<LambdaEdge path={c.req.path} />))
  app.get('/docs/getting-started/azure-functions', (c) => c.html(<AzureFunctions path={c.req.path} />))
  app.get('/docs/getting-started/google-cloud-run', (c) => c.html(<GoogleCloudRun path={c.req.path} />))
  app.get('/docs/getting-started/supabase-functions', (c) => c.html(<SupabaseFunctions path={c.req.path} />))
  app.get('/docs/getting-started/ali-function-compute', (c) => c.html(<AliFunctionCompute path={c.req.path} />))
  app.get('/docs/getting-started/cloudbase', (c) => c.html(<Cloudbase path={c.req.path} />))
  app.get('/docs/getting-started/webassembly-wasi', (c) => c.html(<WebAssemblyWasi path={c.req.path} />))
  app.get('/docs/getting-started/service-worker', (c) => c.html(<ServiceWorker path={c.req.path} />))
  app.get('/docs/getting-started/nodejs', (c) => c.html(<Nodejs path={c.req.path} />))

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
  app.get('/docs/guides/others', (c) => c.html(<GuideOthers path={c.req.path} />))
  app.get('/docs/guides/examples', (c) => c.html(<GuideExamples path={c.req.path} />))
  app.get('/docs/guides/faq', (c) => c.html(<GuideFaq path={c.req.path} />))
  app.get('/docs/guides/jsx-dom', (c) => c.html(<GuideJsxDom path={c.req.path} />))
  app.get('/docs/guides/jsx-signal', (c) => c.html(<GuideJsxSignal path={c.req.path} />))
  app.get('/docs/guides/migrating-to-v5', (c) => c.html(<GuideMigratingToV5 path={c.req.path} />))

  // 帮助器
  app.get('/docs/helpers/accepts', (c) => c.html(<HelperAccepts path={c.req.path} />))
  app.get('/docs/helpers/adapter', (c) => c.html(<HelperAdapter path={c.req.path} />))
  app.get('/docs/helpers/conninfo', (c) => c.html(<HelperConnInfo path={c.req.path} />))
  app.get('/docs/helpers/proxy', (c) => c.html(<HelperProxy path={c.req.path} />))
  app.get('/docs/helpers/route', (c) => c.html(<HelperRoute path={c.req.path} />))
  app.get('/docs/helpers/cookie', (c) => c.html(<HelperCookie path={c.req.path} />))
  app.get('/docs/helpers/html', (c) => c.html(<HelperHtml path={c.req.path} />))
  app.get('/docs/helpers/css', (c) => c.html(<HelperCss path={c.req.path} />))
  app.get('/docs/helpers/factory', (c) => c.html(<HelperFactory path={c.req.path} />))
  app.get('/docs/helpers/handler', (c) => c.html(<HelperHandler path={c.req.path} />))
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
  app.get('/docs/agents', (c) => c.redirect('/docs/agents/', 301))
  app.get('/docs/getting-started/install', (c) => c.redirect('/docs/getting-started/basic', 301))
  app.get('/docs/getting-started/first-app', (c) => c.redirect('/docs/getting-started/basic', 301))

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
}
