import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="html"
      path={path}
      lead="html 帮助器让你可以用名为 html 的标签在 JavaScript 模板字面量中编写 HTML。"
      {...nav}
    >
      <P>
        <code>html</code> 帮助器允许你在 JavaScript 模板字面量中编写 HTML。
        使用 <code>raw()</code> 时，内容将原样渲染。需要你自己负责转义这些字符串。
      </P>

      <H2>导入</H2>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import { html, raw } from 'hono/html'`}
      />

      <H2>基本用法</H2>
      <Code
        lang="ts"
        file="index.ts"
        code={`const app = new Hono()

app.get('/:username', (c) => {
  const { username } = c.req.param()
  return c.html(
    html\`<!doctype html>
      <h1>Hello! \${username}!</h1>\`
  )
})`}
      />

      <H2>将片段插入 JSX</H2>
      <P>将内联脚本插入 JSX：</P>
      <Code
        lang="tsx"
        code={`app.get('/', (c) => {
  return c.html(
    <html>
      <head>
        <title>Test Site</title>
        {html\`
          <script>
            // 无需使用 dangerouslySetInnerHTML。
            // 在这里编写的内容不会被转义。
          </script>
        \`}
      </head>
      <body>Hello!</body>
    </html>
  )
})`}
      />

      <H2>作为函数组件</H2>
      <P>
        由于 <code>html</code> 返回 HtmlEscapedString，它可以作为一个功能完整的组件，
        无需使用 JSX：
      </P>
      <Code
        lang="ts"
        code={`const Footer = () => html\`
  <footer>
    <address>My Address...</address>
  </footer>
\``}
      />
      <P>它还能接收 props 并嵌入值：</P>
      <Code
        lang="ts"
        code={`interface SiteData {
  title: string
  description: string
  children?: any
}

const Layout = (props: SiteData) => html\`
<html>
<head>
  <meta charset="UTF-8">
  <title>\${props.title}</title>
  <meta name="description" content="\${props.description}">
</head>
<body>
  \${props.children}
</body>
</html>
\``}
      />

      <H2>raw()</H2>
      <P>使用 <code>raw()</code> 插入未经转义的原始 HTML：</P>
      <Code
        lang="ts"
        code={`app.get('/', (c) => {
  const name = 'John &quot;Johnny&quot; Smith'
  return c.html(html\`<p>I'm \${raw(name)}.</p>\`)
})`}
      />

      <H2>小提示</H2>
      <P>
        借助这些库，Visual Studio Code 和 vim 也会把模板字面量解释为 HTML，
        从而实现语法高亮和格式化：
      </P>
      <P>
        <a href="https://marketplace.visualstudio.com/items?itemName=bierner.lit-html">lit-html（VSCode）</a>{' '}
        与 <a href="https://github.com/MaxMEllon/vim-jsx-pretty">vim-jsx-pretty</a>。
      </P>

      <Callout type="tip">
        <P>
          想在服务端渲染场景获得更多能力（如 Suspense、ErrorBoundary）？请结合{' '}
          <a href="/docs/guides/jsx">JSX 指南</a>。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page