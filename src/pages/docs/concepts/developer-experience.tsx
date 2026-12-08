import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="开发体验"
      path={path}
      lead="要构建出色的应用，需要出色的开发体验。Hono 用 TypeScript 编写，让应用从内到外类型安全。"
      {...nav}
    >
      <P>
        幸运的是，我们可以在 Cloudflare Workers、Deno 和 Bun 上直接使用 TypeScript 编写应用，
        而无需将其转译为 JavaScript。Hono 本身由 TypeScript 编写，可以让你的应用全程类型安全。
      </P>

      <H2>一流的 TypeScript 支持</H2>
      <P>
        Hono 拥有「<strong>类型（Types）</strong>」这一独特特性。例如，路由中的路径参数会自动推断为字面量类型：
      </P>
      <Code
        lang="ts"
        file="index.ts"
        code={`app.get('/entry/:date/:id', (c) => {
  // date 与 id 会自动推断为字符串字面量类型
  const { date, id } = c.req.param()
  // ...
})`}
      />

      <H2>类型安全的上下文</H2>
      <P>
        通过泛型可以为 <code>Context</code> 声明 <code>Bindings</code>（环境绑定）与{' '}
        <code>Variables</code>（上下文变量），让 <code>c.env</code> 和 <code>c.var</code> 全程类型安全：
      </P>
      <Code
        lang="ts"
        code={`type Bindings = {
  TOKEN: string
}

type Variables = {
  user: User
}

const app = new Hono<{
  Bindings: Bindings
  Variables: Variables
}>()

app.use('/auth/*', async (c, next) => {
  const token = c.env.TOKEN // token 的类型是 string
  c.set('user', user) // user 必须是 User 类型
  await next()
})`}
      />

      <H2>RPC 模式</H2>
      <P>
        Validator 与 Hono 客户端 <code>hc</code> 共同开启了 <strong>RPC 模式</strong>。
        在 RPC 模式下，你可以使用 Zod 等喜爱的验证库，轻松地将服务端 API 规格分享给客户端，
        构建类型安全的完整应用。
      </P>
      <List
        items={[
          '路径参数自动推断为字面量类型',
          '通过泛型声明 Bindings 与 Variables',
          'Validator + hc 实现端到端类型安全（RPC）',
          '编辑器的智能提示与自动补全',
        ]}
      />

      <Callout type="tip">
        <P>
          想体验端到端的类型安全？请阅读{' '}
          <a href="/docs/concepts/stacks">Hono 技术栈</a> 与{' '}
          <a href="/docs/guides/rpc">RPC 指南</a>。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page
