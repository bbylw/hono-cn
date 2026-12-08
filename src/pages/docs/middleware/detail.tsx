import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code } from '../../../components/ui.js'
import type { MiddlewareDoc } from './data.js'

const Page = ({ path, doc }: { path: string; doc: MiddlewareDoc }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title={doc.label}
      path={path}
      lead={doc.description}
      {...nav}
    >
      <H2>导入</H2>
      <Code
        lang="ts"
        code={doc.import}
      />

      <H2>使用示例</H2>
      <Code
        lang="ts"
        file="src/index.ts"
        code={doc.example}
      />

      {doc.note ? (
        <>
          <H2>说明</H2>
          <Callout type="info">
            <P>{doc.note}</P>
          </Callout>
        </>
      ) : null}

      <Callout type="tip">
        <P>
          想了解更多内置中间件？请返回<a href="/docs/middleware/">内置中间件一览</a>。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page