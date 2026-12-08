import { SIDEBAR } from '../lib/docs.js'
import type { DocItem } from '../lib/docs.js'

const VERSION = '5.0.0'

type LayoutProps = {
  title: string
  description?: string
  path: string
  children: any
}

const themeScript = `(function(){
  try {
    var t = localStorage.getItem('hf-theme')
    var d = t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
    if (d) document.documentElement.classList.add('dark')
  } catch (e) {}
})()`

const appScript = `(function () {
  var root = document.documentElement
  var icon = document.getElementById('theme-icon')
  var btn = document.getElementById('theme-toggle')
  function sync() {
    icon.textContent = root.classList.contains('dark') ? '☀️' : '🌙'
  }
  if (btn) {
    btn.addEventListener('click', function () {
      root.classList.toggle('dark')
      localStorage.setItem('hf-theme', root.classList.contains('dark') ? 'dark' : 'light')
      sync()
    })
  }
  sync()

  var menu = document.getElementById('menu-toggle')
  var sidebar = document.getElementById('sidebar')
  if (menu && sidebar) {
    menu.addEventListener('click', function () {
      sidebar.classList.toggle('open')
    })
  }

  document.querySelectorAll('.cb-copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var block = b.closest('.code-block')
      if (!block) return
      var pre = block.querySelector('pre')
      var text = pre ? pre.innerText : ''
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function () {
          var old = b.textContent
          b.textContent = '已复制 ✓'
          setTimeout(function () { b.textContent = old }, 1500)
        })
      }
    })
  })

  var sidebarEl = sidebar
  if (sidebarEl) {
    sidebarEl.querySelectorAll('.sb-item').forEach(function (a) {
      a.addEventListener('click', function () {
        sidebarEl.classList.remove('open')
      })
    })
    sidebarEl.querySelectorAll('.sb-title').forEach(function (t) {
      t.addEventListener('click', function () {
        var group = t.closest('.sb-group')
        if (!group) return
        group.classList.toggle('collapsed')
        t.setAttribute('aria-expanded', group.classList.contains('collapsed') ? 'false' : 'true')
      })
    })
  }
})()`

export const Layout = ({ title, description, path, children }: LayoutProps) => {
  const sidebarActive = path === '/docs/' || path.startsWith('/docs/')
  const isHome = path === '/'

  return (
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        <meta name="description" content={description ?? ''} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description ?? ''} />
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E🔥%3C/text%3E%3C/svg%3E"
        />
        <link rel="stylesheet" href="/styles.css" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <header class="hf-header">
          <div class="hf-header-inner">
            <a class="hf-logo" href="/">
              <span class="flame">🔥</span>
              Hono
              <span class="cn">中文文档</span>
            </a>
            <nav class="hf-nav">
              <a href="/" class={path === '/' ? 'active' : ''}>首页</a>
              <a href="/docs/" class={path.startsWith('/docs') ? 'active' : ''}>文档</a>
              <a href="/docs/concepts/motivation" class={path.includes('/concepts') ? 'active' : ''}>概念</a>
              <a href="/docs/api/hono" class={path.includes('/api') ? 'active' : ''}>API</a>
              <a href="/docs/guides/middleware" class={path.includes('/guides') ? 'active' : ''}>指南</a>
            </nav>
            <div class="hf-header-right">
              <span class="hf-badge">v<b>{VERSION}</b> · Hono 最新版本</span>
              <button class="hf-icon-btn" id="theme-toggle" title="切换主题" aria-label="切换主题">
                <span id="theme-icon">🌙</span>
              </button>
              <button class="hf-icon-btn hf-menu-btn" id="menu-toggle" title="菜单" aria-label="菜单">☰</button>
            </div>
          </div>
        </header>

        {isHome || !sidebarActive
          ? children
          : (
            <div class="hf-shell">
              <aside class="hf-sidebar" id="sidebar">
                {SIDEBAR.map((g) => {
                  const open = g.items.some((i) => i.href === path)
                  return (
                    <div class={`sb-group${open ? '' : ' collapsed'}`}>
                      <button class="sb-title" type="button" aria-expanded={open ? 'true' : 'false'}>
                        <span>{g.title}</span>
                        <span class="sb-caret" aria-hidden="true">▾</span>
                      </button>
                      <div class="sb-items">
                        {g.items.map((i) => (
                          <a class={`sb-item ${i.href === path ? 'active' : ''}`} href={i.href}>{i.label}</a>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </aside>
              <main class="hf-main">
                <div class="hf-content">{children}</div>
              </main>
            </div>
          )}

        <footer class="hf-footer">
          <div class="hf-footer-inner">
            <div>🔥 Hono —— 在日语中意为「火焰」。基于 MIT 许可证发布。</div>
            <div class="hf-footer-links">
              <a href="https://hono.dev">hono.dev</a>
              <a href="https://github.com/honojs/hono">GitHub</a>
              <a href="https://discord.gg/KMh2eNSdxV">Discord</a>
              <a href="https://x.com/honojs">X (Twitter)</a>
              <a href="https://jsr.io/@hono/hono">JSR</a>
              <a href="https://www.npmjs.com/package/hono">npm</a>
            </div>
          </div>
        </footer>

        <script dangerouslySetInnerHTML={{ __html: appScript }} />
      </body>
    </html>
  )
}

type DocPageProps = {
  title: string
  description?: string
  path: string
  lead?: string
  children: any
  prev?: DocItem
  next?: DocItem
}

export const DocPage = ({ title, description, path, lead, children, prev, next }: DocPageProps) => {
  return (
    <Layout
      title={`${title} - Hono 中文文档`}
      description={description}
      path={path}
    >
      <h1 class="doc-title">{title}</h1>
      {lead ? <p class="lead">{lead}</p> : null}
      <div class="doc-subtitle" />
      {children}
      <nav class="pn">
        {prev
          ? <a href={prev.href} class="prev"><div class="dir">← 上一篇</div><div class="label">{prev.label}</div></a>
          : <span />}
        {next
          ? <a href={next.href} class="next"><div class="dir">下一篇 →</div><div class="label">{next.label}</div></a>
          : <span />}
      </nav>
    </Layout>
  )
}

export const findPrevNext = (path: string): { prev?: DocItem; next?: DocItem } => {
  const flat: DocItem[] = []
  SIDEBAR.forEach((g) => g.items.forEach((i) => flat.push(i)))
  const idx = flat.findIndex((i) => i.href === path)
  if (idx < 0) return {}
  return {
    prev: flat[idx - 1],
    next: flat[idx + 1],
  }
}
