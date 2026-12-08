import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Next.js"
      path={path}
      lead="在使用 Node.js 运行时时，你可以让 Hono 运行在 Next.js 上。"
      {...nav}
    >
      <P>Next.js 是一个灵活的 React 框架，为你提供构建快速 Web 应用的积木。</P>
      <P>
        在使用 Node.js 运行时时，你可以让 Hono 运行在 Next.js 上。在 Vercel 上，借助 Vercel
        Functions，把 Hono 与 Next.js 一起部署非常简单。
      </P>

      <H2>1. 初始化</H2>
      <P>
        Next.js 的启动模板已经就绪。使用 create-hono 命令来创建你的项目，本示例请选择{' '}
        <code>nextjs</code> 模板。
      </P>
      <Code lang="sh" file="npm" code={`npm create hono@latest my-app`} />
      <Code lang="sh" file="yarn" code={`yarn create hono my-app`} />
      <Code lang="sh" file="pnpm" code={`pnpm create hono my-app`} />
      <Code lang="sh" file="bun" code={`bun create hono@latest my-app`} />
      <Code lang="sh" file="deno" code={`deno init --npm hono my-app`} />
      <P>进入 <code>my-app</code> 并安装依赖。</P>
      <Code lang="sh" file="npm" code={`cd my-app
npm i`} />
      <Code lang="sh" file="yarn" code={`cd my-app
yarn`} />
      <Code lang="sh" file="pnpm" code={`cd my-app
pnpm i`} />
      <Code lang="sh" file="bun" code={`cd my-app
bun i`} />

      <H2>2. Hello World</H2>
      <P>
        如果你使用 App Router，请编辑 <code>app/api/[[...route]]/route.ts</code>
        。如需更多选项，请参阅
        <a href="https://nextjs.org/docs/app/building-your-application/routing/route-handlers#supported-http-methods">
          Supported HTTP Methods
        </a>{' '}
        一节。
      </P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import { handle } from 'hono/vercel'

const app = new Hono().basePath('/api')

app.get('/hello', (c) => {
  return c.json({
    message: 'Hello Next.js!',
  })
})

export const GET = handle(app)
export const POST = handle(app)`}
      />

      <H2>3. 运行</H2>
      <P>
        在本地运行开发服务器。然后，在浏览器中访问 <code>http://localhost:3000</code>。
      </P>
      <Code lang="sh" file="npm" code={`npm run dev`} />
      <Code lang="sh" file="yarn" code={`yarn dev`} />
      <Code lang="sh" file="pnpm" code={`pnpm dev`} />
      <Code lang="sh" file="bun" code={`bun run dev`} />
      <P>
        目前 <code>/api/hello</code> 只会返回 JSON，但如果你构建 React UI，就可以用 Hono
        打造全栈应用。
      </P>

      <H2>4. 部署</H2>
      <P>如果你已有 Vercel 账号，可以通过关联 Git 仓库进行部署。</P>

      <H2>Pages Router</H2>
      <P>如果你使用 Pages Router，需要先安装 Node.js 适配器。</P>
      <Code lang="sh" file="npm" code={`npm i @hono/node-server`} />
      <Code lang="sh" file="yarn" code={`yarn add @hono/node-server`} />
      <Code lang="sh" file="pnpm" code={`pnpm add @hono/node-server`} />
      <Code lang="sh" file="bun" code={`bun add @hono/node-server`} />
      <P>
        然后，你可以在 <code>pages/api/[[...route]].ts</code> 中使用从{' '}
        <code>@hono/node-server</code> 导入的 <code>getRequestListener</code> 函数。
      </P>
      <Code
        lang="ts"
        code={`import { getRequestListener } from '@hono/node-server'
import { Hono } from 'hono'
import type { PageConfig } from 'next'

export const config: PageConfig = {
  api: {
    bodyParser: false,
  },
}

const app = new Hono().basePath('/api')

app.get('/hello', (c) => {
  return c.json({
    message: 'Hello Next.js!',
  })
})

export default getRequestListener(app.fetch)`}
      />
      <P>
        为了让它在 Pages Router 下正常工作，请务必通过在项目控制台或 <code>.env</code>{' '}
        文件中设置环境变量来禁用 Vercel 的 Node.js helpers。
      </P>
      <Code lang="text" code={`NODEJS_HELPERS=0`} />
    </DocPage>
  )
}

export default Page
