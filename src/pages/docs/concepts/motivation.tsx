import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, List, H2 } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="理念与动机"
      path={path}
      lead="Hono 的诞生源于一个朴素的想法：在 Cloudflare Workers 上构建 Web 应用。"
      {...nav}
    >
      <P>
        在这一节中，我们聊聊 Hono 的概念，或者说它的「哲学」。
      </P>

      <H2>动机</H2>
      <P>
        起初，作者只是在 Cloudflare Workers 上构建 Web 应用，但当时没有一个能在
        Cloudflare Workers 上良好运行的框架。于是，他开始构建 Hono。
      </P>
      <P>
        他当时认为，这是学习如何使用 Trie 树构建路由器的好机会。后来，一位朋友带来了
        一款极致快速的「RegExpRouter」路由器；还有一位朋友编写了 Basic 认证中间件。
      </P>
      <P>
        由于只使用 Web 标准 API，Hono 可以运行在 Deno 和 Bun 上。当有人问「Bun
        上有没有 Express？」时，我们可以回答：「没有，但有 Hono」（尽管现在 Express
        也可以在 Bun 上运行了）。
      </P>
      <P>
        我们还有一群朋友，他们贡献了 GraphQL 服务器、Firebase 认证、Sentry
        中间件。此外，我们还有 Node.js 适配器。一个生态就这样悄然兴起。
      </P>
      <P>
        换句话说，Hono <strong>极其快速</strong>，让很多事情成为可能，并且<strong>可以在任何地方运行</strong>。
        我们可以畅想，Hono 有朝一日能成为「Web 标准的标准」。
      </P>

      <Callout type="tip" icon="🔥">
        <P>
          Hono 在日语中意为「火焰」。它小巧、简单、极致快速，构建于 Web 标准之上。
        </P>
      </Callout>

      <H2>Hono 代表什么</H2>
      <List
        items={[
          <P><strong>极致快速</strong> —— RegExpRouter 是 JavaScript 世界中最快的路由器之一，不使用线性循环。</P>,
          <P><strong>轻量级</strong> —— 使用 <code>hono/tiny</code> 预设，打包体积小于 14kB，零依赖。</P>,
          <P><strong>多运行时</strong> —— 同一份代码可运行在 Cloudflare Workers、Deno、Bun、Node.js 等平台。</P>,
          <P><strong>开箱即用</strong> —— 内置中间件、自定义中间件与第三方中间件，功能齐全。</P>,
          <P><strong>愉悦的开发体验</strong> —— 超级简洁的 API，一流的 TypeScript 支持。</P>,
        ]}
      />

      <Callout type="info">
        <P>想了解 Hono 具体的性能表现？请看 <a href="/docs/concepts/benchmarks">基准测试</a> 页面。</P>
      </Callout>
    </DocPage>
  )
}

export default Page
