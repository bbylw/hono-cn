import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Ali Function Compute（阿里云函数计算）"
      path={path}
      lead="借助第三方适配器，Hono 可以运行在阿里云函数计算这一全托管、事件驱动的计算服务上。"
      {...nav}
    >
      <P>
        <a href="https://www.alibabacloud.com/en/product/function-compute">
          阿里云函数计算（Alibaba Cloud Function Compute）
        </a>
        是一个全托管的、事件驱动的计算服务。函数计算让你可以专注于编写和上传代码，
        而无需管理服务器等基础设施。
      </P>
      <P>
        本指南使用第三方适配器{' '}
        <a href="https://github.com/rwv/hono-alibaba-cloud-fc3-adapter">
          rwv/hono-alibaba-cloud-fc3-adapter
        </a>{' '}
        让 Hono 运行在阿里云函数计算上。
      </P>

      <H2>1. 搭建</H2>
      <Code
        lang="sh"
        file="终端"
        code={`mkdir my-app
cd my-app
npm i hono hono-alibaba-cloud-fc3-adapter
npm i -D @serverless-devs/s esbuild
mkdir src
touch src/index.ts
# or: yarn add hono hono-alibaba-cloud-fc3-adapter
#     yarn add -D @serverless-devs/s esbuild
# or: pnpm add hono hono-alibaba-cloud-fc3-adapter
#     pnpm add -D @serverless-devs/s esbuild
# or: bun add hono hono-alibaba-cloud-fc3-adapter
#     bun add -D esbuild @serverless-devs/s`}
      />

      <H2>2. Hello World</H2>
      <P>编辑 <code>src/index.ts</code>：</P>
      <Code
        lang="ts"
        file="src/index.ts"
        code={`import { Hono } from 'hono'
import { handle } from 'hono-alibaba-cloud-fc3-adapter'

const app = new Hono()

app.get('/', (c) => c.text('Hello Hono!'))

export const handler = handle(app)`}
      />

      <H2>3. 配置 serverless-devs</H2>
      <Callout type="info">
        <P>
          <a href="https://github.com/Serverless-Devs/Serverless-Devs">
            serverless-devs
          </a>{' '}
          是一个开源、开放的 Serverless
          开发者平台，致力于为开发者提供强大的工具链体系。通过该平台，开发者不仅可以一键体验多云
          Serverless 产品、快速部署 Serverless
          项目，还能在 Serverless
          应用的完整生命周期中管理项目，并且极其简单快速地将 serverless devs
          与其他工具/平台结合，进一步提升研发、运维的效率。
        </P>
      </Callout>
      <P>添加阿里云的 AccessKeyID 和 AccessKeySecret：</P>
      <Code
        lang="sh"
        code={`npx s config add
# Please select a provider: Alibaba Cloud (alibaba)
# Input your AccessKeyID & AccessKeySecret`}
      />
      <P>编辑 <code>s.yaml</code>：</P>
      <Code
        lang="yaml"
        file="s.yaml"
        code={`edition: 3.0.0
name: my-app
access: 'default'

vars:
  region: 'us-west-1'

resources:
  my-app:
    component: fc3
    props:
      region: \${vars.region}
      functionName: 'my-app'
      description: 'Hello World by Hono'
      runtime: 'nodejs20'
      code: ./dist
      handler: index.handler
      memorySize: 1024
      timeout: 300`}
      />
      <P>编辑 <code>package.json</code> 中的 <code>scripts</code> 部分：</P>
      <Code
        lang="json"
        file="package.json"
        code={`{
  "scripts": {
    "build": "esbuild --bundle --outfile=./dist/index.js --platform=node --target=node20 ./src/index.ts",
    "deploy": "s deploy -y"
  }
}`}
      />

      <H2>4. 部署</H2>
      <P>最后，运行命令进行部署：</P>
      <Code
        lang="sh"
        code={`npm run build # Compile the TypeScript code to JavaScript
npm run deploy # Deploy the function to Alibaba Cloud Function Compute`}
      />
    </DocPage>
  )
}

export default Page
