import { DocPage, findPrevNext } from '../../../components/Layout.js'
import { P, Callout, H2, Code, List } from '../../../components/ui.js'

const Page = ({ path }: { path: string }) => {
  const nav = findPrevNext(path)
  return (
    <DocPage
      title="WebAssembly（WASI）"
      path={path}
      lead="得益于对 Web 标准的专注，Hono 开箱即可运行在支持 WASI 的 WebAssembly 生态中。"
      {...nav}
    >
      <P>
        <a href="https://webassembly.org/">WebAssembly</a>{' '}
        是一个安全、沙箱化、可移植的运行时，既可以在浏览器内部运行，也可以在浏览器外部运行。
      </P>
      <P>具体来说：</P>
      <List
        items={[
          <span>
            语言（比如 JavaScript）被<em>编译为</em> WebAssembly（
            <code>.wasm</code> 文件）
          </span>,
          <span>
            WebAssembly 运行时（比如{' '}
            <a href="https://wasmtime.dev">wasmtime</a> 或{' '}
            <a href="https://github.com/bytecodealliance/jco">jco</a>）使
            <em>运行</em> WebAssembly 二进制成为可能
          </span>,
        ]}
      />
      <P>
        核心的 WebAssembly <em>没有</em>
        访问本地文件系统、套接字等资源的能力，但{' '}
        <a href="https://wasi.dev/">WebAssembly System Interface（WASI）</a>{' '}
        补上了这一环，使得可以为 WebAssembly 工作负载定义其所运行的平台。
      </P>
      <P>
        这意味着<em>有了</em> WASI，WebAssembly 就可以操作文件、套接字以及更多资源。
      </P>
      <Callout type="info">
        <P>
          想自己看看 WASI 接口吗？可以了解一下{' '}
          <a href="https://github.com/WebAssembly/wasi-http">wasi:http</a>。
        </P>
      </Callout>
      <P>
        JS 对 WebAssembly w/ WASI 的支持由{' '}
        <a href="https://github.com/bytecodealliance/StarlingMonkey">
          StarlingMonkey
        </a>{' '}
        提供。由于 StarlingMonkey 和 Hono 都专注于 Web 标准，
        <strong>
          Hono 在支持 WASI 的 WebAssembly 生态中开箱即用。
        </strong>
      </P>

      <H2>1. 搭建</H2>
      <P>
        WebAssembly JS 生态提供了相应工具，让你可以轻松上手构建支持 WASI 的
        WebAssembly 组件：
      </P>
      <List
        items={[
          <span>
            <a href="https://github.com/bytecodealliance/StarlingMonkey">
              StarlingMonkey
            </a>{' '}
            是 <a href="https://spidermonkey.dev/">SpiderMonkey</a>{' '}
            的一个 fork，可以编译为 WebAssembly 并支持组件
          </span>,
          <span>
            <a href="https://github.com/bytecodealliance/componentize-js">
              componentize-js
            </a>{' '}
            把 JavaScript ES 模块转换为 WebAssembly 组件
          </span>,
          <span>
            <a href="https://github.com/bytecodealliance/jco">jco</a>{' '}
            是一个多用途工具，可以构建组件、生成类型，并在 Node.js
            或浏览器等环境中运行组件
          </span>,
        ]}
      />
      <Callout type="info">
        <P>
          WebAssembly 拥有开放的生态并且是开源的，核心项目主要由{' '}
          <a href="https://bytecodealliance.org/">Bytecode Alliance</a>{' '}
          及其成员负责维护。
        </P>
        <P>新功能、问题报告、Pull Request 以及其他各类贡献始终受欢迎。</P>
      </Callout>
      <P>
        虽然目前还没有 Hono on WebAssembly 的 starter
        模板，但你可以像其他项目一样开始一个 WebAssembly Hono 项目：
      </P>
      <Code
        lang="sh"
        file="终端"
        code={`mkdir my-app
cd my-app
npm init
npm i hono
npm i -D @bytecodealliance/jco @bytecodealliance/componentize-js @bytecodealliance/jco-std
npm i -D rolldown
# or: yarn add / pnpm add / bun add 对应的包
# pnpm 用户使用: pnpm init --init-type module`}
      />
      <Callout type="info">
        <P>
          要确保你的项目使用 ES modules，请确保 <code>package.json</code> 中的{' '}
          <code>type</code> 被设置为 <code>"module"</code>。
        </P>
      </Callout>
      <P>进入 <code>my-app</code> 文件夹后，安装依赖并初始化 TypeScript：</P>
      <Code
        lang="sh"
        file="终端"
        code={`npm i
npx tsc --init
# or: yarn && yarn tsc --init
# or: pnpm i && pnpm exec tsc --init
# or: bun i`}
      />
      <P>
        有了基本的 TypeScript 配置文件（<code>tsconfig.json</code>）之后，请确保其中包含以下配置：
      </P>
      <List
        items={[
          <span>
            <code>compilerOptions.module</code> 设置为 <code>"nodenext"</code>
          </span>,
        ]}
      />
      <P>
        由于 <code>componentize-js</code>（以及复用了它的 <code>jco</code>）
        只支持单个 JS 文件，因此打包是必须的，可以使用{' '}
        <a href="https://rolldown.rs">rolldown</a> 来生成单文件 bundle。
      </P>
      <P>可以使用如下 Rolldown 配置（<code>rolldown.config.mjs</code>）：</P>
      <Code
        lang="js"
        file="rolldown.config.mjs"
        code={`import { defineConfig } from 'rolldown'

export default defineConfig({
  input: 'src/component.ts',
  external: /wasi:.*/,
  output: {
    file: 'dist/component.js',
    format: 'esm',
  },
})`}
      />
      <Callout type="info">
        <P>
          也可以自由使用你更熟悉的其他打包器（<code>rolldown</code>、
          <code>esbuild</code>、<code>rollup</code> 等）。
        </P>
      </Callout>

      <H2>2. 配置 WIT 接口与依赖</H2>
      <P>
        <a href="https://github.com/WebAssembly/component-model/blob/main/design/mvp/WIT.md">
          WebAssembly Interface Types（WIT）
        </a>
        是一种接口定义语言（IDL），它规定了一个 WebAssembly
        组件使用（"imports"）哪些功能，以及提供（"exports"）哪些功能。
      </P>
      <P>
        在标准化的 WIT 接口中，
        <a href="https://github.com/WebAssembly/wasi-http">wasi:http</a>{' '}
        用于处理 HTTP 请求（无论是接收还是发出）。由于我们要构建一个 Web
        服务器，我们的组件必须在其{' '}
        <a href="https://github.com/WebAssembly/component-model/blob/main/design/mvp/WIT.md#wit-worlds">
          WIT world
        </a>{' '}
        中声明使用 <code>wasi:http/incoming-handler</code>：
      </P>
      <P>
        首先，在一个名为 <code>wit/component.wit</code>{' '}
        的文件中配置组件的 WIT world：
      </P>
      <Code
        lang="txt"
        file="wit/component.wit"
        code={`package example:hono;

world component {
    export wasi:http/incoming-handler@0.2.6;
}`}
      />
      <P>
        简单来说，上面的 WIT 文件意味着我们的组件"提供"了"接收/处理传入" HTTP
        请求的功能。
      </P>
      <P>
        <code>wasi:http/incoming-handler</code>{' '}
        接口依赖于上游标准化的 WIT 接口（关于请求如何组织结构的规范等）。
      </P>
      <P>
        要拉取这些第三方（由 Bytecode Alliance 维护的）WIT 接口，我们可以使用{' '}
        <a href="https://github.com/bytecodealliance/wasm-pkg-tools">wkg</a>{' '}
        工具：
      </P>
      <Code
        lang="sh"
        code={`wkg wit fetch`}
      />
      <P>
        <code>wkg</code> 运行结束后，你应该会看到 <code>wit</code>{' '}
        文件夹中在 <code>component.wit</code> 旁边多了一个新的{' '}
        <code>deps</code> 文件夹：
      </P>
      <Code
        lang="text"
        code={`wit
├── component.wit
└── deps
    ├── wasi-cli-0.2.6
    │   └── package.wit
    ├── wasi-clocks-0.2.6
    │   └── package.wit
    ├── wasi-http-0.2.6
    │   └── package.wit
    ├── wasi-io-0.2.6
    │   └── package.wit
    └── wasi-random-0.2.6
        └── package.wit`}
      />

      <H2>3. Hello Wasm</H2>
      <P>
        要在 WebAssembly 中构建 HTTP 服务器，我们可以借助{' '}
        <a href="https://github.com/bytecodealliance/jco">jco-std</a>{' '}
        项目，它包含了一些帮助器，使体验与标准的 Hono 非常相似。
      </P>
      <P>
        让我们在一个名为 <code>src/component.ts</code>{' '}
        的文件中，用一个基础的 Hono 应用来实现 <code>component</code>{' '}
        world，使其成为一个 WebAssembly 组件：
      </P>
      <Code
        lang="ts"
        file="src/component.ts"
        code={`import { Hono } from 'hono'
import { fire } from '@bytecodealliance/jco-std/wasi/0.2.6/http/adapters/hono/server'

const app = new Hono()

app.get('/hello', (c) => {
  return c.json({ message: 'Hello from WebAssembly!' })
})

fire(app)

// Although we've called \`fire()\` with wasi HTTP configured for use above,
// we still need to actually export the \`wasi:http/incoming-handler\` interface object,
// as jco and componentize-js will be looking for the ES module export that matches the WASI interface.
export { incomingHandler } from '@bytecodealliance/jco-std/wasi/0.2.6/http/adapters/hono/server'`}
      />

      <H2>4. 构建</H2>
      <P>
        由于我们使用了 Rolldown（并且已配置它来处理 TypeScript
        编译），可以用它来完成构建与打包：
      </P>
      <Code
        lang="sh"
        file="终端"
        code={`npx rolldown -c
# or: yarn rolldown -c / pnpm exec rolldown -c
# or: bun build --target=bun --outfile=dist/component.js ./src/component.ts`}
      />
      <Callout type="info">
        <P>
          之所以需要打包这一步，是因为 WebAssembly JS 生态的工具目前只支持单个 JS
          文件，而我们需要把 Hono 和相关库一起包含进来。
        </P>
        <P>对于需求更简单的组件，则不需要打包器。</P>
      </Callout>
      <P>
        使用 <code>jco</code>（间接使用 <code>componentize-js</code>）来构建你的
        WebAssembly 组件：
      </P>
      <Code
        lang="sh"
        file="终端"
        code={`npx jco componentize -w wit -o dist/component.wasm dist/component.js
# or: yarn jco componentize -w wit -o dist/component.wasm dist/component.js
# or: pnpm exec jco componentize -w wit -o dist/component.wasm dist/component.js
# or: bun run jco componentize -w wit -o dist/component.wasm dist/component.js`}
      />

      <H2>5. 运行</H2>
      <P>要运行你的 Hono WebAssembly HTTP 服务器，可以使用任何支持 WASI 的 WebAssembly 运行时：</P>
      <List
        items={[
          <a href="https://wasmtime.dev">wasmtime</a>,
          <span>
            <code>jco</code>（运行在 Node.js 中）
          </span>,
        ]}
      />
      <P>在本指南中，我们使用已经安装好的 <code>jco serve</code>。</P>
      <Callout type="warning">
        <P>
          <code>jco serve</code> 仅用于开发环境，不建议在生产环境中使用。
        </P>
      </Callout>
      <Code
        lang="sh"
        file="终端"
        code={`npx jco serve dist/component.wasm
# or: yarn jco serve dist/component.wasm
# or: pnpm exec jco serve dist/component.wasm
# or: bun run jco serve dist/component.wasm`}
      />
      <P>你应该会看到类似下面的输出：</P>
      <Code
        lang="text"
        code={`$ npx jco serve dist/component.wasm
Server listening @ localhost:8000...`}
      />
      <P>
        向 <code>localhost:8000/hello</code>{' '}
        发送请求，就会得到你在 Hono 应用中定义的 JSON 输出。
        你应该会看到类似下面的输出：
      </P>
      <Code
        lang="json"
        code={`{ "message": "Hello from WebAssembly!" }`}
      />
      <Callout type="info">
        <P>
          <code>jco serve</code> 的工作原理是把 WebAssembly
          组件转换为基础的 WebAssembly coremodule，这样就可以在 Node.js
          或浏览器等运行时中运行它。
        </P>
        <P>
          这一过程通常通过 <code>jco transpile</code>{' '}
          来完成，正是它让我们可以把 Node.js 或浏览器这类 JS 引擎（可能使用 V8
          或其他 JavaScript 引擎）当作 WebAssembly Component 运行时来使用。
        </P>
        <P>
          <code>jco transpile</code> 的用法超出了本指南的范围，你可以在{' '}
          <a href="https://bytecodealliance.github.io/jco/">Jco book</a>{' '}
          中了解更多。
        </P>
      </Callout>

      <H2>更多信息</H2>
      <P>要了解更多关于 WASI、WebAssembly 组件等内容，请参阅以下资源：</P>
      <List
        items={[
          <a href="https://component-model.bytecodealliance.org/">
            BytecodeAlliance Component Model book
          </a>,
          <span>
            <a href="https://github.com/bytecodealliance/jco">jco 代码库</a>
            <ul>
              <li>
                <a href="https://github.com/bytecodealliance/jco/tree/main/examples/components">
                  jco 示例组件
                </a>
                （特别是{' '}
                <a href="https://github.com/bytecodealliance/jco/tree/main/examples/components/http-server-hono">
                  Hono 示例
                </a>
                ）
              </li>
            </ul>
          </span>,
          <a href="https://bytecodealliance.github.io/jco/">Jco book</a>,
          <a href="https://github.com/bytecodealliance/componentize-js">
            componentize-js 代码库
          </a>,
          <a href="https://github.com/bytecodealliance/StarlingMonkey">
            StarlingMonkey 代码库
          </a>,
        ]}
      />
      <P>如有问题、意见、贡献需求或想提交 issue，可以通过以下方式联系 WebAssembly 社区：</P>
      <List
        items={[
          <span>
            <a href="https://bytecodealliance.zulipchat.com">
              Bytecode Alliance Zulip
            </a>
            （建议发布在{' '}
            <a href="https://bytecodealliance.zulipchat.com/#narrow/channel/409526-jco">
              #jco 频道
            </a>
            ）
          </span>,
          <a href="https://github.com/bytecodealliance/jco">Jco 仓库</a>,
          <a href="https://github.com/bytecodealliance/componentize-js">
            componentize-js 仓库
          </a>,
        ]}
      />
    </DocPage>
  )
}

export default Page
