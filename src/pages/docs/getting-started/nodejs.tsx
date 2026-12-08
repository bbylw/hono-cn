import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Node.js"
      path={path}
      lead="借助 Node.js 适配器，Hono 也可以运行在 Node.js 18 及以上版本上。"
      {...nav}
    >
      <P>
        <a href="https://nodejs.org/">Node.js</a>{' '}
        是一个开源、跨平台的 JavaScript 运行时环境。
      </P>
      <P>
        Hono 最初并不是为 Node.js 设计的，但借助{' '}
        <a href="https://github.com/honojs/node-server">Node.js Adapter</a>
        ，它同样可以运行在 Node.js 上。
      </P>
      <Callout type="info">
        <P>它适用于 18.x 以上的 Node.js 版本。具体要求的 Node.js 版本如下：</P>
        <List
          items={['18.x => 18.14.1+', '19.x => 19.7.0+', '20.x => 20.0.0+']}
        />
        <P>本质上，你只需要使用每个大版本的最新版本即可。</P>
      </Callout>

      <H2>1. 搭建</H2>
      <P>
        Node.js 有可用的 starter 模板。使用 <code>create-hono</code>{' '}
        命令开始你的项目，本例中选择 <code>nodejs</code> 模板：
      </P>
      <Code
        lang="sh"
        file="终端"
        code={`npm create hono@latest my-app
# or: yarn create hono my-app
# or: pnpm create hono my-app
# or: bun create hono@latest my-app
# or: deno init --npm hono my-app`}
      />
      <P>进入 <code>my-app</code> 目录并安装依赖：</P>
      <Code
        lang="sh"
        file="终端"
        code={`cd my-app
npm i
# or: yarn / pnpm i / bun i`}
      />

      <H2>2. Hello World</H2>
      <P>编辑 <code>src/index.ts</code>：</P>
      <Code
        lang="ts"
        file="src/index.ts"
        code={`import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()
app.get('/', (c) => c.text('Hello Node.js!'))

serve(app)`}
      />
      <P>如果你想优雅地关闭服务器，可以这样写：</P>
      <Code
        lang="ts"
        code={`const server = serve(app)

// graceful shutdown
process.on('SIGINT', () => {
  server.close()
  process.exit(0)
})
process.on('SIGTERM', () => {
  server.close((err) => {
    if (err) {
      console.error(err)
      process.exit(1)
    }
    process.exit(0)
  })
})`}
      />

      <H2>3. 运行</H2>
      <P>
        在本地运行开发服务器，然后在浏览器中访问{' '}
        <code>http://localhost:3000</code>：
      </P>
      <Code
        lang="sh"
        file="终端"
        code={`npm run dev
# or: yarn dev / pnpm dev`}
      />

      <H2>修改端口号</H2>
      <P>你可以使用 <code>port</code> 选项来指定端口号：</P>
      <Code
        lang="ts"
        code={`serve({
  fetch: app.fetch,
  port: 8787,
})`}
      />

      <H2>WebSocket</H2>
      <P>
        WebSocket 支持已内置于 <code>@hono/node-server</code> 中。安装{' '}
        <code>ws</code>，如果使用 TypeScript 还需安装 <code>@types/ws</code>。
        然后创建一个带 <code>{'{ noServer: true }'}</code> 的{' '}
        <code>WebSocketServer</code>，并通过 <code>websocket</code> 选项把它传给{' '}
        <code>serve()</code>。
      </P>
      <P>
        <code>@hono/node-ws</code> 已废弃。
      </P>
      <Code
        lang="ts"
        code={`import { serve, upgradeWebSocket } from '@hono/node-server'
import { Hono } from 'hono'
import { WebSocketServer } from 'ws'

const app = new Hono()

app.get(
  '/ws',
  upgradeWebSocket(() => ({
    onMessage(event, ws) {
      ws.send(event.data)
    },
  }))
)

const wss = new WebSocketServer({ noServer: true })

serve({
  fetch: app.fetch,
  websocket: { server: wss },
})`}
      />

      <H2>访问原生 Node.js API</H2>
      <P>
        你可以通过 <code>c.env.incoming</code> 和 <code>c.env.outgoing</code>{' '}
        访问 Node.js API：
      </P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import { serve, type HttpBindings } from '@hono/node-server'
// or \`Http2Bindings\` if you use HTTP2

type Bindings = HttpBindings & {
  /* ... */
}

const app = new Hono<{ Bindings: Bindings }>()

app.get('/', (c) => {
  return c.json({
    remoteAddress: c.env.incoming.socket.remoteAddress,
  })
})

serve(app)`}
      />

      <H2>提供静态文件</H2>
      <P>
        你可以使用 <code>serveStatic</code>{' '}
        从本地文件系统提供静态文件。例如，假设目录结构如下：
      </P>
      <Code
        lang="sh"
        code={`./
├── favicon.ico
├── index.ts
└── static
    ├── hello.txt
    └── image.png`}
      />
      <P>
        如果对路径 <code>/static/*</code> 的请求进来，你想返回{' '}
        <code>./static</code> 下的文件，可以这样写：
      </P>
      <Code
        lang="ts"
        code={`import { serveStatic } from '@hono/node-server/serve-static'

app.use('/static/*', serveStatic({ root: './' }))`}
      />
      <Callout type="warning">
        <P>
          <code>root</code> 选项是相对于当前工作目录（<code>process.cwd()</code>）
          来解析路径的。这意味着其行为取决于<strong>你从哪里启动 Node.js 进程</strong>
          ，而不是源文件所在的位置。如果你从其他目录启动服务器，文件解析可能会失败。
        </P>
        <P>
          要让路径解析始终可靠地指向与源文件相同的目录，请使用{' '}
          <code>import.meta.url</code>：
        </P>
      </Callout>
      <Code
        lang="ts"
        code={`import { fileURLToPath } from 'node:url'
import { serveStatic } from '@hono/node-server/serve-static'

app.use(
  '/static/*',
  serveStatic({ root: fileURLToPath(new URL('./', import.meta.url)) })
)`}
      />
      <P>使用 <code>path</code> 选项可以在目录根部提供 <code>favicon.ico</code>：</P>
      <Code
        lang="ts"
        code={`app.use('/favicon.ico', serveStatic({ path: './favicon.ico' }))`}
      />
      <P>
        如果对路径 <code>/hello.txt</code> 或 <code>/image.png</code>{' '}
        的请求进来，你想返回名为 <code>./static/hello.txt</code> 或{' '}
        <code>./static/image.png</code> 的文件，可以使用：
      </P>
      <Code
        lang="ts"
        code={`app.use('*', serveStatic({ root: './static' }))`}
      />
      <H3>rewriteRequestPath</H3>
      <P>
        如果你想把 <code>http://localhost:3000/static/*</code> 映射到{' '}
        <code>./statics</code>，可以使用 <code>rewriteRequestPath</code> 选项：
      </P>
      <Code
        lang="ts"
        code={`app.get(
  '/static/*',
  serveStatic({
    root: './',
    rewriteRequestPath: (path) =>
      path.replace(/^\\/static/, '/statics'),
  })
)`}
      />

      <H2>http2</H2>
      <P>
        你可以让 Hono 运行在{' '}
        <a href="https://nodejs.org/api/http2.html">Node.js http2 Server</a> 上。
      </P>
      <H3>未加密的 http2</H3>
      <Code
        lang="ts"
        code={`import { createServer } from 'node:http2'

const server = serve({
  fetch: app.fetch,
  createServer,
})`}
      />
      <H3>加密的 http2</H3>
      <Code
        lang="ts"
        code={`import { createSecureServer } from 'node:http2'
import { readFileSync } from 'node:fs'

const server = serve({
  fetch: app.fetch,
  createServer: createSecureServer,
  serverOptions: {
    key: readFileSync('localhost-privkey.pem'),
    cert: readFileSync('localhost-cert.pem'),
  },
})`}
      />

      <H2 id="building-deployment">构建与部署</H2>
      <Code
        lang="sh"
        file="终端"
        code={`npm run build
# or: yarn run build / pnpm run build / bun run build`}
      />
      <Callout type="info">
        <P>
          搭配前端框架的应用可能需要使用{' '}
          <a href="https://github.com/honojs/vite-plugins">Hono 的 Vite 插件</a>。
        </P>
      </Callout>
      <H3>Dockerfile</H3>
      <P>下面是一个 Node.js Dockerfile 的示例：</P>
      <Code
        lang="Dockerfile"
        file="Dockerfile"
        code={`FROM node:22-alpine AS base

FROM base AS builder

RUN apk add --no-cache gcompat
WORKDIR /app

COPY package*json tsconfig.json src ./

RUN npm ci && \\
    npm run build && \\
    npm prune --production

FROM base AS runner
WORKDIR /app

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 hono

COPY --from=builder --chown=hono:nodejs /app/node_modules /app/node_modules
COPY --from=builder --chown=hono:nodejs /app/dist /app/dist
COPY --from=builder --chown=hono:nodejs /app/package.json /app/package.json

USER hono
EXPOSE 3000

CMD ["node", "/app/dist/index.js"]`}
      />
    </DocPage>
  )
}

export default Page
