import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="create-hono"
      path={path}
      lead="create-hono 是 Hono 官方的脚手架工具，一条命令即可创建面向任意平台的项目。"
      {...nav}
    >
      <H2>快速开始</H2>
      <P>使用你喜欢的包管理器运行：</P>
      <Code
        lang="sh"
        file="终端"
        code={`npm create hono@latest my-app
# 或
yarn create hono my-app
# 或
pnpm create hono@latest my-app
# 或
bun create hono@latest my-app
# 或
deno init --npm hono@latest my-app`}
      />

      <H2>选择模板</H2>
      <P>随后会提示你选择模板：</P>
      <Code
        lang="text"
        file="交互提示"
        code={`? Which template do you want to use?
    aws-lambda
    bun
    cloudflare-pages
❯   cloudflare-workers
    deno
    fastly
    nextjs
    nodejs
    vercel`}
      />

      <H2>安装与启动</H2>
      <Code
        lang="sh"
        file="终端"
        code={`cd my-app
npm i
npm run dev`}
      />

      <H2>可用模板</H2>
      <List
        items={[
          <><strong>cloudflare-workers</strong> —— Cloudflare Workers（wrangler）</>,
          <><strong>cloudflare-pages</strong> —— Cloudflare Pages</>,
          <><strong>deno</strong> —— Deno</>,
          <><strong>bun</strong> —— Bun</>,
          <><strong>nodejs</strong> —— Node.js（@hono/node-server）</>,
          <><strong>vercel</strong> —— Vercel Serverless</>,
          <><strong>netlify</strong> —— Netlify Functions</>,
          <><strong>nextjs</strong> —— Next.js App Router</>,
          <><strong>fastly</strong> —— Fastly Compute</>,
          <><strong>aws-lambda</strong> —— AWS Lambda</>,
          <><strong>azure-functions</strong> —— Azure Functions</>,
        ]}
      />

      <H2>模板内容</H2>
      <P>每个模板都包含开箱即用的最小应用：</P>
      <Code
        lang="text"
        file="项目结构"
        code={`my-app/
├── src/
│   └── index.ts    # 应用入口（Hello World）
├── package.json    # 开发/部署脚本
├── tsconfig.json   # TypeScript 配置
└── ...             # 平台特定的配置文件（如 wrangler.toml）`}
      />

      <Callout type="info">
        <P>
          模板会自动配置平台所需的配置文件（例如 Cloudflare Workers 的 <code>wrangler.toml</code>、
          Deno 的 <code>deno.json</code> 等），开箱即用。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page