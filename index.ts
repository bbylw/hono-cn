import { Hono } from 'hono'

import { registerRoutes } from './src/app.js'

const app = new Hono()

registerRoutes(app)

export default app
