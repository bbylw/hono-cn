import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="示例"
      path={path}
      lead="通过一系列真实可运行的示例，学习 Hono 的各种用法。"
      {...nav}
    >
      <P>
        请参阅 <a href="https://hono.dev/examples/">示例章节</a>。
      </P>
    </DocPage>
  )
}

export default Page
