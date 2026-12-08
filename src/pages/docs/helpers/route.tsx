import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Route"
      path={path}
      lead="Route 帮助器提供增强的路由信息，用于调试和中间件开发。"
      {...nav}
    >
      <P>
        Route 帮助器提供增强的路由信息，用于调试和中间件开发。它允许你访问关于已匹配路由以及当前正在处理的路由的详细信息。
      </P>

      <H2>导入</H2>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import {
  matchedRoutes,
  routePath,
  baseRoutePath,
  basePath,
} from 'hono/route'`}
      />

      <H2>用法</H2>

      <H3>基本路由信息</H3>
      <Code
        lang="ts"
        code={`const app = new Hono()

app.get('/posts/:id', (c) => {
  const currentPath = routePath(c) // '/posts/:id'
  const routes = matchedRoutes(c) // Array of matched routes

  return c.json({
    path: currentPath,
    totalRoutes: routes.length,
  })
})`}
      />

      <H3>配合子应用使用</H3>
      <Code
        lang="ts"
        code={`const app = new Hono()
const apiApp = new Hono()

apiApp.get('/posts/:id', (c) => {
  return c.json({
    routePath: routePath(c), // '/api/posts/:id'
    baseRoutePath: baseRoutePath(c), // '/api'
    basePath: basePath(c), // '/api' (with actual params)
  })
})

app.route('/api', apiApp)`}
      />

      <H2>matchedRoutes()</H2>
      <P>
        返回一个数组，包含与当前请求匹配的所有路由（包括中间件）。
      </P>
      <Code
        lang="ts"
        code={`app.all('/api/*', (c, next) => {
  console.log('API middleware')
  return next()
})

app.get('/api/users/:id', (c) => {
  const routes = matchedRoutes(c)
  // Returns: [
  //   { method: 'ALL', path: '/api/*', handler: [Function] },
  //   { method: 'GET', path: '/api/users/:id', handler: [Function] }
  // ]
  return c.json({ routes: routes.length })
})`}
      />

      <H2>routePath()</H2>
      <P>返回为当前处理器注册的路由路径模式。</P>
      <Code
        lang="ts"
        code={`app.get('/posts/:id', (c) => {
  console.log(routePath(c)) // '/posts/:id'
  return c.text('Post details')
})`}
      />

      <H3>配合 index 参数使用</H3>
      <P>
        你可以选择性地传入一个 index 参数，以获取特定位置上的路由路径，类似于{' '}
        <code>Array.prototype.at()</code>。
      </P>
      <Code
        lang="ts"
        code={`app.all('/api/*', (c, next) => {
  return next()
})

app.get('/api/users/:id', (c) => {
  console.log(routePath(c, 0)) // '/api/*' (first matched route)
  console.log(routePath(c, -1)) // '/api/users/:id' (last matched route)
  return c.text('User details')
})`}
      />

      <H2>baseRoutePath()</H2>
      <P>返回当前路由在路由中所指定的基础路径模式。</P>
      <Code
        lang="ts"
        code={`const subApp = new Hono()
subApp.get('/posts/:id', (c) => {
  return c.text(baseRoutePath(c)) // '/:sub'
})

app.route('/:sub', subApp)`}
      />

      <H3>配合 index 参数使用</H3>
      <P>
        你可以选择性地传入一个 index 参数，以获取特定位置上的基础路由路径，类似于{' '}
        <code>Array.prototype.at()</code>。
      </P>
      <Code
        lang="ts"
        code={`app.all('/api/*', (c, next) => {
  return next()
})

const subApp = new Hono()
subApp.get('/users/:id', (c) => {
  console.log(baseRoutePath(c, 0)) // '/' (first matched route)
  console.log(baseRoutePath(c, -1)) // '/api' (last matched route)
  return c.text('User details')
})

app.route('/api', subApp)`}
      />

      <H2>basePath()</H2>
      <P>返回带有从实际请求中嵌入参数的基础路径。</P>
      <Code
        lang="ts"
        code={`const subApp = new Hono()
subApp.get('/posts/:id', (c) => {
  return c.text(basePath(c)) // '/api' (for request to '/api/posts/123')
})

app.route('/:sub', subApp)`}
      />
    </DocPage>
  )
}

export default Page
