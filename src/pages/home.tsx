import { html } from 'hono/html'
import { Layout } from '../components/Layout.js'
import { Code } from '../components/ui.js'

const RUNTIMES = [
  'Cloudflare Workers',
  'Cloudflare Pages',
  'Deno',
  'Bun',
  'Node.js',
  'Vercel',
  'Netlify',
  'Fastly Compute',
  'AWS Lambda',
  'Lambda@Edge',
  'Azure Functions',
  'Google Cloud Run',
  'Supabase Functions',
  '阿里云函数计算',
  'WebAssembly (WASI)',
]

const USERS = [
  { name: 'cdnjs', desc: '免费开源的 CDN 服务，使用 Hono 构建 API 服务器', platform: 'Cloudflare Workers' },
  { name: 'Cloudflare D1', desc: 'Serverless SQL 数据库，使用 Hono 构建内部 API', platform: 'Cloudflare Workers' },
  { name: 'Workers KV', desc: 'Serverless 键值数据库，使用 Hono 构建内部 API', platform: 'Cloudflare Workers' },
  { name: 'Unkey', desc: '开源的 API 认证与授权，使用 Hono 构建 API', platform: 'Cloudflare Workers' },
  { name: 'OpenStatus', desc: '开源的网站与 API 监控平台', platform: 'Bun' },
  { name: 'Clerk', desc: '开源的用户管理平台', platform: 'Cloudflare Workers' },
]

const Page = ({ path }: { path: string }) => {
  return (
    <Layout
      title="Hono - 中文文档"
      description="Hono —— 在日语中意为「火焰」—— 构建于 Web 标准之上的小巧、简单且极致快速的 Web 框架。"
      path={path}
    >
      <div class="hm">
        <section class="hm-hero">
          <h1>
            在 Web 标准上构建的
            <br />
            <span class="flame">极致快速</span> Web 框架
          </h1>
          <p class="sub">
            Hono —— 在日语中意为「火焰」🔥 —— 是一个小巧、简单且 ultrafast（极致快速）的 Web 框架。
            构建于 Web 标准之上，可以在任何 JavaScript 运行时上运行。
          </p>
          <div class="hm-cta">
            <a class="btn btn-primary" href="/docs/getting-started/basic">快速开始</a>
            <a class="btn btn-ghost" href="/docs/">阅读文档</a>
            <a class="btn btn-ghost" href="https://github.com/honojs/hono">GitHub</a>
          </div>

          <div class="hm-code">
            <Code
              lang="ts"
              file="src/index.ts"
              code={`import { Hono } from 'hono'
const app = new Hono()

app.get('/', (c) => c.text('Hono!'))

export default app`}
            />
          </div>

          <p class="hm-tagline">快，而且不仅仅只是快。</p>

          <div class="hm-stats">
            <div class="hm-stat"><div class="v">402,820</div><div class="l">ops/sec 路由基准</div></div>
            <div class="hm-stat"><div class="v">&lt;14kB</div><div class="l">hono/tiny 打包体积</div></div>
            <div class="hm-stat"><div class="v">0</div><div class="l">运行时依赖</div></div>
            <div class="hm-stat"><div class="v">15+</div><div class="l">支持的运行时</div></div>
          </div>
        </section>

        <section class="hm-section" style="padding-top:40px">
          <div class="hm-runtimes">
            {RUNTIMES.map((r) => <a class="hm-runtime" href="/docs/getting-started/runtimes">{r}</a>)}
          </div>
        </section>

        <section class="hm-section">
          <h2>为什么选择 Hono？</h2>
          <p class="sec-sub">小巧、简单、快速 —— 而且拥有完整的生态。</p>
          <div class="hm-features">
            <div class="hm-feature">
              <div class="ic">🚀</div>
              <h3>极致快速</h3>
              <p>路由器 <strong>RegExpRouter</strong> 真的非常快。不使用线性循环，而是通过一次正则匹配完成路由分发。</p>
            </div>
            <div class="hm-feature">
              <div class="ic">🪶</div>
              <h3>轻量级</h3>
              <p><code>hono/tiny</code> 预设体积小于 14kB。Hono 零依赖，仅使用 Web 标准 API。</p>
            </div>
            <div class="hm-feature">
              <div class="ic">🌍</div>
              <h3>多运行时</h3>
              <p>同一份代码可运行在 Cloudflare Workers、Deno、Bun、Node.js 等 15+ 平台上。</p>
            </div>
            <div class="hm-feature">
              <div class="ic">🔋</div>
              <h3>开箱即用</h3>
              <p>内置中间件、自定义中间件与第三方中间件，加上丰富的帮助器。功能齐全。</p>
            </div>
            <div class="hm-feature">
              <div class="ic">😃</div>
              <h3>愉悦的开发体验</h3>
              <p>超级简洁的 API，一流的 TypeScript 支持。如今，我们已拥有「类型（Types）」。</p>
            </div>
            <div class="hm-feature">
              <div class="ic">🔗</div>
              <h3>端到端类型安全</h3>
              <p>Validator + <code>hc</code> 客户端开启 RPC 模式，把 API 规格从服务端分享到客户端。</p>
            </div>
          </div>
        </section>

        <section class="hm-section">
          <h2>极致快速的性能</h2>
          <p class="sec-sub">与其他 Cloudflare Workers 路由器的基准对比（ops/sec，越高越好）</p>
          <div class="hm-benchmark"><span class="hit">Hono</span> x 402,820 ops/sec ±4.78% (80 runs sampled)
itty-router x 212,598 ops/sec ±3.11% (87 runs sampled)
sunder x 297,036 ops/sec ±4.76% (77 runs sampled)
worktop x 197,345 ops/sec ±2.40% (88 runs sampled)
<span class="hit">Fastest is Hono</span>
✨  Done in 28.06s.</div>
        </section>

        <section class="hm-section">
          <h2>谁在使用 Hono？</h2>
          <p class="sec-sub">众多知名项目与平台在生产环境中使用 Hono</p>
          <div class="hm-users">
            {USERS.map((u) => (
              <a class="hm-user" href="https://github.com/orgs/honojs/discussions/1510">
                <div class="u-logo">{u.name.slice(0, 2).toUpperCase()}</div>
                <div>
                  <div class="u-name">{u.name}</div>
                  <div class="u-desc">{u.desc}</div>
                  <div class="u-desc">{u.platform}</div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section class="hm-section">
          <h2>现在就上手</h2>
          <p class="sec-sub">一条命令，几分钟内构建你的第一个 Hono 应用</p>
          <div class="hm-getting-started">
            <a class="hm-card-link" href="/docs/getting-started/basic">
              <h3>快速开始</h3>
              <p>创建项目、编写 Hello World、返回 JSON 与 HTML、使用中间件。</p>
            </a>
            <a class="hm-card-link" href="/docs/guides/middleware">
              <h3>中间件开发</h3>
              <p>理解洋葱模型，编写自定义中间件，探索内置与第三方中间件。</p>
            </a>
            <a class="hm-card-link" href="/docs/guides/jsx">
              <h3>JSX 渲染</h3>
              <p>用 JSX 编写 HTML，支持异步组件、Suspense 与错误边界。</p>
            </a>
            <a class="hm-card-link" href="/docs/guides/validation">
              <h3>请求验证</h3>
              <p>结合 Zod、Valibot 等验证器，构建可靠的 API。</p>
            </a>
            <a class="hm-card-link" href="/docs/concepts/stacks">
              <h3>Hono 技术栈</h3>
              <p>Hono + Zod + RPC，从 API 服务器到类型安全客户端。</p>
            </a>
            <a class="hm-card-link" href="/docs/getting-started/runtimes">
              <h3>运行时部署</h3>
              <p>部署到 Cloudflare Workers、Deno、Bun、Node.js 等任意平台。</p>
            </a>
          </div>
        </section>
      </div>
    </Layout>
  )
}

export default Page