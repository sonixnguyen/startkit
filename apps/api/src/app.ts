import express from 'express'
import cors from 'cors'
import { createTodoRouter } from './routes/todo.route'
import { errorHandler } from './middleware/error.middleware'
import { jsonBodyParser } from './middleware/json.middleware'
import type { TodoStore } from './store/types'

/**
 * CORS `origin: true` = echo lại header Origin → không cần cấu hình tên Pages / preview hash.
 * (API dùng cookie session thì nên siết lại allow-list riêng.)
 */
export function createApp(options: { todoStore: TodoStore }) {
  const app = express()
  const { todoStore } = options

  app.use(cors({ origin: true }))
  app.use(jsonBodyParser)

  app.get('/health', (req, res) => res.json({ ok: true }))
  app.use('/api/todos', createTodoRouter(todoStore))

  app.use(errorHandler)

  return app
}
