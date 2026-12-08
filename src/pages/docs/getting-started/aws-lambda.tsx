import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="AWS Lambda"
      path={path}
      lead="Hono 可以运行在 AWS Lambda 上，这是 Amazon Web Services 提供的 Serverless 平台。"
      {...nav}
    >
      <P>
        AWS Lambda 是 Amazon Web Services 提供的 Serverless
        平台。你的代码会在事件触发时运行，底层计算资源由它自动管理。
      </P>
      <P>
        Hono 可以运行在 Node.js 18+ 环境的 AWS Lambda 上。
      </P>

      <H2>1. 搭建</H2>
      <P>
        在 AWS Lambda 上创建应用时，使用{' '}
        <a href="https://docs.aws.amazon.com/cdk/v2/guide/home.html">CDK</a>{' '}
        可以方便地配置 IAM Role、API Gateway 等资源。
      </P>
      <P>使用 <code>cdk</code> CLI 初始化项目：</P>
      <Code
        lang="sh"
        file="终端"
        code={`mkdir my-app
cd my-app
cdk init app -l typescript
npm i hono
npm i -D esbuild
mkdir lambda
touch lambda/index.ts
# or: yarn add hono / pnpm add hono / bun add hono
# or: yarn add -D esbuild / pnpm add -D esbuild / bun add -D esbuild`}
      />

      <H2>2. Hello World</H2>
      <P>编辑 <code>lambda/index.ts</code>：</P>
      <Code
        lang="ts"
        file="lambda/index.ts"
        code={`import { Hono } from 'hono'
import { handle } from 'hono/aws-lambda'

const app = new Hono()

app.get('/', (c) => c.text('Hello Hono!'))

export const handler = handle(app)`}
      />

      <H2>3. 部署</H2>
      <P>编辑 <code>lib/my-app-stack.ts</code>：</P>
      <Code
        lang="ts"
        file="lib/my-app-stack.ts"
        code={`import * as cdk from 'aws-cdk-lib'
import { Construct } from 'constructs'
import * as lambda from 'aws-cdk-lib/aws-lambda'
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs'

export class MyAppStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props)

    const fn = new NodejsFunction(this, 'lambda', {
      entry: 'lambda/index.ts',
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_22_X,
    })
    const fnUrl = fn.addFunctionUrl({
      authType: lambda.FunctionUrlAuthType.NONE,
    })
    new cdk.CfnOutput(this, 'lambdaUrl', {
      value: fnUrl.url!,
    })
  }
}`}
      />
      <P>最后，运行命令进行部署：</P>
      <Code
        lang="sh"
        code={`cdk deploy`}
      />

      <H2>返回二进制数据</H2>
      <P>
        Hono 支持以二进制数据作为响应。在 Lambda
        中，返回二进制数据需要进行 base64 编码。当{' '}
        <code>Content-Type</code> 头被设置为二进制类型时，Hono
        会自动将数据编码为 base64。
      </P>
      <Code
        lang="ts"
        code={`app.get('/binary', async (c) => {
  // ...
  c.status(200)
  c.header('Content-Type', 'image/png') // means binary data
  return c.body(buffer) // supports \`ArrayBufferLike\` type, encoded to base64.
})`}
      />

      <H2>访问 AWS Lambda 对象</H2>
      <P>
        在 Hono 中，你可以通过绑定 <code>LambdaEvent</code>、
        <code>LambdaContext</code> 类型并使用 <code>c.env</code> 来访问 AWS
        Lambda 的 Events 和 Context：
      </P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import type { LambdaEvent, LambdaContext } from 'hono/aws-lambda'
import { handle } from 'hono/aws-lambda'

type Bindings = {
  event: LambdaEvent
  lambdaContext: LambdaContext
}

const app = new Hono<{ Bindings: Bindings }>()

app.get('/aws-lambda-info/', (c) => {
  return c.json({
    isBase64Encoded: c.env.event.isBase64Encoded,
    awsRequestId: c.env.lambdaContext.awsRequestId,
  })
})

export const handler = handle(app)`}
      />

      <H2>访问 RequestContext</H2>
      <P>
        在 Hono 中，你可以通过绑定 <code>LambdaEvent</code> 类型并使用{' '}
        <code>c.env.event.requestContext</code> 来访问 AWS Lambda
        的请求上下文：
      </P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import type { LambdaEvent } from 'hono/aws-lambda'
import { handle } from 'hono/aws-lambda'

type Bindings = {
  event: LambdaEvent
}

const app = new Hono<{ Bindings: Bindings }>()

app.get('/custom-context/', (c) => {
  const lambdaContext = c.env.event.requestContext
  return c.json(lambdaContext)
})

export const handler = handle(app)`}
      />
      <H3>v3.10.0 之前（已废弃）</H3>
      <P>
        你可以通过绑定 <code>ApiGatewayRequestContext</code> 类型并使用{' '}
        <code>c.env</code> 来访问 AWS Lambda 的请求上下文：
      </P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import type { ApiGatewayRequestContext } from 'hono/aws-lambda'
import { handle } from 'hono/aws-lambda'

type Bindings = {
  requestContext: ApiGatewayRequestContext
}

const app = new Hono<{ Bindings: Bindings }>()

app.get('/custom-context/', (c) => {
  const lambdaContext = c.env.requestContext
  return c.json(lambdaContext)
})

export const handler = handle(app)`}
      />

      <H2>Lambda 响应流</H2>
      <P>
        通过修改 AWS Lambda 的调用模式，你可以实现
        <a href="https://aws.amazon.com/blogs/compute/introducing-aws-lambda-response-streaming/">
          流式响应（Streaming Response）
        </a>
        ：
      </P>
      <Code
        lang="diff"
        code={`fn.addFunctionUrl({
  authType: lambda.FunctionUrlAuthType.NONE,
+  invokeMode: lambda.InvokeMode.RESPONSE_STREAM,
})`}
      />
      <P>
        通常，该实现需要使用 <code>awslambda.streamifyResponse</code> 把数据块写入{' '}
        <code>NodeJS.WritableStream</code>，但借助 AWS Lambda Adaptor，你只需使用{' '}
        <code>streamHandle</code> 代替 <code>handle</code>，即可实现 Hono
        传统的流式响应。
      </P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import { streamHandle } from 'hono/aws-lambda'
import { streamText } from 'hono/streaming'

const app = new Hono()

app.get('/stream', async (c) => {
  return streamText(c, async (stream) => {
    for (let i = 0; i < 3; i++) {
      await stream.writeln(\`\${i}\`)
      await stream.sleep(1)
    }
  })
})

export const handler = streamHandle(app)`}
      />
    </DocPage>
  )
}

export default Page
