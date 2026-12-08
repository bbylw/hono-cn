import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Hono 技术栈"
      path={path}
      lead="Hono 让简单的事更容易，让困难的事也更容易。它不仅能返回 JSON，更适合构建包含 REST API 服务器与客户端的全栈应用。"
      {...nav}
    >
      <H2>RPC</H2>
      <P>
        Hono 的 <strong>RPC</strong> 特性允许你以极少的代码改动来分享 API 规格。
        由 <code>hc</code> 生成的客户端会读取规格，并以类型安全的方式访问端点。
      </P>
      <P>以下这些库共同构成了这一切：</P>
      <List
        items={[
          <><strong>Hono</strong> —— API 服务器</>,
          <><a href="https://zod.dev">Zod</a> —— 验证器</>,
          <><a href="https://github.com/honojs/middleware/tree/main/packages/zod-validator">Zod Validator 中间件</a></>,
          <><code>hc</code> —— HTTP 客户端</>,
        ]}
      />
      <P>我们可以把这套组件的集合称为「<strong>Hono Stack</strong>」。现在用它们创建一个 API 服务器和客户端吧。</P>

      <H2>编写 API</H2>
      <P>首先，编写一个接收 GET 请求并返回 JSON 的端点：</P>
      <Code
        lang="ts"
        file="server.ts"
        code={`import { Hono } from 'hono'

const app = new Hono()

app.get('/hello', (c) => {
  return c.json({
    message: \`Hello!\`,
  })
})`}
      />

      <H2>使用 Zod 进行验证</H2>
      <P>用 Zod 验证查询参数的值：</P>
      <Code
        lang="ts"
        file="server.ts"
        code={`import { zValidator } from '@hono/zod-validator'
import * as z from 'zod'

app.get(
  '/hello',
  zValidator(
    'query',
    z.object({
      name: z.string(),
    })
  ),
  (c) => {
    const { name } = c.req.valid('query')
    return c.json({
      message: \`Hello! \${name}\`,
    })
  }
)`}
      />

      <H2>分享类型</H2>
      <P>要生成端点规格，请导出它的类型：</P>
      <Callout type="warning">
        <P>
          为了让 RPC 正确推断路由，所有包含的方法必须采用链式调用，并且必须从一个声明的变量中推断端点或应用类型。
          更多信息见<a href="/docs/guides/best-practices">最佳实践</a>。
        </P>
      </Callout>
      <Code
        lang="ts"
        file="server.ts"
        code={`const route = app.get(
  '/hello',
  zValidator(
    'query',
    z.object({
      name: z.string(),
    })
  ),
  (c) => {
    const { name } = c.req.valid('query')
    return c.json({
      message: \`Hello! \${name}\`,
    })
  }
)

export type AppType = typeof route`}
      />

      <H2>客户端</H2>
      <P>
        接下来是客户端实现。把 <code>AppType</code> 类型作为泛型传给 <code>hc</code> 来创建客户端对象。
        然后，神奇的事情发生了——端点路径和请求类型都会被智能提示：
      </P>
      <Code
        lang="ts"
        file="client.ts"
        code={`import type { AppType } from './server'
import { hc } from 'hono/client'

const client = hc<AppType>('/api')
const res = await client.hello.\$get({
  query: {
    name: 'Hono',
  },
})`}
      />
      <P>
        <code>Response</code> 与 fetch API 兼容，但通过 <code>json()</code> 获取到的数据具有完整的类型：
      </P>
      <Code
        lang="ts"
        file="client.ts"
        code={`const data = await res.json()
console.log(\`\${data.message}\`)`}
      />
      <P>分享 API 规格，意味着你能够感知到服务端的任何变化。</P>

      <H2>与 React 一起使用</H2>
      <P>你可以在 Cloudflare Workers 上使用 React 构建应用。</P>
      <H3>API 服务器</H3>
      <Code
        lang="ts"
        file="src/index.ts"
        code={`import { Hono } from 'hono'
import * as z from 'zod'
import { zValidator } from '@hono/zod-validator'

const schema = z.object({
  id: z.string(),
  title: z.string(),
})

type Todo = z.infer<typeof schema>

const todos: Todo[] = []

const api = new Hono()
  .post('/todo', zValidator('form', schema), (c) => {
    const todo = c.req.valid('form')
    todos.push(todo)
    return c.json({
      message: 'created!',
    })
  })
  .get('/todo', (c) => {
    return c.json({
      todos,
    })
  })

export type AppType = typeof api

const app = new Hono()
app.route('/api', api)

export default app`}
      />

      <H3>使用 React 与 React Query 的客户端</H3>
      <Code
        lang="tsx"
        file="src/App.tsx"
        code={`import {
  useQuery,
  useMutation,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import type { AppType } from '../functions/api/[[route]]'
import { hc, InferResponseType, InferRequestType } from 'hono/client'

const queryClient = new QueryClient()
const client = hc<AppType>('/api')

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Todos />
    </QueryClientProvider>
  )
}

const Todos = () => {
  const query = useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      const res = await client.todo.\$get()
      return await res.json()
    },
  })

  const \$post = client.todo.\$post

  const mutation = useMutation<
    InferResponseType<typeof \$post>,
    Error,
    InferRequestType<typeof \$post>['form']
  >({
    mutationFn: async (todo) => {
      const res = await \$post({
        form: todo,
      })
      return await res.json()
    },
    onSuccess: async () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  return (
    <div>
      <button
        onClick={() => {
          mutation.mutate({
            id: Date.now().toString(),
            title: 'Write code',
          })
        }}
      >
        Add Todo
      </button>

      <ul>
        {query.data?.todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  )
}`}
      />
    </DocPage>
  )
}

export default Page
