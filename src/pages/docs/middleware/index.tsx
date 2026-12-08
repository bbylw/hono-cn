import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code, Table } from '../../../components/ui.js'
import { MIDDLEWARES } from './data.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="内置中间件一览"
      path={path}
      lead="Hono 开箱即用地提供了大量内置中间件，覆盖认证、安全、性能、调试等常见需求。"
      {...nav}
    >
      <P>
        内置中间件不依赖任何外部模块，仅使用 Web 标准。它们按需从各自的路径导入，
        只会打包你真正用到的部分。配合自定义中间件与第三方中间件，你可以「写得少、做得多」。
      </P>

      <H2>快速上手</H2>
      <Code
        lang="ts"
        file="index.ts"
        code={`import { Hono } from 'hono'
import { poweredBy } from 'hono/powered-by'
import { logger } from 'hono/logger'
import { basicAuth } from 'hono/basic-auth'

const app = new Hono()

app.use(poweredBy())
app.use(logger())

app.use(
  '/auth/*',
  basicAuth({
    username: 'hono',
    password: 'acoolproject',
  })
)`}
      />

      <H2>全部内置中间件</H2>
      <P>点击下方任意中间件可以查看详细的用法说明与代码示例：</P>
      <Table
        head={['中间件', '说明']}
        rows={MIDDLEWARES.map((m) => [
          <a href={m.href}><strong>{m.label}</strong></a>,
          m.description,
        ])}
      />

      <H2>导入路径</H2>
      <P>所有内置中间件都使用形如 <code>hono/&#123;name&#125;</code> 的路径导入，例如：</P>
      <Code
        lang="ts"
        code={`import { basicAuth } from 'hono/basic-auth'
import { bearerAuth } from 'hono/bearer-auth'
import { cors } from 'hono/cors'
import { csrf } from 'hono/csrf'
import { etag } from 'hono/etag'
import { jwt } from 'hono/jwt'
import { logger } from 'hono/logger'
import { secureHeaders } from 'hono/secure-headers'`}
      />

      <Callout type="tip">
        <P>
          想了解如何编写自己的中间件？请阅读{' '}
          <a href="/docs/guides/middleware">中间件开发指南</a>。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page