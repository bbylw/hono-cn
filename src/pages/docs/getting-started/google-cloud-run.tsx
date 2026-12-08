import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, Code, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Google Cloud Run"
      path={path}
      lead="Google Cloud Run 使用容器运行你的服务，借助 Hono 你可以自由选择任意运行时进行部署。"
      {...nav}
    >
      <P>
        <a href="https://cloud.google.com/run">Google Cloud Run</a> 是 Google
        Cloud 构建的 Serverless
        平台。你的代码会在事件触发时运行，底层计算资源由 Google 自动管理。
      </P>
      <P>
        Google Cloud Run 使用容器来运行你的服务。这意味着只要提供一个
        Dockerfile，你就可以使用任何喜欢的运行时（例如 Deno 或
        Bun）。如果没有提供 Dockerfile，Google Cloud Run 会使用默认的 Node.js
        buildpack。
      </P>
      <P>本指南假设你已经拥有 Google Cloud 账号和结算账号。</P>

      <H2>1. 安装 CLI</H2>
      <P>
        使用 Google Cloud Platform 时，最简单的方式是使用{' '}
        <a href="https://cloud.google.com/sdk/docs/install">gcloud CLI</a>。
      </P>
      <P>例如，在 macOS 上使用 Homebrew：</P>
      <Code
        lang="sh"
        code={`brew install --cask gcloud-cli`}
      />
      <P>使用 CLI 进行身份验证：</P>
      <Code
        lang="sh"
        code={`gcloud auth login`}
      />

      <H2>2. 项目配置</H2>
      <P>创建一个项目，并在提示时接受自动生成的项目 ID：</P>
      <Code
        lang="sh"
        code={`gcloud projects create --set-as-default --name="my app"`}
      />
      <P>
        为项目 ID 和项目编号创建环境变量，方便复用。项目可能需要大约 30
        秒才能通过 <code>gcloud projects list</code> 命令成功返回。
      </P>
      <Code
        lang="sh"
        code={`PROJECT_ID=$(gcloud projects list \\
    --format='value(projectId)' \\
    --filter='name="my app"')

PROJECT_NUMBER=$(gcloud projects list \\
    --format='value(projectNumber)' \\
    --filter='name="my app"')

echo $PROJECT_ID $PROJECT_NUMBER`}
      />
      <P>查找你的结算账号 ID：</P>
      <Code
        lang="sh"
        code={`gcloud billing accounts list`}
      />
      <P>将上一步命令得到的结算账号添加到项目中：</P>
      <Code
        lang="sh"
        code={`gcloud billing projects link $PROJECT_ID \\
    --billing-account=[billing_account_id]`}
      />
      <P>启用所需的 API：</P>
      <Code
        lang="sh"
        code={`gcloud services enable run.googleapis.com \\
    cloudbuild.googleapis.com`}
      />
      <P>更新服务账号权限，使其能够访问 Cloud Build：</P>
      <Code
        lang="sh"
        code={`gcloud projects add-iam-policy-binding $PROJECT_ID \\
    --member=serviceAccount:$PROJECT_NUMBER-compute@developer.gserviceaccount.com \\
    --role=roles/run.builder`}
      />

      <H2>3. Hello World</H2>
      <P>使用 <code>create-hono</code> 命令开始你的项目，选择 <code>nodejs</code>：</P>
      <Code
        lang="sh"
        code={`npm create hono@latest my-app`}
      />
      <P>进入 <code>my-app</code> 目录并安装依赖：</P>
      <Code
        lang="sh"
        code={`cd my-app
npm i`}
      />
      <P>把 <code>src/index.ts</code> 中的端口改为 <code>8080</code>：</P>
      <Code
        lang="ts"
        file="src/index.ts"
        code={`import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

serve({
  fetch: app.fetch,
  port: 3000 // [!code --]
  port: 8080 // [!code ++]
}, (info) => {
  console.log(\`Server is running on http://localhost:\${info.port}\`)
})`}
      />
      <P>
        在本地运行开发服务器，然后在浏览器中访问{' '}
        <code>http://localhost:8080</code>：
      </P>
      <Code
        lang="sh"
        code={`npm run dev`}
      />

      <H2>4. 部署</H2>
      <P>开始部署，并按照交互式提示操作（例如选择区域）：</P>
      <Code
        lang="sh"
        code={`gcloud run deploy my-app --source . --allow-unauthenticated`}
      />

      <H2>切换运行时</H2>
      <P>
        如果你想使用 Deno 或 Bun 运行时（或自定义的 Node.js 容器）进行部署，
        可以添加一个符合你所需环境的 <code>Dockerfile</code>（以及可选的{' '}
        <code>.dockerignore</code>）。
      </P>
      <P>有关容器化的信息，请参阅：</P>
      <List
        items={[
          <a href="/docs/getting-started/nodejs#building-deployment">Node.js</a>,
          <a href="https://bun.com/guides/ecosystem/docker">Bun</a>,
          <a href="https://docs.deno.com/examples/google_cloud_run_tutorial">Deno</a>,
        ]}
      />
    </DocPage>
  )
}

export default Page
