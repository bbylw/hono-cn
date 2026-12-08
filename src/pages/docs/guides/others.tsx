import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="其他"
      path={path}
      lead="了解如何为 Hono 做出贡献、赞助作者，以及其他相关资源。"
      {...nav}
    >
      <H2>贡献</H2>
      <P>欢迎贡献！你可以通过以下几种方式参与贡献。</P>
      <List
        items={[
          <>创建 Issue —— 提议新功能、报告 bug。</>,
          <>Pull Request —— 修复 bug 和拼写错误、重构代码。</>,
          <>创建第三方中间件 —— 参见下面的说明。</>,
          <>分享 —— 在博客、X（Twitter）等平台上分享你的想法。</>,
          <>开发你的应用 —— 请尝试使用 Hono。</>,
        ]}
      />
      <P>
        更多详情，请参阅{' '}
        <a href="https://github.com/honojs/hono/blob/main/docs/CONTRIBUTING.md">贡献指南</a>。
      </P>

      <H2>赞助</H2>
      <P>你可以通过 GitHub 赞助计划赞助 Hono 的作者。</P>
      <List
        items={[
          <a href="https://github.com/sponsors/yusukebe">在 GitHub Sponsors 上赞助 @yusukebe</a>,
          <a href="https://github.com/sponsors/usualoma">在 GitHub Sponsors 上赞助 @usualoma</a>,
        ]}
      />

      <H2>其他资源</H2>
      <List
        items={[
          <>
            GitHub 仓库：<a href="https://github.com/honojs">https://github.com/honojs</a>
          </>,
          <>
            npm registry：<a href="https://www.npmjs.com/package/hono">https://www.npmjs.com/package/hono</a>
          </>,
          <>
            JSR：<a href="https://jsr.io/@hono/hono">https://jsr.io/@hono/hono</a>
          </>,
        ]}
      />
    </DocPage>
  )
}

export default Page
