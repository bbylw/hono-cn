import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, H2, H3, Code, List, Callout } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="客户端组件"
      path={path}
      lead="hono/jsx/dom（客户端组件）可以创建在浏览器中运行的交互式 UI，速度快且体积极小。"
      {...nav}
    >
      <P>
        <code>hono/jsx</code> 不仅支持服务端，也支持客户端。也就是说，你可以创建在浏览器中运行的交互式
        UI。我们称之为客户端组件（Client Components），即 <code>hono/jsx/dom</code>。
      </P>
      <P>
        它很快，而且非常小。<code>hono/jsx/dom</code> 的计数器程序经 Brotli 压缩后只有 2.8KB，
        而 React 则需要 47.8KB。
      </P>
      <P>本节介绍客户端组件特有的功能。</P>

      <H2>计数器示例</H2>
      <P>下面是一个简单计数器的示例，与 React 一样，可以用相同的代码编写：</P>
      <Code
        lang="tsx"
        code={`import { useState } from 'hono/jsx'
import { render } from 'hono/jsx/dom'

function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}

function App() {
  return (
    <html>
      <body>
        <Counter />
      </body>
    </html>
  )
}

const root = document.getElementById('root')
render(<App />, root)`}
      />

      <H2>render()</H2>
      <P>你可以使用 <code>render()</code> 将 JSX 组件插入到指定的 HTML 元素中：</P>
      <Code
        lang="tsx"
        code={`render(<Component />, container)`}
      />
      <P>
        你可以在这里查看完整的示例代码：
        <a href="https://github.com/honojs/examples/tree/main/hono-vite-jsx">计数器示例</a>。
      </P>

      <H2>与 React 兼容的 Hooks</H2>
      <Callout type="tip">
        <P>
          对于新代码，请尽可能使用 <a href="/docs/guides/jsx-signal">Signals</a>。从 v5
          开始，我们不再为 Hooks 添加新功能，而信号可以替代的 Hook（例如 <code>useState()</code>）
          未来可能会被废弃。请参阅{' '}
          <a href="https://github.com/honojs/hono/issues/5706">相关讨论</a>。
        </P>
      </Callout>
      <P>
        hono/jsx/dom 提供了与 React 兼容或部分兼容的 Hooks。你可以通过{' '}
        <a href="https://react.dev/reference/react/hooks">React 文档</a> 来了解这些 API。
      </P>
      <List
        items={[
          <code>useState()</code>,
          <code>useEffect()</code>,
          <code>useRef()</code>,
          <code>useCallback()</code>,
          <code>use()</code>,
          <code>startTransition()</code>,
          <code>useTransition()</code>,
          <code>useDeferredValue()</code>,
          <code>useMemo()</code>,
          <code>useLayoutEffect()</code>,
          <code>useReducer()</code>,
          <code>useDebugValue()</code>,
          <code>createElement()</code>,
          <code>memo()</code>,
          <code>isValidElement()</code>,
          <code>useId()</code>,
          <code>createRef()</code>,
          <code>forwardRef()</code>,
          <code>useImperativeHandle()</code>,
          <code>useSyncExternalStore()</code>,
          <code>useInsertionEffect()</code>,
          <code>useFormStatus()</code>,
          <code>useActionState()</code>,
          <code>useOptimistic()</code>,
        ]}
      />

      <H2>startViewTransition() 系列</H2>
      <P>
        <code>startViewTransition()</code> 系列包含用于轻松处理{' '}
        <a href="https://developer.mozilla.org/en-US/docs/Web/API/View_Transitions_API">View Transitions API</a>{' '}
        的原创 Hooks 和函数。下面的示例演示了它们的用法。
      </P>

      <H3>1. 一个非常简单的示例</H3>
      <P>
        使用 <code>startViewTransition()</code>，你可以简短地写出基于{' '}
        <code>document.startViewTransition</code> 的过渡效果：
      </P>
      <Code
        lang="tsx"
        code={`import { useState, startViewTransition } from 'hono/jsx'
import { css, Style } from 'hono/css'

export default function App() {
  const [showLargeImage, setShowLargeImage] = useState(false)
  return (
    <>
      <Style />
      <button
        onClick={() =>
          startViewTransition(() =>
            setShowLargeImage((state) => !state)
          )
        }
      >
        Click!
      </button>
      <div>
        {!showLargeImage ? (
          <img src='https://hono.dev/images/logo.png' />
        ) : (
          <div
            class={css\`
              background: url('https://hono.dev/images/logo-large.png');
              background-size: contain;
              background-repeat: no-repeat;
              background-position: center;
              width: 600px;
              height: 600px;
            \`}
          ></div>
        )}
      </div>
    </>
  )
}`}
      />

      <H3>2. 配合 keyframes() 使用 viewTransition()</H3>
      <P>
        <code>viewTransition()</code> 函数可以让你获得唯一的 <code>view-transition-name</code>。
      </P>
      <P>
        你可以将它与 <code>keyframes()</code> 一起使用，<code>::view-transition-old()</code> 会被转换为{' '}
        <code>::view-transition-old(${'{'}uniqueName{'}'})</code>。
      </P>
      <Code
        lang="tsx"
        code={`import { useState, startViewTransition } from 'hono/jsx'
import { viewTransition } from 'hono/jsx/dom/css'
import { css, keyframes, Style } from 'hono/css'

const rotate = keyframes\`
  from {
    rotate: 0deg;
  }
  to {
    rotate: 360deg;
  }
\`

export default function App() {
  const [showLargeImage, setShowLargeImage] = useState(false)
  const [transitionNameClass] = useState(() =>
    viewTransition(css\`
      ::view-transition-old() {
        animation-name: \${rotate};
      }
      ::view-transition-new() {
        animation-name: \${rotate};
      }
    \`)
  )
  return (
    <>
      <Style />
      <button
        onClick={() =>
          startViewTransition(() =>
            setShowLargeImage((state) => !state)
          )
        }
      >
        Click!
      </button>
      <div>
        {!showLargeImage ? (
          <img src='https://hono.dev/images/logo.png' />
        ) : (
          <div
            class={css\`
              \${transitionNameClass}
              background: url('https://hono.dev/images/logo-large.png');
              background-size: contain;
              background-repeat: no-repeat;
              background-position: center;
              width: 600px;
              height: 600px;
            \`}
          ></div>
        )}
      </div>
    </>
  )
}`}
      />

      <H3>3. 使用 useViewTransition</H3>
      <P>
        如果你只想在动画期间改变样式，可以使用 <code>useViewTransition()</code>。这个 Hook 返回{' '}
        <code>[boolean, (callback: () =&gt; void) =&gt; void]</code>，分别是 <code>isUpdating</code>{' '}
        标志和 <code>startViewTransition()</code> 函数。
      </P>
      <P>使用这个 Hook 时，组件会在以下两个时机被求值：</P>
      <List
        items={[
          <>在调用 <code>startViewTransition()</code> 的回调内部。</>,
          <>
            当{' '}
            <a href="https://developer.mozilla.org/en-US/docs/Web/API/ViewTransition/finished">
              <code>finish</code> Promise 变为 fulfilled 时
            </a>
            。
          </>,
        ]}
      />
      <Code
        lang="tsx"
        code={`import { useState, useViewTransition } from 'hono/jsx'
import { viewTransition } from 'hono/jsx/dom/css'
import { css, keyframes, Style } from 'hono/css'

const rotate = keyframes\`
  from {
    rotate: 0deg;
  }
  to {
    rotate: 360deg;
  }
\`

export default function App() {
  const [isUpdating, startViewTransition] = useViewTransition()
  const [showLargeImage, setShowLargeImage] = useState(false)
  const [transitionNameClass] = useState(() =>
    viewTransition(css\`
      ::view-transition-old() {
        animation-name: \${rotate};
      }
      ::view-transition-new() {
        animation-name: \${rotate};
      }
    \`)
  )
  return (
    <>
      <Style />
      <button
        onClick={() =>
          startViewTransition(() =>
            setShowLargeImage((state) => !state)
          )
        }
      >
        Click!
      </button>
      <div>
        {!showLargeImage ? (
          <img src='https://hono.dev/images/logo.png' />
        ) : (
          <div
            class={css\`
              \${transitionNameClass}
              background: url('https://hono.dev/images/logo-large.png');
              background-size: contain;
              background-repeat: no-repeat;
              background-position: center;
              width: 600px;
              height: 600px;
              position: relative;
              \${isUpdating &&
              css\`
                &:before {
                  content: 'Loading...';
                  position: absolute;
                  top: 50%;
                  left: 50%;
                }
              \`}
            \`}
          ></div>
        )}
      </div>
    </>
  )
}`}
      />

      <H2>hono/jsx/dom 运行时</H2>
      <P>
        客户端组件有一个小型的 JSX Runtime。使用它可以获得比 <code>hono/jsx</code>{' '}
        更小的打包结果。请在 <code>tsconfig.json</code> 中指定 <code>hono/jsx/dom</code>。对于
        Deno，请修改 deno.json。
      </P>
      <Code
        lang="json"
        file="tsconfig.json"
        code={`{
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "hono/jsx/dom"
  }
}`}
      />
      <P>
        另外，你也可以在 <code>vite.config.ts</code> 的 esbuild transform 选项中指定{' '}
        <code>hono/jsx/dom</code>：
      </P>
      <Code
        lang="ts"
        file="vite.config.ts"
        code={`import { defineConfig } from 'vite'

export default defineConfig({
  esbuild: {
    jsxImportSource: 'hono/jsx/dom',
  },
})`}
      />
    </DocPage>
  )
}

export default Page
