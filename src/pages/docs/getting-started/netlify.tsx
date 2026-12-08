import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Netlify"
      path={path}
      lead="Netlify 提供静态站点托管与 serverless 后端服务，借助 Edge Functions，你可以用 Hono 让网页动起来。"
      {...nav}
    >
      <P>
        Netlify 提供静态站点托管与 serverless 后端服务。
        <a href="https://docs.netlify.com/edge-functions/overview/">Edge Functions</a>{' '}
        让我们能够让网页动态化。
      </P>
      <P>
        Edge Functions 支持使用 Deno 和 TypeScript 编写，并可通过
        <a href="https://docs.netlify.com/cli/get-started/">Netlify CLI</a>{' '}
        轻松部署。借助 Hono，你可以为 Netlify Edge Functions 创建应用。
      </P>

      <H2>1. 初始化</H2>
      <P>
        Netlify 的启动模板已经就绪。使用 create-hono 命令来创建你的项目，本示例请选择{' '}
        <code>netlify</code> 模板。
      </P>
      <Code lang="sh" file="npm" code={`npm create hono@latest my-app`} />
      <Code lang="sh" file="yarn" code={`yarn create hono my-app`} />
      <Code lang="sh" file="pnpm" code={`pnpm create hono my-app`} />
      <Code lang="sh" file="bun" code={`bun create hono@latest my-app`} />
      <Code lang="sh" file="deno" code={`deno init --npm hono my-app`} />
      <P>进入 <code>my-app</code>。</P>

      <H2>2. Hello World</H2>
      <P>编辑 <code>netlify/edge-functions/index.ts</code>：</P>
      <Code
        lang="ts"
        code={`import { Hono } from 'jsr:@hono/hono'
import { handle } from 'jsr:@hono/hono/netlify'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

export default handle(app)`}
      />

      <H2>3. 运行</H2>
      <P>
        使用 Netlify CLI 运行开发服务器。然后，在浏览器中访问{' '}
        <code>http://localhost:8888</code>。
      </P>
      <Code lang="sh" code={`netlify dev`} />

      <H2>4. 部署</H2>
      <P>你可以使用 <code>netlify deploy</code> 命令进行部署。</P>
      <Code lang="sh" code={`netlify deploy --prod`} />

      <H2>Context</H2>
      <P>你可以通过 <code>c.env</code> 访问 Netlify 的 <code>Context</code>：</P>
      <Code
        lang="ts"
        code={`import { Hono } from 'jsr:@hono/hono'
import { handle } from 'jsr:@hono/hono/netlify'

// Import the type definition
import type { Context } from 'https://edge.netlify.com/'

export type Env = {
  Bindings: {
    context: Context
  }
}

const app = new Hono<Env>()

app.get('/country', (c) =>
  c.json({
    'You are in': c.env.context.geo.country?.name,
  })
)

export default handle(app)`}
      />
    </DocPage>
  )
}

export default Page
