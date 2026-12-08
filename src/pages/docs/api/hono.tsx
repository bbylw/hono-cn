import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="App（Hono 实例）"
      path={path}
      lead="Hono 是核心对象，它会被最先导入并一直使用到最后。"
      {...nav}
    >
      <Code
        lang="ts"
        file="src/index.ts"
        code={`import { Hono } from 'hono'

const app = new Hono()
//...

export default app // 适用于 Cloudflare Workers 或 Bun`}
      />

      <H2>方法</H2>
      <P>一个 <code>Hono</code> 实例拥有以下方法：</P>
      <List
        items={[
          <><code>app.HTTP_METHOD</code>（[path,] handler|middleware...）</>,
          <><code>app.all</code>（[path,] handler|middleware...）</>,
          <><code>app.on</code>（method|method[], path|path[], handler|middleware...）</>,
          <><code>app.use</code>（[path,] middleware）</>,
          <><code>app.route</code>（path, [app]）</>,
          <><code>app.basePath</code>（path）</>,
          <><code>app.notFound</code>（handler）</>,
          <><code>app.onError</code>（err, handler）</>,
          <><code>app.mount</code>（path, anotherApp）</>,
          <><code>app.fire</code>()</>,
          <><code>app.fetch</code>（request, env, event）</>,
          <><code>app.request</code>（path, options）</>,
        ]}
      />
      <P>其中前一部分用于路由，请参阅<a href="/docs/api/routing">路由</a>部分。</P>

      <H2>Not Found</H2>
      <P><code>app.notFound</code> 允许你自定义「未找到」的响应：</P>
      <Code
        lang="ts"
        code={`app.notFound((c) => {
  return c.text('Custom 404 Message', 404)
})`}
      />
      <Callout type="warning">
        <P>
          <code>notFound</code> 方法只会在顶级应用中调用。
        </P>
      </Callout>

      <H2>错误处理</H2>
      <P><code>app.onError</code> 允许你捕获未处理的错误并返回自定义响应：</P>
      <Code
        lang="ts"
        code={`app.onError((err, c) => {
  console.error(\`\${err}\`)
  return c.text('Custom Error Message', 500)
})`}
      />
      <Callout type="info">
        <P>如果父应用和它的路由都有 <code>onError</code> 处理器，路由级别的处理器会优先执行。</P>
      </Callout>

      <H2>fetch()</H2>
      <P><code>app.fetch</code> 将是你的应用入口。对于 Cloudflare Workers，可以这样使用：</P>
      <Code
        lang="ts"
        code={`export default {
  fetch(request: Request, env: Env, ctx: ExecutionContext) {
    return app.fetch(request, env, ctx)
  },
}`}
      />
      <P>或者直接：</P>
      <Code
        lang="ts"
        code={`export default app`}
      />
      <P>Bun 中：</P>
      <Code
        lang="ts"
        code={`export default {
  port: 3000,
  fetch: app.fetch,
}`}
      />

      <H2>request()</H2>
      <P>
        <code>request</code> 是一个用于测试的实用方法。你可以传入 URL 或路径名来发送 GET 请求，
        它返回一个 <code>Response</code> 对象：
      </P>
      <Code
        lang="ts"
        code={`test('GET /hello is ok', async () => {
  const res = await app.request('/hello')
  expect(res.status).toBe(200)
})`}
      />
      <P>也可以传入一个 <code>Request</code> 对象：</P>
      <Code
        lang="ts"
        code={`test('POST /message is ok', async () => {
  const req = new Request('Hello!', {
    method: 'POST',
  })
  const res = await app.request(req)
  expect(res.status).toBe(201)
})`}
      />

      <H2>mount()</H2>
      <P>
        <code>mount()</code> 允许你将使用其他框架构建的应用挂载到 Hono 应用中：
      </P>
      <Code
        lang="ts"
        code={`import { Router as IttyRouter } from 'itty-router'
import { Hono } from 'hono'

const ittyRouter = IttyRouter()
ittyRouter.get('/hello', () => new Response('Hello from itty-router'))

const app = new Hono()
app.mount('/itty-router', ittyRouter.handle)`}
      />

      <H2>严格模式</H2>
      <P>严格模式默认为 <code>true</code>，会区分以下两个路由：</P>
      <Code
        lang="text"
        code={`/hello
/hello/`}
      />
      <P><code>app.get('/hello')</code> 不会匹配 <code>GET /hello/</code>。将严格模式设为 <code>false</code> 后，两者将被等同对待：</P>
      <Code
        lang="ts"
        code={`const app = new Hono({ strict: false })`}
      />

      <H2>router 选项</H2>
      <P><code>router</code> 选项用于指定要使用的路由器，默认是 <code>SmartRouter</code>。若想使用 <code>RegExpRouter</code>：</P>
      <Code
        lang="ts"
        code={`import { RegExpRouter } from 'hono/router/reg-exp-router'

const app = new Hono({ router: new RegExpRouter() })`}
      />

      <H2>泛型</H2>
      <P>
        你可以传入泛型来指定 Cloudflare Workers 的 Bindings 类型，以及 <code>c.set</code> / <code>c.get</code> 中使用的变量类型：
      </P>
      <Code
        lang="ts"
        code={`type Bindings = {
  TOKEN: string
}

type Variables = {
  user: User
}

const app = new Hono<{
  Bindings: Bindings
  Variables: Variables
}>()

app.use('/auth/*', async (c, next) => {
  const token = c.env.TOKEN // token 是 string
  c.set('user', user) // user 应该是 User
  await next()
})`}
      />
    </DocPage>
  )
}

export default Page
