import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Proxy"
      path={path}
      lead="Proxy 帮助器在把 Hono 应用用作（反向）代理时提供了有用的函数。"
      {...nav}
    >
      <H2>导入</H2>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import { proxy } from 'hono/proxy'`}
      />

      <H2>proxy()</H2>
      <P>
        <code>proxy()</code> 是用于代理的 <code>fetch()</code> API 包装器。除了代理专用的选项外，
        它的参数和返回值与 <code>fetch()</code> 相同。
      </P>
      <P>
        <code>Accept-Encoding</code> 头部会被替换为当前运行时能够处理的编码。不必要的响应头部会被移除，
        并返回一个可以直接从处理器发送的 <code>Response</code> 对象。
      </P>

      <H3>示例</H3>
      <P>简单用法：</P>
      <Code
        lang="ts"
        code={`app.get('/proxy/:path', (c) => {
  return proxy(\`http://\${originServer}/\${c.req.param('path')}\`)
})`}
      />
      <P>复杂用法：</P>
      <Code
        lang="ts"
        code={`app.get('/proxy/:path', async (c) => {
  const res = await proxy(
    \`http://\${originServer}/\${c.req.param('path')}\`,
    {
      headers: {
        ...c.req.header(), // optional, specify only when forwarding all the request data (including credentials) is necessary.
        'X-Forwarded-For': '127.0.0.1',
        'X-Forwarded-Host': c.req.header('host'),
        Authorization: undefined, // do not propagate request headers contained in c.req.header('Authorization')
      },
    }
  )
  res.headers.delete('Set-Cookie')
  return res
})`}
      />
      <P>或者，你也可以把 <code>c.req</code> 作为参数传入：</P>
      <Code
        lang="ts"
        code={`app.all('/proxy/:path', (c) => {
  return proxy(\`http://\${originServer}/\${c.req.param('path')}\`, {
    ...c.req, // optional, specify only when forwarding all the request data (including credentials) is necessary.
    headers: {
      ...c.req.header(),
      'X-Forwarded-For': '127.0.0.1',
      'X-Forwarded-Host': c.req.header('host'),
      Authorization: undefined, // do not propagate request headers contained in c.req.header('Authorization')
    },
  })
})`}
      />
      <P>你可以使用 <code>customFetch</code> 选项覆盖默认的全局 <code>fetch</code> 函数：</P>
      <Code
        lang="ts"
        code={`app.get('/proxy', (c) => {
  return proxy('https://example.com/', {
    customFetch,
  })
})`}
      />

      <H3>Connection 头部处理</H3>
      <P>
        默认情况下，<code>proxy()</code> 会忽略 <code>Connection</code>{' '}
        头部，以防止逐跳头部注入（Hop-by-Hop Header Injection）攻击。你可以使用{' '}
        <code>strictConnectionProcessing</code> 选项启用严格的 RFC 9110 兼容行为：
      </P>
      <Code
        lang="ts"
        code={`// Default behavior (recommended for untrusted clients)
app.get('/proxy/:path', (c) => {
  return proxy(\`http://\${originServer}/\${c.req.param('path')}\`, c.req)
})

// Strict RFC 9110 compliance (use only in trusted environments)
app.get('/internal-proxy/:path', (c) => {
  return proxy(\`http://\${internalServer}/\${c.req.param('path')}\`, {
    ...c.req,
    strictConnectionProcessing: true,
  })
})`}
      />

      <H3>ProxyFetch</H3>
      <P><code>proxy()</code> 的类型被定义为 <code>ProxyFetch</code>，具体如下：</P>
      <Code
        lang="ts"
        code={`interface ProxyRequestInit extends Omit<RequestInit, 'headers'> {
  raw?: Request
  customFetch?: (request: Request) => Promise<Response>
  strictConnectionProcessing?: boolean
  headers?:
    | HeadersInit
    | [string, string][]
    | Record<RequestHeader, string | undefined>
    | Record<string, string | undefined>
}

interface ProxyFetch {
  (
    input: string | URL | Request,
    init?: ProxyRequestInit
  ): Promise<Response>
}`}
      />
    </DocPage>
  )
}

export default Page
