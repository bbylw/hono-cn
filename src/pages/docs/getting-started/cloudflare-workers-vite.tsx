import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Cloudflare Workers + Vite"
      path={path}
      {...nav}
    >
      <P>
        create-hono 的 <code>cloudflare-workers</code> 模板现在使用 Vite，因此本页内容已迁移。
      </P>
      <P>
        请参阅 <a href="/docs/getting-started/cloudflare-workers">Cloudflare Workers</a>。
      </P>
    </DocPage>
  )
}

export default Page
