import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="中间件开发"
      path={path}
      lead="中间件在端点处理器的前后执行。你可以在分发前获取 Request，或在分发后操作 Response。"
      {...nav}
    >
      <H2>中间件的定义</H2>
      <P>首先明确两个概念：</P>
      <P>
        <strong>Handler（处理器）</strong> —— 应该返回 <code>Response</code> 对象。只会调用一个处理器。
      </P>
      <P>
        <strong>Middleware（中间件）</strong> —— 应该 <code>await next()</code> 且不返回任何内容来调用下一个中间件，{' '}
        <strong>或者</strong> 返回一个 <code>Response</code> 提前退出。
      </P>

      <P>你可以用 <code>app.use</code> 或 <code>app.HTTP_METHOD</code> 以及处理器来注册中间件。这个特性让指定路径和方法变得很容易：</P>
      <Code
        lang="ts"
        code={`// 匹配所有方法、所有路由
app.use(logger())

// 指定路径
app.use('/posts/*', cors())

// 指定方法与路径
app.post('/posts/*', basicAuth())`}
      />
      <P>如果处理器返回 <code>Response</code>，它会用于终端用户并停止后续处理：</P>
      <Code
        lang="ts"
        code={`app.post('/posts', (c) => c.text('Created!', 201))`}
      />
      <P>在这种情况下，分发前会依次处理四个中间件，就像这样：</P>
      <Code
        lang="text"
        file="执行链"
        code={`logger() -> cors() -> basicAuth() -> *handler*`}
      />

      <H2>执行顺序</H2>
      <P>
        中间件的执行顺序由注册顺序决定。第一个注册的中间件在 <code>next</code> 之前的部分最先执行，
        在 <code>next</code> 之后的部分最后执行。如下所示：
      </P>
      <Code
        lang="ts"
        code={`app.use(async (_, next) => {
  console.log('middleware 1 start')
  await next()
  console.log('middleware 1 end')
})
app.use(async (_, next) => {
  console.log('middleware 2 start')
  await next()
  console.log('middleware 2 end')
})
app.use(async (_, next) => {
  console.log('middleware 3 start')
  await next()
  console.log('middleware 3 end')
})

app.get('/', (c) => {
  console.log('handler')
  return c.text('Hello!')
})`}
      />
      <P>结果是：</P>
      <Code
        lang="text"
        file="输出"
        code={`middleware 1 start
  middleware 2 start
    middleware 3 start
      handler
    middleware 3 end
  middleware 2 end
middleware 1 end`}
      />

      <H2>自定义中间件</H2>
      <P>你可以直接在 <code>app.use()</code> 中编写自己的中间件：</P>
      <Code
        lang="ts"
        code={`// 自定义日志
app.use(async (c, next) => {
  console.log(\`[\${c.req.method}] \${c.req.url}\`)
  await next()
})

// 添加自定义请求头
app.use('/message/*', async (c, next) => {
  await next()
  c.header('x-message', 'This is middleware!')
})

app.get('/message/hello', (c) => c.text('Hello Middleware!'))`}
      />

      <H3>使用 createMiddleware()</H3>
      <P>
        不过，直接在 <code>app.use()</code> 内嵌入中间件会限制它的复用性。因此，我们可以把中间件拆分到独立文件中。
        为了避免丢失 <code>context</code> 和 <code>next</code> 的类型定义，我们可以使用 Hono 工厂中的{' '}
        <code>createMiddleware()</code>：
      </P>
      <Code
        lang="ts"
        file="logger.ts"
        code={`import { createMiddleware } from 'hono/factory'

const logger = createMiddleware(async (c, next) => {
  console.log(\`[\${c.req.method}] \${c.req.url}\`)
  await next()
})`}
      />
      <Callout type="info">
        <P>
          <code>createMiddleware</code> 支持类型泛型：{' '}
          <code>createMiddleware&lt;&#123;Bindings: Bindings&#125;&gt;(async (c, next) =&gt; ...)</code>
        </P>
      </Callout>

      <H3>在 next 之后修改响应</H3>
      <P>中间件还可以在需要时修改响应：</P>
      <Code
        lang="ts"
        code={`const stripRes = createMiddleware(async (c, next) => {
  await next()
  c.res = undefined
  c.res = new Response('New Response')
})`}
      />

      <H2>扩展 Context</H2>
      <P>要在中间件中扩展 Context，请使用 <code>c.set</code>。通过给 <code>createMiddleware</code> 传入{' '}
        <code>&#123; Variables: &#123; ... &#125; &#125;</code> 泛型，可以使其类型安全：</P>
      <Code
        lang="ts"
        code={`import { createMiddleware } from 'hono/factory'

const echoMiddleware = createMiddleware<{
  Variables: {
    echo: (str: string) => string
  }
}>(async (c, next) => {
  c.set('echo', (str) => str)
  await next()
})

app.get('/echo', echoMiddleware, (c) => {
  return c.text(c.var.echo('Hello!'))
})`}
      />

      <H2>第三方中间件</H2>
      <P>
        内置中间件不依赖外部模块，但第三方中间件可以依赖第三方库。因此借助它们，我们可以构建更复杂的应用。
        你可以探索各种<a href="/docs/middleware/third-party">第三方中间件</a>，
        例如 GraphQL Server 中间件、Sentry 中间件、Firebase Auth 中间件等等。
      </P>

      <Callout type="tip">
        <P>
          想浏览所有内置中间件？请查看<a href="/docs/middleware/">内置中间件一览</a>页面。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page