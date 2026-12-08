import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Cloudflare Workers"
      path={path}
      lead="Cloudflare Workers 是 Cloudflare CDN 上的 JavaScript 边缘运行时，让我们用 Hono 来创建你的第一个 Cloudflare Workers 应用。"
      {...nav}
    >
      <P>
        <a href="https://workers.cloudflare.com">Cloudflare Workers</a>{' '}
        是 Cloudflare CDN 上的 JavaScript 边缘运行时。
      </P>
      <P>
        启动模板使用 <a href="https://vite.dev">Vite</a>、{' '}
        <a href="https://developers.cloudflare.com/workers/vite-plugin/">
          <code>@cloudflare/vite-plugin</code>
        </a>{' '}
        以及 Cloudflare 的 <code>cf</code> CLI。你可以在本地开发应用，并通过几条命令发布上线。
        <code>cf</code> CLI 目前处于 beta 阶段，需要 Node.js <code>^22.23.0</code>、
        <code>^24.22.0</code> 或 <code>^26.12.0</code>。
      </P>
      <P>
        如果你的项目使用{' '}
        <a href="https://developers.cloudflare.com/workers/wrangler/">Wrangler</a>，请参阅{' '}
        <a href="#using-wrangler">使用 Wrangler</a>。
      </P>

      <H2>1. 初始化</H2>
      <P>
        Cloudflare Workers 的启动模板已经就绪。使用 create-hono 命令来创建你的项目，本示例请选择{' '}
        <code>cloudflare-workers</code> 模板。
      </P>
      <Code lang="sh" file="npm" code={`npm create hono@latest my-app`} />
      <Code lang="sh" file="yarn" code={`yarn create hono my-app`} />
      <Code lang="sh" file="pnpm" code={`pnpm create hono my-app`} />
      <Code lang="sh" file="bun" code={`bun create hono@latest my-app`} />
      <Code lang="sh" file="deno" code={`deno init --npm hono my-app`} />
      <P>进入 <code>my-app</code> 并安装依赖。</P>
      <Code lang="sh" file="npm" code={`cd my-app
npm i`} />
      <Code lang="sh" file="yarn" code={`cd my-app
yarn`} />
      <Code lang="sh" file="pnpm" code={`cd my-app
pnpm i`} />
      <Code lang="sh" file="bun" code={`cd my-app
bun i`} />

      <P>基本的目录结构如下：</P>
      <Code
        lang="text"
        code={`.
├── AGENTS.md // 编码智能体如何运行和检查应用。
├── cloudflare.config.ts // Worker 及其 bindings。
├── package.json
├── src
│   └── index.ts // Hono 应用。
├── tsconfig.json
└── vite.config.ts`}
      />

      <H2>2. Hello World</H2>
      <P>按如下方式编辑 <code>src/index.ts</code>。</P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
const app = new Hono()

app.get('/', (c) => c.text('Hello Cloudflare Workers!'))

export default app`}
      />

      <H2>3. 运行</H2>
      <P>
        在本地运行开发服务器。然后，在浏览器中访问 <code>http://localhost:5173</code>。
      </P>
      <Code lang="sh" file="npm" code={`npm run dev`} />
      <Code lang="sh" file="yarn" code={`yarn dev`} />
      <Code lang="sh" file="pnpm" code={`pnpm dev`} />
      <Code lang="sh" file="bun" code={`bun run dev`} />
      <P>
        你也可以使用 <a href="/docs/agents/cli">Hono CLI</a> 在不启动服务器的情况下发送请求。它已包含在启动模板中。
      </P>
      <Code lang="sh" code={`npx hono request /`} />

      <H2>4. 部署</H2>
      <P>如果你已有 Cloudflare 账号，就可以部署到 Cloudflare。</P>
      <Code lang="sh" file="npm" code={`npm run deploy`} />
      <Code lang="sh" file="yarn" code={`yarn deploy`} />
      <Code lang="sh" file="pnpm" code={`pnpm run deploy`} />
      <Code lang="sh" file="bun" code={`bun run deploy`} />
      <P>就是这么简单！</P>

      <H2>Bindings</H2>
      <P>
        在 Cloudflare Workers 中，我们可以绑定环境变量、KV 命名空间、R2 存储桶或 Durable
        Object。请在 <code>cloudflare.config.ts</code> 中使用 <code>bindings</code> 帮助器声明它们。
        本地开发不需要 ID。
      </P>
      <Code
        lang="ts"
        code={`import { bindings, defineConfig } from 'cf/config'
import * as entrypoint from './src/index.ts' with { type: 'cf-worker' }

export default defineConfig({
  worker: {
    name: 'my-app',
    compatibilityDate: '2026-10-06',
    entrypoint,
    env: {
      MY_KV: bindings.kv(),
      MY_BUCKET: bindings.r2(),
      MY_NAME: bindings.text('Hono'),
    },
  },
})`}
      />
      <P>
        然后生成类型。<code>typecheck</code> 脚本会根据配置写出 <code>Env</code> 类型。
      </P>
      <Code lang="sh" file="npm" code={`npm run typecheck`} />
      <Code lang="sh" file="yarn" code={`yarn typecheck`} />
      <Code lang="sh" file="pnpm" code={`pnpm run typecheck`} />
      <Code lang="sh" file="bun" code={`bun run typecheck`} />
      <P>
        把 <code>Env</code> 作为泛型传给 <code>Hono</code>，然后通过 <code>c.env</code> 访问 bindings。
      </P>
      <Code
        lang="ts"
        code={`const app = new Hono<{ Bindings: Env }>()

app.put('/upload/:key', async (c) => {
  const key = c.req.param('key')
  await c.env.MY_BUCKET.put(key, c.req.raw.body)
  return c.text(\`Put \${key} successfully!\`)
})`}
      />
      <P>
        <code>hono request</code> 的 <code>c.env</code> 中同样包含本地 bindings。
      </P>

      <H3>Secrets</H3>
      <P>
        使用 <code>bindings.secret()</code> 声明密码或 API token 之类的 secret。
      </P>
      <Code
        lang="ts"
        code={`env: {
  API_TOKEN: bindings.secret(),
}`}
      />
      <P>
        本地开发时，把它的值放在项目根目录的 <code>.dev.vars</code> 文件中。不要提交这个文件。
      </P>
      <Code lang="text" code={`API_TOKEN=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9`} />
      <P>
        然后从 <code>c.env.API_TOKEN</code> 获取它。
      </P>
      <Callout type="info">
        <P>
          默认情况下，<code>process.env</code> 在 Cloudflare Workers 中不可用，因此推荐从{' '}
          <code>c.env</code> 获取环境变量。如果你想使用它，需要启用{' '}
          <a href="https://developers.cloudflare.com/workers/configuration/compatibility-flags/#enable-auto-populating-processenv">
            <code>nodejs_compat_populate_process_env</code>
          </a>{' '}
          标志。你也可以从 <code>cloudflare:workers</code> 导入 <code>env</code>。详情请参阅
          <a href="https://developers.cloudflare.com/workers/runtime-apis/bindings/#how-to-access-env">
            Cloudflare 文档中的 How to access env
          </a>
          。
        </P>
      </Callout>

      <H2>在 Middleware 中使用 Variables</H2>
      <P>
        如果你想在 Middleware 中使用 Variables 或 Secret Variables，例如 Basic Authentication
        Middleware 中的 “username” 或 “password”，你需要像下面这样编写：
      </P>
      <Code
        lang="ts"
        code={`import { basicAuth } from 'hono/basic-auth'

const app = new Hono<{ Bindings: Env }>()

//...

app.use('/auth/*', async (c, next) => {
  const auth = basicAuth({
    username: c.env.USERNAME,
    password: c.env.PASSWORD,
  })
  return auth(c, next)
})`}
      />
      <P>Bearer Authentication Middleware、JWT Authentication 等的用法与此相同。</P>

      <H2>将 Hono 与其他事件处理器一起使用</H2>
      <P>
        在 <em>Module Worker 模式</em>下，你可以把 Hono 与其他事件处理器（例如{' '}
        <code>scheduled</code>）集成在一起。
      </P>
      <P>
        为此，把 <code>app.fetch</code> 导出为模块的 <code>fetch</code>{' '}
        处理器，然后按需实现其他处理器即可：
      </P>
      <Code
        lang="ts"
        code={`const app = new Hono()

export default {
  fetch: app.fetch,
  scheduled: async (batch, env) => {},
}`}
      />

      <H2>测试</H2>
      <P>
        测试方面，我们推荐使用 <code>@cloudflare/vitest-plugin</code>。设置方法请参考{' '}
        <a href="/examples/cloudflare-vitest">Cloudflare Testing</a>。
      </P>
      <P>假设有这样一个应用：</P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'

const app = new Hono()
app.get('/', (c) => c.text('Please test me!'))`}
      />
      <P>我们可以用下面的代码来测试它是否返回 “200 OK” 响应。</P>
      <Code
        lang="ts"
        code={`describe('Test the application', () => {
  it('Should return 200 response', async () => {
    const res = await app.request('http://localhost/')
    expect(res.status).toBe(200)
  })
})`}
      />

      <H2 id="using-wrangler">使用 Wrangler</H2>
      <P>
        Hono 同样适用于使用{' '}
        <a href="https://developers.cloudflare.com/workers/wrangler/">Wrangler</a> 和{' '}
        <code>wrangler.jsonc</code> 的项目。应用代码完全相同，区别如下：
      </P>
      <P>
        <code>wrangler dev</code> 在 <code>http://localhost:8787</code> 上运行开发服务器，
        <code>wrangler deploy</code> 负责部署。Bindings 在 <code>wrangler.jsonc</code> 中声明。
        本地开发用的变量放在 <code>.dev.vars</code> 或 <code>.env</code> 文件中。
      </P>

      <H3>Bindings 的类型</H3>
      <P>
        使用 <code>wrangler types</code> 命令从 Wrangler 配置生成类型。请使用{' '}
        <code>--env-interface</code> 参数，以避免与 Hono 内置的 <code>Env</code> 类型发生命名冲突：
      </P>
      <Code lang="sh" code={`wrangler types --env-interface CloudflareBindings`} />
      <P>
        这会生成一个 <code>worker-configuration.d.ts</code>
        文件，其中包含你指定的接口名。然后把它传给 Hono：
      </P>
      <Code lang="ts" code={`const app = new Hono<{ Bindings: CloudflareBindings }>()`} />

      <H3>托管静态文件</H3>
      <P>
        如果你想托管静态文件，可以使用 Cloudflare Workers 的
        <a href="https://developers.cloudflare.com/workers/static-assets/">Static Assets 功能</a>
        。在 <code>wrangler.jsonc</code> 中指定文件所在的目录：
      </P>
      <Code lang="jsonc" code={`"assets": { "directory": "public" }`} />
      <P>
        然后创建 <code>public</code> 目录并把文件放进去。例如，
        <code>./public/static/hello.txt</code> 会以 <code>/static/hello.txt</code> 的路径被访问。
      </P>
      <Code
        lang="text"
        code={`.
├── package.json
├── public
│   ├── favicon.ico
│   └── static
│       └── hello.txt
├── src
│   └── index.ts
└── wrangler.jsonc`}
      />

      <H3>从 GitHub Actions 部署</H3>
      <P>
        在通过 CI 将代码部署到 Cloudflare 之前，你需要一个 Cloudflare token。你可以在
        <a href="https://dash.cloudflare.com/profile/api-tokens">User API Tokens</a> 中管理它。
      </P>
      <P>
        如果是新创建的 token，请选择 <strong>Edit Cloudflare Workers</strong>{' '}
        模板。如果你已经有其他 token，请确保该 token 拥有相应的权限。
      </P>
      <P>
        然后进入你的 GitHub 仓库设置面板：<code>Settings-&gt;Secrets and
        variables-&gt;Actions-&gt;Repository secrets</code>，添加一个名为{' '}
        <code>CLOUDFLARE_API_TOKEN</code> 的新 secret。
      </P>
      <P>
        接着在 Hono 项目的根目录创建 <code>.github/workflows/deploy.yml</code>
        ，粘贴以下代码：
      </P>
      <Code
        lang="yml"
        code={`name: Deploy

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    name: Deploy
    steps:
      - uses: actions/checkout@v4
      - name: Deploy
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: \${{ secrets.CLOUDFLARE_API_TOKEN }}`}
      />
      <P>
        然后编辑 <code>wrangler.jsonc</code>，在 <code>compatibility_date</code>{' '}
        这一行之后添加以下代码：
      </P>
      <Code
        lang="jsonc"
        code={`"main": "src/index.ts",
"minify": true`}
      />
      <P>一切准备就绪！现在推送代码，开始享用吧。</P>
    </DocPage>
  )
}

export default Page
