import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code, Table } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="预设"
      path={path}
      lead="Hono 提供了针对不同场景优化的预设入口，让你可以只引入需要的部分。"
      {...nav}
    >
      <P>
        Hono 的主包是功能齐全的完整版本。但如果你追求极致的体积或更严格的类型，
        可以按需选择以下预设。
      </P>

      <Table
        head={['预设', '导入路径', '特点']}
        rows={[
          [<strong>hono</strong>, <code>hono</code>, '完整版本，包含全部路由器与功能'],
          [<strong>hono/tiny</strong>, <code>hono/tiny</code>, '最小体积预设，小于 14kB'],
          [<strong>hono/quick</strong>, <code>hono/quick</code>, '轻量版，使用 LinearRouter'],
        ]}
      />

      <H2>hono/tiny</H2>
      <P>
        <code>hono/tiny</code> 是体积最小的入口。它只使用 Web 标准，并搭配体积最小的{' '}
        <code>PatternRouter</code>。如果你的目标是资源受限的环境（例如嵌入式设备或边缘节点），这是最佳选择。
      </P>
      <Code
        lang="ts"
        file="src/index.ts"
        code={`import { Hono } from 'hono/tiny'

const app = new Hono()

app.get('/', (c) => c.text('Hello Tiny Hono!'))

export default app`}
      />
      <P>使用 <code>hono/tiny</code> 的应用打包后体积可压缩到约 11kB（gzip 后仅 4kB 左右）。</P>

      <H2>hono/quick</H2>
      <P>
        <code>hono/quick</code> 在体积与性能之间做了平衡。它使用注册速度极快的{' '}
        <code>LinearRouter</code>，非常适合「一次性初始化」的边缘环境。
      </P>
      <Code
        lang="ts"
        file="src/index.ts"
        code={`import { Hono } from 'hono/quick'

const app = new Hono()

app.get('/', (c) => c.text('Hello Quick Hono!'))

export default app`}
      />

      <Callout type="info">
        <P>
          需要注意的是，<code>tiny</code> 与 <code>quick</code> 预设对路由模式的支持有所取舍。
          如果需要全部路由特性，请使用完整的 <code>hono</code> 主包。更多细节见{' '}
          <a href="/docs/concepts/routers">路由器</a> 页面。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page