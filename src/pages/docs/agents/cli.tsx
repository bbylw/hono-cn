import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, H3, Code, Table, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Hono CLI"
      path={path}
      lead="Hono CLI（hono）是面向 Hono 的命令行工具，为编码智能体而设计。它直接加载你的 Hono 应用，因此智能体无需启动服务器就能检查和测试应用。"
      {...nav}
    >
      <P>
        Hono CLI（<code>hono</code>）是面向 Hono 的命令行工具，为编码智能体而设计。它直接加载你的 Hono
        应用，因此智能体无需启动服务器就能检查和测试应用。命令默认输出 JSON。
        <code>routes</code>、<code>request</code>、<code>benchmark</code> 与 <code>ssg</code>{' '}
        支持 <code>--plain</code>，便于人类阅读输出。
      </P>

      <H2>快速开始</H2>
      <P>在你的 Hono 项目中运行：</P>
      <Code lang="sh" code={`npx @hono/cli agent-init`} />
      <P>
        它会把 <code>@hono/cli</code> 添加到项目中，并把使用方法写入 <code>AGENTS.md</code>。
        此后，你的编码智能体无需启动服务器，就能用 Hono CLI 检查工作。请参阅{' '}
        <a href="#agent-init"><code>agent-init</code></a>。
      </P>
      <P>自己试一试：</P>
      <Code lang="sh" code={`npx hono request /`} />

      <H2>安装</H2>
      <P>
        如果你只需要这条命令，请把它安装到项目中。编码智能体会在 <code>package.json</code> 中找到它。
      </P>
      <Code lang="sh" code={`npm install -D @hono/cli`} />
      <P>或者全局安装：</P>
      <Code lang="sh" code={`npm install -g @hono/cli`} />

      <H2>输出</H2>
      <P>
        命令会把 JSON 输出到 stdout。<code>snapshot</code> 则输出 batch JSONL 行。
      </P>
      <List
        items={[
          '成功：{ "ok": true, "data": ... }，退出码 0',
          '失败：{ "ok": false, "error": { "code", "message", "suggestions", "docs" } }，退出码 1',
        ]}
      />
      <P>
        失败时，<code>error.suggestions</code> 会说明接下来可以尝试什么，
        <code>error.docs</code> 则指向本站的一个页面。日志输出到 stderr。
      </P>
      <P>
        <code>hono --help</code> 以一段面向编码智能体的简短说明开头，
        <code>hono &lt;command&gt; --help</code> 包含每条命令的示例和说明。智能体无需其他内容即可使用 CLI。
      </P>

      <H2>命令</H2>
      <Table
        head={['命令', '作用']}
        rows={[
          [<code>hono routes [file]</code>, '显示 Hono 应用的所有路由'],
          [<code>hono request [path] [file]</code>, '通过 app.request() 向应用发送请求'],
          [<code>hono batch &lt;source&gt; [file]</code>, '通过 app.request() 按 JSONL 运行多个请求'],
          [<code>hono browse &lt;path&gt; [file]</code>, '加载页面、运行其 JavaScript、填写并点击'],
          [<code>hono snapshot [file]</code>, '以 batch JSONL 行输出当前行为'],
          [<code>hono diff</code>, '显示未提交的改动带来的变化'],
          [<code>hono benchmark [file]</code>, '测量 Hono 应用的性能'],
          [<code>hono ssg [file]</code>, '从 Hono 应用生成静态文件'],
          [<code>hono init</code>, '在当前目录中添加一个 Hono 应用'],
          [<code>hono agent-init</code>, '告诉项目中的编码智能体使用 Hono CLI'],
        ]}
      />
      <P>
        <code>file</code> 是应用文件的路径。省略时，会在 <code>src/index.ts</code>、
        <code>src/index.tsx</code>、<code>src/index.js</code> 或 <code>src/index.jsx</code>{' '}
        中查找应用。支持 TypeScript 与 JSX。
      </P>

      <H3>routes</H3>
      <P>
        显示 Hono 应用的所有路由，类似{' '}
        <a href="/docs/helpers/dev#showroutes">
          <code>showRoutes()</code>
        </a>
        。路由从真实的应用实例解析，因此挂载的子应用和 <code>basePath</code> 都会被展开。
      </P>
      <Code
        lang="sh"
        code={`hono routes
hono routes --verbose src/app.ts`}
      />
      <List
        items={[
          <span><code>--verbose</code> - 包含中间件</span>,
          <span><code>--plain</code> - 输出人类可读格式而不是 JSON</span>,
          <span><code>-e, --external &lt;package&gt;</code> - 把某个包标记为 external（可多次使用）</span>,
        ]}
      />
      <Code
        lang="json"
        code={`{
  "ok": true,
  "data": {
    "router": "SmartRouter + RegExpRouter",
    "routes": [
      {
        "method": "GET",
        "path": "/",
        "name": "[handler]",
        "isMiddleware": false
      },
      {
        "method": "POST",
        "path": "/posts",
        "name": "[handler]",
        "isMiddleware": false
      }
    ]
  }
}`}
      />

      <H3>request</H3>
      <P>
        通过 <code>app.request()</code> 向应用发送请求。无需服务器。<code>path</code> 默认为{' '}
        <code>/</code>。
      </P>
      <Code
        lang="sh"
        code={`hono request /
hono request /users/123
hono request /api/users -X POST -d '{"name":"Alice"}'
hono request /todos -X POST -d 'title=milk'
hono request /api/protected -H 'Authorization: Bearer token'
cat payload.json | hono request /api/users -X POST -d @-
hono request /api/users/123 --trace
hono request / --runtime bun`}
      />
      <List
        items={[
          <span><code>-X, --method &lt;method&gt;</code> - HTTP 方法（默认：<code>GET</code>）</span>,
          <span><code>-d, --data &lt;data&gt;</code> - 请求体（<code>@file</code> 读取文件，<code>@-</code> 读取 stdin）。JSON 对象或数组会作为 JSON 发送，其他内容则作为表单发送，除非 <code>-H</code> 设置了 <code>Content-Type</code></span>,
          <span><code>-H, --header &lt;header&gt;</code> - 自定义请求头（可多次使用）</span>,
          <span><code>--trace</code> - 在输出中包含匹配到的路由</span>,
          <span><code>--runtime &lt;runtime&gt;</code> - 在 <code>node</code>（默认）、<code>bun</code>、<code>deno</code>、<code>workerd</code> 或 <code>vite</code> 上运行应用</span>,
          <span><code>--compact</code> - 输出不含响应头的单行 JSON</span>,
          <span><code>--no-bindings</code> - 跳过加载本地 Cloudflare bindings</span>,
          <span><code>-w, --watch</code> - 监听变化并重新发送请求</span>,
          <span><code>-o, --output &lt;file&gt;</code> - 把响应体写入文件</span>,
          <span><code>--plain</code> - 像 curl 一样输出原始响应体（<code>-i</code> 添加状态与响应头，<code>-I</code> 只显示它们）</span>,
        ]}
      />
      <P>JSON 响应体会作为对象嵌入：</P>
      <Code
        lang="json"
        code={`{
  "ok": true,
  "data": {
    "status": 200,
    "headers": { "content-type": "application/json" },
    "body": { "message": "Hello World" }
  }
}`}
      />
      <P>
        使用 <code>--trace</code> 时，输出会包含 <code>matchedRoutes</code>：哪些中间件和处理器匹配，以及由谁响应。
        结果为 404 时会建议运行它。
      </P>
      <P>
        你也可以用 <code>-</code> 作为文件，从 stdin 传入应用代码。<code>app</code> 已预先定义并导出：
      </P>
      <Code
        lang="sh"
        code={`echo 'app.get("/hello", (c) => c.json({ ok: true }))' | hono request /hello -`}
      />

      <H3>Cloudflare bindings</H3>
      <P>
        在带有 wrangler 配置的项目中，即使应用运行在 Node.js 上，<code>c.env</code>{' '}
        也会自动携带真实的本地 bindings（KV、D1、R2、vars）。这在 <code>request</code>、
        <code>batch</code>、<code>snapshot</code> 与 <code>ssg</code> 中有效。可以用{' '}
        <code>--no-bindings</code> 跳过。它需要项目中安装{' '}
        <a href="https://developers.cloudflare.com/workers/wrangler/">wrangler</a>。
      </P>
      <P>
        <code>--runtime workerd</code> 则会在 workerd 中运行整个应用，并使用 wrangler 配置。它更重，但提供完整运行时。
        入口是 wrangler 配置中的 <code>main</code>，因此不要传文件参数。
      </P>

      <H3>Vite</H3>
      <P>
        <code>--runtime vite</code> 会通过项目的 Vite 开发服务器发送请求，适用于由 Vite 插件构建的应用。
        应用来自 Vite 配置，因此不要传文件参数。在带有 <code>cloudflare.config.ts</code> 与 Vite
        配置的项目中（此时 <code>c.env</code> 包含 bindings），以及没有 <code>src/index.ts</code> 的 Vite
        项目中，它是默认值。它在 <code>request</code>、<code>batch</code> 与 <code>snapshot</code>{' '}
        中有效。传入文件参数、<code>--no-bindings</code>、<code>--trace</code> 或{' '}
        <code>--watch</code> 时，会在 Node.js 上运行应用。
      </P>

      <H3>batch</H3>
      <P>
        在一次调用中按顺序针对同一个应用实例运行多个 JSONL 请求。内存中的状态会在步骤之间保留。
      </P>
      <Code
        lang="sh"
        code={`hono batch - <<'JSONL'
{"path":"/users","expect":{"status":200}}
{"method":"POST","path":"/users","body":{"name":"Momo"},"expect":{"status":201,"body":{"name":"Momo"}},"save":{"id":".id"}}
{"path":"/users/{{id}}","expect":{"status":200}}
{"method":"DELETE","path":"/users/{{id}}","expect":{"status":204}}
JSONL`}
      />
      <P>
        每行一个 JSON 对象：<code>method</code>、<code>path</code>、<code>body</code>、
        <code>headers</code>、<code>expect</code> 与 <code>save</code>。
      </P>
      <List
        items={[
          <span><code>expect</code> 声明验收条件。<code>status</code> 精确匹配。<code>body</code> 是深度部分匹配：声明的字段必须匹配，响应中多出的字段会被忽略。</span>,
          <span><code>save</code> 按点路径保存响应体中的值，后续步骤可用 <code>{'{{id}}'}</code> 引用。</span>,
          <span>字符串 <code>body</code> 会作为表单发送；如果它是 JSON 对象或数组则作为 JSON 发送，除非 <code>headers</code> 设置了内容类型。对象 <code>body</code> 会作为 JSON 发送。</span>,
          <span>Cookie 会像浏览器中一样传递。设置 cookie 的登录步骤会让后续步骤处于已登录状态。步骤中的 <code>cookie</code> 头优先级更高。</span>,
          <span>没有 <code>expect</code> 的步骤在 2xx 或 3xx 时通过，在 4xx 或 5xx 时失败。若要有意接受 4xx，请用 <code>expect.status</code> 声明。</span>,
          <span>失败的步骤会带有 <code>diff</code>，每处不匹配一行。</span>,
        ]}
      />
      <P>
        输出包含每个步骤实际的 <code>status</code> 与 <code>body</code>、每个步骤的{' '}
        <code>pass</code>，以及一个 <code>summary</code>。不断重跑，直到 <code>failed</code> 为 0。
      </P>
      <List
        items={[
          <span><code>-H, --header &lt;header&gt;</code> - 为每个步骤共享的请求头</span>,
          <span><code>--compact</code> - 只输出失败步骤与 summary</span>,
          <span><code>--runtime &lt;runtime&gt;</code> - <code>node</code>（默认）、<code>workerd</code> 或 <code>vite</code></span>,
          <span><code>--no-bindings</code> - 跳过加载本地 Cloudflare bindings</span>,
        ]}
      />

      <H3>snapshot</H3>
      <P>
        把应用的当前行为以 batch JSONL 行输出到 stdout，不写入文件。
      </P>
      <Code
        lang="sh"
        code={`hono snapshot
hono snapshot --status-only src/app.ts`}
      />
      <P>
        无参数的 GET 路由会被执行，其实际 status 与 body 会成为 <code>expect</code>。带参数的 GET
        路由，如果应用已经展示过它的路径（在链接中，或在以参数名命名的 JSON 字段中），也会被执行。
        其他参数路由与非 GET 路由只输出，不包含 <code>expect</code>，由你补充。另有一行探测记录不匹配任何路由的路径的响应。
      </P>
      <P>
        与 <code>routes</code> 不同，这条命令会发送真实请求，因此中间件会运行。
      </P>
      <P>
        在重构前捕获快照，然后用 <code>hono batch</code> 重跑这些行，直到 <code>failed</code> 为 0。
      </P>
      <List
        items={[
          <span><code>--status-only</code> - 只捕获状态码，不捕获响应体</span>,
          <span><code>--runtime &lt;runtime&gt;</code> - <code>node</code>（默认）、<code>workerd</code> 或 <code>vite</code></span>,
          <span><code>--no-bindings</code> - 跳过加载本地 Cloudflare bindings</span>,
        ]}
      />

      <H3>diff</H3>
      <P>
        显示未提交的改动对应用做了什么。它会在上一次提交和当前状态下分别运行应用，并比较结果。无需先捕获任何内容。
      </P>
      <Code
        lang="sh"
        code={`hono diff
hono diff --base main`}
      />
      <List
        items={[
          <span><code>--base &lt;ref&gt;</code> - 用于比较的提交（默认：<code>HEAD</code>）</span>,
        ]}
      />
      <P>
        <code>hono snapshot</code> 会运行的 GET 路由和一个 404 探测会在两边都运行。
        <code>changed</code> 列出每个响应不同的路由，以及 status 与 body 差异。新增或消失的路由会出现在{' '}
        <code>added</code> 与 <code>removed</code> 中。其他参数路由与非 GET 路由不会运行，请用{' '}
        <code>hono batch</code> 检查。
      </P>
      <P>
        每一侧都在临时的 git worktree 中运行，并带有全新的本地数据，因此测试时写入的数据不会计入。
        <code>node_modules</code> 是共享的，<code>.dev.vars</code> 会被复制。如果重构后{' '}
        <code>changed</code> 为空，说明 GET 路由的响应与之前一致。
      </P>
      <Code
        lang="json"
        code={`{
  "ok": true,
  "data": {
    "base": "HEAD",
    "compared": 6,
    "changed": [
      { "route": "GET /api/posts", "status": "200 -> 401" }
    ],
    "added": ["POST /login"],
    "removed": []
  }
}`}
      />

      <H3>benchmark</H3>
      <P>
        测量 Hono 应用的性能。它是对路由与处理器的微基准测试：直接调用{' '}
        <code>app.request()</code>，没有 HTTP 栈，也没有网络。每次运行都在全新进程中，因此结果可比较。
      </P>
      <Code
        lang="sh"
        code={`hono benchmark
hono benchmark -P /users
hono benchmark -P /users -X POST -d '{"name":"Alice"}' -H 'Content-Type: application/json'
hono benchmark --hono 4.12.3 --hono 4.13.0
hono benchmark --hono ../hono`}
      />
      <List
        items={[
          <span><code>-P, --path &lt;path&gt;</code> - 只对指定路径做基准测试（可多次使用）</span>,
          <span><code>-X</code>、<code>-d</code>、<code>-H</code> - <code>-P</code> 路径使用的方法、请求体与请求头</span>,
          <span><code>--duration &lt;ms&gt;</code> - 每条路由的测量时长（默认：<code>500</code>）</span>,
          <span><code>--warmup &lt;count&gt;</code> - 测量前的请求数（默认：<code>30</code>）</span>,
          <span><code>--hono &lt;version-or-path&gt;</code> - 用另一个 Hono 对同一个应用做基准测试：npm 版本或本地检出</span>,
        ]}
      />
      <P>
        几个百分点的差异属于噪声。若要比较，请多运行几次，并确认差异可重复。
      </P>

      <H3>ssg</H3>
      <P>
        从 Hono 应用生成静态文件，类似{' '}
        <a href="/docs/helpers/ssg">SSG 帮助器</a>。
      </P>
      <Code
        lang="sh"
        code={`hono ssg
hono ssg -o dist/static src/app.ts
hono ssg --exclude '/api/*'`}
      />
      <List
        items={[
          <span><code>-o, --outdir &lt;dir&gt;</code> - 输出目录（默认：<code>static</code>）</span>,
          <span><code>--include &lt;path&gt;</code> / <code>--exclude &lt;path&gt;</code> - 按路径选择路由。<code>*</code> 匹配任意内容</span>,
          <span><code>--no-bindings</code> - 跳过加载本地 Cloudflare bindings</span>,
        ]}
      />
      <P>
        不返回 200 的页面不会被写入，而是连同状态码列在 <code>skipped</code> 中，请用{' '}
        <code>hono request &lt;path&gt;</code> 检查。
      </P>
      <Code
        lang="json"
        code={`{
  "ok": true,
  "data": {
    "output": "static",
    "files": ["static/index.html", "static/about.html"],
    "skipped": [{ "path": "/counter", "status": 500 }]
  }
}`}
      />

      <H3>init</H3>
      <P>
        从 <a href="/docs/guides/create-hono">create-hono</a>{' '}
        模板向当前目录添加一个 Hono 应用。当项目已存在、无法使用{' '}
        <code>npm create hono</code> 时使用。
      </P>
      <Code
        lang="sh"
        code={`npm install -D @hono/cli
npx hono init --template cloudflare-workers --install
npx hono request /`}
      />
      <List
        items={[
          <span><code>-t, --template &lt;template&gt;</code> - 模板，可选 <code>aws-lambda</code>、<code>bun</code>、<code>cloudflare-workers</code>、<code>deno</code>、<code>fastly</code>、<code>lambda-edge</code>、<code>netlify</code>、<code>nextjs</code>、<code>nodejs</code>、<code>vercel</code> 或 <code>x-basic</code></span>,
          <span><code>-i, --install</code> - 使用 lockfile 对应的包管理器安装依赖，或使用启动 <code>hono</code> 的命令</span>,
        ]}
      />
      <P>
        没有 <code>--template</code> 时，模板会根据目录中的文件推断：<code>wrangler.jsonc</code> 或{' '}
        <code>cloudflare.config.ts</code> 表示 <code>cloudflare-workers</code>，
        <code>deno.json</code> 表示 <code>deno</code>，<code>bun.lock</code> 表示{' '}
        <code>bun</code>，等等。没有线索且处于终端中时，会显示列表供你选择；没有终端时，错误信息会列出模板。
      </P>
      <P>
        已存在的文件永远不会被覆盖，而是列在 <code>skipped</code> 中。<code>package.json</code>{' '}
        会被合并，现有值优先，但 <code>type</code> 除外——模板会把它设为 <code>module</code>。
        如果已有 wrangler 配置，模板不会添加 <code>cloudflare.config.ts</code>，反之亦然。没有{' '}
        <code>--install</code> 时，请接下来运行你的包管理器。
      </P>
      <Code
        lang="json"
        code={`{
  "ok": true,
  "data": {
    "template": "cloudflare-workers",
    "detectedFrom": "wrangler.jsonc",
    "written": ["src/index.ts"],
    "skipped": ["wrangler.jsonc"]
  }
}`}
      />

      <H3 id="agent-init">agent-init</H3>
      <P>
        告诉当前项目中的编码智能体使用 Hono CLI 检查改动。适用于不是由{' '}
        <code>npm create hono</code> 创建的项目。
      </P>
      <Code lang="sh" code={`npx @hono/cli agent-init`} />
      <List
        items={[
          <span><code>--no-install</code> - 不把 <code>@hono/cli</code> 添加到 <code>devDependencies</code></span>,
        ]}
      />
      <P>
        它会把一个 “Hono CLI” 区块写入 <code>AGENTS.md</code>，如果只存在 <code>CLAUDE.md</code>{' '}
        则写入后者，并使用 lockfile 对应的包管理器把 <code>@hono/cli</code> 添加到{' '}
        <code>devDependencies</code>。再次运行会原地替换该区块。
      </P>
      <P>
        该区块会根据项目添加额外行：<a href="https://void.cloud">Void</a> 应用、Cloudflare Workers
        应用或普通 Hono 应用。区块中的命令使用你的包管理器，例如 pnpm 项目中的{' '}
        <code>pnpm exec hono</code>。
      </P>
      <Code
        lang="json"
        code={`{
  "ok": true,
  "data": {
    "framework": "hono",
    "file": "AGENTS.md",
    "action": "created",
    "added": "@hono/cli@1.0.0"
  }
}`}
      />
    </DocPage>
  )
}

export default Page
