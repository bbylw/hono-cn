import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="JWT"
      path={path}
      lead="hono/jwt 提供了 JWT 的签名、验证与解码功能。"
      {...nav}
    >
      <P><code>hono/jwt</code> 提供以下功能：</P>
      <Code
        lang="ts"
        code={`import { sign, verify, decode } from 'hono/jwt'`}
      />

      <H2>sign() —— 签发 JWT</H2>
      <P>使用密钥对 payload 进行签名，生成 JWT 字符串：</P>
      <Code
        lang="ts"
        file="index.ts"
        code={`import { sign } from 'hono/jwt'

const secret = 'my-secret-key'

app.post('/login', async (c) => {
  const payload = {
    sub: 'user-123',
    name: 'Hono 用户',
    exp: Math.floor(Date.now() / 1000) + 60 * 60, // 1 小时后过期
  }

  const token = await sign(payload, secret)
  return c.json({ token })
})`}
      />
      <Callout type="warning">
        <P>
          出于安全考虑，密钥长度应至少 32 个字符。切勿把密钥硬编码在客户端代码中，
          也不要提交到版本控制。在 Cloudflare Workers 上请使用环境绑定（Bindings）存储密钥。
        </P>
      </Callout>

      <H2>verify() —— 验证 JWT</H2>
      <P>验证 JWT 的签名与过期时间：</P>
      <Code
        lang="ts"
        code={`import { verify } from 'hono/jwt'
import { HTTPException } from 'hono/http-exception'

app.get('/protected', async (c) => {
  const header = c.req.header('Authorization')
  if (!header) {
    throw new HTTPException(401, { message: '缺少令牌' })
  }

  const token = header.split(' ')[1]

  try {
    const payload = await verify(token, secret)
    return c.json({ ok: true, payload })
  } catch (e) {
    throw new HTTPException(401, { message: '令牌无效或已过期' })
  }
})`}
      />
      <P>
        推荐使用内置的 <a href="/docs/middleware/builtin/jwt">JWT 认证中间件</a> 来保护路由，
        它会自动完成验证并处理 <code>Authorization</code> 请求头：
      </P>
      <Code
        lang="ts"
        code={`import { jwt } from 'hono/jwt'

app.use('/admin/*', jwt({ secret }))

app.get('/admin', (c) => {
  return c.text('已通过 JWT 认证！')
})`}
      />

      <H2>decode() —— 解码 JWT</H2>
      <P>仅解码 JWT 而不验证签名（不推荐用于安全判断，仅用于读取 payload）：</P>
      <Code
        lang="ts"
        code={`import { decode } from 'hono/jwt'

const { header, payload } = decode(token)
console.log(header)   // { alg: 'HS256', typ: 'JWT' }
console.log(payload)  // 原始 payload`}
      />

      <H2>算法支持</H2>
      <P>
        默认使用 <code>HS256</code>（HMAC + SHA-256）。Hono 支持标准算法列表中的多数算法，
        包括 HS256/384/512 与 RS256/384/512 等。
      </P>

      <Callout type="info">
        <P>
          更完整的 JWT 中间件用法（含 JWK 支持）请参阅{' '}
          <a href="/docs/middleware/builtin/jwt">JWT 中间件</a> 与{' '}
          <a href="/docs/middleware/builtin/jwk">JWK 中间件</a>。
        </P>
      </Callout>
    </DocPage>
  )
}

export default Page