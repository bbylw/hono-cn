import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code, Table } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="路由器"
      path={path}
      lead="路由器是 Hono 最重要的特性之一。Hono 内置了五款路由器，各有所长。"
      {...nav}
    >
      <H2>RegExpRouter</H2>
      <P>
        <strong>RegExpRouter</strong> 是 JavaScript 世界中最快的路由器。
      </P>
      <P>
        虽然它叫「RegExp」，但它并不是像 Express 那样使用{' '}
        <code>path-to-regexp</code> 的实现。那种实现使用的是线性循环，因此会针对所有路由进行正则匹配，
        随着路由数量增加，性能会不断下降。
      </P>
      <P>
        Hono 的 RegExpRouter 把路由模式编译成<strong>「一个大型正则表达式」</strong>，
        只需一次匹配即可得到结果。在大多数情况下，它比基于树形算法（如 radix-tree）的方案更快。
      </P>
      <P>
        不过，RegExpRouter 并不支持所有路由模式，因此通常会与下面其他支持全部模式的路由器组合使用。
      </P>

      <H2>TrieRouter</H2>
      <P>
        <strong>TrieRouter</strong> 是使用 Trie 树算法的路由器。与 RegExpRouter 一样，它不使用线性循环。
      </P>
      <P>
        它没有 RegExpRouter 快，但远快于 Express 的路由器，并且<strong>支持所有路由模式</strong>。
      </P>

      <H2>SmartRouter</H2>
      <P>
        <strong>SmartRouter</strong> 适合在同时使用多款路由器时使用。它会根据已注册的路由来推断并选择最佳路由器。
      </P>
      <P>Hono 默认使用 SmartRouter、RegExpRouter 与 TrieRouter 的组合：</P>
      <Code
        lang="ts"
        file="index.ts"
        code={`// 位于 Hono 的核心中
readonly defaultRouter: Router = new SmartRouter({
  routers: [new RegExpRouter(), new TrieRouter()],
})`}
      />
      <P>
        当应用启动时，SmartRouter 会根据路由情况检测出最快的路由器，并持续使用它。
      </P>

      <H2>LinearRouter</H2>
      <P>
        RegExpRouter 很快，但路由注册阶段会稍慢，因此不适合每次请求都要初始化应用的环境。
      </P>
      <P>
        <strong>LinearRouter</strong> 针对「一次性」场景做了优化：由于采用线性方式添加路由而无需编译字符串，
        其路由注册速度显著快于 RegExpRouter。
      </P>
      <P>以下是包含路由注册阶段的基准测试结果之一：</P>
      <Code
        lang="console"
        file="benchmark"
        code={`• GET /user/lookup/username/hey
----------------------------------------------------- -----------------------------
LinearRouter     1.82 µs/iter      (1.7 µs … 2.04 µs)   1.84 µs   2.04 µs   2.04 µs
MedleyRouter     4.44 µs/iter     (4.34 µs … 4.54 µs)   4.48 µs   4.54 µs   4.54 µs
FindMyWay       60.36 µs/iter      (45.5 µs … 1.9 ms)  59.88 µs  78.13 µs  82.92 µs
KoaTreeRouter    3.81 µs/iter     (3.73 µs … 3.87 µs)   3.84 µs   3.87 µs   3.87 µs
TrekRouter       5.84 µs/iter     (5.75 µs … 6.04 µs)   5.86 µs   6.04 µs   6.04 µs

summary for GET /user/lookup/username/hey
  LinearRouter
   2.1x faster than KoaTreeRouter
   2.45x faster than MedleyRouter
   3.21x faster than TrekRouter
   33.24x faster than FindMyWay`}
      />

      <H2>PatternRouter</H2>
      <P>
        <strong>PatternRouter</strong> 是 Hono 路由器中体积最小的一款。
      </P>
      <P>
        Hono 本身已经很紧凑，但如果需要在资源有限的环境中使用，可以使用 PatternRouter
        把体积压到更小。仅使用 PatternRouter 的应用体积小于 15kB。
      </P>
      <Code
        lang="console"
        file="deploy"
        code={`$ npx wrangler deploy --minify ./src/index.ts
 ⛅️ wrangler 3.20.0
-------------------
Total Upload: 14.68 KiB / gzip: 5.38 KiB`}
      />

      <H2>路由器对比</H2>
      <Table
        head={['路由器', '特点', '适用场景']}
        rows={[
          [<strong>RegExpRouter</strong>, '最快的匹配速度，一次正则匹配', '路由数量多、追求极致性能的应用'],
          [<strong>TrieRouter</strong>, '支持全部路由模式，匹配也很快', '需要复杂路由模式的通用应用'],
          [<strong>SmartRouter</strong>, '自动选择最快的路由器', 'Hono 默认方案，开箱即用'],
          [<strong>LinearRouter</strong>, '路由注册最快', '每次请求都重新初始化的环境'],
          [<strong>PatternRouter</strong>, '体积最小', '资源受限的嵌入式环境'],
        ]}
      />

      <Callout type="info">
        <P>
          想要切换路由器？在构造 <code>new Hono()</code> 时传入 <code>router</code> 选项即可，
          例如 <code>new Hono(&#123; router: new RegExpRouter() &#125;)</code>。详见{' '}
          <a href="/docs/api/hono">App 参考</a>。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page
