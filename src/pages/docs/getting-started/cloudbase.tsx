import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Tencent CloudBase（腾讯云开发）"
      path={path}
      lead="腾讯云 CloudBase 的 HTTP 云函数以普通 Node.js 进程运行，@hono/node-server 可直接使用，无需额外适配器。"
      {...nav}
    >
      <P>
        <a href="https://docs.cloudbase.net/en/">Tencent CloudBase（腾讯云开发）</a>{' '}
        是腾讯云提供的 Serverless 后端平台。
        <a href="https://docs.cloudbase.net/en/cloud-function/develop/how-to-writing-functions-code">
          HTTP 云函数
        </a>{' '}
        以普通 Node.js 进程运行：你的应用监听 <code>9000</code> 端口，CloudBase 通过{' '}
        <a href="https://docs.cloudbase.net/en/cloud-function/develop/scf-bootstrap">
          scf_bootstrap
        </a>{' '}
        启动它。<a href="https://github.com/honojs/node-server">@hono/node-server</a>{' '}
        可以直接使用，不需要额外的 Hono 适配器。
      </P>

      <H2>1. 搭建</H2>
      <P>
        使用 <code>create-hono</code> 命令创建项目，并选择 <code>nodejs</code> 模板：
      </P>
      <Code
        lang="sh"
        file="终端"
        code={`npm create hono@latest my-app
cd my-app
npm i
# 或：yarn create hono my-app / pnpm create hono my-app / bun create hono@latest my-app`}
      />

      <H2>2. Hello World</H2>
      <P>
        编辑 <code>src/index.ts</code>。CloudBase HTTP 云函数要求监听 <code>9000</code> 端口：
      </P>
      <Code
        lang="ts"
        file="src/index.ts"
        code={`import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => c.text('Hello CloudBase!'))

serve({
  fetch: app.fetch,
  port: 9000,
})`}
      />

      <H2>3. 运行</H2>
      <Code
        lang="sh"
        file="终端"
        code={`npm run dev`}
      />
      <P>
        然后在浏览器中访问 <code>http://localhost:9000</code>。
      </P>

      <H2>4. 启动脚本</H2>
      <P>
        在项目根目录创建无扩展名的 <code>scf_bootstrap</code> 文件，并赋予可执行权限：
      </P>
      <Code
        lang="sh"
        file="scf_bootstrap"
        code={`#!/bin/bash
/var/lang/node20/bin/node dist/index.js`}
      />
      <Code
        lang="sh"
        file="终端"
        code={`chmod +x scf_bootstrap`}
      />
      <Callout type="info">
        <P>
          请使用 LF 换行。Node 路径必须与函数运行时一致；<code>/var/lang/node20/bin/node</code>{' '}
          对应 Node.js 20.19。
        </P>
      </Callout>

      <H2>5. 部署</H2>
      <P>
        构建应用后，用{' '}
        <a href="https://docs.cloudbase.net/en/cli-v1/functions/deploy">CloudBase CLI</a>{' '}
        部署一个 HTTP 云函数（Node.js 20.19）：
      </P>
      <Code
        lang="sh"
        file="终端"
        code={`npm run build
tcb fn deploy <function-name> --httpFn`}
      />
      <P>
        如需通过控制台 ZIP 上传，请参阅{' '}
        <a href="https://docs.cloudbase.net/en/cloud-function/quickstart/httpfunc/nodejs">
          Node.js HTTP 函数快速开始
        </a>
        。
      </P>
    </DocPage>
  )
}

export default Page
