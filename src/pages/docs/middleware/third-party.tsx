import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="第三方中间件"
      path={path}
      lead="Hono 生态拥有丰富的第三方中间件，可以借助外部库构建更复杂的应用。"
      {...nav}
    >
      <P>
        第三方中间件指没有打包在 Hono 包内的中间件，其中大多数依赖外部库。
        借助它们，我们可以构建更复杂的应用，例如 GraphQL 服务器、Sentry 监控、Firebase 认证等。
        下面按用途列出常用项目，完整列表请参阅{' '}
        <a href="https://github.com/honojs/middleware">honojs/middleware</a>。
      </P>

      <H2>认证</H2>
      <List
        items={[
          <a href="https://github.com/honojs/middleware/tree/main/packages/auth-js">Auth.js（Next Auth）</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/casbin">Casbin</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/clerk-auth">Clerk Auth</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/cloudflare-access">Cloudflare Access</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/oauth-providers">OAuth Providers</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/oidc-auth">OIDC Auth</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/firebase-auth">Firebase Auth</a>,
          <a href="https://github.com/wataruoguchi/verify-rsa-jwt-cloudflare-worker">Verify RSA JWT（JWKS）</a>,
          <a href="https://github.com/ssojet/ssojet-hono">SSOJet Auth</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/stytch-auth">Stytch Auth</a>,
          <a href="https://github.com/besart-k/hono-shopify-auth">Shopify Auth</a>,
        ]}
      />

      <H2>验证器</H2>
      <List
        items={[
          <a href="https://github.com/honojs/middleware/tree/main/packages/ajv-validator">Ajv Validator</a>,
          <a href="https://allswap.io/tools/address-validator">AllSwap Crypto Address Validator</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/arktype-validator">ArkType Validator</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/class-validator">Class Validator</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/conform-validator">Conform Validator</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/effect-validator">Effect Schema Validator</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/standard-validator">Standard Schema Validator</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/typebox-validator">TypeBox Validator</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/typia-validator">Typia Validator</a>,
          <a href="https://github.com/ryoppippi/hono-unknownutil-validator">unknownutil Validator</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/valibot-validator">Valibot Validator</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/zod-validator">Zod Validator</a>,
        ]}
      />

      <H2>OpenAPI</H2>
      <List
        items={[
          <a href="https://github.com/honojs/middleware/tree/main/packages/zod-openapi">Zod OpenAPI</a>,
          <a href="https://github.com/scalar/scalar/tree/main/integrations/hono">Scalar</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/swagger-ui">Swagger UI</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/swagger-editor">Swagger Editor</a>,
          <a href="https://github.com/rhinobase/hono-openapi">Hono OpenAPI</a>,
          <a href="https://github.com/paolostyle/hono-zod-openapi">hono-zod-openapi</a>,
        ]}
      />

      <H2>开发</H2>
      <List
        items={[
          <a href="https://github.com/honojs/middleware/tree/main/packages/eslint-config">ESLint Config</a>,
          <a href="https://github.com/md-sagban/hono-testkit">hono-testkit</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/ssg-plugins-essential">SSG Plugin Essential</a>,
        ]}
      />

      <H2>监控与追踪</H2>
      <List
        items={[
          <a href="https://docs.apitally.io/frameworks/hono">Apitally（API 监控与分析）</a>,
          <a href="https://auditstream.dev/docs/typescript/http/">Auditstream（数据库审计追踪上下文）</a>,
          <a href="https://docs.flarelog.dev/frameworks/hono">FlareLog（错误追踪与日志）</a>,
          <a href="https://www.highlight.io/docs/getting-started/backend-sdk/js/hono">Highlight.io</a>,
          <a href="https://logtape.org/manual/integrations#hono">LogTape（日志）</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/otel">OpenTelemetry</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/prometheus">Prometheus Metrics</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/sentry">Sentry</a>,
          <a href="https://github.com/maou-shonen/hono-pino">Pino logger</a>,
        ]}
      />

      <H2>服务器与适配器</H2>
      <List
        items={[
          <a href="https://github.com/honojs/middleware/tree/main/packages/graphql-server">GraphQL Server</a>,
          <a href="https://orpc.dev/docs/adapters/hono">oRPC</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/trpc-server">tRPC Server</a>,
          <a href="https://github.com/mcp-use/mcp-use">mcp-use（MCP Server）</a>,
          <a href="https://github.com/serikshaikamalov/hono-mcp-bridge">hono-mcp-bridge（把路由暴露为 MCP 工具）</a>,
          <a href="https://js.chanx.dev/server/integrations/hono">chanx-js（类型安全的 WebSocket + AsyncAPI 文档）</a>,
        ]}
      />

      <H2>转译器</H2>
      <List
        items={[
          <a href="https://github.com/honojs/middleware/tree/main/packages/bun-transpiler">Bun Transpiler</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/esbuild-transpiler">esbuild Transpiler</a>,
        ]}
      />

      <H2>UI 与渲染器</H2>
      <List
        items={[
          <a href="https://asyntai.com/documentation/integrations/hono/">Asyntai AI Chatbot</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/qwik-city">Qwik City</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/react-compat">React Compatibility</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/react-renderer">React Renderer</a>,
        ]}
      />

      <H2>队列与任务处理</H2>
      <List
        items={[
          <a href="https://github.com/avifenesh/glidemq-hono">GlideMQ（消息队列 REST API + SSE）</a>,
        ]}
      />

      <H2>国际化</H2>
      <List
        items={[
          <a href="https://intlayer.org/doc/environment/hono">Intlayer i18n</a>,
        ]}
      />

      <H2>工具</H2>
      <List
        items={[
          <a href="https://github.com/honojs/middleware/tree/main/packages/bun-compress">Bun Compress</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/event-emitter">Event Emitter</a>,
          <a href="https://github.com/ktkongtong/hono-geo-middleware/tree/main/packages/middleware">Geo</a>,
          <a href="https://github.com/Guard-Core/guard-core-ts/tree/master/packages/hono">Guard Core（IP 过滤、限流、攻击检测）</a>,
          <a href="https://github.com/rhinobase/hono-rate-limiter">Hono Rate Limiter</a>,
          <a href="https://github.com/paveg/hono-problem-details">Hono Problem Details（RFC 9457）</a>,
          <a href="https://github.com/maou-shonen/hono-simple-DI">Hono Simple DI</a>,
          <a href="https://github.com/inferdi/inferdi/tree/main/packages/hono">InferDI</a>,
          <a href="https://github.com/paveg/hono-idempotency">Idempotency（Stripe 风格幂等键）</a>,
          <a href="https://js.idempot.dev">idempot-js</a>,
          <a href="https://github.com/dswbx/jsonv-ts">jsonv-ts（验证器、OpenAPI、MCP）</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/mcp">MCP</a>,
          <a href="https://paymos.io/docs/webhooks">Paymos（加密支付 webhook 与 API 客户端）</a>,
          <a href="https://github.com/ronin-co/hono-client">RONIN（数据库）</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/session">Session</a>,
          <a href="https://github.com/rejifald/StitchAPI/tree/main/packages/hono">StitchAPI（类型安全的 API 调用 + SSE）</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/tsyringe">tsyringe</a>,
          <a href="https://github.com/honojs/middleware/tree/main/packages/ua-blocker">User Agent based Blocker</a>,
        ]}
      />

      <H2>示例：Zod Validator</H2>
      <Code
        lang="ts"
        code={`import { zValidator } from '@hono/zod-validator'
import * as z from 'zod'

const schema = z.object({
  name: z.string(),
  age: z.number(),
})

app.post('/author', zValidator('json', schema), (c) => {
  const data = c.req.valid('json')
  return c.json({
    success: true,
    message: \`\${data.name} is \${data.age}\`,
  })
})`}
      />

      <H2>示例：GraphQL Server</H2>
      <Code
        lang="ts"
        code={`import { graphqlServer } from '@hono/graphql-server'
import { buildSchema } from 'graphql'

const schema = buildSchema(\`
  type Query {
    hello: String
  }
\`)

app.use(
  '/graphql',
  graphqlServer({
    schema,
    rootValue: {
      hello: () => 'Hello Hono!',
    },
  })
)`}
      />

      <H2>安装方式</H2>
      <P>第三方中间件通过 npm 安装，例如：</P>
      <Code
        lang="sh"
        file="终端"
        code={`npm i @hono/zod-validator
npm i @hono/graphql-server
npm i @hono/sentry`}
      />

      <Callout type="info">
        <P>
          完整的第三方中间件列表与安装方式，请参阅官方仓库{' '}
          <a href="https://github.com/honojs/middleware">honojs/middleware</a>。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page
