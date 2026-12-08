import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="验证"
      path={path}
      lead="Hono 只提供一个非常轻量的验证器，但与第三方验证器结合后它可以变得非常强大。"
      {...nav}
    >
      <P>
        Hono 只提供一个非常轻量的 Validator，但与第三方验证器结合后可以变得非常强大。
        此外，RPC 特性允许你通过类型向客户端分享 API 规格。
      </P>

      <H2>手动验证</H2>
      <P>首先，介绍一种不依赖第三方验证器即可验证传入值的方法。从 <code>hono/validator</code> 导入 <code>validator</code>：</P>
      <Code
        lang="ts"
        code={`import { validator } from 'hono/validator'`}
      />
      <P>
        要验证表单数据，把 <code>form</code> 作为第一个参数，回调作为第二个参数。
        在回调中验证值并最终返回验证后的值。<code>validator</code> 可以作为中间件使用：
      </P>
      <Code
        lang="ts"
        code={`app.post(
  '/posts',
  validator('form', (value, c) => {
    const body = value['body']
    if (!body || typeof body !== 'string') {
      return c.text('Invalid!', 400)
    }
    return {
      body: body,
    }
  }),
  (c) => {
    const { body } = c.req.valid('form')
    // ... do something
    return c.json(
      {
        message: 'Created!',
      },
      201
    )
  }
)`}
      />
      <P>
        除了 <code>form</code>，验证目标还包括 <code>json</code>、<code>query</code>、<code>header</code>、<code>param</code> 和 <code>cookie</code>。
      </P>
      <Callout type="warning">
        <P>
          验证 <code>header</code> 时，需要使用<strong>小写</strong>名称作为键。例如验证 <code>Idempotency-Key</code> 请求头时，
          需要写成 <code>value['idempotency-key']</code>。
        </P>
      </Callout>

      <H2>多个验证器</H2>
      <P>你也可以包含多个验证器来验证请求的不同部分：</P>
      <Code
        lang="ts"
        code={`app.post(
  '/posts/:id',
  validator('param', ...),
  validator('query', ...),
  validator('json', ...),
  (c) => {
    //...
  }
)`}
      />

      <H2>与 Zod 一起使用</H2>
      <P>你可以使用第三方验证器之一 <a href="https://zod.dev">Zod</a>。我们推荐使用第三方验证器。</P>
      <Code
        lang="sh"
        file="终端"
        code={`npm i zod
# 或
bun add zod`}
      />
      <Code
        lang="ts"
        code={`import * as z from 'zod'

const schema = z.object({
  body: z.string(),
})

const route = app.post(
  '/posts',
  validator('form', (value, c) => {
    const parsed = schema.safeParse(value)
    if (!parsed.success) {
      return c.text('Invalid!', 401)
    }
    return parsed.data
  }),
  (c) => {
    const { body } = c.req.valid('form')
    return c.json(
      {
        message: 'Created!',
      },
      201
    )
  }
)`}
      />

      <H2>Zod Validator 中间件</H2>
      <P>使用 <a href="https://github.com/honojs/middleware/tree/main/packages/zod-validator">Zod Validator 中间件</a> 可以让这更简单：</P>
      <Code
        lang="sh"
        file="终端"
        code={`npm i @hono/zod-validator`}
      />
      <Code
        lang="ts"
        code={`import { zValidator } from '@hono/zod-validator'

const route = app.post(
  '/posts',
  zValidator(
    'form',
    z.object({
      body: z.string(),
    })
  ),
  (c) => {
    const validated = c.req.valid('form')
    // ... 使用验证后的数据
  }
)`}
      />

      <H2>Standard Schema Validator 中间件</H2>
      <P>
        <a href="https://standardschema.dev">Standard Schema</a> 是一个规范，
        为 TypeScript 验证库提供通用接口。它由 Zod、Valibot 和 ArkType 的维护者共同创建，
        让生态工具无需自定义适配器即可与任何验证库协同工作。
      </P>
      <Code
        lang="ts"
        code={`import * as z from 'zod'
import { sValidator } from '@hono/standard-validator'

const schema = z.object({
  name: z.string(),
  age: z.number(),
})

app.post('/author', sValidator('json', schema), (c) => {
  const data = c.req.valid('json')
  return c.json({
    success: true,
    message: \`\${data.name} is \${data.age}\`,
  })
})`}
      />
      <P>同样支持 <a href="https://valibot.dev">Valibot</a> 和 <a href="https://arktype.io">ArkType</a>。</P>

      <Callout type="tip">
        <P>
          验证器 + <code>hc</code> 客户端 = 端到端类型安全。请阅读{' '}
          <a href="/docs/guides/rpc">RPC 指南</a> 了解如何将 API 规格分享给客户端。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page