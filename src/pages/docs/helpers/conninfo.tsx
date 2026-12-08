import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="ConnInfo"
      path={path}
      lead="ConnInfo 帮助器帮助你获取连接信息，例如轻松取得客户端的远程地址。"
      {...nav}
    >
      <H2>导入</H2>
      <P>根据你使用的运行时，从对应的路径导入：</P>
      <Code
        lang="ts"
        file="Cloudflare Workers"
        code={`import { Hono } from 'hono'
import { getConnInfo } from 'hono/cloudflare-workers'`}
      />
      <Code
        lang="ts"
        file="Deno"
        code={`import { Hono } from 'hono'
import { getConnInfo } from 'hono/deno'`}
      />
      <Code
        lang="ts"
        file="Bun"
        code={`import { Hono } from 'hono'
import { getConnInfo } from 'hono/bun'`}
      />
      <Code
        lang="ts"
        file="Vercel"
        code={`import { Hono } from 'hono'
import { getConnInfo } from 'hono/vercel'`}
      />
      <Code
        lang="ts"
        file="AWS Lambda"
        code={`import { Hono } from 'hono'
import { getConnInfo } from 'hono/aws-lambda'`}
      />
      <Code
        lang="ts"
        file="Netlify"
        code={`import { Hono } from 'hono'
import { getConnInfo } from 'hono/netlify'`}
      />
      <Code
        lang="ts"
        file="Lambda@Edge"
        code={`import { Hono } from 'hono'
import { getConnInfo } from 'hono/lambda-edge'`}
      />
      <Code
        lang="ts"
        file="Node.js"
        code={`import { Hono } from 'hono'
import { getConnInfo } from '@hono/node-server/conninfo'`}
      />

      <H2>用法</H2>
      <Code
        lang="ts"
        code={`const app = new Hono()

app.get('/', (c) => {
  const info = getConnInfo(c) // info is \`ConnInfo\`
  return c.text(\`Your remote address is \${info.remote.address}\`)
})`}
      />

      <H2>类型定义</H2>
      <P>你可以从 <code>getConnInfo()</code> 获取到的值的类型定义如下：</P>
      <Code
        lang="ts"
        code={`type AddressType = 'IPv6' | 'IPv4' | undefined

type NetAddrInfo = {
  /**
   * Transport protocol type
   */
  transport?: 'tcp' | 'udp'
  /**
   * Transport port number
   */
  port?: number

  address?: string
  addressType?: AddressType
} & (
  | {
      /**
       * Host name such as IP Addr
       */
      address: string

      /**
       * Host name type
       */
      addressType: AddressType
    }
  | {}
)

/**
 * HTTP Connection information
 */
interface ConnInfo {
  /**
   * Remote information
   */
  remote: NetAddrInfo
}`}
      />
    </DocPage>
  )
}

export default Page
