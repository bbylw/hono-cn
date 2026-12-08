import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="RPC"
      path={path}
      lead="RPC 特性允许在服务器与客户端之间分享 API 规格，实现端到端类型安全。"
      {...nav}
    >
      <P>
        RPC 特性允许在服务器与客户端之间分享 API 规格。首先，从服务器代码中导出你的 Hono 应用的{' '}
        <code>typeof</code>（通常称为 <code>AppType</code>）——或者只是你希望客户端可用的那些路由。
      </P>
      <P>
        通过接受 <code>AppType</code> 作为泛型参数，Hono 客户端可以同时推断由 Validator
        指定的输入类型，以及由返回 <code>c.json()</code> 的处理器发出的输出类型。
      </P>

      <Callout type="info">
        <P>
          在 monorepo 中，为了让 RPC 类型正常工作，客户端和服务端的 <code>tsconfig.json</code> 都应在{' '}
          <code>compilerOptions</code> 中设置 <code>"strict": true</code>。
        </P>
      </Callout>

      <H2>服务端</H2>
      <P>服务端需要做的只是编写一个验证器并创建变量 <code>route</code>。下面的例子使用 Zod Validator：</P>
      <Code
        lang="ts"
        file="server.ts"
        code={`const route = app.post(
  '/posts',
  zValidator(
    'form',
    z.object({
      title: z.string(),
      body: z.string(),
    })
  ),
  (c) => {
    // ...
    return c.json(
      {
        ok: true,
        message: 'Created!',
      },
      201
    )
  }
)`}
      />
      <P>然后导出类型，与客户端分享 API 规格：</P>
      <Code
        lang="ts"
        code={`export type AppType = typeof route`}
      />

      <H2>客户端</H2>
      <P>在客户端，先导入 <code>hc</code> 与 <code>AppType</code>：</P>
      <Code
        lang="ts"
        file="client.ts"
        code={`import type { AppType } from '.'
import { hc } from 'hono/client'

const client = hc<AppType>('http://localhost:8787/')`}
      />
      <P>调用 <code>client.&#123;path&#125;.&#123;method&#125;</code> 并传入你想发送给服务器的数据：</P>
      <Code
        lang="ts"
        code={`const res = await client.posts.\$post({
  form: {
    title: 'Hello',
    body: 'Hono is a cool project',
  },
})`}
      />
      <P><code>res</code> 与「fetch」的 Response 兼容，可以用 <code>res.json()</code> 获取服务器返回的数据：</P>
      <Code
        lang="ts"
        code={`if (res.ok) {
  const data = await res.json()
  console.log(data.message)
}`}
      />

      <H2>状态码</H2>
      <P>
        如果你在 <code>c.json()</code> 中明确指定了状态码（例如 <code>200</code> 或 <code>404</code>），
        它会被作为类型添加到传给客户端的类型中：
      </P>
      <Code
        lang="ts"
        file="server.ts"
        code={`const app = new Hono().get(
  '/posts',
  zValidator(
    'query',
    z.object({
      id: z.string(),
    })
  ),
  async (c) => {
    const { id } = c.req.valid('query')
    const post: Post | undefined = await getPost(id)

    if (post === undefined) {
      return c.json({ error: 'not found' }, 404) // 指定 404
    }

    return c.json({ post }, 200) // 指定 200
  }
)

export type AppType = typeof app`}
      />
      <P>客户端可以按状态码获取数据：</P>
      <Code
        lang="ts"
        file="client.ts"
        code={`const res = await client.posts.\$get({
  query: {
    id: '123',
  },
})

if (res.status === 404) {
  const data: { error: string } = await res.json()
  console.log(data.error)
}

if (res.ok) {
  const data: { post: Post } = await res.json()
  console.log(data.post)
}`}
      />

      <H2>Not Found</H2>
      <P>
        如果你想使用客户端，就不应该使用 <code>c.notFound()</code> 来响应 Not Found，
        因为客户端从服务器获得的数据无法被正确推断：
      </P>
      <Code
        lang="ts"
        code={`if (post === undefined) {
  return c.notFound() // ❌️ 无法推断类型
}`}
      />
      <P>请使用 <code>c.json()</code> 并指定 Not Found 的状态码：</P>
      <Code
        lang="ts"
        code={`if (!post) {
  return c.json({ error: 'not found' }, 404) // 指定 404
}

return c.json({ post }, 200) // 指定 200`}
      />

      <H2>路径参数</H2>
      <P>你也可以处理包含路径参数或查询值的路由：</P>
      <Code
        lang="ts"
        code={`const route = app.get(
  '/posts/:id',
  zValidator(
    'query',
    z.object({
      page: z.coerce.number().optional(), // coerce 用于转换为数字
    })
  ),
  (c) => {
    // ...
    return c.json({
      title: 'Night',
      body: 'Time to sleep',
    })
  }
)`}
      />
      <P>路径参数和查询值<strong>必须</strong>作为 <code>string</code> 传递：</P>
      <Code
        lang="ts"
        code={`const res = await client.posts[':id'].\$get({
  param: {
    id: '123',
  },
  query: {
    page: '1', // 字符串，由验证器转换为 number
  },
})`}
      />

      <H2>$url() 与 $path()</H2>
      <P>可以使用 <code>$url()</code> 获取一个 <code>URL</code> 对象，或使用 <code>$path()</code> 获取路径字符串：</P>
      <Code
        lang="ts"
        code={`const client = hc<typeof route>('http://localhost:8787/')

let url = client.api.posts.\$url()
console.log(url.pathname) // /api/posts

url = client.api.posts[':id'].\$url({
  param: { id: '123' },
})
console.log(url.pathname) // /api/posts/123

const path = client.api.posts.\$path({
  query: { page: '1', limit: '10' },
})
console.log(path) // /api/posts?page=1&limit=10`}
      />

      <H2>Infer</H2>
      <P>使用 <code>InferRequestType</code> 和 <code>InferResponseType</code> 来获取请求对象与返回对象的类型：</P>
      <Code
        lang="ts"
        code={`import type { InferRequestType, InferResponseType } from 'hono/client'

// InferRequestType
const \$post = client.todo.\$post
type ReqType = InferRequestType<typeof \$post>['form']

// InferResponseType
type ResType = InferResponseType<typeof \$post>`}
      />

      <H2>文件上传</H2>
      <P>你可以使用表单体上传文件：</P>
      <Code
        lang="ts"
        file="client.ts"
        code={`const res = await client.user.picture.\$put({
  form: {
    file: new File([fileToUpload], filename, {
      type: fileToUpload.type,
    }),
  },
})`}
      />
      <Code
        lang="ts"
        file="server.ts"
        code={`const route = app.put(
  '/user/picture',
  zValidator(
    'form',
    z.object({
      file: z.instanceof(File),
    })
  )
  // ...
)`}
      />

      <Callout type="tip">
        <P>
          在大型应用中合理使用 RPC 需要一些技巧。请阅读{' '}
          <a href="/docs/guides/best-practices">最佳实践</a> 了解如何组织路由、链式调用以及优化 IDE 性能。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page