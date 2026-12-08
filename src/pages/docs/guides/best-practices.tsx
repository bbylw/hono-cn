import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, H3, Code, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="最佳实践"
      path={path}
      lead="Hono 非常灵活，你可以按自己的方式编写应用；不过，遵循一些最佳实践会让代码更清晰、类型更可靠。"
      {...nav}
    >
      <P>
        Hono 非常灵活，你可以按自己的方式编写应用。不过，有一些最佳实践值得遵循。
      </P>

      <H2>使用 <code>defineHandler()</code></H2>
      <P>
        使用 <code>hono/handler</code> 中的{' '}
        <a href="/docs/helpers/handler#definehandler">
          <code>defineHandler()</code>
        </a>{' '}
        编写处理器。来自请求的值应当被验证，因此在这里进行验证：为请求的每个目标（例如{' '}
        <code>param</code>、<code>query</code> 或 <code>json</code>）传入{' '}
        <a href="https://standardschema.dev/">Standard Schema</a>（例如 Zod 或 Valibot
        schema）。验证后的值会作为第二个参数传入，并带有正确的类型；验证失败时，请求会在处理器运行前以{' '}
        <code>400 Bad Request</code> 拒绝。处理器的返回值会被转换为 Response，因此你可以直接返回普通对象。
      </P>
      <Code
        lang="ts"
        code={`import { defineHandler } from 'hono/handler'
import * as z from 'zod'

app.post(
  '/books',
  defineHandler({
    json: z.object({ title: z.string(), author: z.string() }),
  })(async (c, { json }) => {
    // \`json\` 的类型是 { title: string; author: string }
    const book = await db.books.create(json)
    c.status(201)
    return book
  })
)`}
      />
      <P>没有需要验证的内容时，只用 <code>defineHandler()</code> 就够了。</P>
      <Code
        lang="ts"
        code={`app.get(
  '/books',
  defineHandler(async () => await db.books.list())
)`}
      />
      <P>
        当响应的结构很重要时（例如公开 API），请加上 <code>response</code>。返回值会被验证，schema
        之外的字段会被剔除。
      </P>
      <Code
        lang="ts"
        code={`const BookSchema = z.object({ id: z.string(), title: z.string() })

app.get(
  '/books/:id',
  defineHandler({
    param: z.object({ id: z.string() }),
    response: BookSchema,
  })(async (c, { param }) => {
    // 只发送 \`id\` 和 \`title\`
    return await db.books.find(param.id)
  })
)`}
      />

      <H2>把中间件放在处理器旁边</H2>
      <P>
        只属于某个处理器的中间件（例如身份验证）应放在 <code>defineHandler()</code>{' '}
        中处理器的前面。中间件的 <code>Env</code> 会流入处理器，因此 <code>c.get()</code>{' '}
        具有正确的类型。作用于多个路由的中间件仍然放在 <code>app.use()</code> 中。
      </P>
      <Code
        lang="ts"
        code={`import { defineHandler, defineMiddleware } from 'hono/handler'

const auth = defineMiddleware<{ Variables: { user: User } }>(
  async (c, next) => {
    c.set('user', await getUser(c))
    await next()
  }
)

app.post(
  '/books',
  defineHandler({
    json: z.object({ title: z.string() }),
  })(auth, async (c, { json }) => {
    return await db.books.create({ ...json, owner: c.get('user').id })
  })
)`}
      />

      <H2>构建更大的应用</H2>
      <P>
        使用 <code>app.route()</code> 构建更大的应用。每个资源都有自己的文件，文件中包含一个 Hono
        实例及其处理器。
      </P>
      <P>
        如果你的应用有 <code>/authors</code> 和 <code>/books</code> 端点，并且希望把它们从{' '}
        <code>index.ts</code> 中拆分出来，请创建 <code>authors.ts</code> 和{' '}
        <code>books.ts</code>。
      </P>
      <Code
        lang="ts"
        file="authors.ts"
        code={`import { Hono } from 'hono'
import { defineHandler } from 'hono/handler'
import * as z from 'zod'

const app = new Hono()

app.get(
  '/',
  defineHandler(async () => await db.authors.list())
)
app.post(
  '/',
  defineHandler({ json: z.object({ name: z.string() }) })(
    async (c, { json }) => {
      c.status(201)
      return await db.authors.create(json)
    }
  )
)
app.get(
  '/:id',
  defineHandler({ param: z.object({ id: z.string() }) })(
    async (c, { param }) => await db.authors.find(param.id)
  )
)

export default app`}
      />
      <Code
        lang="ts"
        file="books.ts"
        code={`import { Hono } from 'hono'
import { defineHandler } from 'hono/handler'
import * as z from 'zod'

const app = new Hono()

app.get(
  '/',
  defineHandler(async () => await db.books.list())
)
app.post(
  '/',
  defineHandler({ json: z.object({ title: z.string() }) })(
    async (c, { json }) => {
      c.status(201)
      return await db.books.create(json)
    }
  )
)
app.get(
  '/:id',
  defineHandler({ param: z.object({ id: z.string() }) })(
    async (c, { param }) => await db.books.find(param.id)
  )
)

export default app`}
      />
      <P>
        然后导入它们，并通过 <code>app.route()</code> 挂载到 <code>/authors</code> 和{' '}
        <code>/books</code> 路径上。
      </P>
      <Code
        lang="ts"
        file="index.ts"
        code={`import { Hono } from 'hono'
import authors from './authors'
import books from './books'

const app = new Hono()

// 😃
app.route('/authors', authors)
app.route('/books', books)

export default app`}
      />
      <P>
        处理器变多后，把它们移出路由文件。用 <code>defineHandler()</code>{' '}
        定义的处理器在任何文件中都能保留类型，因此不要把参数标注为 <code>Context</code>。在{' '}
        <code>app.get()</code> 之外，处理器不知道应用的 <code>Env</code>。请把它作为类型参数传入{' '}
        <code>defineHandler&lt;Env&gt;()</code>，或者从 factory 创建处理器，以便只写一次{' '}
        <code>Env</code>。
      </P>
      <Code
        lang="ts"
        file="books/handlers.ts"
        code={`import { createFactory } from 'hono/factory'

const factory = createFactory<Env>()

export const listBooks = factory.defineHandler(
  async () => await db.books.list()
)

export const createBook = factory.defineHandler({
  json: z.object({ title: z.string() }),
})(async (c, { json }) => {
  c.status(201)
  return await db.books.create({ ...json, owner: c.get('user').id })
})`}
      />
      <Code
        lang="ts"
        file="books/index.ts"
        code={`import { createBook, listBooks } from './handlers'

const app = new Hono()

app.get('/', listBooks)
app.post('/', createBook)

export default app`}
      />

      <H3>如果你想使用 RPC 功能</H3>
      <P>
        上面的代码适用于普通场景。不过，如果你想使用 <code>RPC</code>{' '}
        功能，可以通过如下链式调用获得正确的类型。<code>defineHandler()</code>
        会把验证后的输入和返回值类型提供给客户端。
      </P>
      <Code
        lang="ts"
        file="authors.ts"
        code={`import { Hono } from 'hono'
import { defineHandler } from 'hono/handler'
import * as z from 'zod'

const app = new Hono()
  .get(
    '/',
    defineHandler(async () => await db.authors.list())
  )
  .post(
    '/',
    defineHandler({ json: z.object({ name: z.string() }) })(
      async (c, { json }) => {
        c.status(201)
        return await db.authors.create(json)
      }
    )
  )
  .get(
    '/:id',
    defineHandler({ param: z.object({ id: z.string() }) })(
      async (c, { param }) => await db.authors.find(param.id)
    )
  )

export default app
export type AppType = typeof app`}
      />
      <P>
        把 <code>app</code> 的类型传给 <code>hc</code>，它就能获得正确的类型。
      </P>
      <Code
        lang="ts"
        code={`import type { AppType } from './authors'
import { hc } from 'hono/client'

// 😃
const client = hc<AppType>('http://localhost') // 类型正确

const res = await client.index.$post({ json: { name: 'Yusuke' } })
const author = await res.json() // db.authors.create() 的类型`}
      />
      <P>
        更多细节请参阅{' '}
        <a href="/docs/guides/rpc#using-rpc-with-larger-applications">RPC 页面</a>。
      </P>

      <H2>HEAD 请求最佳实践</H2>
      <H3>理解 Hono 的 HEAD 处理</H3>
      <P>
        Hono 会自动处理 HEAD 请求：把它转换为 GET 请求，并移除响应体。该行为内置于框架的分发层，发生在路由匹配之前。
      </P>

      <H3>✅ 应该做：用 GET 路由处理 HEAD 请求</H3>
      <Code
        lang="typescript"
        code={`// 好：这个 GET 路由会自动处理 HEAD 请求
app.get(
  '/api/users',
  defineHandler(async (c) => {
    const users = await getUsers()
    c.header('X-Total-Count', users.length.toString())
    return users
  })
)

// HEAD /api/users 会返回：
// - 与 GET 相同的响应头（包括 X-Total-Count）
// - 状态码 200
// - 没有响应体（null）`}
      />

      <H3>✅ 应该做：用中间件处理 HEAD 专属逻辑</H3>
      <Code
        lang="typescript"
        code={`// 好：当 HEAD 需要不同行为时使用中间件
app.use('/api/resource', async (c, next) => {
  await next()

  // 在处理器之后添加 HEAD 专属响应头
  if (c.req.method === 'HEAD') {
    c.header('X-HEAD-Processed', 'true')
    // 不要为 HEAD 计算昂贵的响应体内容
    c.res = new Response(null, c.res)
  }
})`}
      />

      <H3>❌ 不要做：尝试创建专用的 HEAD 处理器</H3>
      <Code
        lang="typescript"
        code={`// 不好：这不会按预期工作
app.head('/api/users', (c) => {
  // 这个处理器永远不会被调用
  c.header('X-Custom', 'value')
  return c.text('ignored')
})

// 不好：使用 on() 也不起作用
app.on('HEAD', '/api/users', (c) => {
  // 仍然会在路由匹配前被转换为 GET
})`}
      />

      <H3>性能注意事项</H3>
      <List
        items={[
          '如果你预期会有大量 HEAD 请求，请避免在 GET 处理器中执行昂贵操作：用中间件检测 HEAD 并跳过响应体生成',
          '缓存头行为完全一致：HEAD 响应遵循与 GET 相同的缓存规则',
          '中间件兼容性：大多数中间件都兼容 HEAD，但处理响应体的中间件（例如压缩）会自动跳过 HEAD 请求',
        ]}
      />

      <H3>测试 HEAD 请求</H3>
      <Code
        lang="typescript"
        code={`// 始终同时测试 GET 和 HEAD 响应
it('handles HEAD requests correctly', async () => {
  const getRes = await app.request('/api/users')
  const headRes = await app.request('/api/users', { method: 'HEAD' })

  expect(headRes.status).toBe(getRes.status)
  expect(headRes.headers.get('X-Total-Count')).toBe(
    getRes.headers.get('X-Total-Count')
  )
  expect(headRes.body).toBe(null)
})`}
      />

      <H3>说明</H3>
      <List
        items={[
          '自动 HEAD 转换确保 GET 与 HEAD 响应之间的响应头一致',
          '该行为在所有 Hono 运行时中保持一致（Cloudflare Workers、Deno、Bun、Node.js）',
          '如果你需要对 HEAD 和 GET 使用完全不同的逻辑，考虑使用不同的端点，而不是试图覆盖框架的 HEAD 处理',
        ]}
      />
    </DocPage>
  )
}

export default Page
