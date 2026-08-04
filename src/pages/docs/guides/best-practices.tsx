import { DocPage, findPrevNext } from '../../../components/Layout'
import { P, Callout, H2, H3, Code, List } from '../../../components/ui'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="最佳实践"
      path={path}
      lead="构建大型应用时的推荐做法：合理的项目结构、类型组织与 RPC 使用技巧。"
      {...nav}
    >
      <H2>构建大型应用</H2>
      <P>
        当应用变大时，把路由拆分成多个文件并组合它们是一个好习惯。
        通过链式调用与 <code>app.route()</code> 组织代码，同时保持类型推断正确：
      </P>
      <Code
        lang="ts"
        file="src/routes/authors.ts"
        code={`import { Hono } from 'hono'

const app = new Hono()
  .get('/', (c) => c.json('list authors'))
  .post('/', (c) => c.json('create an author', 201))
  .get('/:id', (c) => c.json(\`get \${c.req.param('id')}\`))

export default app`}
      />
      <Code
        lang="ts"
        file="src/index.ts"
        code={`import { Hono } from 'hono'
import authors from './routes/authors'
import books from './routes/books'

const app = new Hono()

const routes = app.route('/authors', authors).route('/books', books)

export default app
export type AppType = typeof routes`}
      />
      <Callout type="info">
        <P>
          为了让 RPC 正确推断路由，所有包含的方法必须采用链式调用，并且必须从一个声明的变量中推断应用类型。
        </P>
      </Callout>

      <H2>使用 Hono Factory 组织代码</H2>
      <P>
        通过 <code>createFactory()</code>，可以在一个地方定义 <code>Env</code> 类型，
        避免在 <code>new Hono()</code> 与 <code>createMiddleware()</code> 中重复声明：
      </P>
      <Code
        lang="ts"
        file="src/factory.ts"
        code={`import { createFactory } from 'hono/factory'

type Env = {
  Variables: {
    db: DrizzleD1Database
  }
}

export default createFactory<Env>({
  initApp: (app) => {
    app.use(async (c, next) => {
      const db = drizzle(c.env.MY_DB)
      c.set('db', db)
      await next()
    })
  },
})`}
      />
      <Code
        lang="ts"
        file="src/routes/posts.ts"
        code={`import factory from '../factory'

const app = factory.createApp()

app.post('/posts', (c) => {
  c.var.db.insert()
  // ...
})

export default app`}
      />

      <H2>组织类型</H2>
      <P>以下是社区推荐的一些类型组织习惯：</P>
      <List
        items={[
          '为每个路由文件导出对应的 <code>AppType</code>，并在顶级应用中组合',
          '使用 <code>typeof</code> 而不是手写接口，避免类型漂移',
          '在 monorepo 中，让客户端与服务端使用相同的 Hono 版本',
          '使用 TypeScript project references 共享类型',
        ]}
      />

      <H2>优化 IDE 性能</H2>
      <P>使用 RPC 时，路由越多，IDE 会越慢，因为需要执行大量的类型实例化。这里有几种缓解方法：</P>
      <H3>编译你的代码（推荐）</H3>
      <P><code>tsc</code> 可以在编译时完成类型实例化等重活，让 IDE 快得多：</P>
      <Code
        lang="ts"
        file="src/hc.ts"
        code={`import { app } from './app'
import { hc } from 'hono/client'

// 这是一个在编译时计算类型的技巧
export type Client = ReturnType<typeof hc<typeof app>>

export const hcWithType = (...args: Parameters<typeof hc>): Client =>
  hc<typeof app>(...args)`}
      />
      <H3>手动指定类型参数</H3>
      <Code
        lang="ts"
        code={`const app = new Hono().get<'foo/:id'>('foo/:id', (c) =>
  c.json({ ok: true }, 200)
)`}
      />
      <H3>拆分成多个应用</H3>
      <P>像「构建大型应用」一节那样，把应用拆分成多个小应用，并为每个应用创建客户端。</P>

      <H2>网络与安全</H2>
      <List
        items={[
          '生产环境务必启用 HTTPS，并考虑使用 secure-headers 中间件',
          '对敏感接口启用速率限制（可使用第三方中间件）',
          '不要在前端代码中暴露密钥，使用环境绑定（Bindings）',
        ]}
      />

      <Callout type="tip">
        <P>
          更多详细内容请查阅官方英文文档的{' '}
          <a href="https://hono.dev/docs/guides/best-practices">Best Practices</a> 页面。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page