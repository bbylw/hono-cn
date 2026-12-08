import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Azure Functions"
      path={path}
      lead="借助 Azure Functions Adapter，Hono 可以运行在 Microsoft Azure 的 Serverless 平台上。"
      {...nav}
    >
      <P>
        <a href="https://azure.microsoft.com/en-us/products/functions">
          Azure Functions
        </a>{' '}
        是 Microsoft Azure 提供的 Serverless
        平台。你的代码会在事件触发时运行，底层计算资源由它自动管理。
      </P>
      <P>
        Hono 最初并不是为 Azure Functions 设计的，但借助{' '}
        <a href="https://github.com/Marplex/hono-azurefunc-adapter">
          Azure Functions Adapter
        </a>
        ，它同样可以运行在上面。
      </P>
      <P>
        它适用于运行在 Node.js 18 及以上版本上的 Azure Functions <strong>V4</strong>。
      </P>

      <H2>1. 安装 CLI</H2>
      <P>
        要创建 Azure Function，你必须先安装{' '}
        <a href="https://learn.microsoft.com/en-us/azure/azure-functions/create-first-function-cli-typescript?pivots=nodejs-model-v4#install-the-azure-functions-core-tools">
          Azure Functions Core Tools
        </a>
        。
      </P>
      <P>在 macOS 上：</P>
      <Code
        lang="sh"
        code={`brew tap azure/functions
brew install azure-functions-core-tools@4`}
      />
      <P>其他操作系统的安装方式请参见：</P>
      <List
        items={[
          <a href="https://learn.microsoft.com/en-us/azure/azure-functions/create-first-function-cli-typescript?pivots=nodejs-model-v4#install-the-azure-functions-core-tools">
            Install the Azure Functions Core Tools | Microsoft Learn
          </a>,
        ]}
      />

      <H2>2. 搭建</H2>
      <P>在当前文件夹中创建一个 TypeScript Node.js V4 项目：</P>
      <Code
        lang="sh"
        code={`func init --typescript`}
      />
      <P>
        修改 host 的默认路由前缀。把下面的属性添加到 <code>host.json</code>{' '}
        根 JSON 对象中：
      </P>
      <Code
        lang="json"
        file="host.json"
        code={`"extensions": {
    "http": {
        "routePrefix": ""
    }
}`}
      />
      <Callout type="info">
        <P>
          Azure Functions 的默认路由前缀是 <code>/api</code>。
          如果你没有按上面的方式修改它，请确保所有 Hono 路由都以{' '}
          <code>/api</code> 开头。
        </P>
      </Callout>
      <P>现在你可以安装 Hono 和 Azure Functions Adapter 了：</P>
      <Code
        lang="sh"
        file="终端"
        code={`npm i @marplex/hono-azurefunc-adapter hono
# or: yarn add @marplex/hono-azurefunc-adapter hono
# or: pnpm add @marplex/hono-azurefunc-adapter hono
# or: bun add @marplex/hono-azurefunc-adapter hono`}
      />

      <H2>3. Hello World</H2>
      <P>创建 <code>src/app.ts</code>：</P>
      <Code
        lang="ts"
        file="src/app.ts"
        code={`// src/app.ts
import { Hono } from 'hono'
const app = new Hono()

app.get('/', (c) => c.text('Hello Azure Functions!'))

export default app`}
      />
      <P>创建 <code>src/functions/httpTrigger.ts</code>：</P>
      <Code
        lang="ts"
        file="src/functions/httpTrigger.ts"
        code={`// src/functions/httpTrigger.ts
import { app } from '@azure/functions'
import { azureHonoHandler } from '@marplex/hono-azurefunc-adapter'
import honoApp from '../app'

app.http('httpTrigger', {
  methods: [
    //Add all your supported HTTP methods here
    'GET',
    'POST',
    'DELETE',
    'PUT',
  ],
  authLevel: 'anonymous',
  route: '{*proxy}',
  handler: azureHonoHandler(honoApp.fetch),
})`}
      />

      <H2>4. 运行</H2>
      <P>
        在本地运行开发服务器，然后在浏览器中访问{' '}
        <code>http://localhost:7071</code>：
      </P>
      <Code
        lang="sh"
        file="终端"
        code={`npm run start
# or: yarn start / pnpm start / bun run start`}
      />

      <H2>5. 部署</H2>
      <Callout type="info">
        <P>
          在部署到 Azure 之前，你需要在云基础设施中创建一些资源。请访问 Microsoft
          文档{' '}
          <a href="https://learn.microsoft.com/en-us/azure/azure-functions/create-first-function-cli-typescript?pivots=nodejs-model-v4&tabs=windows%2Cazure-cli%2Cbrowser#create-supporting-azure-resources-for-your-function">
            Create supporting Azure resources for your function
          </a>
          。
        </P>
      </Callout>
      <P>为部署构建项目：</P>
      <Code
        lang="sh"
        file="终端"
        code={`npm run build
# or: yarn build / pnpm build / bun run build`}
      />
      <P>
        把项目部署到 Azure 云上的 function app。将其中的{' '}
        <code>&lt;YourFunctionAppName&gt;</code> 替换为你的应用名称：
      </P>
      <Code
        lang="sh"
        code={`func azure functionapp publish <YourFunctionAppName>`}
      />
    </DocPage>
  )
}

export default Page
