import { DocPage, findPrevNext } from '../../../components/Layout'
import { P, Callout, H2, H3, Code } from '../../../components/ui'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Factory"
      path={path}
      lead="Factory 帮助器提供了创建 Hono 组件（如中间件）的有用函数，让 TypeScript 类型的设置变得轻松。"
      {...nav}
    >
      <P>
        Factory 帮助器提供了创建 Hono 组件（如中间件）的有用函数。
        有时正确设置 TypeScript 类型比较困难，但使用这个帮助器就会变得简单。
      </P>

      <H2>导入</H2>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import { createFactory, createMiddleware } from 'hono/factory'`}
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

      <H2>createMiddleware()</H2>
      <P><code>createMiddleware()</code> 是 <code>factory.createMiddleware()</code> 的简写，用于创建自定义中间件：</P>
      <Code
        lang="ts"
        code={`const messageMiddleware = createMiddleware(async (c, next) => {
  await next()
  c.res.headers.set('X-Message', 'Good morning!')
})`}
      />
      <P>提示：如果你想传入一个类似 <code>message</code> 的参数，可以把它做成函数：</P>
      <Code
        lang="ts"
        code={`const messageMiddleware = (message: string) => {
  return createMiddleware(async (c, next) => {
    await next()
    c.res.headers.set('X-Message', message)
  })
}

app.use(messageMiddleware('Good evening!'))`}
      />

      <H2>createHandlers()</H2>
      <P>
        <code>createHandlers()</code> 有助于在 <code>app.get('/')</code> 之外的其他位置定义处理器：
      </P>
      <Code
        lang="ts"
        code={`import { createFactory } from 'hono/factory'
import { logger } from 'hono/logger'

const factory = createFactory()

const middleware = factory.createMiddleware(async (c, next) => {
  c.set('foo', 'bar')
  await next()
})

const handlers = factory.createHandlers(logger(), middleware, (c) => {
  return c.json(c.var.foo)
})

app.get('/api', ...handlers)`}
      />

      <H2>createApp()</H2>
      <P>
        <code>createApp()</code> 帮助你创建具有正确类型的 Hono 实例。
        如果把它与 <code>createFactory()</code> 一起使用，可以避免 <code>Env</code> 类型的重复定义。
      </P>
      <P>如果应用是这样写的，需要在两个地方设置 <code>Env</code>：</P>
      <Code
        lang="ts"
        code={`import { createMiddleware } from 'hono/factory'

type Env = {
  Variables: {
    myVar: string
  }
}

// 1. 给 new Hono() 设置 Env
const app = new Hono<Env>()

// 2. 给 createMiddleware() 设置 Env
const mw = createMiddleware<Env>(async (c, next) => {
  await next()
})

app.use(mw)`}
      />
      <P>而使用 <code>createFactory()</code> 和 <code>createApp()</code>，只需在一处设置 <code>Env</code>：</P>
      <Code
        lang="ts"
        code={`import { createFactory } from 'hono/factory'

// 在 createFactory() 中设置 Env
const factory = createFactory<Env>()

const app = factory.createApp()

// factory 也有 createMiddleware()
const mw = factory.createMiddleware(async (c, next) => {
  await next()
})`}
      />

      <H2>initApp 选项</H2>
      <P>
        <code>createFactory()</code> 可以接收 <code>initApp</code> 选项，用于初始化由{' '}
        <code>createApp()</code> 创建的应用：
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
    </DocPage>
  )
}

export default Page