import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Cookie"
      path={path}
      lead="hono/cookie 帮助器让你能够轻松地设置、获取、删除和签名 Cookie。"
      {...nav}
    >
      <P>导入 Cookie 帮助器：</P>
      <Code
        lang="ts"
        code={`import { getCookie, setCookie, deleteCookie } from 'hono/cookie'`}
      />

      <H2>设置 Cookie</H2>
      <P>使用 <code>setCookie</code> 设置响应中的 Cookie：</P>
      <Code
        lang="ts"
        file="index.ts"
        code={`app.get('/login', (c) => {
  setCookie(c, 'session', 'token-123', {
    httpOnly: true,
    secure: true,
    sameSite: 'Lax',
    path: '/',
    maxAge: 3600, // 秒
  })
  return c.text('登录成功')
})`}
      />

      <H2>获取 Cookie</H2>
      <P>使用 <code>getCookie</code> 获取单个 Cookie：</P>
      <Code
        lang="ts"
        code={`app.get('/profile', (c) => {
  const session = getCookie(c, 'session')
  return c.json({ session })
})`}
      />
      <P>也可以使用 <code>c.req.cookie()</code> 获取全部 Cookie：</P>
      <Code
        lang="ts"
        code={`app.get('/all', (c) => {
  const cookies = c.req.cookie()
  return c.json(cookies)
})`}
      />

      <H2>删除 Cookie</H2>
      <Code
        lang="ts"
        code={`app.post('/logout', (c) => {
  deleteCookie(c, 'session')
  return c.text('已退出登录')
})`}
      />

      <H2>签名 Cookie</H2>
      <P>
        使用 <code>setSignedCookie</code> 与 <code>getSignedCookie</code> 可以防止客户端篡改 Cookie。
        需要设置一个密钥（secret）：
      </P>
      <Code
        lang="ts"
        code={`import {
  setSignedCookie,
  getSignedCookie,
} from 'hono/cookie'

const secret = 'my-secret-key'

app.get('/login', (c) => {
  setSignedCookie(c, 'session', 'token-123', secret, {
    httpOnly: true,
  })
  return c.text('已设置签名 Cookie')
})

app.get('/verify', async (c) => {
  const value = await getSignedCookie(c, secret, 'session')
  if (value === false) {
    return c.text('Cookie 无效或已被篡改', 400)
  }
  return c.json({ session: value })
})`}
      />
      <Callout type="warning">
        <P>
          如果 <code>getSignedCookie</code> 返回 <code>false</code>，说明 Cookie 的签名验证失败（可能被篡改）。
          当 Cookie 不存在时，返回的是 <code>undefined</code>。
        </P>
      </Callout>

      <H2>Cookie 选项</H2>
      <P><code>setCookie</code> 支持标准的 Cookie 选项：</P>
      <Code
        lang="ts"
        code={`{
  domain: 'example.com',
  path: '/',
  secure: true,
  httpOnly: true,
  sameSite: 'Lax',   // 'Strict' | 'Lax' | 'None'
  maxAge: 3600,
  expires: new Date(),
  priority: 'High',
}`}
      />
    </DocPage>
  )
}

export default Page