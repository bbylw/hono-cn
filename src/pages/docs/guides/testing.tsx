import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="测试"
      path={path}
      lead="Hono 应用本身就是 fetch 处理器，因此测试它就像调用一个函数那样简单。"
      {...nav}
    >
      <P>
        由于 Hono 基于 Web 标准构建，你的应用本质上是一个 <code>fetch</code> 处理器。
        这意味着你可以用任意测试框架（Vitest、Jest、Bun test 等）轻松地测试它。
      </P>

      <Callout type="tip">
        <P>
          Cloudflare 推荐在 Cloudflare Workers 项目中使用 Vitest 配合{' '}
          <a href="https://www.npmjs.com/package/@cloudflare/vitest-plugin">
            @cloudflare/vitest-plugin
          </a>
          。详情请参阅 Cloudflare Workers 文档中的{' '}
          <a href="https://developers.cloudflare.com/workers/testing/vitest-integration/">
            Vitest 集成
          </a>
          。
        </P>
      </Callout>

      <H2>使用 app.request() 测试</H2>
      <P>最简单的方式是使用 <code>app.request()</code> 方法直接发送请求：</P>
      <Code
        lang="ts"
        file="src/index.test.ts"
        code={`import { describe, expect, test } from 'vitest'
import app from './index'

describe('GET /', () => {
  test('返回 200 和文本', async () => {
    const res = await app.request('/')
    expect(res.status).toBe(200)
    expect(await res.text()).toBe('Hello Hono!')
  })
})`}
      />

      <H2>测试不同方法与请求体</H2>
      <P>传入 <code>RequestInit</code> 选项即可测试 POST 等请求：</P>
      <Code
        lang="ts"
        code={`test('POST /posts 创建资源', async () => {
  const res = await app.request('/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title: 'Hello' }),
  })
  expect(res.status).toBe(201)
  const data = await res.json()
  expect(data.message).toBe('Created!')
})`}
      />
      <Callout type="warning">
        <P>
          在验证 <code>json</code> 或 <code>form</code> 时，请求必须携带匹配的{' '}
          <code>content-type</code> 请求头（例如 <code>json</code> 对应{' '}
          <code>Content-Type: application/json</code>）。否则请求体不会被解析，
          回调中收到的会是一个空对象（<code>&#123;&#125;</code>）。
        </P>
      </Callout>

      <H2>使用 Hono 测试客户端</H2>
      <P>
        <a href="/docs/helpers/testing">hono/testing</a> 提供了 <code>testClient</code>，
        它返回一个与 <code>fetch</code> 兼容的客户端：
      </P>
      <Code
        lang="ts"
        file="src/index.test.ts"
        code={`import { testClient } from 'hono/testing'
import app from './index'

test('GET /hello', async () => {
  const res = await testClient(app).hello.\$get()
  expect(res.status).toBe(200)
})`}
      />

      <H2>模拟运行时绑定</H2>
      <P>在测试 Cloudflare Workers 应用时，可以传入模拟的 <code>env</code>：</P>
      <Code
        lang="ts"
        code={`const mockEnv = {
  KV: {
    get: async (key: string) => 'mock-value',
  },
}

const res = await app.request('/foo', {}, mockEnv)
expect(res.status).toBe(200)`}
      />

      <Callout type="tip">
        <P>
          配合 <a href="/docs/guides/rpc">RPC</a> 与 <code>hc</code> 客户端，你还可以在测试中获得完整的类型安全。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page