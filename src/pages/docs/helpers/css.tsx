import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="CSS"
      path={path}
      lead="hono/css 帮助器让你在 Hono 应用中编写内联 CSS，支持关键帧动画与样式组件。"
      {...nav}
    >
      <P>
        <code>hono/css</code> 提供了一个「样式组件」实现，以及编写关键帧动画的能力。
        所有样式都可以内联在你的应用代码中。
      </P>

      <H2>导入</H2>
      <Code
        lang="ts"
        code={`import { css } from 'hono/css'`}
      />

      <H2>基本用法</H2>
      <Code
        lang="tsx"
        file="index.tsx"
        code={`import { Hono } from 'hono'
import { css } from 'hono/css'

const app = new Hono()

const headerClass = css\`
  background: linear-gradient(135deg, #ff6a00, #e5000a);
  color: white;
  padding: 16px 24px;
  border-radius: 8px;
\`

app.get('/', (c) => {
  return c.html(
    <html>
      <body>
        <div class={headerClass}>Hello Hono!</div>
      </body>
    </html>
  )
})`}
      />

      <H2>关键帧动画</H2>
      <P>使用 <code>keyframes</code> 定义动画：</P>
      <Code
        lang="tsx"
        code={`import { css, keyframes } from 'hono/css'

const fadeIn = keyframes\`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
\`

const boxClass = css\`
  animation: \${fadeIn} 1s ease-in-out;
\`

app.get('/', (c) => {
  return c.html(
    <div class={boxClass}>慢慢显现</div>
  )
})`}
      />

      <H2>组合样式</H2>
      <P>使用 <code>cx</code> 组合多个样式类：</P>
      <Code
        lang="tsx"
        code={`import { css, cx } from 'hono/css'

const base = css\`padding: 16px;\`
const highlight = css\`background: yellow;\`

const combined = cx(base, highlight)`}
      />

      <H2>嵌套与伪类</H2>
      <P>支持 CSS 嵌套语法，让样式更贴近组件：</P>
      <Code
        lang="tsx"
        code={`const buttonClass = css\`
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    opacity: 0.85;
  }

  & > span {
    font-weight: bold;
  }
\``}
      />

      <Callout type="info">
        <P>
          <code>hono/css</code> 生成的是原子化的哈希类名，自动完成 CSS 的注入与去重，
          非常适合构建轻量级、样式隔离的 Hono 应用。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page