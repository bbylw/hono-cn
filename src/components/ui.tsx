const escapeHtml = (s: string): string =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

const RE =
  /\b(import|from|export|default|const|let|function|return|new|async|await|class|extends|type|interface|enum|if|else|for|of|in|throw|try|catch|finally|as|typeof|keyof|readonly|namespace|module|declare|this|super|void|null|undefined|true|false)\b|(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*(?=\s*\())|(@\w+|:[a-zA-Z-]+|#[a-zA-Z0-9]+)/gm

const highlight = (code: string): string => {
  const lines = code.split('\n').map((line) => line.replace(/^\s+$/, ''))
  return lines
    .map((line) => {
      let last = 0
      let out = ''
      for (const m of line.matchAll(RE)) {
        const kw = m[1]
        const cm = m[2]
        const str = m[3]
        const num = m[4]
        const fn = m[5]
        const other = m[6]
        if (m.index === undefined) continue
        out += escapeHtml(line.slice(last, m.index))
        if (kw) out += `<span class="tk-kw">${kw}</span>`
        else if (cm) out += `<span class="tk-cm">${escapeHtml(cm)}</span>`
        else if (str) out += `<span class="tk-str">${escapeHtml(str)}</span>`
        else if (num) out += `<span class="tk-num">${num}</span>`
        else if (fn) out += `<span class="tk-fn">${fn}</span>`
        else if (other) out += `<span class="tk-prop">${escapeHtml(other)}</span>`
        last = m.index + m[0].length
      }
      out += escapeHtml(line.slice(last))
      return out
    })
    .join('\n')
}

type CodeProps = {
  code: string
  lang?: string
  file?: string
}

export const Code = ({ code, lang, file }: CodeProps) => {
  const normalized = code.replace(/^\n+|\n+$/g, '')
  const title = file ?? lang ?? ''
  return (
    <div class="code-block" data-lang={lang ?? ''}>
      <div class="cb-head">
        <span class="cb-file">{title}</span>
        <button class="cb-copy" type="button">复制</button>
      </div>
      <pre>
        <code dangerouslySetInnerHTML={{ __html: highlight(normalized) }} />
      </pre>
    </div>
  )
}

export const InlineCode = ({ children }: { children: string }) => {
  return (
    <code style="font-family:var(--mono);font-size:0.9em;background:var(--bg-mute);border:1px solid var(--border);border-radius:6px;padding:1px 7px;color:var(--accent);white-space:nowrap">
      {children}
    </code>
  )
}

type CalloutProps = {
  type?: 'info' | 'warning' | 'danger' | 'tip'
  icon?: string
  children: any
}

const ICONS: Record<string, string> = {
  info: 'ℹ️',
  warning: '⚠️',
  danger: '⛔',
  tip: '💡',
}

export const Callout = ({ type = 'info', icon, children }: CalloutProps) => {
  return (
    <div class={`callout ${type}`}>
      <span class="co-icon">{icon ?? ICONS[type]}</span>
      <div>{children}</div>
    </div>
  )
}

export const P = ({ children }: { children: any }) => <p>{children}</p>

export const H2 = ({ id, children }: { id?: string; children: any }) => (
  <h2 id={id ?? ''}>{children}</h2>
)

export const H3 = ({ id, children }: { id?: string; children: any }) => (
  <h3 id={id ?? ''}>{children}</h3>
)

export const Table = ({ head, rows }: { head: any[]; rows: any[][] }) => {
  return (
    <table>
      <thead>
        <tr>{head.map((h) => <th>{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr>{r.map((cell) => <td>{cell}</td>)}</tr>
        ))}
      </tbody>
    </table>
  )
}

export const List = ({ items }: { items: any[] }) => {
  return <ul>{items.map((i) => <li>{i}</li>)}</ul>
}
