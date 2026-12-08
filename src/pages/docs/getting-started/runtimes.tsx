import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code, Table } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="运行时部署"
      path={path}
      lead="Hono 基于 Web 标准构建，同一份代码可以部署到几乎所有 JavaScript 运行时。"
      {...nav}
    >
      <P>
        Hono 只依赖 Web 标准（Fetch、Request、Response 等），因此几乎可以运行在所有
        JavaScript 运行时上。官方为每个平台都提供了针对性的部署指南与启动模板。
      </P>

      <H2>支持的平台</H2>
      <Table
        head={['平台', '类型', '特点']}
        rows={[
          ['Cloudflare Workers', '边缘平台', '全球边缘网络，RegExpRouter 性能极佳'],
          ['Cloudflare Pages', '边缘平台', '与 Workers 相同运行时，适合静态站 + API'],
          ['Deno', '运行时', '原生 TypeScript，无需转译'],
          ['Bun', '运行时', '内置打包器与 TypeScript 支持，启动极快'],
          ['Node.js', '运行时', '通过 @hono/node-server 适配器'],
          ['Vercel', 'Serverless', 'edge-light 运行时，支持 Next.js 集成'],
          ['Netlify', 'Serverless', '支持 Netlify Functions'],
          ['Fastly Compute', '边缘平台', 'Fastly 的边缘计算平台'],
          ['AWS Lambda', 'Serverless', '亚马逊云 Serverless 服务'],
          ['Lambda@Edge', '边缘平台', 'CloudFront 边缘函数'],
          ['Azure Functions', 'Serverless', '微软云 Serverless 服务'],
          ['Google Cloud Run', '容器', '谷歌云的容器化运行平台'],
          ['Supabase Functions', 'Serverless', '基于 Deno 的 Serverless 函数'],
          ['阿里云函数计算', 'Serverless', '阿里云的函数计算服务'],
          ['WebAssembly (WASI)', '二进制', '通过 wasi:http 运行'],
          ['Service Worker', '浏览器', '在浏览器中拦截请求'],
        ]}
      />

      <H2>Bun 部署</H2>
      <P>在 Bun 上运行 Hono 非常简单，只需几行代码：</P>
      <Code
        lang="ts"
        file="src/index.ts"
        code={`import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => c.text('Hello Bun!'))

export default {
  port: 3000,
  fetch: app.fetch,
}`}
      />
      <P>然后运行 <code>bun run src/index.ts</code> 即可在 <code>localhost:3000</code> 启动服务器。</P>

      <H2>Cloudflare Workers 部署</H2>
      <P>使用 Wrangler 开发工具，配合 <code>create-hono</code> 模板：</P>
      <Code
        lang="sh"
        file="终端"
        code={`npm create hono@latest my-app
cd my-app
npm i
npm run dev        # 本地开发
npm run deploy     # 部署到 Cloudflare`}
      />

      <H2>Node.js 部署</H2>
      <P>通过 <code>@hono/node-server</code> 适配器在 Node.js 上运行：</P>
      <Code
        lang="ts"
        file="src/index.ts"
        code={`import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => c.text('Hello Node.js!'))

serve({ fetch: app.fetch, port: 3000 })`}
      />

      <H2>Deno 部署</H2>
      <Code
        lang="ts"
        file="src/index.ts"
        code={`import { Hono } from 'jsr:@hono/hono'

const app = new Hono()

app.get('/', (c) => c.text('Hello Deno!'))

export default app`}
      />

      <H2>WebAssembly (WASI)</H2>
      <P>
        Hono 也可以编译为 WebAssembly，通过{' '}
        <a href="https://github.com/WebAssembly/wasi-http">wasi:http</a> 接口在任意支持 WASI 的环境中运行，
        这为在嵌入式系统、边缘设备上运行 Hono 打开了无限可能。
      </P>

      <Callout type="info">
        <P>
          每个平台都有独立的官方指南，覆盖项目搭建、开发、部署全流程。请前往{' '}
          <a href="https://hono.dev/docs/getting-started/cloudflare-workers">官方英文文档</a>{' '}
          选择你的平台查看。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page
