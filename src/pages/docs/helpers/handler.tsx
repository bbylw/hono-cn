import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code, Table } from '../../../components/ui.js'

const Experimental = () => (
  <span
    style="display:inline-block;vertical-align:middle;margin-left:8px;padding:1px 8px;border:1px solid var(--border);border-radius:999px;font-size:12px;font-weight:600;color:var(--accent);background:var(--bg-mute)"
  >
    实验性
  </span>
)

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Handler"
      path={path}
      lead="Handler 帮助器提供用于定义处理器与中间件的函数，并带来完整的 TypeScript 类型。"
      {...nav}
    >
      <P>
        Handler 帮助器提供用于定义处理器与中间件的函数，并确保它们拥有正确的 TypeScript 类型。
      </P>

      <H2>导入</H2>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import {
  composeHandlers,
  defineHandler,
  defineMiddleware,
} from 'hono/handler'`}
      />

      <H2>defineHandler()<Experimental /></H2>
      <P>
        <code>defineHandler()</code> 用于定义处理器。处理器的返回值会被转换为 Response，因此你可以直接返回普通对象或字符串。
      </P>
      <Code
        lang="ts"
        code={`import { defineHandler } from 'hono/handler'

app.get(
  '/ping',
  defineHandler(() => ({ pong: true }))
)`}
      />
      <P>返回值的转换方式如下：</P>
      <Table
        head={['返回值', 'Response']}
        rows={[
          ['对象', 'JSON，等同于 c.json()'],
          ['字符串或 JSX', 'HTML，等同于 c.html()'],
          ['null 或 undefined', '204 No Content'],
          ['Response', '原样返回'],
        ]}
      />
      <P>
        要设置状态码，请在返回前调用 <code>c.status()</code>。状态码不会包含在类型中，因此如果你希望{' '}
        <a href="/docs/guides/rpc">RPC</a> 客户端能推断状态码，请返回 <code>c.json()</code>。
      </P>
      <Code
        lang="ts"
        code={`app.post(
  '/users',
  defineHandler((c) => {
    c.status(201)
    return { id: '1' }
  })
)`}
      />

      <H3>中间件</H3>
      <P>
        在处理器之前传入中间件。中间件会先运行，其 <code>Env</code> 会流入处理器，因此{' '}
        <code>c.get()</code> 具有正确的类型。
      </P>
      <Code
        lang="ts"
        code={`const auth = defineMiddleware<{ Variables: { user: User } }>(
  async (c, next) => {
    c.set('user', await getUser(c))
    await next()
  }
)

app.get(
  '/me',
  defineHandler(auth, (c) => c.get('user')) // \`User\`
)`}
      />

      <H3>验证</H3>
      <P>
        传入选项对象，在处理器运行前验证请求。每个选项都是一个{' '}
        <a href="https://standardschema.dev/">Standard Schema</a>（例如 Zod 或 Valibot
        schema），对应请求的一个目标：<code>param</code>、<code>query</code>、<code>header</code>、
        <code>cookie</code>、<code>form</code>、<code>json</code> 或 <code>body</code>。
        验证后的值会作为第二个参数传给处理器，也可以通过 <code>c.req.valid()</code> 获取。
      </P>
      <Code
        lang="ts"
        code={`import * as z from 'zod'

app.post(
  '/users/:id',
  defineHandler({
    param: z.object({ id: z.string() }),
    query: z.object({ page: z.coerce.number() }),
    json: z.object({ name: z.string() }),
  })((c, { param, query, json }) => {
    return { id: param.id, page: query.page, name: json.name }
  })
)`}
      />
      <P>
        <code>body</code> 表示请求体，可以是 JSON 或表单。它根据请求的{' '}
        <code>Content-Type</code> 读取，因此一个处理器可以同时接受两者。验证后的值会作为{' '}
        <code>body</code> 传入。
      </P>
      <Code
        lang="ts"
        code={`app.post(
  '/posts',
  defineHandler({
    body: z.object({ title: z.string() }),
  })((c, { body }) => {
    return { title: body.title }
  })
)`}
      />
      <P>
        表单可能来自其他站点，因此使用 <code>body</code> 时请配合{' '}
        <a href="/docs/middleware/builtin/csrf">CSRF 保护中间件</a>。
      </P>
      <P>
        添加 <code>response</code> 可以验证返回值。值会被验证、按 schema 转换，并作为 JSON
        返回。使用 <code>response</code> 时，处理器只能返回符合 schema 输入类型的值，或返回{' '}
        <code>c.redirect()</code> 这类非 JSON 的 <code>Response</code>。
      </P>
      <Code
        lang="ts"
        code={`app.get(
  '/users/:id',
  defineHandler({
    param: z.object({ id: z.string() }),
    response: z.object({ id: z.string(), name: z.string() }),
  })(async (c, { param }) => {
    return await findUser(param.id)
  })
)`}
      />
      <P>
        请求验证失败时，处理器不会运行，响应为 <code>400 Bad Request</code>，并包含每个失败目标的错误。
        输入值不会被包含在错误中。
      </P>
      <Code
        lang="json"
        code={`{
  "error": "Validation failed",
  "issues": [
    {
      "slot": "json",
      "issues": [
        {
          "message": "Invalid input: expected string, received number",
          "path": "name"
        }
      ]
    }
  ]
}`}
      />
      <P>
        返回值验证失败时，响应为 <code>500 Internal Server Error</code>，内容为{' '}
        <code>{'{ "error": "Response validation failed" }'}</code>，不包含具体错误。
      </P>
      <P>
        两种情况都会抛出{' '}
        <a href="/docs/api/exception">
          <code>HTTPException</code>
        </a>
        ，因此你可以在 <code>app.onError()</code> 中自定义响应。原始错误位于{' '}
        <code>err.cause.issues</code>。
      </P>
      <Code
        lang="ts"
        code={`app.onError((err, c) => {
  if (err instanceof HTTPException && err.status === 400) {
    console.log(err.cause) // { issues: [{ slot: 'json', issues: [...] }] }
    return c.json({ message: 'Bad Request' }, 400)
  }
  return c.text('Internal Server Error', 500)
})`}
      />
      <P>
        除了 schema，也可以传入函数。它接收值和 Context，返回的值会作为验证后的值使用。如果它返回{' '}
        <code>Response</code>，该响应会被直接发送，处理器不会运行。
      </P>
      <Code
        lang="ts"
        code={`app.get(
  '/search',
  defineHandler({
    query: (value, c) => {
      const q = value.q
      if (typeof q !== 'string') {
        return c.text('q is required', 400)
      }
      return { q }
    },
  })((c, { query }) => ({ results: search(query.q) }))
)`}
      />
      <P>这里同样可以在处理器之前传入中间件。它会在验证之前运行。</P>
      <Code
        lang="ts"
        code={`app.post(
  '/users',
  defineHandler({ json: UserSchema })(auth, (c, { json }) => {
    return createUser(c.get('user'), json)
  })
)`}
      />
      <P>
        验证后的输入和响应类型会被{' '}
        <a href="/docs/guides/rpc">RPC</a> 客户端推断。使用 <code>response</code>{' '}
        时，响应类型就是 schema 的输出类型，不包含失败响应。
      </P>
      <Code
        lang="ts"
        code={`const client = hc<typeof app>('http://localhost')

const res = await client.users[':id'].$post({
  param: { id: '1' },
  json: { name: 'Hono' },
})
const user = await res.json() // { id: string; name: string }`}
      />

      <H3>为 Context 标注类型</H3>
      <P>
        没有中间件时，把 <code>Env</code> 和路径作为类型参数传入。
      </P>
      <Code
        lang="ts"
        code={`type Env = {
  Variables: {
    user: User
  }
}

app.get(
  '/users/:id',
  defineHandler<Env, '/users/:id'>((c) => {
    c.get('user') // \`User\`
    c.req.param('id') // \`string\`
    return c.get('user')
  })
)`}
      />
      <P>
        如果只想设置一次 <code>Env</code>，请使用{' '}
        <a href="/docs/helpers/factory#factory-definehandler">
          <code>factory.defineHandler()</code>
        </a>
        。
      </P>

      <H3>respondWith()</H3>
      <P>
        由 <code>defineHandler()</code> 定义的处理器拥有 <code>respondWith()</code>。
        它返回同一个处理器，但你传入的函数负责把值转换为 Response。因此，一个处理器可以同时服务 JSON
        API 和页面。
      </P>
      <Code
        lang="tsx"
        code={`const loader = defineHandler(async () => {
  return { books: await db.books.list() }
})

app.get('/api/books', loader)
app.get(
  '/books',
  loader.respondWith((c, value) =>
    c.html(<Books books={value.books} />)
  )
)`}
      />
      <P>两个路由中都会运行该处理器的中间件和验证。</P>

      <H2>defineMiddleware()</H2>
      <P>
        <code>defineMiddleware()</code> 用于定义带类型的中间件。
      </P>
      <Code
        lang="ts"
        code={`import { defineMiddleware } from 'hono/handler'

const messageMiddleware = defineMiddleware(async (c, next) => {
  await next()
  c.res.headers.set('X-Message', 'Good morning!')
})`}
      />
      <P>
        提示：如果你想传入一个类似 <code>message</code> 的参数，可以把它做成函数：
      </P>
      <Code
        lang="ts"
        code={`const messageMiddleware = (message: string) => {
  return defineMiddleware(async (c, next) => {
    await next()
    c.res.headers.set('X-Message', message)
  })
}

app.use(messageMiddleware('Good evening!'))`}
      />

      <H2>composeHandlers()<Experimental /></H2>
      <P>
        <code>composeHandlers()</code> 把中间件和处理器组合成一个处理器。中间件的{' '}
        <code>Env</code> 会像 <code>defineHandler()</code> 中一样流入处理器，但处理器仍按常规返回
        Response。
      </P>
      <Code
        lang="ts"
        code={`import { composeHandlers } from 'hono/handler'

const handler = composeHandlers(auth, logger(), (c) => {
  return c.json({ user: c.var.user })
})

app.get('/me', handler)`}
      />
      <P>
        应用会逐一注册中间件和处理器，因此它们的运行方式与{' '}
        <code>app.get('/me', auth, logger(), (c) =&gt; ...)</code> 相同。
      </P>
    </DocPage>
  )
}

export default Page
