import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="WebSocket"
      path={path}
      lead="Hono 通过各平台的适配器提供 WebSocket 支持，实现双向实时通信。"
      {...nav}
    >
      <P>
        Hono 本身不直接管理 WebSocket 连接，而是通过各运行时平台提供的 WebSocket API 来工作。
        每个平台都有对应的适配器与帮助器。
      </P>

      <H2>Cloudflare Workers</H2>
      <P>从 <code>hono/cloudflare-workers</code> 导入 <code>upgradeWebSocket</code>：</P>
      <Code
        lang="ts"
        file="index.ts"
        code={`import { Hono } from 'hono'
import { upgradeWebSocket } from 'hono/cloudflare-workers'

const app = new Hono()

app.get(
  '/ws',
  upgradeWebSocket((c) => {
    return {
      onMessage(event, ws) {
        // 收到客户端消息
        ws.send(\`收到：\${event.data}\`)
      },
      onClose: () => {
        // 连接关闭
      },
    }
  })
)

export default app`}
      />

      <H2>Bun</H2>
      <P>Bun 内置对 WebSocket 的原生支持：</P>
      <Code
        lang="ts"
        file="index.ts"
        code={`import { Hono } from 'hono'

const app = new Hono()

export default {
  port: 3000,
  fetch: app.fetch,
  websocket: {
    message(ws, message) {
      ws.send(\`echo: \${message}\`)
    },
  },
}`}
      />

      <H2>Deno</H2>
      <P>从 <code>@hono/hono/deno</code> 导入：</P>
      <Code
        lang="ts"
        code={`import { Hono } from 'jsr:@hono/hono'
import { upgradeWebSocket } from 'jsr:@hono/hono/deno'

const app = new Hono()

app.get(
  '/ws',
  upgradeWebSocket((c) => ({
    onOpen(_event, ws) {
      ws.send('欢迎连接！')
    },
    onMessage(event, ws) {
      ws.send(\`收到：\${event.data}\`)
    },
  }))
)`}
      />

      <H2>Node.js</H2>
      <P>通过 <code>@hono/node-ws</code> 在 Node.js 上使用 WebSocket：</P>
      <Code
        lang="ts"
        code={`import { createNodeWebSocket } from '@hono/node-ws'
import { serve } from '@hono/node-server'

const { injectWebSocket, upgradeWebSocket } = createNodeWebSocket({ app })

app.get(
  '/ws',
  upgradeWebSocket((c) => ({
    onMessage(event, ws) {
      ws.send(\`收到：\${event.data}\`)
    },
  }))
)

const server = serve({ fetch: app.fetch, port: 3000 })
injectWebSocket(server)`}
      />

      <H2>hono/ws 帮助器</H2>
      <P>Hono 还提供了 <code>hono/ws</code> 帮助器，用于广播消息到所有已连接的客户端：</P>
      <Code
        lang="ts"
        code={`import { wsContext } from 'hono/ws'

// 在 onMessage 中广播
onMessage(event, ws) {
  wsContext.get(ws).broadcast(\`广播：\${event.data}\`)
}`}
      />

      <Callout type="warning">
        <P>
          不同平台的 WebSocket API 略有差异。请根据你的部署目标平台选择对应的适配器，
          并参考各平台的官方文档了解详细的回调签名。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page