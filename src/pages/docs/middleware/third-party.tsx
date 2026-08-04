import { DocPage, findPrevNext } from '../../../components/Layout'
import { P, Callout, H2, Code, Table } from '../../../components/ui'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="第三方中间件"
      path={path}
      lead="Hono 生态拥有丰富的第三方中间件，可以借助外部库构建更复杂的应用。"
      {...nav}
    >
      <P>
        内置中间件不依赖外部模块，而第三方中间件可以依赖第三方库。
        借助它们，我们可以构建更复杂的应用，例如 GraphQL 服务器、Sentry 监控、Firebase 认证等。
      </P>

      <Table
        head={['中间件', '用途']}
        rows={[
          ['GraphQL Server', '提供 GraphQL 端点'],
          ['Firebase Auth', '集成 Firebase 认证'],
          ['Sentry', '错误监控与告警'],
          ['Zod Validator', '使用 Zod 进行请求验证'],
          ['Standard Validator', '支持任何 Standard Schema 验证库'],
          ['Auth.js', '流行的认证库集成'],
          ['Better Auth', '类型安全的认证库'],
          ['Pylon', 'GraphQL 服务器（gql.tiny）'],
        ]}
      />

      <H2>示例：Zod Validator</H2>
      <Code
        lang="ts"
        code={`import { zValidator } from '@hono/zod-validator'
import * as z from 'zod'

const schema = z.object({
  name: z.string(),
  age: z.number(),
})

app.post('/author', zValidator('json', schema), (c) => {
  const data = c.req.valid('json')
  return c.json({
    success: true,
    message: \`\${data.name} is \${data.age}\`,
  })
})`}
      />

      <H2>示例：GraphQL Server</H2>
      <Code
        lang="ts"
        code={`import { graphqlServer } from '@hono/graphql-server'
import { buildSchema } from 'graphql'

const schema = buildSchema(\`
  type Query {
    hello: String
  }
\`)

app.use(
  '/graphql',
  graphqlServer({
    schema,
    rootValue: {
      hello: () => 'Hello Hono!',
    },
  })
)`}
      />

      <H2>安装方式</H2>
      <P>第三方中间件通过 npm 安装，例如：</P>
      <Code
        lang="sh"
        file="终端"
        code={`npm i @hono/zod-validator
npm i @hono/graphql-server
npm i @hono/sentry`}
      />

      <Callout type="info">
        <P>
          完整的第三方中间件列表与安装方式，请参阅官方仓库{' '}
          <a href="https://github.com/honojs/middleware">honojs/middleware</a>。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page