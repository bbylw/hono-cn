import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="测试帮助器"
      path={path}
      lead="hono/testing 提供了一个类型安全的测试客户端，让测试你的 Hono 应用变得轻松。"
      {...nav}
    >
      <P>
        <code>hono/testing</code> 提供了 <code>testClient</code> 函数，
        返回一个带有类型推断的 <code>fetch</code> 兼容客户端，方便与任意测试框架配合使用。
      </P>

      <H2>导入</H2>
      <Code
        lang="ts"
        code={`import { testClient } from 'hono/testing'`}
      />

      <H2>基本用法</H2>
      <Code
        lang="ts"
        file="src/index.test.ts"
        code={`import { describe, expect, test } from 'vitest'
import app from './index'
import { testClient } from 'hono/testing'

describe('GET /hello', () => {
  test('返回 Hello!', async () => {
    const res = await testClient(app).hello.\$get()
    expect(res.status).toBe(200)
    expect(await res.text()).toBe('Hello!')
  })
})`}
      />

      <H2>路径参数与查询</H2>
      <Code
        lang="ts"
        code={`const res = await testClient(app).posts[':id'].\$get({
  param: { id: '123' },
  query: { page: '1' },
})
expect(res.status).toBe(200)`}
      />

      <H2>带请求体的请求</H2>
      <Code
        lang="ts"
        code={`const res = await testClient(app).posts.\$post({
  json: {
    title: 'Hello',
  },
})
expect(res.status).toBe(201)`}
      />

      <H2>传入环境绑定</H2>
      <P>可以在第二个参数传入模拟的 <code>env</code>：</P>
      <Code
        lang="ts"
        code={`const client = testClient(app, {
  KV: {
    get: async () => 'mock-value',
  },
})

const res = await client.foo.\$get()
expect(await res.text()).toBe('mock-value')`}
      />

      <Callout type="info">
        <P>
          <code>testClient</code> 基于 <code>hc</code> 客户端构建，因此它拥有与 RPC 相同的类型安全能力。
          详情见 <a href="/docs/guides/rpc">RPC 指南</a>。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page