import { getRequestListener } from '@hono/node-server'
import app from './index'

// Vercel Node.js 运行时入口：将 Hono 应用适配为标准的 Node 请求监听器。
// 由 build 脚本（esbuild）打包为 api/index.mjs 后部署。
export default getRequestListener(app.fetch)
