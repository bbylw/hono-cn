import { Hono } from 'hono'

import { registerRoutes } from './app'

const app = new Hono()

registerRoutes(app)

export default app
