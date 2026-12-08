import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, H3, Code, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Adapter"
      path={path}
      lead="Adapter 帮助器提供了一种统一接口，让你无缝地与各种平台交互。"
      {...nav}
    >
      <H2>导入</H2>
      <Code
        lang="ts"
        code={`import { Hono } from 'hono'
import { env, getRuntimeKey } from 'hono/adapter'`}
      />

      <H2>env()</H2>
      <P>
        <code>env()</code> 函数便于在不同运行时之间获取环境变量，而不局限于 Cloudflare Workers 的
        Bindings。通过 <code>env(c)</code> 能获取到的值，在每个运行时上可能有所不同。
      </P>
      <Code
        lang="ts"
        code={`import { env } from 'hono/adapter'

app.get('/env', (c) => {
  // NAME is process.env.NAME on Node.js or Bun
  // NAME is the value written in \`wrangler.toml\` on Cloudflare
  const { NAME } = env<{ NAME: string }>(c)
  return c.text(NAME)
})`}
      />
      <P>支持的运行时、Serverless 平台和云服务：</P>
      <List
        items={[
          <>
            <strong>Cloudflare Workers</strong> —— <code>wrangler.toml</code>、<code>wrangler.jsonc</code>
          </>,
          <>
            <strong>Deno</strong> ——{' '}
            <a href="https://docs.deno.com/runtime/manual/basics/env_variables">
              <code>Deno.env</code>
            </a>
            、<code>.env</code> 文件
          </>,
          <>
            <strong>Bun</strong> ——{' '}
            <a href="https://bun.com/guides/runtime/set-env">
              <code>Bun.env</code>
            </a>
            、<code>process.env</code>
          </>,
          <>
            <strong>Node.js</strong> —— <code>process.env</code>
          </>,
          <>
            <strong>Vercel</strong> ——{' '}
            <a href="https://vercel.com/docs/projects/environment-variables">Vercel 上的环境变量</a>
          </>,
          <>
            <strong>AWS Lambda</strong> ——{' '}
            <a href="https://docs.aws.amazon.com/lambda/latest/dg/samples-blank.html#samples-blank-architecture">
              AWS Lambda 上的环境变量
            </a>
          </>,
          <>
            <strong>Lambda@Edge</strong> —— Lambda 的环境变量{' '}
            <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/add-origin-custom-headers.html">
              不被 Lambda@Edge 支持
            </a>
            ，你需要使用{' '}
            <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-event-structure.html">
              Lambda@Edge event
            </a>{' '}
            作为替代方案。
          </>,
          <>
            <strong>Fastly Compute</strong> —— 在 Fastly Compute 上，你可以使用 ConfigStore
            来管理用户自定义数据。
          </>,
          <>
            <strong>Netlify</strong> —— 在 Netlify 上，你可以使用{' '}
            <a href="https://docs.netlify.com/site-deploys/overview/#deploy-contexts">Netlify Contexts</a>{' '}
            来管理用户自定义数据。
          </>,
        ]}
      />

      <H3>指定运行时</H3>
      <P>
        你可以将运行时 key 作为第二个参数传入，从而指定从哪个运行时获取环境变量。
      </P>
      <Code
        lang="ts"
        code={`app.get('/env', (c) => {
  const { NAME } = env<{ NAME: string }>(c, 'workerd')
  return c.text(NAME)
})`}
      />

      <H2>getRuntimeKey()</H2>
      <P><code>getRuntimeKey()</code> 函数返回当前运行时的标识符。</P>
      <Code
        lang="ts"
        code={`app.get('/', (c) => {
  if (getRuntimeKey() === 'workerd') {
    return c.text('You are on Cloudflare')
  } else if (getRuntimeKey() === 'bun') {
    return c.text('You are on Bun')
  }
  ...
})`}
      />

      <H3>可用的运行时 Keys</H3>
      <P>
        以下是可用的运行时 keys。不可用的运行时 key 可能会被支持并标记为{' '}
        <code>other</code>，其中一部分参考了{' '}
        <a href="https://runtime-keys.proposal.wintercg.org/">WinterCG 的 Runtime Keys</a>：
      </P>
      <List
        items={[
          <><code>workerd</code> —— Cloudflare Workers</>,
          <><code>deno</code></>,
          <><code>bun</code></>,
          <><code>node</code></>,
          <><code>edge-light</code> —— Vercel Edge Functions</>,
          <><code>fastly</code> —— Fastly Compute</>,
          <><code>other</code> —— 其他未知的运行时 keys</>,
        ]}
      />
    </DocPage>
  )
}

export default Page
