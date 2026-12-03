<div align="center">
  <a href="https://hono.dev">
    <img src="https://raw.githubusercontent.com/honojs/hono/main/docs/images/hono-title.png" width="500" height="auto" alt="Hono"/>
  </a>
</div>

<hr />

[![GitHub Workflow Status](https://img.shields.io/github/actions/workflow/status/honojs/hono/ci.yml?branch=main)](https://github.com/honojs/hono/actions)
[![GitHub](https://img.shields.io/github/license/honojs/hono)](https://github.com/honojs/hono/blob/main/LICENSE)
[![npm](https://img.shields.io/npm/v/hono)](https://www.npmjs.com/package/hono)
[![npm](https://img.shields.io/npm/dm/hono)](https://www.npmjs.com/package/hono)
[![JSR](https://jsr.io/badges/@hono/hono)](https://jsr.io/@hono/hono)
[![Bundle Size](https://img.shields.io/bundlephobia/min/hono)](https://bundlephobia.com/result?p=hono)
[![Bundle Size](https://img.shields.io/bundlephobia/minzip/hono)](https://bundlephobia.com/result?p=hono)
[![GitHub commit activity](https://img.shields.io/github/commit-activity/m/honojs/hono)](https://github.com/honojs/hono/pulse)
[![GitHub last commit](https://img.shields.io/github/last-commit/honojs/hono)](https://github.com/honojs/hono/commits/main)
[![codecov](https://codecov.io/github/honojs/hono/graph/badge.svg)](https://codecov.io/github/honojs/hono)
[![Discord badge](https://img.shields.io/discord/1011308539819597844?label=Discord&logo=Discord)](https://discord.gg/KMh2eNSdxV)

Hono —— _**在日语中意为「火焰」🔥**_ —— 是一个构建于 Web 标准之上的小巧、简单且 ultrafast（极致快速）的 Web 框架。它可以在任何 JavaScript 运行时上运行：Cloudflare Workers、Fastly Compute、Deno、Bun、Vercel、AWS Lambda、Lambda@Edge 以及 Node.js。

快，而且不仅仅只是快。

```ts
import { Hono } from 'hono'
const app = new Hono()

app.get('/', (c) => c.text('Hono!'))

export default app
```

## 快速开始

```bash
npm create hono@latest
```

## 特性

- **极致快速** 🚀 - 路由器 `RegExpRouter` 真的非常快。不使用线性循环。快。
- **轻量级** 🪶 - `hono/tiny` 预设体积小于 12kB。Hono 零依赖，仅使用 Web Standard API。
- **多运行时** 🌍 - 可运行于 Cloudflare Workers、Fastly Compute、Deno、Bun、AWS Lambda、Lambda@Edge 或 Node.js。同一份代码可在所有平台上运行。
- **开箱即用** 🔋 - Hono 内置中间件、自定义中间件以及第三方中间件。功能齐全。
- **愉悦的开发体验** 😃 - 超级简洁的 API。一流的 TypeScript 支持。如今，我们已拥有「类型（Types）」。

## 文档

文档可在 [hono.dev](https://hono.dev) 上查阅。

## 迁移

迁移指南可在 [docs/MIGRATION.md](https://github.com/honojs/hono/blob/main/docs/MIGRATION.md) 查阅。

## 交流

我们提供 [X（原 Twitter）](https://x.com/honojs) 与 [Discord 频道](https://discord.gg/KMh2eNSdxV)。

## 贡献

欢迎贡献！你可以通过以下方式参与贡献：

- 提交 Issue - 提出新功能建议。报告 Bug。
- 构建中间件与库 - 壮大 Hono 生态。
- 分享 - 在博客、X 等平台分享你的想法。
- 赞助 - 通过 GitHub Sponsors 支持维护者：[@yusukebe](https://github.com/sponsors/yusukebe) 与 [@usualoma](https://github.com/sponsors/usualoma)。
- 开发你的应用 - 欢迎尝试使用 Hono。

更多详情，请参阅 [docs/CONTRIBUTING.md](https://github.com/honojs/hono/blob/main/docs/CONTRIBUTING.md)。

## 贡献者

感谢 [所有贡献者](https://github.com/honojs/hono/graphs/contributors)！

## 作者

Yusuke Wada <https://github.com/yusukebe>

_RegExpRouter_、_SmartRouter_、_LinearRouter_ 与 _PatternRouter_ 由 Taku Amano <https://github.com/usualoma> 创建

## 许可证

基于 MIT 许可证分发。更多相关信息请参阅 [LICENSE](https://github.com/honojs/hono/blob/main/LICENSE)。
