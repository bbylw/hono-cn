import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, H3, Code, List } from '../../../components/ui.js'

const Experimental = () => (
  <span
    style="display:inline-block;vertical-align:middle;margin-left:8px;padding:1px 8px;border:1px solid var(--border);border-radius:999px;font-size:12px;font-weight:600;color:var(--accent);background:var(--bg-mute)"
  >
    实验性
  </span>
)

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="Signals"
      path={path}
      lead="hono/jsx/signal 为 Hono 的 JSX 带来信号（signals）：信号保存一个值，读取它的内容会在值变化时自动更新。"
      {...nav}
    >
      <P>
        <code>hono/jsx/signal</code> 为 Hono 的 JSX 带来信号（signals）。信号保存一个值，读取它的内容会在值变化时自动更新。
        它可以在服务端配合 <code>hono/jsx</code> 使用，也可以在客户端配合 <code>hono/jsx/dom</code> 使用。
      </P>
      <P>
        在客户端，我们推荐使用信号而不是 <code>useState()</code> 之类的 Hooks。信号体积小，并且只更新页面中读取该值的部分。
      </P>
      <P>
        从 v5 开始，我们不再为 Hooks 添加新功能。如果信号足够好用，信号可以替代的 Hook 未来可能会被废弃。请参阅{' '}
        <a href="https://github.com/honojs/hono/issues/5706">相关讨论</a>。
      </P>
      <Callout type="warning">
        <P>
          <code>hono/jsx/signal</code> 目前是实验性的。组件中的行为可能会在 5.x 中发生变化。
        </P>
      </Callout>

      <H2>用法</H2>
      <Code
        lang="tsx"
        code={`import { render } from 'hono/jsx/dom'
import { signal, computed } from 'hono/jsx/signal'

const count = signal(0)
const double = computed(() => count.value * 2)

function Counter() {
  return (
    <div>
      <p>
        {count} x 2 = {double}
      </p>
      <button onClick={() => count.value++}>Increment</button>
    </div>
  )
}

render(<Counter />, document.getElementById('root')!)`}
      />

      <H2>传入信号与读取 .value</H2>
      <P>
        在 JSX 中使用信号有两种方式，它们更新页面的方式不同。
      </P>
      <P>
        如果原样传入信号，只会更新文本或属性，组件不会重新运行。
      </P>
      <Code
        lang="tsx"
        code={`const name = signal('Hono')
const disabled = signal(false)

function Form() {
  return (
    <div>
      <p>Hello {name}</p>
      <button disabled={disabled}>Send</button>
    </div>
  )
}`}
      />
      <P>
        如果在组件中读取 <code>.value</code>，当值变化时组件会重新渲染。当结构依赖该值时使用这种方式。
      </P>
      <Code
        lang="tsx"
        code={`const user = signal<User | null>(null)

function Header() {
  return user.value ? (
    <p>{user.value.name}</p>
  ) : (
    <a href='/login'>Login</a>
  )
}`}
      />

      <H2>API</H2>
      <H3>signal()</H3>
      <P>
        创建一个信号。通过 <code>.value</code> 读写值。
      </P>
      <Code
        lang="ts"
        code={`const count = signal(0)
count.value++`}
      />
      <P>
        <code>peek()</code> 读取值但不进行追踪。<code>subscribe()</code>{' '}
        会用当前值调用函数，并在值变化时再次调用，同时返回一个停止订阅的函数。
      </P>
      <Code
        lang="ts"
        code={`count.peek() // 1
const unsubscribe = count.subscribe((value) => console.log(value))`}
      />

      <H3>computed()</H3>
      <P>
        从其他信号创建只读信号。只有当它读取过的信号发生变化时才会重新计算。
      </P>
      <Code
        lang="ts"
        code={`const double = computed(() => count.value * 2)`}
      />

      <H3>effect()</H3>
      <P>
        运行函数，并在它读取过的信号变化时再次运行。如果函数返回一个函数，该返回函数会在下一次运行前以及 effect
        被销毁时调用。<code>effect()</code> 返回一个用于销毁它的函数。
      </P>
      <Code
        lang="ts"
        code={`const dispose = effect(() => {
  document.title = \`Count: \${count.value}\`
})`}
      />

      <H3>batch()</H3>
      <P>
        函数中的变化会一起应用，因此读取它们的 effect 或组件只会运行一次。
      </P>
      <Code
        lang="ts"
        code={`batch(() => {
  first.value = 'Hono'
  last.value = 'Framework'
})`}
      />

      <H3>untracked()</H3>
      <P>
        读取函数中的信号，但不进行追踪。
      </P>
      <Code
        lang="ts"
        code={`effect(() => {
  console.log(
    count.value,
    untracked(() => other.value)
  )
})`}
      />

      <H2>组件中的信号</H2>
      <P>
        你可以在组件中调用 <code>signal()</code>、<code>computed()</code>、<code>effect()</code> 与{' '}
        <code>subscribe()</code>。它们会为组件创建一次，并在多次渲染之间保留；组件卸载时 effect 会被销毁。
      </P>
      <Code
        lang="tsx"
        code={`function Counter() {
  const count = signal(0)
  return <button onClick={() => count.value++}>{count}</button>
}`}
      />
      <P>
        它们按调用顺序匹配，因此每次渲染时都必须以相同顺序调用。不要在条件或循环中调用。如果顺序改变，会抛出错误。
      </P>

      <H2>在服务端</H2>
      <P>信号会渲染为其当前值。</P>
      <Code
        lang="tsx"
        code={`const title = signal('Hello')

app.get('/', (c) => c.html(<h1>{title}</h1>))`}
      />
      <P>
        组件中的 <code>effect()</code> 不会在服务端运行。
      </P>

      <H3>在组件外创建的信号</H3>
      <P>
        在组件外（例如模块级别）创建的信号会被所有请求共享。因此服务端渲染会读取它创建时的值，并忽略写入它的值。
        当写入的值被忽略时，会记录一次警告。
      </P>
      <Code
        lang="tsx"
        code={`const count = signal(0)

app.get('/', (c) => {
  count.value++ // 在服务端渲染中被忽略
  return c.html(<p>{count}</p>) // <p>0</p>
})`}
      />
      <P>
        只在浏览器中写入它。如果值属于某个请求，请在组件中创建信号。
      </P>
      <P>
        在组件外创建的 <code>computed()</code> 会基于创建时的值进行计算。
      </P>
      <P>
        在异步组件中，<code>await</code> 之后创建的信号也按同样方式处理。请在 <code>await</code> 之前创建它。
      </P>

      <H2>限制</H2>
      <List
        items={[
          <span><code>style</code> 对象中的信号（例如 <code>{'style={{ color: sig }}'}</code>）不受支持。请传入 <code>sig.value</code>。</span>,
          <span>使用 Deno 的 <code>precompile</code> JSX 转换时，传给布尔属性的信号（例如 <code>disabled={'{sig}'}</code>）总会被渲染为真。请传入 <code>sig.value</code>。</span>,
          <span>在异步组件中，<code>await</code> 之后的 <code>effect()</code> 会在服务端运行。</span>,
        ]}
      />
    </DocPage>
  )
}

export default Page
