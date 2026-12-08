import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Service Worker"
      path={path}
      lead="借助 Service Worker 适配器，你可以把 Hono 应用作为 FetchEvent 处理器运行在浏览器中。"
      {...nav}
    >
      <P>
        <a href="https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API">
          Service Worker
        </a>{' '}
        是一种在浏览器后台运行的脚本，用于处理缓存、推送通知等任务。使用
        Service Worker 适配器，你可以把用 Hono 创建的应用作为{' '}
        <a href="https://developer.mozilla.org/en-US/docs/Web/API/FetchEvent">
          FetchEvent
        </a>{' '}
        处理器运行在浏览器中。
      </P>
      <P>
        本页展示了一个使用 <a href="https://vitejs.dev/">Vite</a>{' '}
        创建项目的示例。
      </P>

      <H2>1. 搭建</H2>
      <P>首先，创建项目目录并进入：</P>
      <Code
        lang="sh"
        code={`mkdir my-app
cd my-app`}
      />
      <P>创建项目所需的文件。用以下内容创建一个 <code>package.json</code> 文件：</P>
      <Code
        lang="json"
        file="package.json"
        code={`{
  "name": "my-app",
  "private": true,
  "scripts": {
    "dev": "vite dev"
  },
  "type": "module"
}`}
      />
      <P>同样，用以下内容创建一个 <code>tsconfig.json</code> 文件：</P>
      <Code
        lang="json"
        file="tsconfig.json"
        code={`{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "lib": ["ES2020", "DOM", "WebWorker"],
    "moduleResolution": "bundler"
  },
  "include": ["./"],
  "exclude": ["node_modules"]
}`}
      />
      <P>接下来，安装所需的模块：</P>
      <Code
        lang="sh"
        file="终端"
        code={`npm i hono
npm i -D vite
# or: yarn add hono && yarn add -D vite
# or: pnpm add hono && pnpm add -D vite
# or: bun add hono && bun add -D vite`}
      />

      <H2>2. Hello World</H2>
      <P>编辑 <code>index.html</code>：</P>
      <Code
        lang="html"
        file="index.html"
        code={`<!doctype html>
<html>
  <body>
    <a href="/sw">Hello World by Service Worker</a>
    <script type="module" src="/main.ts"></script>
  </body>
</html>`}
      />
      <P>
        <code>main.ts</code> 是用于注册 Service Worker 的脚本：
      </P>
      <Code
        lang="ts"
        file="main.ts"
        code={`function register() {
  navigator.serviceWorker
    .register('/sw.ts', { scope: '/sw', type: 'module' })
    .then(
      function (_registration) {
        console.log('Register Service Worker: Success')
      },
      function (_error) {
        console.log('Register Service Worker: Error')
      }
    )
}
function start() {
  navigator.serviceWorker
    .getRegistrations()
    .then(function (registrations) {
      for (const registration of registrations) {
        console.log('Unregister Service Worker')
        registration.unregister()
      }
      register()
    })
}
start()`}
      />
      <P>
        在 <code>sw.ts</code> 中，使用 Hono 创建应用，并通过 Service Worker
        适配器的 <code>handle</code> 函数把它注册到 <code>fetch</code>{' '}
        事件上。这样 Hono 应用就可以拦截对 <code>/sw</code> 的访问。
      </P>
      <Code
        lang="ts"
        file="sw.ts"
        code={`// To support types
// https://github.com/microsoft/TypeScript/issues/14877
declare const self: ServiceWorkerGlobalScope

import { Hono } from 'hono'
import { handle } from 'hono/service-worker'

const app = new Hono().basePath('/sw')
app.get('/', (c) => c.text('Hello World'))

self.addEventListener('fetch', handle(app))`}
      />
      <H3>使用 fire()</H3>
      <P>
        <code>fire()</code> 函数会自动为你调用{' '}
        <code>addEventListener('fetch', handle(app))</code>，让代码更简洁：
      </P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import { fire } from 'hono/service-worker'

const app = new Hono().basePath('/sw')
app.get('/', (c) => c.text('Hello World'))

fire(app)`}
      />

      <H2>3. 运行</H2>
      <P>启动开发服务器：</P>
      <Code
        lang="sh"
        file="终端"
        code={`npm run dev
# or: yarn dev / pnpm run dev / bun run dev`}
      />
      <P>
        默认情况下，开发服务器会运行在 <code>5173</code> 端口。在浏览器中访问{' '}
        <code>http://localhost:5173/</code> 以完成 Service Worker
        的注册。然后访问 <code>/sw</code> 即可看到来自 Hono 应用的响应。
      </P>
    </DocPage>
  )
}

export default Page
