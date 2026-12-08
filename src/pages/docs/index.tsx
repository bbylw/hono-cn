import { Layout } from '../../components/Layout.js'
import { P, Callout, H2, Code, Table } from '../../components/ui.js'
import { SIDEBAR, DOC_INTRO } from '../../lib/docs.js'

const Page = ({ path }: { path: string }) => {
  return (
    <Layout
      title="文档 - Hono 中文文档"
      description="Hono —— 在日语中意为「火焰」—— 是一个小巧、简单、极致快速的 Web 框架。"
      path={path}
    >
      <h1 class="doc-title">Hono 文档</h1>
            <p class="lead">
              Hono —— <strong>在日语中意为「火焰」🔥</strong> —— 是一个构建于 Web 标准之上的小巧、简单且
              ultrafast（极致快速）的 Web 框架。它可以在任何 JavaScript 运行时上运行：
              Cloudflare Workers、Fastly Compute、Deno、Bun、Vercel、AWS Lambda、Lambda@Edge 以及 Node.js。
            </p>

            <Code
              lang="ts"
              file="src/index.ts"
              code={`import { Hono } from 'hono'
const app = new Hono()

app.get('/', (c) => c.text('Hono!'))

export default app`}
            />

            <H2>快速开始</H2>
            <Code
              lang="sh"
              file="终端"
              code={`npm create hono@latest`}
            />

            <P>
              项目会自带 <code>AGENTS.md</code> 与{' '}
              <a href="/docs/agents/cli">Hono CLI</a>，你的编码智能体可以直接开始工作。请参阅{' '}
              <a href="/docs/agents/">面向编码智能体的 Hono</a>。
            </P>

            <H2>特性</H2>
            <Table
              head={['特性', '说明']}
              rows={[
                ['🚀 极致快速', '路由器 RegExpRouter 真的非常快。不使用线性循环。快。'],
                ['🪶 轻量级', 'hono/tiny 预设体积小于 14kB。Hono 零依赖，仅使用 Web 标准 API。'],
                ['🌍 多运行时', '可运行于 Cloudflare Workers、Fastly Compute、Deno、Bun、AWS Lambda、Lambda@Edge 或 Node.js。同一份代码可在所有平台上运行。'],
                ['🔋 开箱即用', 'Hono 内置中间件、自定义中间件以及第三方中间件。功能齐全。'],
                ['😃 愉悦的开发体验', '超级简洁的 API 与一流的 TypeScript 支持。使用 create-hono 创建项目后，编码智能体即可直接开工。'],
              ]}
            />

            <H2>文档导航</H2>
            <P>按下面的分类开始学习：</P>
            {SIDEBAR.map((g) => (
              <div style="margin-bottom:16px">
                <strong style="font-size:16px">{g.title}</strong>
                <ul>
                  {g.items.map((i) => (
                    <li><a href={i.href}>{i.label}</a></li>
                  ))}
                </ul>
              </div>
            ))}

            <H2>迁移指南</H2>
            <P>
              从 Hono v4 升级到 v5，请阅读{' '}
              <a href="/docs/guides/migrating-to-v5">迁移到 v5</a>。
            </P>

            <H2>交流与贡献</H2>
            <P>
              我们提供 <a href="https://x.com/honojs">X（原 Twitter）</a> 与{' '}
              <a href="https://discord.gg/KMh2eNSdxV">Discord 频道</a>。欢迎通过提交 Issue、
              Pull Request、创建第三方中间件、分享文章等方式参与贡献！
            </P>

            <Callout type="tip" icon="🔥">
              <P>准备好开始了吗？从 <a href="/docs/getting-started/basic">基础用法</a> 开始吧。</P>
            </Callout>
    </Layout>
  )
}

export default Page