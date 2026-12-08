import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="异常处理"
      path={path}
      lead="HTTPException 让你能够抛出带有指定状态码与错误信息的 HTTP 异常。"
      {...nav}
    >
      <P>
        <code>HTTPException</code> 可以在任何处理器或中间件中抛出。
        你可以为它指定一个 <code>Response</code>，在抛出异常的同时自定义响应的状态码与内容。
      </P>

      <H2>导入</H2>
      <Code
        lang="ts"
        code={`import { HTTPException } from 'hono/http-exception'`}
      />

      <H2>基本用法</H2>
      <P>抛出带有自定义消息的 400 异常：</P>
      <Code
        lang="ts"
        code={`app.post('/auth', async (c) => {
  const basicAuth = c.req.header('Authorization')

  if (!basicAuth) {
    throw new HTTPException(401, {
      message: '缺少 Authorization 请求头',
    })
  }

  // ...
})`}
      />

      <H2>传递自定义 Response</H2>
      <P>你可以在构造时传入一个 <code>res</code>，让它作为异常处理的最终响应：</P>
      <Code
        lang="ts"
        code={`app.get('/protected', async (c) => {
  const authorized = await checkAuth(c.req)

  if (!authorized) {
    throw new HTTPException(401, {
      res: new Response('未授权访问', {
        status: 401,
        headers: {
          'WWW-Authenticate': 'Bearer realm="api"',
        },
      }),
    })
  }

  // ...
})`}
      />

      <H2>与 onError 配合</H2>
      <P>配合 <code>app.onError()</code> 可以全局处理异常，例如将错误信息记录到日志并返回统一格式的响应：</P>
      <Code
        lang="ts"
        code={`app.onError((err, c) => {
  if (err instanceof HTTPException) {
    // 获取异常中原生的响应
    return err.getResponse()
  }
  // 处理未知错误
  console.error(err)
  return c.text('Internal Server Error', 500)
})`}
      />

      <H2>cause 属性</H2>
      <P><code>HTTPException</code> 支持 <code>cause</code>，可用于捕获更底层的错误原因：</P>
      <Code
        lang="ts"
        code={`try {
  await someOperation()
} catch (e) {
  throw new HTTPException(400, {
    message: '操作失败',
    cause: e,
  })
}`}
      />

      <Callout type="tip">
        <P>
          结合 <code>c.req.valid()</code> 与验证器，<code>HTTPException</code> 可以优雅地处理参数校验失败的情况。
          请参阅 <a href="/docs/guides/validation">验证指南</a>。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page