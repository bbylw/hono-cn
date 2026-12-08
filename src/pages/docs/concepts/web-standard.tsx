import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Web 标准"
      path={path}
      lead="Hono 只使用 Fetch 等 Web 标准，因此可以运行在几乎所有 JavaScript 运行时之上。"
      {...nav}
    >
      <P>
        Hono 仅使用 <strong>Web 标准</strong>（如 Fetch）。这些标准最初用于 <code>fetch</code> 函数，
        由处理 HTTP 请求与响应的基础对象组成。除了 <code>Request</code> 和 <code>Response</code>，
        还有 <code>URL</code>、<code>URLSearchParams</code>、<code>Headers</code> 等。
      </P>

      <H2>基于标准构建</H2>
      <P>
        Cloudflare Workers、Deno、Bun 也都构建于 Web 标准之上。
        例如，一个返回「Hello World」的服务器可以写成这样，
        它既能运行在 Cloudflare Workers 上，也能运行在 Bun 上：
      </P>
      <Code
        lang="ts"
        code={`export default {
  async fetch() {
    return new Response('Hello World')
  },
}`}
      />

      <H2>支持多种运行时</H2>
      <P>Hono 只使用 Web 标准，意味着它可以在任何支持这些标准的运行时上运行。此外，我们还有 Node.js 适配器。</P>
      <List
        items={[
          'Cloudflare Workers（workerd）',
          'Deno',
          'Bun',
          'Fastly Compute',
          'AWS Lambda',
          'Node.js',
          'Vercel（edge-light）',
          'WebAssembly（通过 WASI 的 wasi:http）',
        ]}
      />
      <P>它同样可以运行在 Netlify 以及其他平台上。同一份代码在所有平台上都能运行。</P>

      <H2>Web 互操作性</H2>
      <P>
        Cloudflare Workers、Deno、Shopify 等公司发起成立了{' '}
        <a href="https://wintercg.org">WinterCG</a>，讨论利用 Web 标准实现「Web 互操作性」的可能性。
        Hono 将紧随其后，致力于成为「<strong>Web 标准的标准</strong>」。
      </P>

      <Callout type="info">
        <P>
          想了解如何在不同运行时上部署 Hono？请查看{' '}
          <a href="/docs/getting-started/runtimes">运行时部署指南</a>。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page
