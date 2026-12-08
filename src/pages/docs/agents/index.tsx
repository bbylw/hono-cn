import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="面向编码智能体的 Hono"
      path={path}
      lead="Hono 非常适合编码智能体使用：API 小巧，且构建于 Web 标准之上，智能体已经了解其中的大部分内容。"
      {...nav}
    >
      <P>
        Hono 非常适合编码智能体使用。它的 API 小巧，且构建于 Web 标准之上，因此智能体已经了解其中的大部分内容。
        本页列出了我们提供的支持，让智能体可以顺畅地使用 Hono。
      </P>

      <H2>快速开始</H2>
      <P>创建一个项目，然后在其中运行你的智能体。</P>
      <Code lang="sh" code={`npm create hono@latest my-app`} />
      <P>
        模板已经包含智能体所需的内容：一个告诉智能体如何检查应用的 <code>AGENTS.md</code>，以及作为开发依赖的{' '}
        <a href="/docs/agents/cli">Hono CLI</a>。无需其他设置。
      </P>
      <P>在已有项目中，只需运行一条命令：</P>
      <Code lang="sh" code={`npx @hono/cli agent-init`} />
      <P>
        它会把 Hono CLI 添加到项目中，并把使用方法写入 <code>AGENTS.md</code>。它也适用于基于 Hono
        构建的项目，例如 <a href="https://void.cloud">Void</a>。
      </P>

      <H2>面向智能体的文档</H2>
      <P>
        本站的每个页面都提供 Markdown 版本。使用 <code>Accept: text/markdown</code> 请求头获取：
      </P>
      <Code
        lang="sh"
        code={`curl -H 'Accept: text/markdown' https://hono.dev/docs/api/routing`}
      />
      <P>
        要找到正确的页面，请从 <a href="/llms.txt"><code>/llms.txt</code></a> 开始。它列出了每个页面及一行描述。
        <a href="/llms-full.txt"><code>/llms-full.txt</code></a> 包含完整文档，
        <a href="/llms-small.txt"><code>/llms-small.txt</code></a> 则是精简版本。
      </P>

      <H2>Hono Skills</H2>
      <P>
        <a href="https://github.com/honojs/skills">Hono Skills</a> 是面向 Hono 的{' '}
        <a href="https://agentskills.io">Agent Skills</a>。<code>hono</code> skill
        为智能体提供内联的 API 参考，以及用 Hono CLI 测试请求的方法；<code>hono-jsx</code> skill
        涵盖用 <code>hono/jsx</code> 构建 UI；<code>hono-void</code> skill 涵盖用 Hono CLI 检查{' '}
        <a href="https://void.cloud">Void</a> 应用。
      </P>
      <P>
        使用 <a href="https://skills.sh">skills.sh</a> 或{' '}
        <a href="https://cli.github.com">GitHub CLI</a> 安装。两者都会把 skill 放到智能体读取的位置。
      </P>
      <Code
        lang="sh"
        code={`# skills.sh
npx skills add honojs/skills

# GitHub CLI
gh skill install honojs/skills hono
gh skill install honojs/skills hono-jsx
gh skill install honojs/skills hono-void`}
      />

      <H2>Hono CLI</H2>
      <P>
        <a href="/docs/agents/cli">Hono CLI</a> 会直接加载你的应用，因此智能体无需启动服务器就能检查和测试它。
        每条命令都会输出 JSON。
      </P>
      <Code
        lang="sh"
        code={`hono routes          # 所有路由，无需阅读源码
hono request /users  # 一个请求，通过 app.request()
hono batch -         # 带预期的大量请求，直到 "failed": 0
hono snapshot        # 当前行为，以 batch 行输出
hono diff            # 与上一次提交相比的变化`}
      />
      <P>
        <code>hono --help</code> 以一段面向智能体的说明开头，<code>hono &lt;command&gt; --help</code>{' '}
        则包含示例。无需其他设置。
      </P>

      <H2>AGENTS.md</H2>
      <P>
        智能体会遵循项目指定的运行和检查方式。<code>npx @hono/cli agent-init</code> 会替你写好这些内容，
        create-hono 模板也已经内置。
      </P>
      <P>
        如果想手写，只需在 <code>AGENTS.md</code> 中加入一行，就能让智能体使用 Hono CLI 而不是开发服务器。
        其余内容智能体会从 <code>hono --help</code> 中了解。
      </P>
      <Code
        lang="md"
        code={`## Hono CLI

Run \`npx hono --help\` first, and use the CLI instead of a dev server.`}
      />
      <P>或者直接告诉智能体。同一句话也可以作为提示词使用。</P>

      <H2>智能体使用 Hono 的效果如何？</H2>
      <P>
        我们会进行衡量。结果请参阅 <a href="https://agent-dx.hono.dev">Agent DX</a>。
      </P>
    </DocPage>
  )
}

export default Page
