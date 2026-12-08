import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Bun"
      path={path}
      lead="Bun 是另一个 JavaScript 运行时，内置转译器，Hono 同样可以运行在 Bun 上。"
      {...nav}
    >
      <P>
        <a href="https://bun.com">Bun</a> 是另一个 JavaScript 运行时。它既不是 Node.js 也不是
        Deno。Bun 内置了转译器，因此我们可以直接用 TypeScript 或纯 JavaScript 编写代码。Hono
        同样可以运行在 Bun 上。
      </P>

      <H2>1. 安装 Bun</H2>
      <P>
        要安装 <code>bun</code> 命令，请按照
        <a href="https://bun.com">官方网站</a>中的说明操作。
      </P>

      <H2>2. 初始化</H2>
      <H3>2.1. 初始化一个新项目</H3>
      <P>
        Bun 的启动模板已经就绪。使用 bun create 命令来创建你的项目，本示例请选择{' '}
        <code>bun</code> 模板。
      </P>
      <Code lang="sh" code={`bun create hono@latest my-app`} />
      <P>进入 my-app 并安装依赖。</P>
      <Code
        lang="sh"
        code={`cd my-app
bun install`}
      />

      <H3>2.2. 初始化一个已有项目</H3>
      <P>在已有的 Bun 项目中，我们只需要在项目根目录安装 <code>hono</code> 依赖即可：</P>
      <Code lang="sh" code={`bun add hono`} />
      <P>然后在你已有的 <code>package.json</code> 中添加 <code>dev</code> 命令。</P>
      <Code
        lang="json"
        code={`{
  "scripts": {
    "dev": "bun run --hot src/index.ts"
  }
}`}
      />
      <P>
        最小化的示例配置请参见
        <a href="https://github.com/honojs/starter/tree/main/templates/bun">Bun 启动模板</a>
        。这就是运行 <code>bun create hono@latest</code> 的输出结果。
      </P>

      <H2>3. Hello World</H2>
      <P>“Hello World” 脚本如下。几乎与在其他平台上的写法一致。</P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'

const app = new Hono()
app.get('/', (c) => c.text('Hello Bun!'))

export default app`}
      />
      <P>
        如果你是在已有项目中配置 Hono，<code>bun run dev</code> 命令会假定 “Hello World”
        脚本位于 <code>src/index.ts</code>。
      </P>

      <H2>4. 运行</H2>
      <P>运行命令。</P>
      <Code lang="sh" code={`bun run dev`} />
      <P>然后，在浏览器中访问 <code>http://localhost:3000</code>。</P>

      <H2>修改端口号</H2>
      <P>你可以通过导出 <code>port</code> 来指定端口号。</P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'

const app = new Hono()
app.get('/', (c) => c.text('Hello Bun!'))

export default app // [!code --]
export default { // [!code ++]
  port: 3000, // [!code ++]
  fetch: app.fetch, // [!code ++]
} // [!code ++]`}
      />

      <H2>托管静态文件</H2>
      <P>
        要托管静态文件，请使用从 <code>hono/bun</code> 导入的 <code>serveStatic</code>。
      </P>
      <Code
        lang="ts"
        code={`import { serveStatic } from 'hono/bun'

const app = new Hono()

app.use('/static/*', serveStatic({ root: './' }))
app.use('/favicon.ico', serveStatic({ path: './favicon.ico' }))
app.get('/', (c) => c.text('You can access: /static/hello.txt'))
app.get('*', serveStatic({ path: './static/fallback.txt' }))`}
      />
      <P>对于上面的代码，配合下面的目录结构即可正常工作。</P>
      <Code
        lang="text"
        code={`./
├── favicon.ico
├── src
└── static
    ├── demo
    │   └── index.html
    ├── fallback.txt
    ├── hello.txt
    └── images
        └── dinotocat.png`}
      />

      <H3>rewriteRequestPath</H3>
      <P>
        如果你想把 <code>http://localhost:3000/static/*</code> 映射到{' '}
        <code>./statics</code>，可以使用 <code>rewriteRequestPath</code> 选项：
      </P>
      <Code
        lang="ts"
        code={`app.get(
  '/static/*',
  serveStatic({
    root: './',
    rewriteRequestPath: (path) =>
      path.replace(/^\\/static/, '/statics'),
  })
)`}
      />

      <H3>mimes</H3>
      <P>你可以用 <code>mimes</code> 添加 MIME 类型：</P>
      <Code
        lang="ts"
        code={`app.get(
  '/static/*',
  serveStatic({
    mimes: {
      m3u8: 'application/vnd.apple.mpegurl',
      ts: 'video/mp2t',
    },
  })
)`}
      />

      <H3>onFound</H3>
      <P>你可以用 <code>onFound</code> 指定请求的文件被找到时的处理逻辑：</P>
      <Code
        lang="ts"
        code={`app.get(
  '/static/*',
  serveStatic({
    // ...
    onFound: (_path, c) => {
      c.header('Cache-Control', \`public, immutable, max-age=31536000\`)
    },
  })
)`}
      />

      <H3>onNotFound</H3>
      <P>你可以用 <code>onNotFound</code> 指定请求的文件未找到时的处理逻辑：</P>
      <Code
        lang="ts"
        code={`app.get(
  '/static/*',
  serveStatic({
    onNotFound: (path, c) => {
      console.log(\`\${path} is not found, you access \${c.req.path}\`)
    },
  })
)`}
      />

      <H3>precompressed</H3>
      <P>
        <code>precompressed</code> 选项会检查是否存在 <code>.br</code>、<code>.gz</code>{' '}
        等扩展名的文件，并根据 <code>Accept-Encoding</code>{' '}
        头来提供它们。优先级依次为 Brotli、Zstd、Gzip。如果都不存在，则提供原始文件。
      </P>
      <Code
        lang="ts"
        code={`app.get(
  '/static/*',
  serveStatic({
    precompressed: true,
  })
)`}
      />

      <H2>测试</H2>
      <P>在 Bun 上测试时可以使用 <code>bun:test</code>。</P>
      <Code
        lang="ts"
        code={`import { describe, expect, it } from 'bun:test'
import app from '.'

describe('My first test', () => {
  it('Should return 200 Response', async () => {
    const req = new Request('http://localhost/')
    const res = await app.fetch(req)
    expect(res.status).toBe(200)
  })
})`}
      />
      <P>然后，运行命令。</P>
      <Code lang="sh" code={`bun test index.test.ts`} />
    </DocPage>
  )
}

export default Page
