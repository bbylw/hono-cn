import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Accepts"
      path={path}
      lead="Accepts 帮助器帮助你处理请求中的 Accept 头部（如 Accept-Encoding、Accept-Language）。"
      {...nav}
    >
      <H2>导入</H2>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import { accepts } from 'hono/accepts'`}
      />

      <H2>accepts()</H2>
      <P>
        <code>accepts()</code> 函数会查看 Accept 头部（例如 Accept-Encoding、Accept-Language），
        并返回合适的值。
      </P>
      <Code
        lang="ts"
        code={`import { accepts } from 'hono/accepts'

app.get('/', (c) => {
  const accept = accepts(c, {
    header: 'Accept-Language',
    supports: ['en', 'ja', 'zh'],
    default: 'en',
  })
  return c.json({ lang: accept })
})`}
      />

      <H3>AcceptHeader 类型</H3>
      <P><code>AcceptHeader</code> 类型的定义如下：</P>
      <Code
        lang="ts"
        code={`export type AcceptHeader =
  | 'Accept'
  | 'Accept-Charset'
  | 'Accept-Encoding'
  | 'Accept-Language'
  | 'Accept-Patch'
  | 'Accept-Post'
  | 'Accept-Ranges'`}
      />

      <H2>选项</H2>

      <H3>header: AcceptHeader（必填）</H3>
      <P>目标的 accept 头部。</P>

      <H3>supports: string[]（必填）</H3>
      <P>你的应用所支持的头部取值。</P>

      <H3>default: string（必填）</H3>
      <P>默认取值。</P>

      <H3>match: (accepts: Accept[], config: acceptsConfig) =&gt; string（可选）</H3>
      <P>自定义的匹配函数。</P>
    </DocPage>
  )
}

export default Page
