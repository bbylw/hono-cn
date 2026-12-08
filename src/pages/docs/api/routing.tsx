import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="路由"
      path={path}
      lead="Hono 的路由灵活而直观。"
      {...nav}
    >
      <H2>基础</H2>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
const app = new Hono()

// HTTP 方法
app.get('/', (c) => c.text('GET /'))
app.post('/', (c) => c.text('POST /'))
app.put('/', (c) => c.text('PUT /'))
app.delete('/', (c) => c.text('DELETE /'))
app.query('/', (c) => c.text('QUERY /'))

// 通配符
app.get('/wild/*/card', (c) => {
  return c.text('GET /wild/*/card')
})

// 任意 HTTP 方法
app.all('/hello', (c) => c.text('Any Method /hello'))

// 自定义 HTTP 方法
app.on('PURGE', '/cache', (c) => c.text('PURGE Method /cache'))

// 多个方法
app.on(['PUT', 'DELETE'], '/post', (c) =>
  c.text('PUT or DELETE /post')
)

// 多个路径
app.on('GET', ['/hello', '/ja/hello', '/en/hello'], (c) =>
  c.text('Hello')
)`}
      />

      <H2>路径参数</H2>
      <Code
        lang="ts"
        code={`app.get('/user/:name', async (c) => {
  const name = c.req.param('name')
  // ...
})`}
      />
      <P>或者一次性获取全部参数：</P>
      <Code
        lang="ts"
        code={`app.get('/posts/:id/comment/:comment_id', async (c) => {
  const { id, comment_id } = c.req.param()
  // ...
})`}
      />

      <H2>可选参数</H2>
      <Code
        lang="ts"
        code={`// 会匹配 /api/animal 和 /api/animal/:type
app.get('/api/animal/:type?', (c) => c.text('Animal!'))`}
      />

      <H2>正则表达式</H2>
      <Code
        lang="ts"
        code={`app.get('/post/:date{[0-9]+}/:title{[a-z]+}', async (c) => {
  const { date, title } = c.req.param()
  // ...
})`}
      />

      <H2>包含斜杠</H2>
      <Code
        lang="ts"
        code={`app.get('/posts/:filename{.+\\.png}', async (c) => {
  // ...
})`}
      />

      <H2>链式路由</H2>
      <Code
        lang="ts"
        code={`app
  .get('/endpoint', (c) => {
    return c.text('GET /endpoint')
  })
  .post((c) => {
    return c.text('POST /endpoint')
  })
  .delete((c) => {
    return c.text('DELETE /endpoint')
  })`}
      />

      <H2>路由分组</H2>
      <P>可以使用 Hono 实例对路由分组，然后用 <code>route</code> 方法挂载到主应用中：</P>
      <Code
        lang="ts"
        code={`const book = new Hono()

book.get('/', (c) => c.text('List Books')) // GET /book
book.get('/:id', (c) => {
  // GET /book/:id
  const id = c.req.param('id')
  return c.text('Get Book: ' + id)
})
book.post('/', (c) => c.text('Create Book')) // POST /book

const app = new Hono()
app.route('/book', book)`}
      />
      <P>
        <code>route()</code> 的第一个参数是路径。路径中的 <code>*</code> 只匹配一个路径段，
        因此 <code>app.route('/book/*', book)</code> 会把路由放在{' '}
        <code>/book/&lt;任意段&gt;/</code> 下，而不是 <code>/book</code> 下。
      </P>

      <H2>不改变基路径的分组</H2>
      <Code
        lang="ts"
        code={`const book = new Hono()
book.get('/book', (c) => c.text('List Books')) // GET /book
book.post('/book', (c) => c.text('Create Book')) // POST /book

const user = new Hono().basePath('/user')
user.get('/', (c) => c.text('List Users')) // GET /user
user.post('/', (c) => c.text('Create User')) // POST /user

const app = new Hono()
app.route('/', book) // 处理 /book
app.route('/', user) // 处理 /user`}
      />

      <H2>基路径</H2>
      <Code
        lang="ts"
        code={`const api = new Hono().basePath('/api')
api.get('/book', (c) => c.text('List Books')) // GET /api/book`}
      />

      <H2>基于主机名的路由</H2>
      <Code
        lang="ts"
        code={`const app = new Hono({
  getPath: (req) => req.url.replace(/^https?:\\/([^?]+).*$/, '\$1'),
})

app.get('/www1.example.com/hello', (c) => c.text('hello www1'))
app.get('/www2.example.com/hello', (c) => c.text('hello www2'))`}
      />

      <H2>基于 host 请求头的路由</H2>
      <P>
        在 Hono 构造函数中设置 <code>getPath()</code>，也可以根据 <code>host</code>{' '}
        请求头的值进行路由：
      </P>
      <Code
        lang="ts"
        code={`const app = new Hono({
  getPath: (req) =>
    '/' +
    req.headers.get('host') +
    req.url.replace(/^https?:\\/\\/[^/]+(\\/[^?]*).*/, '\$1'),
})

app.get('/www1.example.com/hello', (c) => c.text('hello www1'))

// 下面的请求会命中上面的路由：
// new Request('http://www1.example.com/hello', {
//   headers: { host: 'www1.example.com' },
// })`}
      />
      <P>借此还可以根据 <code>User-Agent</code> 请求头等条件改变路由结果。</P>

      <H2>路由优先级</H2>
      <P>处理器或中间件会按照注册顺序执行：</P>
      <Code
        lang="ts"
        code={`app.get('/book/a', (c) => c.text('a')) // a
app.get('/book/:slug', (c) => c.text('common')) // common`}
      />
      <Code
        lang="text"
        file="结果"
        code={`GET /book/a ---> a
GET /book/b ---> common`}
      />
      <P>当处理器执行后，流程会停止。如果想要一个「兜底」处理器，请把它写在其他处理器下面：</P>
      <Code
        lang="ts"
        code={`app.get('/bar', (c) => c.text('bar')) // bar
app.get('*', (c) => c.text('fallback')) // fallback`}
      />

      <Callout type="warning">
        <P>
          分组路由的注册顺序容易出错。假设 <code>app.route('/two', two)</code> 在{' '}
          <code>two.route('/three', three)</code> 之前执行，由于 <code>two</code> 此时还没有路由，
          <code>GET /two/three/hi</code> 会返回 404。请务必保证子路由先注册、再挂载。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page
