import { DocPage, findPrevNext } from '../../../components/Layout'
import { P, Callout, H2, H3, Code, Table } from '../../../components/ui'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Cloudflare Pages"
      path={path}
      lead="Cloudflare Pages 是面向全栈 Web 应用的边缘平台，Hono 对其提供完整支持。"
      {...nav}
    >
      <Callout type="warning">
        <P>
          对于新项目，Cloudflare 现在推荐使用{' '}
          <a href="/docs/getting-started/cloudflare-workers">Cloudflare Workers</a>{' '}
          而不是 Cloudflare Pages。Workers 支持静态资源，并且提供更丰富的功能集。如果你要开始一个新的全栈应用，请参阅{' '}
          <a href="/docs/getting-started/cloudflare-workers-vite">Cloudflare Workers + Vite</a>
          ，它是这套 Pages 方案的继任者。
        </P>
      </Callout>
      <P>
        <a href="https://pages.cloudflare.com">Cloudflare Pages</a>{' '}
        是面向全栈 Web 应用的边缘平台。它既能托管静态文件，也能提供由 Cloudflare Workers
        生成的动态内容。
      </P>
      <P>
        Hono 完整支持 Cloudflare Pages。它带来了极佳的开发体验：Vite
        的开发服务器很快，用 Wrangler 部署也超级迅速。
      </P>

      <H2>1. 初始化</H2>
      <P>
        Cloudflare Pages 的启动模板已经就绪。使用 create-hono 命令来创建你的项目，本示例请选择{' '}
        <code>cloudflare-pages</code> 模板。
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
      <P>下面是一个基本的目录结构。</P>
      <Code
        lang="text"
        code={`./
├── package.json
├── public
│   └── static // Put your static files.
│       └── style.css // You can refer to it as \`/static/style.css\`.
├── src
│   ├── index.tsx // The entry point for server-side.
│   └── renderer.tsx
├── tsconfig.json
└── vite.config.ts`}
      />

      <H2>2. Hello World</H2>
      <P>按如下方式编辑 <code>src/index.tsx</code>：</P>
      <Code
        lang="tsx"
        code={`import { Hono } from 'hono'
import { renderer } from './renderer'

const app = new Hono()

app.get('*', renderer)

app.get('/', (c) => {
  return c.render(<h1>Hello, Cloudflare Pages!</h1>)
})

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

      <H2>4. 部署</H2>
      <P>
        如果你已有 Cloudflare 账号，就可以部署到 Cloudflare。在 <code>package.json</code>{' '}
        中，需要把 <code>$npm_execpath</code> 改为你所选用的包管理器。
      </P>
      <Code lang="sh" file="npm" code={`npm run deploy`} />
      <Code lang="sh" file="yarn" code={`yarn deploy`} />
      <Code lang="sh" file="pnpm" code={`pnpm run deploy`} />
      <Code lang="sh" file="bun" code={`bun run deploy`} />

      <H3>通过 Cloudflare 控制台配合 GitHub 部署</H3>
      <P>
        1. 登录 <a href="https://dash.cloudflare.com">Cloudflare 控制台</a>并选择你的账号。
      </P>
      <P>
        2. 在账号首页，选择 <strong>Workers &amp; Pages &gt; Create application &gt; Pages &gt;
        Connect to Git</strong>。
      </P>
      <P>3. 授权你的 GitHub 账号并选择仓库。在 “Set up builds and deployments” 中提供以下信息：</P>
      <Table
        head={['配置项', '值']}
        rows={[
          [<span>Production branch</span>, <code>main</code>],
          [<span>Build command</span>, <code>npm run build</code>],
          [<span>Build directory</span>, <code>dist</code>],
        ]}
      />

      <H2>Bindings</H2>
      <P>你可以使用 Variables、KV、D1 等 Cloudflare Bindings。本节我们来使用 Variables 和 KV。</P>

      <H3>创建 wrangler.toml</H3>
      <P>首先，为本地 Bindings 创建 <code>wrangler.toml</code>：</P>
      <Code lang="sh" code={`touch wrangler.toml`} />
      <P>编辑 <code>wrangler.toml</code>。指定一个名为 <code>MY_NAME</code> 的 Variable。</P>
      <Code
        lang="toml"
        code={`[vars]
MY_NAME = "Hono"`}
      />

      <H3>创建 KV</H3>
      <P>接下来，创建 KV。运行下面的 <code>wrangler</code> 命令：</P>
      <Code lang="sh" code={`wrangler kv namespace create MY_KV --preview`} />
      <P>记下如下输出中的 <code>preview_id</code>：</P>
      <Code lang="text" code={`{ binding = "MY_KV", preview_id = "abcdef" }`} />
      <P>用 Bindings 的名称 <code>MY_KV</code> 指定 <code>preview_id</code>：</P>
      <Code
        lang="toml"
        code={`[[kv_namespaces]]
binding = "MY_KV"
id = "abcdef"`}
      />

      <H3>编辑 vite.config.ts</H3>
      <P>编辑 <code>vite.config.ts</code>：</P>
      <Code
        lang="ts"
        code={`import devServer from '@hono/vite-dev-server'
import adapter from '@hono/vite-dev-server/cloudflare'
import build from '@hono/vite-cloudflare-pages'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    devServer({
      entry: 'src/index.tsx',
      adapter, // Cloudflare Adapter
    }),
    build(),
  ],
})`}
      />

      <H3>在你的应用中使用 Bindings</H3>
      <P>在你的应用中使用 Variable 和 KV。先设置好类型。</P>
      <Code
        lang="ts"
        code={`type Bindings = {
  MY_NAME: string
  MY_KV: KVNamespace
}

const app = new Hono<{ Bindings: Bindings }>()`}
      />
      <P>使用它们：</P>
      <Code
        lang="tsx"
        code={`app.get('/', async (c) => {
  await c.env.MY_KV.put('name', c.env.MY_NAME)
  const name = await c.env.MY_KV.get('name')
  return c.render(<h1>Hello! {name}</h1>)
})`}
      />

      <H3>在生产环境中</H3>
      <P>
        对于 Cloudflare Pages，本地开发时使用 <code>wrangler.toml</code>
        ，而在生产环境中则需要在控制台上配置 Bindings。
      </P>

      <H2>客户端</H2>
      <P>
        你可以编写客户端脚本，并利用 Vite 的能力把它们导入到应用中。如果{' '}
        <code>/src/client.ts</code> 是客户端入口，只需在 script 标签中写上它即可。另外，
        <code>import.meta.env.PROD</code> 很适合用来判断当前是运行在开发服务器上还是处于构建阶段。
      </P>
      <Code
        lang="tsx"
        code={`app.get('/', (c) => {
  return c.html(
    <html>
      <head>
        {import.meta.env.PROD ? (
          <script type='module' src='/static/client.js'></script>
        ) : (
          <script type='module' src='/src/client.ts'></script>
        )}
      </head>
      <body>
        <h1>Hello</h1>
      </body>
    </html>
  )
})`}
      />
      <P>为了能正确构建脚本，可以使用如下示例配置文件 <code>vite.config.ts</code>。</P>
      <Code
        lang="ts"
        code={`import pages from '@hono/vite-cloudflare-pages'
import devServer from '@hono/vite-dev-server'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => {
  if (mode === 'client') {
    return {
      build: {
        rollupOptions: {
          input: './src/client.ts',
          output: {
            entryFileNames: 'static/client.js',
          },
        },
      },
    }
  } else {
    return {
      plugins: [
        pages(),
        devServer({
          entry: 'src/index.tsx',
        }),
      ],
    }
  }
})`}
      />
      <P>运行下面的命令即可构建服务器和客户端脚本。</P>
      <Code lang="sh" code={`vite build --mode client && vite build`} />

      <H2>Cloudflare Pages Middleware</H2>
      <P>
        Cloudflare Pages 使用自己的
        <a href="https://developers.cloudflare.com/pages/functions/middleware/">middleware</a>{' '}
        体系，它与 Hono 的 middleware 不同。你可以像这样在名为 <code>_middleware.ts</code>{' '}
        的文件中导出 <code>onRequest</code> 来启用它：
      </P>
      <Code
        lang="ts"
        code={`// functions/_middleware.ts
export async function onRequest(pagesContext) {
  console.log(\`You are accessing \${pagesContext.request.url}\`)
  return await pagesContext.next()
}`}
      />
      <P>使用 <code>handleMiddleware</code>，你可以把 Hono 的 middleware 用作 Cloudflare Pages middleware。</P>
      <Code
        lang="ts"
        code={`// functions/_middleware.ts
import { handleMiddleware } from 'hono/cloudflare-pages'

export const onRequest = handleMiddleware(async (c, next) => {
  console.log(\`You are accessing \${c.req.url}\`)
  await next()
})`}
      />
      <P>
        你也可以使用 Hono 的内置 middleware 和第三方 middleware。例如，要添加 Basic
        Authentication，可以使用
        <a href="/docs/middleware/builtin/basic-auth">Hono 的 Basic Authentication Middleware</a>。
      </P>
      <Code
        lang="ts"
        code={`// functions/_middleware.ts
import { handleMiddleware } from 'hono/cloudflare-pages'
import { basicAuth } from 'hono/basic-auth'

export const onRequest = handleMiddleware(
  basicAuth({
    username: 'hono',
    password: 'acoolproject',
  })
)`}
      />
      <P>如果要应用多个 middleware，可以这样写：</P>
      <Code
        lang="ts"
        code={`import { handleMiddleware } from 'hono/cloudflare-pages'

// ...

export const onRequest = [
  handleMiddleware(middleware1),
  handleMiddleware(middleware2),
  handleMiddleware(middleware3),
]`}
      />

      <H3>访问 EventContext</H3>
      <P>
        在 <code>handleMiddleware</code> 中，你可以通过 <code>c.env</code> 访问
        <a href="https://developers.cloudflare.com/pages/functions/api-reference/#eventcontext">
          <code>EventContext</code>
        </a>{' '}
        对象。
      </P>
      <Code
        lang="ts"
        code={`// functions/_middleware.ts
import { handleMiddleware } from 'hono/cloudflare-pages'

export const onRequest = [
  handleMiddleware(async (c, next) => {
    c.env.eventContext.data.user = 'Joe'
    await next()
  }),
]`}
      />
      <P>
        然后，你可以在 handler 中通过 <code>c.env.eventContext</code> 访问这些数据：
      </P>
      <Code
        lang="ts"
        code={`// functions/api/[[route]].ts
import type { EventContext } from 'hono/cloudflare-pages'
import { handle } from 'hono/cloudflare-pages'

// ...

type Env = {
  Bindings: {
    eventContext: EventContext
  }
}

const app = new Hono<Env>().basePath('/api')

app.get('/hello', (c) => {
  return c.json({
    message: \`Hello, \${c.env.eventContext.data.user}!\`, // 'Joe'
  })
})

export const onRequest = handle(app)`}
      />
    </DocPage>
  )
}

export default Page
