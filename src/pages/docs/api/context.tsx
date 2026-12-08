import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Context"
      path={path}
      lead="每个请求都会实例化一个 Context 对象，并一直保留到响应返回。你可以向其中写入值、设置响应头与状态码，并访问 HonoRequest 和 Response 对象。"
      {...nav}
    >
      <H2>req</H2>
      <P><code>req</code> 是 HonoRequest 的实例，详见 <a href="/docs/api/request">HonoRequest</a>。</P>
      <Code
        lang="ts"
        code={`app.get('/hello', (c) => {
  const userAgent = c.req.header('User-Agent')
  // ...
})`}
      />

      <H2>status()</H2>
      <P>用 <code>c.status()</code> 设置 HTTP 状态码，默认为 <code>200</code>：</P>
      <Code
        lang="ts"
        code={`app.post('/posts', (c) => {
  c.status(201)
  return c.text('Your post is created!')
})`}
      />

      <H2>header()</H2>
      <P>为响应设置 HTTP 头：</P>
      <Code
        lang="ts"
        code={`app.get('/', (c) => {
  c.header('X-Message', 'My custom message')
  return c.text('Hello!')
})`}
      />

      <H2>body()</H2>
      <P>返回 HTTP 响应体。当返回文本或 HTML 时，推荐使用 <code>c.text()</code> 或 <code>c.html()</code>。</P>
      <Code
        lang="ts"
        code={`app.get('/welcome', (c) => {
  c.header('Content-Type', 'text/plain')
  return c.body('Thank you for coming')
})`}
      />
      <P>也可以这样写：</P>
      <Code
        lang="ts"
        code={`app.get('/welcome', (c) => {
  return c.body('Thank you for coming', 201, {
    'X-Message': 'Hello!',
    'Content-Type': 'text/plain',
  })
})`}
      />

      <H2>text()</H2>
      <P>以 <code>Content-Type: text/plain</code> 渲染文本：</P>
      <Code
        lang="ts"
        code={`app.get('/say', (c) => {
  return c.text('Hello!')
})`}
      />

      <H2>json()</H2>
      <P>以 <code>Content-Type: application/json</code> 渲染 JSON：</P>
      <Code
        lang="ts"
        code={`app.get('/api', (c) => {
  return c.json({ message: 'Hello!' })
})`}
      />

      <H2>html()</H2>
      <P>以 <code>Content-Type: text/html</code> 渲染 HTML：</P>
      <Code
        lang="ts"
        code={`app.get('/', (c) => {
  return c.html('<h1>Hello! Hono!</h1>')
})`}
      />

      <H2>notFound()</H2>
      <P>返回「Not Found」响应。你可以用 <code>app.notFound()</code> 自定义它：</P>
      <Code
        lang="ts"
        code={`app.get('/notfound', (c) => {
  return c.notFound()
})`}
      />

      <H2>redirect()</H2>
      <P>重定向，默认状态码为 <code>302</code>：</P>
      <Code
        lang="ts"
        code={`app.get('/redirect', (c) => {
  return c.redirect('/')
})
app.get('/redirect-permanently', (c) => {
  return c.redirect('/', 301)
})`}
      />

      <H2>res</H2>
      <P>你可以访问将要返回的 <code>Response</code> 对象：</P>
      <Code
        lang="ts"
        code={`app.use('/', async (c, next) => {
  await next()
  c.res.headers.append('X-Debug', 'Debug message')
})`}
      />

      <H2>set() / get()</H2>
      <P>读写任意的键值对，生命周期为当前请求。这允许在中间件之间、或从中间件向路由处理器传递特定值：</P>
      <Code
        lang="ts"
        code={`app.use(async (c, next) => {
  c.set('message', 'Hono is cool!!')
  await next()
})

app.get('/', (c) => {
  const message = c.get('message')
  return c.text(\`The message is "\${message}"\`)
})`}
      />
      <P>将 <code>Variables</code> 作为泛型传给 <code>Hono</code> 构造函数，可以让它类型安全：</P>
      <Code
        lang="ts"
        code={`type Variables = {
  message: string
}

const app = new Hono<{ Variables: Variables }>()`}
      />
      <Callout type="warning">
        <P><code>c.set</code> / <code>c.get</code> 的值只在同一个请求内有效，不能跨请求共享或持久化。</P>
      </Callout>

      <H2>var</H2>
      <P>你也可以用 <code>c.var</code> 访问变量的值：</P>
      <Code
        lang="ts"
        code={`const result = c.var.client.oneMethod()`}
      />

      <H2>render() / setRenderer()</H2>
      <P>可以在自定义中间件中用 <code>c.setRenderer()</code> 设置布局：</P>
      <Code
        lang="tsx"
        code={`app.use(async (c, next) => {
  c.setRenderer((content) => {
    return c.html(
      <html>
        <body>
          <p>{content}</p>
        </body>
      </html>
    )
  })
  await next()
})

app.get('/', (c) => {
  return c.render('Hello!')
})`}
      />

      <H2>executionCtx</H2>
      <P>可以访问 Cloudflare Workers 特有的 <code>ExecutionContext</code>：</P>
      <Code
        lang="ts"
        code={`app.get('/foo', async (c) => {
  c.executionCtx.waitUntil(c.env.KV.put(key, data))
  // ...
})`}
      />

      <H2>env</H2>
      <P>
        在 Cloudflare Workers 中，环境变量、密钥、KV 命名空间、D1 数据库、R2 桶等绑定到 worker 的资源被称为 bindings。
        无论类型如何，bindings 始终作为全局变量提供，可通过 <code>c.env.BINDING_KEY</code> 访问：
      </P>
      <Code
        lang="ts"
        code={`type Bindings = {
  MY_KV: KVNamespace
}

const app = new Hono<{ Bindings: Bindings }>()

app.get('/', async (c) => {
  c.env.MY_KV.get('my-key')
  // ...
})`}
      />

      <H2>error</H2>
      <P>如果处理器抛出错误，错误对象会存放在 <code>c.error</code> 中，你可以在中间件中访问它：</P>
      <Code
        lang="ts"
        code={`app.use(async (c, next) => {
  await next()
  if (c.error) {
    // do something...
  }
})`}
      />
    </DocPage>
  )
}

export default Page
