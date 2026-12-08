import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Fastly Compute"
      path={path}
      lead="Fastly Compute 是先进的边缘计算系统，Hono 同样可以运行在 Fastly Compute 上。"
      {...nav}
    >
      <P>
        <a href="https://www.fastly.com/products/edge-compute">Fastly Compute</a>{' '}
        是一个先进的边缘计算系统，可以在 Fastly 的全球边缘网络上、用你最喜欢的语言运行你的代码。Hono
        同样可以运行在 Fastly Compute 上。
      </P>
      <P>
        你可以使用{' '}
        <a href="https://www.fastly.com/documentation/reference/tools/cli/">Fastly CLI</a>{' '}
        在本地开发应用，并通过几条命令将其发布上线；作为模板的一部分，Fastly CLI
        会自动安装到本地。
      </P>

      <H2>1. 初始化</H2>
      <P>
        Fastly Compute 的启动模板已经就绪。使用 create-hono 命令来创建你的项目，本示例请选择{' '}
        <code>fastly</code> 模板。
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
      <P>编辑 <code>src/index.ts</code>：</P>
      <Code
        lang="ts"
        code={`// src/index.ts
import { Hono } from 'hono'
import { fire } from '@fastly/hono-fastly-compute'

const app = new Hono()

app.get('/', (c) => c.text('Hello Fastly!'))

fire(app)`}
      />
      <Callout type="info">
        <P>
          当你在应用的顶层使用来自 <code>@fastly/hono-fastly-compute</code> 的{' '}
          <code>fire</code>（或 <code>buildFire()</code>）时，适合使用来自{' '}
          <code>'hono'</code> 的 <code>Hono</code> 而不是{' '}
          <code>'hono/quick'</code>，因为 <code>fire</code>{' '}
          会使其路由在应用初始化阶段构建内部数据。
        </P>
      </Callout>

      <H2>3. 运行</H2>
      <P>
        在本地运行开发服务器。然后，在浏览器中访问 <code>http://localhost:7676</code>。
      </P>
      <Code lang="sh" file="npm" code={`npm run start`} />
      <Code lang="sh" file="yarn" code={`yarn start`} />
      <Code lang="sh" file="pnpm" code={`pnpm run start`} />
      <Code lang="sh" file="bun" code={`bun run start`} />

      <H2>4. 部署</H2>
      <P>
        要构建应用并部署到你的 Fastly 账号，输入下面的命令。首次部署应用时，系统会提示你在账号中创建一个新服务。
      </P>
      <P>如果你还没有账号，必须先<a href="https://www.fastly.com/signup/">创建一个 Fastly 账号</a>。</P>
      <Code lang="sh" file="npm" code={`npm run deploy`} />
      <Code lang="sh" file="yarn" code={`yarn deploy`} />
      <Code lang="sh" file="pnpm" code={`pnpm run deploy`} />
      <Code lang="sh" file="bun" code={`bun run deploy`} />

      <H2>Bindings</H2>
      <P>
        在 Fastly Compute 中，你可以绑定 Fastly 平台资源，例如 KV Stores、Config
        Stores、Secret Stores、Backends、Access Control Lists、Named Log Streams 以及环境变量。你可以通过{' '}
        <code>c.env</code> 访问它们，并且它们会拥有各自的 SDK 类型。
      </P>
      <P>
        要使用这些 bindings，请从 <code>@fastly/hono-fastly-compute</code> 导入{' '}
        <code>buildFire</code> 而不是 <code>fire</code>。定义你的
        <a href="https://github.com/fastly/compute-js-context?tab=readme-ov-file#typed-bindings-with-buildcontextproxy">bindings</a>
        ，并把它们传给
        <a href="https://github.com/fastly/hono-fastly-compute?tab=readme-ov-file#basic-example">
          <code>buildFire()</code>
        </a>{' '}
        以获得 <code>fire</code>。然后在构建 <code>Hono</code> 时，使用{' '}
        <code>fire.Bindings</code> 来定义你的 <code>Env</code> 类型。
      </P>
      <Code
        lang="ts"
        code={`// src/index.ts
import { buildFire } from '@fastly/hono-fastly-compute'

const fire = buildFire({
  siteData: 'KVStore:site-data', // I have a KV Store named "site-data"
})

const app = new Hono<{ Bindings: typeof fire.Bindings }>()

app.put('/upload/:key', async (c, next) => {
  // e.g., Access the KV Store
  const key = c.req.param('key')
  await c.env.siteData.put(key, c.req.body)
  return c.text(\`Put \${key} successfully!\`)
})

fire(app)`}
      />
    </DocPage>
  )
}

export default Page
