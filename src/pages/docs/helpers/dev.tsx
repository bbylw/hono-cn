import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="开发帮助器"
      path={path}
      lead="hono/dev 提供了一组开发工具，用于展示路由信息与调试应用。"
      {...nav}
    >
      <P>
        <code>hono/dev</code> 提供 <code>showRoutes</code>、<code>inspectRoutes</code> 与{' '}
        <code>getRouterName</code> 等开发工具，帮助你调试路由配置。
      </P>

      <H2>showRoutes()</H2>
      <P>在控制台打印所有已注册的路由：</P>
      <Code
        lang="ts"
        file="index.ts"
        code={`import { showRoutes } from 'hono/dev'
import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => c.text('Home'))
app.post('/posts', (c) => c.text('Created'))
app.get('/posts/:id', (c) => c.text('Post'))

showRoutes(app, {
  verbose: true,
})`}
      />
      <P>控制台输出：</P>
      <Code
        lang="text"
        file="输出"
        code={`GET   /
        [handler]
POST  /posts
        [handler]
GET   /posts/:id
        [handler]`}
      />

      <H2>选项</H2>
      <Code
        lang="ts"
        code={`showRoutes(app, {
  verbose: true, // 同时显示处理器等详细信息
  colorize: false, // 关闭彩色输出
})`}
      />

      <H2>inspectRoutes()</H2>
      <P>以结构化数据的形式返回路由信息，便于程序化处理：</P>
      <Code
        lang="ts"
        code={`import { inspectRoutes } from 'hono/dev'

const routes = inspectRoutes(app)
// routes 是形如 { path, method, name, isMiddleware } 的数组
console.log(routes.map((r) => \`\${r.method} \${r.path}\`).join('\\n'))`}
      />

      <H2>getRouterName()</H2>
      <P>获取当前应用实际使用的路由器名称：</P>
      <Code
        lang="ts"
        code={`import { getRouterName } from 'hono/dev'

console.log(getRouterName(app))
// 输出可能是 'SmartRouter'、'RegExpRouter' 或 'TrieRouter' 等`}
      />

      <Callout type="info">
        <P>
          这些工具主要用于开发调试，生产环境中通常不需要导入 <code>hono/dev</code>。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page