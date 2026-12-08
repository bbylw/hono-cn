import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Deno"
      path={path}
      lead="Deno 是构建在 V8 之上的 JavaScript 运行时，Hono 同样可以运行在 Deno 上。"
      {...nav}
    >
      <P>
        <a href="https://deno.com/">Deno</a> 是构建在 V8 之上的 JavaScript
        运行时。它不是 Node.js。Hono 同样可以运行在 Deno 上。
      </P>
      <P>
        你可以使用 Hono、用 TypeScript 编写代码、用 <code>deno</code>{' '}
        命令运行应用，并把它部署到 Deno Deploy 上。
      </P>

      <H2>1. 安装 Deno</H2>
      <P>
        首先，安装 <code>deno</code> 命令。请参阅
        <a href="https://docs.deno.com/runtime/getting_started/installation/">官方文档</a>。
      </P>

      <H2>2. 初始化</H2>
      <P>
        Deno 的启动模板已经就绪。使用
        <a href="https://docs.deno.com/runtime/reference/cli/init/">
          <code>deno init</code>
        </a>{' '}
        命令来创建你的项目。
      </P>
      <Code lang="sh" code={`deno init --npm hono --template=deno my-app`} />
      <P>进入 <code>my-app</code>。对于 Deno，你不需要显式安装 Hono。</P>
      <Code lang="sh" code={`cd my-app`} />

      <H2>3. Hello World</H2>
      <P>编辑 <code>main.ts</code>：</P>
      <Code
        lang="ts"
        file="main.ts"
        code={`import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => c.text('Hello Deno!'))

Deno.serve(app.fetch)`}
      />

      <H2>4. 运行</H2>
      <P>
        在本地运行开发服务器。然后，在浏览器中访问 <code>http://localhost:8000</code>。
      </P>
      <Code lang="sh" code={`deno task start`} />

      <H2>修改端口号</H2>
      <P>
        你可以通过修改 <code>main.ts</code> 中 <code>Deno.serve</code> 的参数来指定端口号：
      </P>
      <Code
        lang="ts"
        code={`Deno.serve(app.fetch) // [!code --]
Deno.serve({ port: 8787 }, app.fetch) // [!code ++]`}
      />

      <H2>托管静态文件</H2>
      <P>
        要托管静态文件，请使用从 <code>hono/deno</code> 导入的 <code>serveStatic</code>。
      </P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import { serveStatic } from 'hono/deno'

const app = new Hono()

app.use('/static/*', serveStatic({ root: './' }))
app.use('/favicon.ico', serveStatic({ path: './favicon.ico' }))
app.get('/', (c) => c.text('You can access: /static/hello.txt'))
app.get('*', serveStatic({ path: './static/fallback.txt' }))

Deno.serve(app.fetch)`}
      />
      <P>对于上面的代码，配合下面的目录结构即可正常工作。</P>
      <Code
        lang="text"
        code={`./
├── favicon.ico
├── index.ts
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
        如果你想把 <code>http://localhost:8000/static/*</code> 映射到{' '}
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

      <H2>Deno Deploy</H2>
      <P>
        Deno Deploy 是一个在云端运行 JavaScript 和 TypeScript 应用的 serverless
        平台。它提供部署与运行应用的管理平面，并支持 GitHub 部署等集成方式。
      </P>
      <P>
        Hono 同样可以运行在 Deno Deploy 上。请参阅
        <a href="https://docs.deno.com/deploy/manual/">官方文档</a>。
      </P>

      <H2>测试</H2>
      <P>
        在 Deno 上测试应用很简单。你可以使用 <code>Deno.test</code> 编写测试，并使用来自
        <a href="https://jsr.io/@std/assert">@std/assert</a> 的 <code>assert</code> 或{' '}
        <code>assertEquals</code>。
      </P>
      <Code lang="sh" code={`deno add jsr:@std/assert`} />
      <Code
        lang="ts"
        file="hello.ts"
        code={`import { Hono } from 'hono'
import { assertEquals } from '@std/assert'

Deno.test('Hello World', async () => {
  const app = new Hono()
  app.get('/', (c) => c.text('Please test me'))

  const res = await app.request('http://localhost/')
  assertEquals(res.status, 200)
})`}
      />
      <P>然后运行命令：</P>
      <Code lang="sh" code={`deno test hello.ts`} />

      <H2>npm 与 JSR</H2>
      <P>
        Hono 同时发布在 <a href="https://www.npmjs.com/package/hono">npm</a> 和
        <a href="https://jsr.io/@hono/hono">JSR</a>（JavaScript Registry）上。你可以在{' '}
        <code>deno.json</code> 中使用 <code>npm:hono</code> 或{' '}
        <code>jsr:@hono/hono</code> 中的任意一个：
      </P>
      <Code
        lang="json"
        code={`{
  "imports": {
    "hono": "jsr:@hono/hono" // [!code --]
    "hono": "npm:hono" // [!code ++]
  }
}`}
      />
      <P>要使用 middleware，你需要在导入时使用 Deno 目录（directory）语法。</P>
      <Code
        lang="json"
        code={`{
  "imports": {
    "hono/": "npm:/hono/"
  }
}`}
      />
      <P>
        使用第三方 middleware 时，你可能需要从与 middleware 相同的注册表引入
        Hono，以获得正确的 TypeScript 类型推导。例如，如果 middleware 来自
        npm，那么 Hono 也应该使用 npm：
      </P>
      <Code
        lang="json"
        code={`{
  "imports": {
    "hono": "npm:hono",
    "zod": "npm:zod",
    "@hono/zod-validator": "npm:@hono/zod-validator"
  }
}`}
      />
      <P>
        我们还在 <a href="https://jsr.io/@hono">JSR</a>{' '}
        上提供了许多第三方 middleware 包。使用 JSR 上的 middleware 时，请使用 JSR 上的 Hono：
      </P>
      <Code
        lang="json"
        code={`{
  "imports": {
    "hono": "jsr:@hono/hono",
    "zod": "npm:zod",
    "@hono/zod-validator": "jsr:@hono/zod-validator"
  }
}`}
      />
    </DocPage>
  )
}

export default Page
