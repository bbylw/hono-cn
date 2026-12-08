import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code, Table, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="迁移到 v5"
      path={path}
      lead="Hono v5 保持核心小巧，并把其他部分移到核心周围。本页列出 v4 到 v5 的破坏性变更，以及如何更新代码。"
      {...nav}
    >
      <P>
        Hono v5 保持核心小巧，并把其他部分移到核心周围。本页列出 v4 到 v5 的破坏性变更，以及如何更新代码。
      </P>

      <H2>仅支持 ESM</H2>
      <P>
        <code>hono</code> 现在只以 ESM 发布，CommonJS 构建已被移除。
      </P>
      <P>
        在 Node.js 上需要 22.12 或更高版本。<code>require('hono')</code>{' '}
        在那里仍然可用，因为 Node.js 22.12 可以 <code>require()</code> ES 模块。
      </P>
      <P>
        使用 TypeScript 时，请把 <code>moduleResolution</code> 设为 <code>bundler</code>、
        <code>node16</code> 或 <code>nodenext</code>。<code>moduleResolution: "node"</code>（
        <code>node10</code>）无法解析 <code>hono/cookie</code> 这样的子路径。
      </P>
      <Code
        lang="diff"
        code={` {
   "compilerOptions": {
-    "moduleResolution": "node"
+    "module": "esnext",
+    "moduleResolution": "bundler"
   }
 }`}
      />
      <P>
        如果你的 TypeScript 文件会编译为 CommonJS，请使用 <code>"module": "nodenext"</code>。
        <code>"module": "node16"</code> 会为 <code>import {'{ Hono }'} from 'hono'</code> 报 TS1479 错误。
      </P>

      <H2>运行时适配器成为独立的包</H2>
      <P>
        <code>hono/&lt;runtime&gt;</code> 下的运行时适配器不再随 <code>hono</code>{' '}
        一起打包。请安装对应的包，并从该包导入。
      </P>
      <Table
        head={['之前', '之后']}
        rows={[
          [<code>hono/aws-lambda</code>, <code>@hono/aws-lambda</code>],
          [<code>hono/bun</code>, <code>@hono/bun</code>],
          [<code>hono/cloudflare-workers</code>, <code>@hono/cloudflare-workers</code>],
          [<code>hono/deno</code>, <code>@hono/deno</code>],
          [<code>hono/lambda-edge</code>, <code>@hono/lambda-edge</code>],
          [<code>hono/netlify</code>, <code>@hono/netlify</code>],
          [<code>hono/service-worker</code>, <code>@hono/service-worker</code>],
          [<code>hono/vercel</code>, <code>@hono/vercel</code>],
        ]}
      />
      <Code
        lang="ts"
        code={`// 之前
import { serveStatic } from 'hono/bun'

// 之后
import { serveStatic } from '@hono/bun'`}
      />
      <P>
        <code>hono/cloudflare-pages</code> 已被移除，且没有替代品。Cloudflare 推荐使用带静态资源的
        Workers，因此请在 Workers 上使用 <code>hono</code>。
      </P>
      <P>
        <code>hono/adapter</code>（<code>env()</code> 与 <code>getRuntimeKey()</code>）仍保留在{' '}
        <code>hono</code> 中。
      </P>

      <H2>非 Error 抛出值进入 onError</H2>
      <P>
        处理器或中间件抛出的非 Error 值（例如字符串或普通对象）现在会被包装为 <code>Error</code> 后进入{' '}
        <code>onError</code>（默认 500）。原始值可通过 <code>err.cause</code>{' '}
        获取；抛出的字符串还会作为 <code>err.message</code>。它不再从{' '}
        <code>app.fetch()</code> 向外传播。
      </P>

      <H2>getColorEnabledAsync() 被移除</H2>
      <P>
        <code>hono/utils/color</code> 中的 <code>getColorEnabledAsync()</code> 已被移除。请使用{' '}
        <code>getColorEnabled()</code>，并在 Cloudflare Workers 上传入 bindings。
        <code>logger()</code> 中间件会自动处理这一点，因此无需改动。
      </P>
      <Code
        lang="ts"
        code={`// 之前
const enabled = await getColorEnabledAsync()

// 之后
const enabled = getColorEnabled(c.env)`}
      />

      <H2>c.req.query() 可能返回 undefined 值</H2>
      <P>
        不带 key 调用 <code>c.req.query()</code> 与 <code>c.req.queries()</code> 现在返回{' '}
        <code>Record&lt;string, string | undefined&gt;</code> 与{' '}
        <code>Record&lt;string, string[] | undefined&gt;</code>，因为 key 可能不存在。
      </P>
      <Code
        lang="ts"
        code={`// 之前
const { name } = c.req.query() // string

// 之后
const { name } = c.req.query() // string | undefined`}
      />

      <H2>c.req.json() 返回 unknown</H2>
      <P>
        <code>c.req.json()</code> 返回 <code>Promise&lt;unknown&gt;</code>，而不是{' '}
        <code>Promise&lt;any&gt;</code>。请显式传入类型，或配合验证器使用{' '}
        <code>c.req.valid()</code>。
      </P>
      <Code
        lang="ts"
        code={`// 之前
const body = await c.req.json() // any

// 之后
const body = await c.req.json<{ name: string }>()`}
      />

      <H2>请求体作为单一来源缓存</H2>
      <P>
        <code>HonoRequest</code> 只保留一个请求体来源（文本或字节），并据此构建其他形式。它不再把一个缓存值转换为另一个。
      </P>
      <List
        items={[
          <span><code>c.req.json()</code> 每次都会返回同一个对象。</span>,
          <span>当字节由文本重建且长度发生变化（例如带 BOM）时，<code>cloneRawRequest()</code> 会移除 <code>Content-Length</code> 头。运行时随后会重新设置它。</span>,
        ]}
      />

      <H2>c.json() 对不可 JSON 序列化的值抛出错误</H2>
      <P>
        <code>c.json(undefined)</code> 过去会返回空响应体，现在会像 <code>Response.json()</code>{' '}
        一样抛出 <code>TypeError</code>。函数或 symbol 同样如此。
      </P>

      <H2>所有路由器中的通配符匹配一致</H2>
      <P>
        段末尾的 <code>*</code> 在所有路由器中都是通配符，并且可以匹配空内容。段中间的{' '}
        <code>*</code>（例如 <code>/x*y</code>）不是通配符。只由 <code>*</code> 组成的段匹配一个非空段。
      </P>
      <Table
        head={['路由', '路径', 'v5']}
        rows={[
          [<code>/x*/y</code>, <code>/x/y</code>, '匹配'],
          [<code>/x*/y</code>, <code>/xz/y</code>, '匹配'],
          [<code>/x*/y</code>, <code>/x/z/y</code>, '不匹配'],
          [<code>/x*y</code>, <code>/xay</code>, '不匹配'],
          [<code>/wild/*/card</code>, <code>/wild//card</code>, '不匹配'],
        ]}
      />
      <P>
        TrieRouter 与 PatternRouter 之前不会把 <code>/x*/y</code> 匹配到 <code>/xz/y</code>。
        在 RegExpRouter 中，<code>/x*/y</code> 与 <code>/x/*</code> 不能一起注册，会抛出{' '}
        <code>UnsupportedPathError</code>，因此 SmartRouter 会回退到 TrieRouter。
      </P>
      <P>
        通配符之后紧跟可选参数（例如 <code>/files/*/:name?</code>）不再受支持。它过去会注册为{' '}
        <code>/files/*</code> 与 <code>/files/*/:name</code>，其中第一条路由会匹配任意深度。
      </P>

      <H2>签名 Cookie 在签名中包含 Cookie 名称</H2>
      <P>
        <code>setSignedCookie()</code>、<code>getSignedCookie()</code>、<code>serializeSigned()</code>{' '}
        与 <code>parseSigned()</code> 现在会把 Cookie 名称与值一起签名。为某个 Cookie
        名称签名的值不再能在另一个名称下通过验证。v4 签发的签名 Cookie 在 v5 中会验证失败，因此用户会被视为没有该
        Cookie，应用应重新设置它。你可以继续使用相同的 secret。
      </P>

      <H2>JSX 属性接受信号</H2>
      <P>
        内置元素的属性现在接受{' '}
        <a href="/docs/guides/jsx-signal">
          <code>hono/jsx/signal</code>
        </a>{' '}
        的信号。因此 <code>JSX.IntrinsicElements</code>{' '}
        中属性的类型现在是 <code>T | SignalLike&lt;T&gt;</code>。如果你从以{' '}
        <code>JSX.IntrinsicElements</code> 标注的 props 中读取属性，请先进行类型收窄。
      </P>
      <Code
        lang="diff"
        code={` const Link = (props: JSX.IntrinsicElements['a']) => {
-  const isExternal = props.href?.startsWith('http')
+  const isExternal = typeof props.href === 'string' && props.href.startsWith('http')
   return <a {...props} rel={isExternal ? 'noopener' : undefined} />
 }`}
      />

      <H2>移除已废弃的功能</H2>

      <H3>app.mount()</H3>
      <P>
        请改用{' '}
        <a href="/docs/middleware/builtin/mount">Mount 中间件</a>。
      </P>
      <Code
        lang="ts"
        code={`import { mount } from 'hono/mount'

// 之前
app.mount('/itty-router', ittyRouter.handle)

// 之后
app.all('/itty-router/*', mount(ittyRouter.handle))`}
      />

      <H3>app.fire()</H3>
      <P>
        请改用 <code>@hono/service-worker</code> 中的 <code>fire()</code>。
      </P>
      <Code
        lang="ts"
        code={`import { fire } from '@hono/service-worker'

// 之前
app.fire()

// 之后
fire(app)`}
      />

      <H3>c.req.matchedRoutes 与 c.req.routePath</H3>
      <P>
        请改用 <code>hono/route</code> 中的 <code>matchedRoutes()</code> 与{' '}
        <code>routePath()</code>。
      </P>
      <Code
        lang="ts"
        code={`import { routePath } from 'hono/route'

// 之前
app.get('/posts/:id', (c) => c.text(c.req.routePath))

// 之后
app.get('/posts/:id', (c) => c.text(routePath(c)))`}
      />

      <H3>SSG hook 选项</H3>
      <P>
        <code>toSSG()</code> 的 <code>beforeRequestHook</code>、<code>afterResponseHook</code> 与{' '}
        <code>afterGenerateHook</code> 选项已被移除。请改为通过 <code>plugins</code>{' '}
        以插件形式传入。跳过非 200 响应的 <code>defaultPlugin()</code> 只会在省略{' '}
        <code>plugins</code> 时应用，因此如果需要，请显式添加它。
      </P>
      <Code
        lang="ts"
        code={`import { defaultPlugin, toSSG } from 'hono/ssg'

// 之前
toSSG(app, fs, { beforeRequestHook })

// 之后
toSSG(app, fs, { plugins: [{ beforeRequestHook }, defaultPlugin()] })`}
      />

      <H3>其他</H3>
      <List
        items={[
          <span>Bearer Auth 中间件：<code>noAuthenticationHeaderMessage</code>、<code>invalidAuthenticationHeaderMessage</code> 与 <code>invalidTokenMessage</code> 已被移除。请改用 <code>noAuthenticationHeader.message</code>、<code>invalidAuthenticationHeader.message</code> 与 <code>invalidToken.message</code>。</span>,
          <span>Serve Static 中间件：<code>pathResolve</code> 选项已被移除，它不再被使用。</span>,
          <span>SSG 帮助器：<code>SSG_DISABLED_RESPONSE</code> 已被移除。请改用 <code>X_HONO_DISABLE_SSG_HEADER_KEY</code>。</span>,
          <span><code>hono/utils/buffer</code> 中的 <code>timingSafeEqual()</code> 只接受字符串。Basic Auth 与 Bearer Auth 中间件的 <code>hashFunction</code> 选项也相应改为 <code>(input: string) =&gt; string | null | Promise&lt;string | null&gt;</code>。</span>,
          <span><code>hono/utils/url</code> 中的 <code>getQueryStrings()</code> 已被移除。请改用 <code>URL</code> API。</span>,
          <span><code>hono/utils/http-status</code> 中的 <code>UnOfficalStatusCode</code> 已被移除。请改用 <code>UnofficialStatusCode</code>。</span>,
          <span><code>checkOptionalParameter()</code> 不再从 <code>hono/utils/url</code> 导出，它是路由器的内部帮助器。</span>,
        ]}
      />
    </DocPage>
  )
}

export default Page
