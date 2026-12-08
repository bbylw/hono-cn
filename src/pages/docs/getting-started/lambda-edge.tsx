import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Lambda@Edge"
      path={path}
      lead="Hono 支持 Lambda@Edge，让你可以在 Amazon CloudFront 的边缘节点上运行 Lambda 函数。"
      {...nav}
    >
      <P>
        <a href="https://aws.amazon.com/lambda/edge/">Lambda@Edge</a> 是 Amazon
        Web Services 提供的 Serverless 平台。它允许你在 Amazon CloudFront
        的边缘节点上运行 Lambda 函数，从而自定义 HTTP 请求/响应的行为。
      </P>
      <P>Hono 支持 Node.js 18+ 环境的 Lambda@Edge。</P>

      <H2>1. 搭建</H2>
      <P>
        在 Lambda@Edge 上创建应用时，使用{' '}
        <a href="https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-cdk.html">
          CDK
        </a>{' '}
        可以方便地配置 CloudFront、IAM Role、API Gateway 等资源。
      </P>
      <P>使用 <code>cdk</code> CLI 初始化项目：</P>
      <Code
        lang="sh"
        file="终端"
        code={`mkdir my-app
cd my-app
cdk init app -l typescript
npm i hono
mkdir lambda
# or: yarn add hono / pnpm add hono / bun add hono`}
      />

      <H2>2. Hello World</H2>
      <P>编辑 <code>lambda/index_edge.ts</code>：</P>
      <Code
        lang="ts"
        file="lambda/index_edge.ts"
        code={`import { Hono } from 'hono'
import { handle } from 'hono/lambda-edge'

const app = new Hono()

app.get('/', (c) => c.text('Hello Hono on Lambda@Edge!'))

export const handler = handle(app)`}
      />

      <H2>3. 部署</H2>
      <P>编辑 <code>bin/my-app.ts</code>：</P>
      <Code
        lang="ts"
        file="bin/my-app.ts"
        code={`#!/usr/bin/env node
import 'source-map-support/register'
import * as cdk from 'aws-cdk-lib'
import { MyAppStack } from '../lib/my-app-stack'

const app = new cdk.App()
new MyAppStack(app, 'MyAppStack', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: 'us-east-1',
  },
})`}
      />
      <P>编辑 <code>lambda/cdk-stack.ts</code>：</P>
      <Code
        lang="ts"
        file="lambda/cdk-stack.ts"
        code={`import { Construct } from 'constructs'
import * as cdk from 'aws-cdk-lib'
import * as cloudfront from 'aws-cdk-lib/aws-cloudfront'
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins'
import * as lambda from 'aws-cdk-lib/aws-lambda'
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs'
import * as s3 from 'aws-cdk-lib/aws-s3'

export class MyAppStack extends cdk.Stack {
  public readonly edgeFn: lambda.Function

  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props)
    const edgeFn = new NodejsFunction(this, 'edgeViewer', {
      entry: 'lambda/index_edge.ts',
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_20_X,
    })

    // Upload any html
    const originBucket = new s3.Bucket(this, 'originBucket')

    new cloudfront.Distribution(this, 'Cdn', {
      defaultBehavior: {
        origin: new origins.S3Origin(originBucket),
        edgeLambdas: [
          {
            functionVersion: edgeFn.currentVersion,
            eventType: cloudfront.LambdaEdgeEventType.VIEWER_REQUEST,
          },
        ],
      },
    })
  }
}`}
      />
      <P>最后，运行命令进行部署：</P>
      <Code
        lang="sh"
        code={`cdk deploy`}
      />

      <H2>Callback</H2>
      <P>
        如果你想添加 Basic 认证，并在验证通过后继续处理请求，可以使用{' '}
        <code>c.env.callback()</code>：
      </P>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import { basicAuth } from 'hono/basic-auth'
import type { Callback, CloudFrontRequest } from 'hono/lambda-edge'
import { handle } from 'hono/lambda-edge'

type Bindings = {
  callback: Callback
  request: CloudFrontRequest
}

const app = new Hono<{ Bindings: Bindings }>()

app.get(
  '*',
  basicAuth({
    username: 'hono',
    password: 'acoolproject',
  })
)

app.get('/', async (c, next) => {
  await next()
  c.env.callback(null, c.env.request)
})

export const handler = handle(app)`}
      />
    </DocPage>
  )
}

export default Page
