import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="流式传输"
      path={path}
      lead="hono/streaming 提供了服务端事件推送（SSE）、流式文本与流式 JSON 等能力。"
      {...nav}
    >
      <P>
        你可以使用 <code>hono/streaming</code> 实现服务器发送事件（SSE）、
        流式文本（<code>streamText</code>）与流式 JSON（<code>streamJSON</code>）等。
      </P>

      <H2>导入</H2>
      <Code
        lang="ts"
        code={`import { stream, streamText, streamSSE, streamJSON } from 'hono/streaming'`}
      />

      <H2>streamSSE —— 服务端事件推送</H2>
      <Code
        lang="ts"
        file="index.ts"
        code={`import { streamSSE } from 'hono/streaming'

app.get('/events', (c) => {
  return streamSSE(c, async (stream) => {
    await stream.writeSSE({
      data: 'hello from server',
    })

    await stream.writeSSE({
      data: \`event: 时间戳 \${new Date().toISOString()}\`,
    })

    await stream.sleep(1000)
    await stream.writeSSE({
      event: 'custom-event',
      data: '自定义事件',
    })
  })
})`}
      />

      <H2>streamText —— 流式文本</H2>
      <P>逐块写入文本，非常适合与 AI 生成的流式响应结合：</P>
      <Code
        lang="ts"
        code={`import { streamText } from 'hono/streaming'

app.post('/chat', (c) => {
  return streamText(c, async (stream) => {
    for (const chunk of ['你', '好', '，', 'Hono', '！']) {
      await stream.write(chunk)
      await stream.sleep(100)
    }
  })
})`}
      />

      <H2>streamJSON —— 流式 JSON</H2>
      <Code
        lang="ts"
        code={`import { streamJSON } from 'hono/streaming'

app.get('/data', (c) => {
  return streamJSON(c, {
    status: 'ok',
    data: [
      { id: 1, name: 'Hono' },
      { id: 2, name: 'Fast' },
    ],
  })
})`}
      />

      <H2>stream —— 底层流</H2>
      <P>直接使用 <code>stream</code> 获取完全的掌控力：</P>
      <Code
        lang="ts"
        code={`import { stream } from 'hono/streaming'

app.get('/raw', (c) => {
  return stream(c, async (stream) => {
    await stream.write('开始\\n')
    await stream.sleep(500)
    await stream.write('结束\\n')
  })
})`}
      />

      <H2>中止控制</H2>
      <P>流式传输支持请求中止时自动清理，配合 <code>AbortSignal</code> 使用更佳：</P>
      <Code
        lang="ts"
        code={`app.get('/stream', (c) => {
  const signal = c.req.raw.signal

  return streamText(c, async (stream) => {
    if (signal.aborted) return

    await stream.write('正在流式输出…')
    // ...
  })
})`}
      />

      <Callout type="info">
        <P>
          在 Cloudflare Workers 上使用流式传输时，请确保返回的响应体是 <code>ReadableStream</code>。
          Hono 的 streaming 帮助器已经为你处理好了这一切。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page