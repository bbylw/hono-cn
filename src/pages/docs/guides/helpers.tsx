import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code, Table } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="帮助器（Helpers）"
      path={path}
      lead="Hono 提供了丰富的内置帮助器，让「写得少、做得多」成为现实。"
      {...nav}
    >
      <P>
        帮助器（Helpers）是 Hono 提供的一组实用函数，用于处理 Cookie、HTML、JSX、SSG、流式传输、
        JWT、WebSocket 等常见任务。它们按需从各自的路径导入，只会打包你真正用到的部分。
      </P>

      <Table
        head={['帮助器', '导入路径', '用途']}
        rows={[
          ['Cookie', <code>hono/cookie</code>, '设置、获取、删除与签名 Cookie'],
          ['html', <code>hono/html</code>, '用模板字面量编写 HTML'],
          ['CSS', <code>hono/css</code>, '编写内联 CSS 与关键帧动画'],
          ['Factory', <code>hono/factory</code>, '用同一个 Env 创建应用、处理器与中间件'],
          ['Handler', <code>hono/handler</code>, '定义带完整类型的处理器与中间件'],
          ['JWT', <code>hono/jwt</code>, 'JWT 签名、验证与解码'],
          ['SSG', <code>hono/ssg</code>, '静态站点生成'],
          ['Streaming', <code>hono/streaming</code>, 'SSE、流式文本与 JSON'],
          ['WebSocket', <span><code>hono/ws</code> 等</span>, 'WebSocket 支持'],
          ['Testing', <code>hono/testing</code>, '测试客户端'],
          ['Dev', <code>hono/dev</code>, '开发工具（路由与调试）'],
        ]}
      />

      <H2>示例：使用 html 帮助器</H2>
      <P>用 <code>html</code> 帮助器编写 HTML：</P>
      <Code
        lang="ts"
        file="index.ts"
        code={`import { Hono } from 'hono'
import { html } from 'hono/html'

const app = new Hono()

app.get('/:username', (c) => {
  const { username } = c.req.param()
  return c.html(
    html\`<!doctype html>
      <h1>Hello! \${username}!</h1>\`
  )
})`}
      />

      <H2>示例：使用 Cookie 帮助器</H2>
      <Code
        lang="ts"
        file="index.ts"
        code={`import { Hono } from 'hono'
import { setCookie, getCookie, deleteCookie } from 'hono/cookie'

const app = new Hono()

app.get('/login', (c) => {
  setCookie(c, 'session', 'token-123', {
    httpOnly: true,
    maxAge: 3600,
  })
  return c.text('登录成功')
})

app.get('/profile', (c) => {
  const session = getCookie(c, 'session')
  return c.json({ session })
})`}
      />

      <H2>示例：使用 Streaming 帮助器</H2>
      <P>使用 <code>streamSSE</code> 实现服务端推送事件（SSE）：</P>
      <Code
        lang="ts"
        file="index.ts"
        code={`import { streamSSE } from 'hono/streaming'

const app = new Hono()

app.get('/events', (c) => {
  return streamSSE(c, async (stream) => {
    await stream.writeSSE({
      data: 'Hello from SSE',
    })
  })
})`}
      />

      <Callout type="tip">
        <P>
          在本站的「帮助器」侧边栏中可以查看每个帮助器的详细用法。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page