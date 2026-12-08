import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="SSG（静态站点生成）"
      path={path}
      lead="hono/ssg 允许你把 Hono 应用预渲染成静态文件，部署到任意静态托管平台。"
      {...nav}
    >
      <P>
        <code>hono/ssg</code> 帮助器允许你在构建时将 Hono 应用渲染为静态 HTML 文件，
        然后部署到任何静态托管平台（如 Cloudflare Pages、Netlify、Vercel 等）。
      </P>

      <H2>导入</H2>
      <Code
        lang="ts"
        code={`import { toSSG } from 'hono/ssg'`}
      />

      <H2>基本用法</H2>
      <Code
        lang="ts"
        file="src/ssg.ts"
        code={`import { Hono } from 'hono'
import { toSSG } from 'hono/ssg'

const app = new Hono()

app.get('/', (c) => c.html('<h1>你好，Hono！</h1>'))
app.get('/about', (c) => c.html('<h1>关于我们</h1>'))

// 生成静态文件到指定目录
toSSG(app, {
  dir: './static',
}).then(() => {
  console.log('静态文件已生成到 ./static')
})`}
      />

      <H2>动态路由的静态生成</H2>
      <P>对于带有路径参数的路由，可以自定义 <code>notFoundHandler</code> 或使用 data 列表手动枚举：</P>
      <Code
        lang="ts"
        file="src/ssg.ts"
        code={`import { toSSG } from 'hono/ssg'

const posts = ['hello-world', 'hono-intro']

const app = new Hono()
  .get('/posts/:id', (c) => {
    const { id } = c.req.param()
    return c.html(\`<h1>文章：\${id}</h1>\`)
  })
  .get('/posts', (c) => c.html('<h1>文章列表</h1>'))

await toSSG(app, {
  dir: './static',
  // 只为存在的文章生成静态页面
  async beforeResponseHook(path, res, ctx) {
    if (path.startsWith('/posts/')) {
      const id = path.split('/')[2]
      if (!posts.includes(id)) {
        return null // 跳过不存在的文章
      }
    }
    return res
  },
})`}
      />

      <H2>插件</H2>
      <P>
        <code>toSSG</code> 默认使用 <code>defaultPlugin</code>，它会跳过非 200 状态的响应
        （如重定向、错误或 404），避免为失败的响应生成文件。
      </P>
      <Code
        lang="ts"
        code={`import { toSSG, defaultPlugin } from 'hono/ssg'

// 未指定插件时会自动应用 defaultPlugin
toSSG(app, fs)

// 等价于：
toSSG(app, fs, { plugins: [defaultPlugin()] })`}
      />
      <P>
        一旦指定自定义插件，<code>defaultPlugin</code> 就不会自动包含，需要显式加入。
        例如把重定向生成 HTML 页面的 <code>redirectPlugin</code> 放在它前面：
      </P>
      <Code
        lang="ts"
        code={`import { toSSG, redirectPlugin, defaultPlugin } from 'hono/ssg'

toSSG(app, fs, {
  plugins: [redirectPlugin(), defaultPlugin()],
})`}
      />

      <H2>常用选项</H2>
      <Code
        lang="ts"
        code={`await toSSG(app, {
  dir: './static',          // 输出目录
  concurrent: 10,           // 并发渲染的路由数
  beforeResponseHook: (path, res) => res,  // 响应钩子
  afterResponseHook: (path, res) => {},    // 完成后钩子
})`}
      />

      <Callout type="tip">
        <P>
          想了解 Hono 如何驱动一个完整的静态文档站（就像本站一样）？请参阅官方文档站的{' '}
          <a href="https://hono.dev/docs/helpers/ssg">SSG 页面</a>。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page