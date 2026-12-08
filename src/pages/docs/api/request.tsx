import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code, Table } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="HonoRequest"
      path={path}
      lead="HonoRequest 包装了原生的 fetch Request，提供了便捷且类型安全的方法来访问请求的各个部分。"
      {...nav}
    >
      <P>
        <code>HonoRequest</code> 实例可以通过 <code>c.req</code> 访问。
        它建立在标准的 <code>Request</code> 之上，并提供了许多便利方法。
      </P>

      <H2>param()</H2>
      <P>获取请求路径中的路径参数：</P>
      <Code
        lang="ts"
        file="index.ts"
        code={`app.get('/user/:name', (c) => {
  const name = c.req.param('name')
  // ...
})`}
      />

      <H2>query()</H2>
      <P>获取 URL 查询参数的值：</P>
      <Code
        lang="ts"
        code={`app.get('/search', (c) => {
  const q = c.req.query('q')
  // ...
})`}
      />

      <H2>queries()</H2>
      <P>获取 URL 中同名的多个查询参数值（返回字符串数组）：</P>
      <Code
        lang="ts"
        code={`// 请求 /search?q=a&q=b
app.get('/search', (c) => {
  const q = c.req.queries('q') // ['a', 'b']
  // ...
})`}
      />

      <H2>header()</H2>
      <P>获取请求头：</P>
      <Code
        lang="ts"
        code={`app.get('/', (c) => {
  const userAgent = c.req.header('User-Agent')
  const all = c.req.header() // 获取全部请求头，类型安全的对象
  // ...
})`}
      />

      <H2>cookie()</H2>
      <P>获取请求中的 Cookie 值：</P>
      <Code
        lang="ts"
        code={`app.get('/cookies', (c) => {
  const value = c.req.cookie('name')
  // ...
})`}
      />

      <H2>json() / text() / formData()</H2>
      <P>解析请求体的不同格式：</P>
      <Code
        lang="ts"
        code={`const body = await c.req.json()          // 解析 JSON
const text = await c.req.text()          // 解析文本
const form = await c.req.formData()      // 解析表单（multipart）
const buffer = await c.req.arrayBuffer() // 解析为二进制缓冲区`}
      />

      <H2>valid()</H2>
      <P>获取经过验证的数据（配合 Validator 使用）：</P>
      <Code
        lang="ts"
        code={`app.post(
  '/posts',
  validator('json', (value, c) => {
    // ...验证数据
    return value
  }),
  (c) => {
    const body = c.req.valid('json') // 类型安全的已验证数据
    // ...
  }
)`}
      />
      <Callout type="info">
        <P>支持的验证目标包括 <code>json</code>、<code>query</code>、<code>header</code>、<code>param</code>、<code>form</code>、<code>cookie</code>。</P>
      </Callout>

      <H2>其他便捷属性</H2>
      <Table
        head={['属性 / 方法', '说明']}
        rows={[
          [<code>c.req.url</code>, '请求的完整 URL'],
          [<code>c.req.path</code>, '请求路径（不含查询参数）'],
          [<code>c.req.method</code>, 'HTTP 方法'],
          [<code>c.req.routePath</code>, '匹配到的路由模板路径'],
          [<code>c.req.raw</code>, '访问原生的 fetch Request 对象'],
          [<code>c.req.parseBody()</code>, '解析表单/JSON 请求体为对象'],
        ]}
      />

      <Callout type="tip">
        <P>想要了解如何针对请求体进行验证？请阅读 <a href="/docs/guides/validation">验证指南</a>。</P>
      </Callout>
    </DocPage>
  )
}

export default Page