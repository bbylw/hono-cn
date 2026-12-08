import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Factory"
      path={path}
      lead="Factory 帮助器提供 createFactory()，用一个 Env 类型创建 Hono 的应用、处理器与中间件。"
      {...nav}
    >
      <P>
        Factory 帮助器提供 <code>createFactory()</code>，它用一个 <code>Env</code>{' '}
        类型创建 Hono 的组件，例如应用、处理器与中间件。
      </P>
      <P>
        如果不想使用 factory 来定义处理器或中间件，请使用{' '}
        <a href="/docs/helpers/handler">Handler 帮助器</a>中的 <code>defineHandler()</code> 与{' '}
        <code>defineMiddleware()</code>。
      </P>

      <H2>导入</H2>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import { createFactory } from 'hono/factory'`}
      />

      <H2>createFactory()</H2>
      <P><code>createFactory()</code> 会创建一个 Factory 类的实例：</P>
      <Code
        lang="ts"
        code={`import { createFactory } from 'hono/factory'

const factory = createFactory()`}
      />
      <P>你可以把 Env 类型作为泛型传入：</P>
      <Code
        lang="ts"
        code={`type Env = {
  Variables: {
    foo: string
  }
}

const factory = createFactory<Env>()`}
      />

      <H3>选项</H3>
      <H3>defaultAppOptions：<code>HonoOptions</code>（可选）</H3>
      <P>
        传给由 <code>createApp()</code> 创建的 Hono 应用的默认选项。
      </P>
      <Code
        lang="ts"
        code={`const factory = createFactory({
  defaultAppOptions: { strict: false },
})

const app = factory.createApp() // 应用了 \`strict: false\``}
      />

      <H2>factory.defineHandler()</H2>
      <P>
        <code>factory.defineHandler()</code> 是带有 factory 的 <code>Env</code> 的{' '}
        <code>defineHandler()</code>。
        <a href="/docs/helpers/handler#definehandler">
          <code>defineHandler()</code>
        </a>{' '}
        中的一切内容都适用。
      </P>
      <Code
        lang="ts"
        code={`const factory = createFactory<Env>()

const getUser = factory.defineHandler((c) => {
  return c.get('foo') // \`string\`
})

app.get('/users/:id', getUser)`}
      />

      <H2>factory.defineMiddleware()</H2>
      <P>
        <code>factory.defineMiddleware()</code> 是带有 factory 的 <code>Env</code> 的{' '}
        <a href="/docs/helpers/handler#definemiddleware">
          <code>defineMiddleware()</code>
        </a>
        。
      </P>
      <Code
        lang="ts"
        code={`const factory = createFactory<Env>()

const middleware = factory.defineMiddleware(async (c, next) => {
  c.set('foo', 'bar')
  await next()
})`}
      />

      <H2>factory.createApp()</H2>
      <P>
        <code>createApp()</code> 帮助你创建具有正确类型的 Hono 实例。
        如果把它与 <code>createFactory()</code> 一起使用，可以避免 <code>Env</code> 类型的重复定义。
      </P>
      <P>如果应用是这样写的，需要在两个地方设置 <code>Env</code>：</P>
      <Code
        lang="ts"
        code={`import { defineMiddleware } from 'hono/handler'

type Env = {
  Variables: {
    myVar: string
  }
}

// 1. 给 new Hono() 设置 Env
const app = new Hono<Env>()

// 2. 给 defineMiddleware() 设置 Env
const mw = defineMiddleware<Env>(async (c, next) => {
  await next()
})

app.use(mw)`}
      />
      <P>而使用 <code>createFactory()</code> 和 <code>createApp()</code>，只需在一处设置 <code>Env</code>：</P>
      <Code
        lang="ts"
        code={`import { createFactory } from 'hono/factory'

// ...

// 在 createFactory() 中设置 Env
const factory = createFactory<Env>()

const app = factory.createApp()

// factory 也有 defineMiddleware()
const mw = factory.defineMiddleware(async (c, next) => {
  await next()
})`}
      />
      <P>
        <code>createFactory()</code> 可以接收 <code>initApp</code> 选项，用于初始化由{' '}
        <code>createApp()</code> 创建的应用。下面是一个使用该选项的示例：
      </P>
      <Code
        lang="ts"
        file="factory-with-db.ts"
        code={`type Env = {
  Bindings: {
    MY_DB: D1Database
  }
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
        file="crud.ts"
        code={`import factoryWithDB from './factory-with-db'

const app = factoryWithDB.createApp()

app.post('/posts', (c) => {
  c.var.db.insert()
  // ...
})`}
      />

      <H2>createMiddleware()</H2>
      <Callout type="warning">
        <P>
          <strong><code>createMiddleware()</code> 已废弃。</strong>请改用{' '}
          <code>hono/handler</code> 中的{' '}
          <a href="/docs/helpers/handler#definemiddleware">
            <code>defineMiddleware()</code>
          </a>
          。它们是同一个函数的新名称，<code>factory.createMiddleware()</code> 对应{' '}
          <code>factory.defineMiddleware()</code>。
        </P>
      </Callout>
      <Code
        lang="ts"
        code={`// 之前
const mw = createMiddleware(async (c, next) => {
  await next()
})

// 之后
const mw = defineMiddleware(async (c, next) => {
  await next()
})`}
      />

      <H2>factory.createHandlers()</H2>
      <Callout type="warning">
        <P>
          <strong><code>factory.createHandlers()</code> 已废弃。</strong>请改用{' '}
          <a href="/docs/helpers/handler#definehandler">
            <code>defineHandler()</code>
          </a>
          ，并把中间件放在处理器之前传入。
        </P>
      </Callout>
      <Code
        lang="ts"
        code={`// 之前
const handlers = factory.createHandlers(logger(), middleware, (c) => {
  return c.json(c.var.foo)
})
app.get('/api', ...handlers)

// 之后
const handler = factory.defineHandler(logger(), middleware, (c) => {
  return c.json(c.var.foo)
})
app.get('/api', handler)`}
      />
    </DocPage>
  )
}

export default Page
