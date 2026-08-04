import { DocPage, findPrevNext } from '../../../components/Layout'
import { P, Callout, H2, H3, Code } from '../../../components/ui'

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
        你可以使用 <a href="https://developers.cloudflare.com/workers/wrangler/">Wrangler</a>{' '}
        在本地开发应用，并通过几条命令将其发布上线。Wrangler 内置了转译器，因此我们可以直接用
        TypeScript 编写代码。
      </P>
      <P>让我们用 Hono 来创建你的第一个 Cloudflare Workers 应用吧。</P>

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
        在本地运行开发服务器。然后，在浏览器中访问 <code>http://localhost:8787</code>。
      </P>
      <Code lang="sh" file="npm" code={`npm run dev`} />
      <Code lang="sh" file="yarn" code={`yarn dev`} />
      <Code lang="sh" file="pnpm" code={`pnpm dev`} />
      <Code lang="sh" file="bun" code={`bun run dev`} />

      <H3>修改端口号</H3>
      <P>
        如果需要修改端口号，可以按照这里的说明更新 <code>wrangler.toml</code> /{' '}
        <code>wrangler.json</code> / <code>wrangler.jsonc</code> 文件：
        <a href="https://developers.cloudflare.com/workers/wrangler/configuration/#local-development-settings">
          Wrangler Configuration
        </a>
      </P>
      <P>
        或者，也可以按照这里的说明设置 CLI 选项：
        <a href="https://developers.cloudflare.com/workers/wrangler/commands/#dev">Wrangler CLI</a>
      </P>

      <H2>4. 部署</H2>
      <P>
        如果你已有 Cloudflare 账号，就可以部署到 Cloudflare。在 <code>package.json</code>{' '}
        中，需要把 <code>$npm_execpath</code> 改为你所选用的包管理器。
      </P>
      <Code lang="sh" file="npm" code={`npm run deploy`} />
      <Code lang="sh" file="yarn" code={`yarn deploy`} />
      <Code lang="sh" file="pnpm" code={`pnpm run deploy`} />
      <Code lang="sh" file="bun" code={`bun run deploy`} />
      <P>就是这么简单！</P>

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

      <H2>托管静态文件</H2>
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

      <H2>类型</H2>
      <P>
        如果你需要 Workers 的类型定义，就必须安装 <code>@cloudflare/workers-types</code>。
      </P>
      <Code lang="sh" file="npm" code={`npm i --save-dev @cloudflare/workers-types`} />
      <Code lang="sh" file="yarn" code={`yarn add -D @cloudflare/workers-types`} />
      <Code lang="sh" file="pnpm" code={`pnpm add -D @cloudflare/workers-types`} />
      <Code lang="sh" file="bun" code={`bun add --dev @cloudflare/workers-types`} />

      <H2>测试</H2>
      <P>
        测试方面，我们推荐使用 <code>@cloudflare/vitest-pool-workers</code>
        。设置方法请参考 <a href="https://github.com/honojs/examples">examples</a>。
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

      <H2>Bindings</H2>
      <P>
        在 Cloudflare Workers 中，我们可以绑定环境变量、KV 命名空间、R2 存储桶或 Durable
        Object。你可以通过 <code>c.env</code>{' '}
        访问它们。只要把绑定的“类型定义”作为泛型参数传给 <code>Hono</code>
        ，它们就会拥有对应的类型。
      </P>
      <Code
        lang="ts"
        code={`type Bindings = {
  MY_BUCKET: R2Bucket
  USERNAME: string
  PASSWORD: string
}

const app = new Hono<{ Bindings: Bindings }>()

// Access to environment values
app.put('/upload/:key', async (c, next) => {
  const key = c.req.param('key')
  await c.env.MY_BUCKET.put(key, c.req.body)
  return c.text(\`Put \${key} successfully!\`)
})`}
      />

      <H3>自动生成 Bindings 类型</H3>
      <P>
        除了手动定义 bindings 类型，你还可以使用 <code>wrangler types</code> 命令从{' '}
        <code>wrangler.toml</code>{' '}
        自动生成。请使用 <code>--env-interface</code> 参数，以避免与 Hono 内置的{' '}
        <code>Env</code> 类型发生命名冲突：
      </P>
      <Code lang="sh" code={`wrangler types --env-interface CloudflareBindings`} />
      <P>
        这会生成一个 <code>worker-configuration.d.ts</code>
        文件，其中包含你指定的接口名。然后把它传给 Hono：
      </P>
      <Code
        lang="ts"
        code={`const app = new Hono<{ Bindings: CloudflareBindings }>()

app.put('/upload/:key', async (c, next) => {
  const key = c.req.param('key')
  await c.env.MY_BUCKET.put(key, c.req.body)
  return c.text(\`Put \${key} successfully!\`)
})`}
      />

      <H2>在 Middleware 中使用 Variables</H2>
      <P>这种情况仅适用于 Module Worker 模式。</P>
      <P>
        如果你想在 Middleware 中使用 Variables 或 Secret Variables，例如 Basic Authentication
        Middleware 中的 “username” 或 “password”，你需要像下面这样编写：
      </P>
      <Code
        lang="ts"
        code={`import { basicAuth } from 'hono/basic-auth'

type Bindings = {
  USERNAME: string
  PASSWORD: string
}

const app = new Hono<{ Bindings: Bindings }>()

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

      <H2>从 GitHub Actions 部署</H2>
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

      <H2>本地开发时加载环境变量</H2>
      <P>
        要配置本地开发用的环境变量，请在项目根目录创建一个 <code>.dev.vars</code> 文件或{' '}
        <code>.env</code> 文件。这些文件应使用
        <a href="https://hexdocs.pm/dotenvy/dotenv-file-format.html">dotenv</a>{' '}
        语法编写。例如：
      </P>
      <Code
        lang="text"
        code={`SECRET_KEY=value
API_TOKEN=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9`}
      />
      <P>
        关于这一部分的更多信息，可以在 Cloudflare 文档中找到：
        https://developers.cloudflare.com/workers/wrangler/configuration/#secrets
      </P>
      <P>然后在代码中使用 <code>c.env.*</code> 来获取环境变量。</P>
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
      <Code
        lang="ts"
        code={`type Bindings = {
  SECRET_KEY: string
}

const app = new Hono<{ Bindings: Bindings }>()

app.get('/env', (c) => {
  const SECRET_KEY = c.env.SECRET_KEY
  return c.text(SECRET_KEY)
})`}
      />
      <P>在把项目部署到 Cloudflare 之前，请记得在 Cloudflare Workers 项目的配置中设置环境变量 / secrets。</P>
      <Callout type="info">
        <P>
          关于这一部分的更多信息，可以在 Cloudflare 文档中找到：
          https://developers.cloudflare.com/workers/configuration/environment-variables/#add-environment-variables-via-the-dashboard
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page
