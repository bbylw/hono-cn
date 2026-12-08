import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="基准测试"
      path={path}
      lead="Hono 是目前 Cloudflare Workers 上最快的 Web 框架之一。快，而且不仅仅只是快。"
      {...nav}
    >
      <P>
        Hono 内置的 <strong>RegExpRouter</strong> 是 JavaScript 世界中匹配速度最快的路由器。
        以下是与其他 Cloudflare Workers 框架路由器的基准对比结果（单位：ops/sec，越高越好）：
      </P>

      <Code
        lang="console"
        file="benchmark"
        code={`Hono x 402,820 ops/sec ±4.78% (80 runs sampled)
itty-router x 212,598 ops/sec ±3.11% (87 runs sampled)
sunder x 297,036 ops/sec ±4.76% (77 runs sampled)
worktop x 197,345 ops/sec ±2.40% (88 runs sampled)
Fastest is Hono
✨  Done in 28.06s.`}
      />

      <H2>为什么这么快</H2>
      <P>
        大多数路由器针对每条路由进行线性遍历匹配，路由越多，性能越差。
        而 Hono 的 <strong>RegExpRouter</strong> 将全部路由编译为一个大型正则表达式，
        只需<strong>一次匹配</strong>即可完成路由分发。
      </P>
      <P>
        并且 Hono 的 <strong>SmartRouter</strong> 会在应用启动时根据实际路由情况，
        自动挑选最快的路由器（通常是 RegExpRouter 或 TrieRouter）。
      </P>

      <Callout type="tip" icon="📊">
        <P>
          各路由器的注册与匹配性能各有侧重：追求匹配速度用 <code>RegExpRouter</code>，
          追求注册速度用 <code>LinearRouter</code>，追求体积用 <code>PatternRouter</code>。
          详见 <a href="/docs/concepts/routers">路由器</a> 页面。
        </P>
      </Callout>

      <H2>轻量级的体积</H2>
      <P>
        使用 <code>hono/tiny</code> 预设，Hono 打包后体积<strong>小于 14kB</strong>。
        有非常多的中间件与适配器，但它们只在你真正使用时才会被打包进去。
        作为对比，Express 的体积约为 572kB。
      </P>
      <Code
        lang="console"
        file="deploy"
        code={`$ npx wrangler dev --minify ./src/index.ts
 ⛅️ wrangler 2.20.0
--------------------
⬣ Listening at http://0.0.0.0:8787
- http://127.0.0.1:8787
- http://192.168.128.165:8787
Total Upload: 11.47 KiB / gzip: 4.34 KiB`}
      />

      <P>
        完整的、可复现的基准测试源码与结果，请参阅 Hono 官方仓库中的{' '}
        <a href="https://github.com/honojs/hono/blob/main/benchmarks">benchmarks 目录</a>。
      </P>
    </DocPage>
  )
}

export default Page
