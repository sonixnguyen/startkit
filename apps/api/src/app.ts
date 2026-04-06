import express from 'express'
import cors from 'cors'
import { createTodoRouter } from './routes/todo.route'
import { errorHandler } from './middleware/error.middleware'
import { jsonBodyParser } from './middleware/json.middleware'
import type { TodoStore } from './store/types'

function escapeRegex(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function createApp(options: {
  allowList: string[]
  todoStore: TodoStore
  /** Cho phép mọi preview Pages: `https://<hash>.<project>.pages.dev` + production */
  cloudflarePagesProject?: string
}) {
  const app = express()
  const { allowList, todoStore, cloudflarePagesProject } = options

  const pagesOriginRe = cloudflarePagesProject
    ? new RegExp(
        `^https://([a-z0-9]+\\.)?${escapeRegex(cloudflarePagesProject)}\\.pages\\.dev$`,
        'i'
      )
    : null

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true)
        if (allowList.includes(origin)) return callback(null, true)
        if (pagesOriginRe?.test(origin)) return callback(null, true)
        callback(null, false)
      },
    })
  )
  app.use(jsonBodyParser)

  app.get('/health', (req, res) => res.json({ ok: true }))
  app.use('/api/todos', createTodoRouter(todoStore))

  app.use(errorHandler)

  return app
}
