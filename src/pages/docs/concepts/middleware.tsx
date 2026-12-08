import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="中间件"
      path={path}
      lead="中间件在处理器的前后执行，像洋葱一样包裹着请求与响应。"
      {...nav}
    >
      <P>
        我们把返回 <code>Response</code> 的原语称为「<strong>Handler（处理器）</strong>」。
        而「<strong>中间件（Middleware）</strong>」在处理器的前后执行，负责处理 <code>Request</code> 与 <code>Response</code>。
        它就像洋葱结构一样。
      </P>
      <P>
        例如，我们可以编写一个为响应添加 <code>X-Response-Time</code> 头的中间件：
      </P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
const app = new Hono()

app.use(async (c, next) => {
  const start = performance.now()
  await next()
  const end = performance.now()
  c.res.headers.set('X-Response-Time', \`\${end - start}\`)
})`}
      />
      <P>
        用如此简单的方式，我们既可以编写自定义中间件，也可以使用内置或第三方中间件。
      </P>

      <H2>洋葱模型</H2>
      <P>
        中间件的执行顺序遵循「洋葱模型」：请求从前到后逐层穿过每个中间件的 <code>next()</code> 之前的部分，
        到达处理器后，响应再从后到前穿过每个中间件 <code>next()</code> 之后的部分。
      </P>
      <Code
        lang="text"
        file="执行顺序"
        code={`middleware 1 start
  middleware 2 start
    middleware 3 start
      handler
    middleware 3 end
  middleware 2 end
middleware 1 end`}
      />

      <H2>内置中间件</H2>
      <P>
        Hono 自带许多开箱即用的内置中间件，例如 <code>logger</code>、<code>basicAuth</code>、
        <code>cors</code>、<code>etag</code>、<code>jwt</code> 等等：
      </P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import { poweredBy } from 'hono/powered-by'
import { logger } from 'hono/logger'
import { basicAuth } from 'hono/basic-auth'

const app = new Hono()

app.use(poweredBy())
app.use(logger())

app.use(
  '/auth/*',
  basicAuth({
    username: 'hono',
    password: 'acoolproject',
  })
)`}
      />

      <Callout type="warning" icon="⚠️">
        <P>
          在 Deno 中，使用与 Hono 版本不同的中间件版本可能引发 bug。请确保中间件与 Hono 主包版本保持一致。
        </P>
      </Callout>

      <Callout type="tip">
        <P>
          想深入了解中间件的定义、执行顺序与自定义方法？请阅读{' '}
          <a href="/docs/guides/middleware">中间件开发指南</a>，
          并查看<a href="/docs/middleware/">内置中间件一览</a>。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page
