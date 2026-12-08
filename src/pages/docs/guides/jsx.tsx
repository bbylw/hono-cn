import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="JSX"
      path={path}
      lead="使用 hono/jsx，你可以用 JSX 语法编写 HTML。它既支持客户端，也常用于服务端渲染。"
      {...nav}
    >
      <H2>配置</H2>
      <P>要使用 JSX，请修改 <code>tsconfig.json</code>：</P>
      <Code
        lang="json"
        file="tsconfig.json"
        code={`{
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "hono/jsx"
  }
}`}
      />
      <P>或者使用编译指令：</P>
      <Code
        lang="ts"
        code={`/** @jsx jsx */
/** @jsxImportSource hono/jsx */`}
      />
      <P>
        对于 Deno，需要修改 <code>deno.json</code> 而不是 <code>tsconfig.json</code>。
      </P>

      <Callout type="info">
        <P>
          如果你刚从快速开始教程过来，主文件的扩展名是 <code>.ts</code>——需要改成{' '}
          <code>.tsx</code>，否则应用完全无法运行。同时需要修改 <code>package.json</code>（或 Deno 的{' '}
          <code>deno.json</code>）里的开发脚本，例如把 <code>bun run --hot src/index.ts</code> 改成{' '}
          <code>bun run --hot src/index.tsx</code>。
        </P>
      </Callout>

      <H2>基本用法</H2>
      <Code
        lang="tsx"
        file="index.tsx"
        code={`import { Hono } from 'hono'
import type { FC } from 'hono/jsx'

const app = new Hono()

const Layout: FC = (props) => {
  return (
    <html>
      <body>{props.children}</body>
    </html>
  )
}

const Top: FC<{ messages: string[] }> = (props: {
  messages: string[]
}) => {
  return (
    <Layout>
      <h1>Hello Hono!</h1>
      <ul>
        {props.messages.map((message) => {
          return <li>{message}!!</li>
        })}
      </ul>
    </Layout>
  )
}

app.get('/', (c) => {
  const messages = ['Good Morning', 'Good Evening', 'Good Night']
  return c.html(<Top messages={messages} />)
})

export default app`}
      />

      <H2>元数据提升</H2>
      <P>
        你可以直接在组件内部编写 <code>&lt;title&gt;</code>、<code>&lt;link&gt;</code>、<code>&lt;meta&gt;</code>{' '}
        等文档元数据标签。这些标签会被自动提升（hoist）到文档的 <code>&lt;head&gt;</code> 部分：
      </P>
      <Code
        lang="tsx"
        code={`app.get('/about', (c) => {
  return c.render(
    <>
      <title>About Page</title>
      <meta name='description' content='This is the about page.' />
      about page content
    </>
  )
})`}
      />

      <H2>Fragment</H2>
      <P>使用 Fragment 对多个元素进行分组，而不添加额外的节点：</P>
      <Code
        lang="tsx"
        code={`import { Fragment } from 'hono/jsx'

const List = () => (
  <Fragment>
    <p>first child</p>
    <p>second child</p>
    <p>third child</p>
  </Fragment>
)`}
      />
      <P>如果配置正确，也可以用 <code>&lt;&gt;&lt;/&gt;</code> 简写。</P>

      <H2>插入原生 HTML</H2>
      <P>要直接插入 HTML，请使用 <code>dangerouslySetInnerHTML</code>：</P>
      <Code
        lang="tsx"
        code={`app.get('/foo', (c) => {
  const inner = { __html: 'JSX &middot; SSR' }
  const Div = <div dangerouslySetInnerHTML={inner} />
})`}
      />

      <H2>URL 属性</H2>
      <P>
        属性值会被转义，但 URL 不会被校验。<code>href</code>、<code>src</code>、<code>action</code>{' '}
        或 <code>formAction</code> 中的 <code>javascript:alert(1)</code> 这类值会原样渲染。
      </P>
      <Callout type="warning">
        <P>如果 URL 来自用户输入，请在把它传给属性之前检查其协议（scheme）。</P>
      </Callout>

      <H2>记忆化（memo）</H2>
      <P>用 <code>memo</code> 记忆化计算过的字符串，以优化组件：</P>
      <Code
        lang="tsx"
        code={`import { memo } from 'hono/jsx'

const Header = memo(() => <header>Welcome to Hono</header>)
const Footer = memo(() => <footer>Powered by Hono</footer>)
const Layout = (
  <div>
    <Header />
    <p>Hono is cool!</p>
    <Footer />
  </div>
)`}
      />

      <H2>Context</H2>
      <P>
        通过 <code>useContext</code>，可以在组件树的任何层级共享数据，而无需通过 props 逐层传递：
      </P>
      <Code
        lang="tsx"
        code={`import type { FC } from 'hono/jsx'
import { createContext, useContext } from 'hono/jsx'

const ThemeContext = createContext(themes.light)

const Button: FC = () => {
  const theme = useContext(ThemeContext)
  return <button style={theme}>Push!</button>
}

app.get('/', (c) => {
  return c.html(
    <div>
      <ThemeContext.Provider value={themes.dark}>
        <Toolbar />
      </ThemeContext.Provider>
    </div>
  )
})`}
      />

      <H2>异步组件</H2>
      <P>
        <code>hono/jsx</code> 支持异步组件，你可以在组件中使用 <code>async</code> / <code>await</code>。
        用 <code>c.html()</code> 渲染时会自动等待：
      </P>
      <Code
        lang="tsx"
        code={`const AsyncComponent = async () => {
  await new Promise((r) => setTimeout(r, 1000)) // 等待 1 秒
  return <div>Done!</div>
}

app.get('/', (c) => {
  return c.html(
    <html>
      <body>
        <AsyncComponent />
      </body>
    </html>
  )
})`}
      />

      <H2>Suspense（实验性）</H2>
      <P>
        提供类似 React 的 <code>Suspense</code> 特性。如果用 <code>Suspense</code> 包裹异步组件，
        会先渲染 <code>fallback</code> 中的内容，待 Promise 解决后再展示等待中的内容：
      </P>
      <Code
        lang="tsx"
        code={`import { renderToReadableStream, Suspense } from 'hono/jsx/streaming'

app.get('/', (c) => {
  const stream = renderToReadableStream(
    <html>
      <body>
        <Suspense fallback={<div>loading...</div>}>
          <Component />
        </Suspense>
      </body>
    </html>
  )
  return c.body(stream, {
    headers: {
      'Content-Type': 'text/html; charset=UTF-8',
      'Transfer-Encoding': 'chunked',
    },
  })
})`}
      />

      <H2>ErrorBoundary（实验性）</H2>
      <P>可以使用 <code>ErrorBoundary</code> 捕获子组件中的错误：</P>
      <Code
        lang="tsx"
        code={`function SyncComponent() {
  throw new Error('Error')
  return <div>Hello</div>
}

app.get('/sync', async (c) => {
  return c.html(
    <html>
      <body>
        <ErrorBoundary fallback={<div>Out of Service</div>}>
          <SyncComponent />
        </ErrorBoundary>
      </body>
    </html>
  )
})`}
      />

      <H2>与 html 中间件集成</H2>
      <P>把 JSX 与 HTML 中间件结合起来，可以获得强大的模板能力：</P>
      <Code
        lang="tsx"
        code={`import { Hono } from 'hono'
import { html } from 'hono/html'

const Layout = (props: SiteData) =>
  html\`<!doctype html>
    <html>
      <head>
        <title>\${props.title}</title>
      </head>
      <body>
        \${props.children}
      </body>
    </html>\`

const Content = (props: { siteData: SiteData; name: string }) => (
  <Layout {...props.siteData}>
    <h1>Hello {props.name}</h1>
  </Layout>
)

app.get('/:name', (c) => {
  const { name } = c.req.param()
  const props = {
    name: name,
    siteData: {
      title: 'JSX with html sample',
    },
  }
  return c.html(<Content {...props} />)
})`}
      />

      <Callout type="info">
        <P>
          <a href="/docs/middleware/builtin/jsx-renderer">JSX Renderer 中间件</a>{' '}
          可以让你用 JSX 更容易地创建 HTML 页面。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page