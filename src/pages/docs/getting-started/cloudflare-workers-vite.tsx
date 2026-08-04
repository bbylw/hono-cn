import { DocPage, findPrevNext } from '../../../components/Layout'
import { P, Callout, H2, Code } from '../../../components/ui'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Cloudflare Workers + Vite"
      path={path}
      lead="使用 @cloudflare/vite-plugin，你可以在 Cloudflare Workers 上配合 Vite 构建全栈应用。"
      {...nav}
    >
      <P>
        借助 <a href="https://developers.cloudflare.com/workers/vite-plugin/">
          <code>@cloudflare/vite-plugin</code>
        </a>
        ，你可以使用 <a href="https://vite.dev">Vite</a> 在
        <a href="https://workers.cloudflare.com">Cloudflare Workers</a>{' '}
        上构建全栈应用。这套方案为你提供快速的 Vite 开发服务器、基于 Hono JSX
        渲染器的服务端渲染，以及由 Vite 打包的客户端脚本——全部都运行在 Cloudflare Workers 上。
      </P>
      <P>这是在 Cloudflare 上启动新全栈项目的推荐方式。</P>

      <H2>1. 初始化</H2>
      <P>
        Cloudflare Workers + Vite 的启动模板已经就绪。使用 create-hono 命令来创建你的项目，本示例请选择{' '}
        <code>cloudflare-workers+vite</code> 模板。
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
├── public // Put your static files here.
├── src
│   ├── index.tsx // The entry point for server-side.
│   ├── renderer.tsx
│   └── style.css
├── tsconfig.json
├── vite.config.ts
└── wrangler.jsonc`}
      />
      <P>
        <code>vite.config.ts</code> 将 Cloudflare 插件与用于 SSR 的{' '}
        <code>vite-ssr-components</code> 结合在一起：
      </P>
      <Code
        lang="ts"
        code={`import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'
import ssrPlugin from 'vite-ssr-components/plugin'

export default defineConfig({
  plugins: [cloudflare(), ssrPlugin()],
})`}
      />

      <H2>2. Hello World</H2>
      <P>按如下方式编辑 <code>src/index.tsx</code>：</P>
      <Code
        lang="tsx"
        code={`import { Hono } from 'hono'
import { renderer } from './renderer'

const app = new Hono()

app.use(renderer)

app.get('/', (c) => {
  return c.render(<h1>Hello, Cloudflare Workers!</h1>)
})

export default app`}
      />
      <P>
        <code>renderer</code> 定义在 <code>src/renderer.tsx</code> 中，它使用 Hono 的
        <a href="/docs/middleware/builtin/jsx-renderer">JSX renderer middleware</a> 并配合{' '}
        <code>vite-ssr-components</code>，把 Vite 的客户端脚本与静态资源接入进来：
      </P>
      <Code
        lang="tsx"
        code={`import { jsxRenderer } from 'hono/jsx-renderer'
import { Link, ViteClient } from 'vite-ssr-components/hono'

export const renderer = jsxRenderer(({ children }) => {
  return (
    <html>
      <head>
        <ViteClient />
        <Link href='/src/style.css' rel='stylesheet' />
      </head>
      <body>{children}</body>
    </html>
  )
})`}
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
        如果你已有 Cloudflare 账号，就可以部署到 Cloudflare。<code>deploy</code> 脚本会先用
        Vite 构建，然后通过 Wrangler 发布。
      </P>
      <Code lang="sh" file="npm" code={`npm run deploy`} />
      <Code lang="sh" file="yarn" code={`yarn deploy`} />
      <Code lang="sh" file="pnpm" code={`pnpm run deploy`} />
      <Code lang="sh" file="bun" code={`bun run deploy`} />

      <H2>Bindings</H2>
      <P>
        你可以使用 Variables、KV、D1 等 Cloudflare Bindings。在 <code>wrangler.jsonc</code>{' '}
        中进行配置。例如，添加一个名为 <code>MY_NAME</code> 的 Variable：
      </P>
      <Code
        lang="jsonc"
        code={`{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "my-app",
  "compatibility_date": "2025-08-03",
  "main": "./src/index.tsx",
  "vars": {
    "MY_NAME": "Hono",
  },
}`}
      />
      <P>要为你的 Bindings 生成类型，运行 <code>cf-typegen</code> 脚本：</P>
      <Code lang="sh" file="npm" code={`npm run cf-typegen`} />
      <Code lang="sh" file="yarn" code={`yarn cf-typegen`} />
      <Code lang="sh" file="pnpm" code={`pnpm run cf-typegen`} />
      <Code lang="sh" file="bun" code={`bun run cf-typegen`} />
      <P>
        这会生成一个 <code>CloudflareBindings</code> 接口。把它作为泛型参数传给{' '}
        <code>Hono</code>：
      </P>
      <Code lang="ts" code={`const app = new Hono<{ Bindings: CloudflareBindings }>()`} />
      <P>然后通过 <code>c.env</code> 访问 Bindings：</P>
      <Code
        lang="tsx"
        code={`app.get('/', (c) => {
  return c.render(<h1>Hello! {c.env.MY_NAME}</h1>)
})`}
      />

      <H2>客户端</H2>
      <P>
        <code>vite-ssr-components</code> 让你可以通过 Vite 加载客户端脚本。添加一个指向客户端入口的{' '}
        <code>Script</code> 组件，Vite 会负责开发环境和生产环境的打包：
      </P>
      <Code
        lang="tsx"
        code={`import { jsxRenderer } from 'hono/jsx-renderer'
import { Script, ViteClient } from 'vite-ssr-components/hono'

export const renderer = jsxRenderer(({ children }) => {
  return (
    <html>
      <head>
        <ViteClient />
        <Script src='/src/client.ts' />
      </head>
      <body>{children}</body>
    </html>
  )
})`}
      />
      <P>
        更多细节，请参阅
        <a href="https://developers.cloudflare.com/workers/vite-plugin/">
          <code>@cloudflare/vite-plugin</code> 文档
        </a>
        和 <a href="https://github.com/yusukebe/vite-ssr-components"><code>vite-ssr-components</code></a>。
      </P>
    </DocPage>
  )
}

export default Page
