import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Supabase Functions"
      path={path}
      lead="Supabase Edge Functions 是全球分发的服务端 TypeScript 函数，结合 Hono 可以轻松构建边缘应用。"
      {...nav}
    >
      <P>
        <a href="https://supabase.com/">Supabase</a> 是 Firebase
        的开源替代方案，提供与 Firebase 类似的一整套工具，包括数据库、认证、存储，
        以及现在的 Serverless 函数。
      </P>
      <P>
        Supabase Edge Functions 是全球分发的服务端 TypeScript
        函数，运行在离用户更近的地方以提升性能。这些函数使用{' '}
        <a href="https://deno.com/">Deno</a>{' '}
        开发，带来了更好的安全性以及现代化的 JavaScript/TypeScript 运行时等优势。
      </P>
      <P>下面是如何开始使用 Supabase Edge Functions：</P>

      <H2>1. 搭建</H2>
      <H3>前提条件</H3>
      <P>
        开始之前，请确保你已经安装了 Supabase CLI。如果还没有安装，请按照
        <a href="https://supabase.com/docs/guides/cli/getting-started">
          官方文档
        </a>
        中的说明操作。
      </P>
      <H3>创建新项目</H3>
      <P>1. 打开你的终端或命令行。</P>
      <P>2. 运行以下命令，在本机的某个目录中创建一个新的 Supabase 项目：</P>
      <Code
        lang="sh"
        code={`supabase init`}
      />
      <P>这个命令会在当前目录中初始化一个新的 Supabase 项目。</P>
      <H3>添加 Edge Function</H3>
      <P>
        3. 在你的 Supabase 项目中，创建一个名为 <code>hello-world</code> 的新
        Edge Function：
      </P>
      <Code
        lang="sh"
        code={`supabase functions new hello-world`}
      />
      <P>这个命令会在你的项目中创建一个指定名称的新 Edge Function。</P>

      <H2>2. Hello World</H2>
      <P>
        修改文件 <code>supabase/functions/hello-world/index.ts</code>{' '}
        来编辑 <code>hello-world</code> 函数：
      </P>
      <Code
        lang="ts"
        file="supabase/functions/hello-world/index.ts"
        code={`import { Hono } from 'jsr:@hono/hono'

// change this to your function name
const functionName = 'hello-world'
const app = new Hono().basePath(\`/\${functionName}\`)

app.get('/hello', (c) => c.text('Hello from hono-server!'))

Deno.serve(app.fetch)`}
      />

      <H2>3. 运行</H2>
      <P>要在本地运行该函数，请使用以下命令：</P>
      <P>1. 使用以下命令来运行函数：</P>
      <Code
        lang="sh"
        code={`supabase start # start the supabase stack
supabase functions serve --no-verify-jwt # start the Functions watcher`}
      />
      <P>
        <code>--no-verify-jwt</code> 标志允许你在本地开发期间跳过 JWT 验证。
      </P>
      <P>
        2. 使用 cURL 或 Postman 向{' '}
        <code>http://127.0.0.1:54321/functions/v1/hello-world/hello</code>{' '}
        发起 GET 请求：
      </P>
      <Code
        lang="sh"
        code={`curl  --location  'http://127.0.0.1:54321/functions/v1/hello-world/hello'`}
      />
      <P>这个请求应该返回文本 "Hello from hono-server!"。</P>

      <H2>4. 部署</H2>
      <P>你可以用一条命令部署 Supabase 中的所有 Edge Functions：</P>
      <Code
        lang="sh"
        code={`supabase functions deploy`}
      />
      <P>或者，你也可以在 deploy 命令中指定函数名称，单独部署某个 Edge Function：</P>
      <Code
        lang="sh"
        code={`supabase functions deploy hello-world`}
      />
      <P>
        更多部署方式，请访问 Supabase 文档中的{' '}
        <a href="https://supabase.com/docs/guides/functions/deploy">
          Deploying to Production
        </a>
        。
      </P>
    </DocPage>
  )
}

export default Page
