import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="基础用法"
      path={path}
      lead="使用 Hono 超级简单：搭建项目、编写代码、本地开发、快速部署。同一份代码可在任何运行时上运行，只是入口点略有不同。"
      {...nav}
    >
      <H2>创建项目</H2>
      <P>每个平台都提供了对应的启动模板。使用下面的 <code>create-hono</code> 命令：</P>
      <Code
        lang="sh"
        file="终端"
        code={`npm create hono@latest my-app
# 或者使用
yarn create hono my-app
pnpm create hono@latest my-app
bun create hono@latest my-app`}
      />
      <P>然后你会被问到想使用哪个模板。以下面选择 Cloudflare Workers 为例：</P>
      <Code
        lang="text"
        file="交互提示"
        code={`? Which template do you want to use?
    aws-lambda
    bun
    cloudflare-pages
❯   cloudflare-workers
    deno
    fastly
    nextjs
    nodejs
    vercel`}
      />
      <P>模板会被拉取到 <code>my-app</code> 目录，进入目录并安装依赖：</P>
      <Code
        lang="sh"
        file="终端"
        code={`cd my-app
bun i  # 或 npm i / yarn / pnpm i`}
      />

      <H2>Hello World</H2>
      <P>
        在 <code>src/index.ts</code> 中编写你的第一个 Hono 应用。下方的 <code>import</code> 和最后的{' '}
        <code>export default</code> 可能因运行时而异，但所有应用代码在任何地方都以相同方式运行。
      </P>
      <Code
        lang="ts"
        file="src/index.ts"
        code={`import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

export default app`}
      />
      <P>启动开发服务器后，用浏览器访问 <code>http://localhost:8787</code>。</P>

      <H2>返回 JSON</H2>
      <P>
        返回 JSON 也很容易。下面的例子处理对 <code>/api/hello</code> 的 GET 请求，
        并返回 <code>application/json</code> 响应：
      </P>
      <Code
        lang="ts"
        code={`app.get('/api/hello', (c) => {
  return c.json({
    ok: true,
    message: 'Hello Hono!',
  })
})`}
      />

      <H2>请求与响应</H2>
      <P>获取路径参数、URL 查询值，以及为响应追加响应头，可以这样写：</P>
      <Code
        lang="ts"
        code={`app.get('/posts/:id', (c) => {
  const page = c.req.query('page')
  const id = c.req.param('id')
  c.header('X-Message', 'Hi!')
  return c.text(\`You want to see \${page} of \${id}\`)
})`}
      />
      <P>除了 GET，我们也可以轻松处理 POST、PUT 和 DELETE：</P>
      <Code
        lang="ts"
        code={`app.post('/posts', (c) => c.text('Created!', 201))
app.delete('/posts/:id', (c) =>
  c.text(\`\${c.req.param('id')} is deleted!\`)
)`}
      />

      <H2>返回 HTML</H2>
      <P>
        你可以使用 <a href="/docs/helpers/html">html 帮助器</a> 或 <a href="/docs/guides/jsx">JSX</a> 语法编写 HTML。
        如果使用 JSX，需要把文件改名为 <code>src/index.tsx</code> 并进行相应配置。下面是一个使用 JSX 的例子：
      </P>
      <Code
        lang="tsx"
        file="src/index.tsx"
        code={`const View = () => {
  return (
    <html>
      <body>
        <h1>Hello Hono!</h1>
      </body>
    </html>
  )
}

app.get('/page', (c) => {
  return c.html(<View />)
})`}
      />

      <H2>返回原生 Response</H2>
      <P>你也可以直接返回原生的 <code>Response</code> 对象：</P>
      <Code
        lang="ts"
        code={`app.get('/', () => {
  return new Response('Good morning!')
})`}
      />

      <H2>使用中间件</H2>
      <P>中间件可以替你完成繁重的工作。例如，加入 Basic 认证：</P>
      <Code
        lang="ts"
        code={`import { basicAuth } from 'hono/basic-auth'

app.use(
  '/admin/*',
  basicAuth({
    username: 'admin',
    password: 'secret',
  })
)

app.get('/admin', (c) => {
  return c.text('You are authorized!')
})`}
      />
      <P>
        还有非常实用的内置中间件，包括 Bearer、JWT 认证、CORS 和 ETag。
        Hono 也提供基于外部库的第三方中间件，如 GraphQL Server 和 Firebase Auth。
        当然，你还可以编写自己的中间件。
      </P>

      <H2>适配器</H2>
      <P>
        针对平台相关的功能（例如处理静态文件或 WebSocket），Hono 提供了适配器。
        例如，要在 Cloudflare Workers 中处理 WebSocket，导入 <code>hono/cloudflare-workers</code>：
      </P>
      <Code
        lang="ts"
        code={`import { upgradeWebSocket } from 'hono/cloudflare-workers'

app.get(
  '/ws',
  upgradeWebSocket((c) => {
    // ...
  })
)`}
      />

      <H2>下一步</H2>
      <P>
        大多数代码可以在任何平台上运行，但每个平台都有对应的指南——例如如何搭建项目、如何部署。
        请根据你想使用的平台查看<a href="/docs/getting-started/runtimes">运行时部署指南</a>！
      </P>
      <Callout type="tip">
        <P>完整的项目脚手架说明，请查看 <a href="/docs/guides/create-hono">create-hono 指南</a>。</P>
      </Callout>
    </DocPage>
  )
}

export default Page
