import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="常见问题"
      path={path}
      lead="关于 Hono 的常见问题与解答。"
      {...nav}
    >
      <H2>Hono 支持哪些运行时？</H2>
      <P>
        Hono 基于 Web 标准构建，支持 Cloudflare Workers、Cloudflare Pages、Deno、Bun、Node.js、
        Vercel、Netlify、Fastly Compute、AWS Lambda、Lambda@Edge、Azure Functions、
        Google Cloud Run、Supabase Functions、阿里云函数计算以及 WebAssembly (WASI) 等。
        同一份代码可以在所有平台上运行。
      </P>

      <H2>Hono 和 Express 有什么区别？</H2>
      <P>
        相似之处：两者都是轻量级的 Web 框架，API 风格接近，都拥有中间件生态。
        不同之处：
      </P>
      <List
        items={[
          'Hono 基于 Web 标准，Express 基于 Node.js 特有的 API',
          'Hono 可以在边缘计算平台上运行，Express 主要运行在 Node.js',
          'Hono 拥有多款高速路由器（如 RegExpRouter），性能远优于 Express',
          'Hono 零依赖，打包体积远小于 Express（<14kB vs 572kB）',
          'Hono 拥有 RPC 等类型安全特性',
        ]}
      />

      <H2>可以在 Bun 上使用 Hono 吗？</H2>
      <P>
        当然可以！Hono 与 Bun 是天作之合。Bun 原生支持 TypeScript 与 HMR，
        你可以直接用 <code>bun run src/index.ts</code> 启动应用。
      </P>

      <H2>为什么需要 RPC 功能？</H2>
      <P>
        因为手写客户端 API 类型既繁琐又容易出错。RPC 允许你导出服务端应用的类型（<code>AppType</code>），
        客户端通过 <code>hc</code> 即可获得端到端的类型安全，任何服务端的改动都会在编译期被发现。
      </P>

      <H2>如何处理错误？</H2>
      <P>使用 <code>app.onError()</code> 全局捕获未处理的异常，并使用 <code>HTTPException</code> 抛出带状态码的错误：</P>
      <Code
        lang="ts"
        code={`app.onError((err, c) => {
  console.error(\`\${err}\`)
  return c.text('自定义错误信息', 500)
})`}
      />

      <H2>hono/tiny 和 hono/quick 是什么？</H2>
      <P>
        <code>hono/tiny</code> 使用体积最小的 PatternRouter，适合资源受限的环境；
        <code>hono/quick</code> 使用注册最快的 LinearRouter，适合一次性初始化的边缘环境。
        如果需要全部路由特性，请使用完整的 <code>hono</code> 主包。
      </P>

      <H2>如何贡献？</H2>
      <P>
        欢迎贡献！可以提交 Issue 报告 Bug 或建议新功能、提交 Pull Request 修复 Bug 或错别字、
        创建第三方中间件，或者在博客、X 等平台分享你的想法。更多详情见{' '}
        <a href="https://github.com/honojs/hono/blob/main/docs/CONTRIBUTING.md">CONTRIBUTING.md</a>。
      </P>

      <H2>如何联系 Hono 团队？</H2>
      <List
        items={[
          <><a href="https://discord.gg/KMh2eNSdxV">Discord 频道</a> —— 最活跃的社区</>,
          <><a href="https://x.com/honojs">X（原 Twitter）</a> —— 官方动态</>,
          <><a href="https://github.com/orgs/honojs/discussions">GitHub Discussions</a> —— 讨论与问答</>,
        ]}
      />

      <Callout type="info">
        <P>
          更多常见问题，请查阅官方英文文档的{' '}
          <a href="https://hono.dev/docs/guides/faq">FAQs</a> 页面。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page