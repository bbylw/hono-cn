import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Vercel"
      path={path}
      lead="Vercel 是 AI 云，Hono 可以零配置部署到 Vercel。"
      {...nav}
    >
      <P>
        Vercel 是 AI 云，提供开发者工具与云基础设施，帮助你构建、扩展并保护更快、更个性化的
        Web。
      </P>
      <P>Hono 可以零配置部署到 Vercel。</P>

      <H2>1. 初始化</H2>
      <P>
        Vercel 的启动模板已经就绪。使用 create-hono 命令来创建你的项目，本示例请选择{' '}
        <code>vercel</code> 模板。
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
      <P>
        下一步我们将使用 Vercel CLI 在本地运行应用。如果你还没有安装，请按照
        <a href="https://vercel.com/docs/cli">Vercel CLI 文档</a>进行全局安装。
      </P>

      <H2>2. Hello World</H2>
      <P>
        在项目的 <code>index.ts</code> 或 <code>src/index.ts</code> 中，将 Hono
        应用作为默认导出。
      </P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'

const app = new Hono()

const welcomeStrings = [
  'Hello Hono!',
  'To learn more about Hono on Vercel, visit https://vercel.com/docs/frameworks/backend/hono',
]

app.get('/', (c) => {
  return c.text(welcomeStrings.join('\\n\\n'))
})

export default app`}
      />
      <P>如果你是从 <code>vercel</code> 模板开始的，这些已经为你配置好了。</P>

      <H2>3. 运行</H2>
      <P>在本地运行开发服务器：</P>
      <Code lang="sh" code={`vercel dev`} />
      <P>访问 <code>localhost:3000</code> 会得到一段文本响应。</P>

      <H2>4. 部署</H2>
      <P>使用 <code>vc deploy</code> 部署到 Vercel。</P>
      <Code lang="sh" code={`vercel deploy`} />

      <H2>延伸阅读</H2>
      <P>
        <a href="https://vercel.com/docs/frameworks/backend/hono">
          在 Vercel 文档中了解更多关于 Hono 的内容
        </a>
        。
      </P>
    </DocPage>
  )
}

export default Page
