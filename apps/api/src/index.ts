import 'dotenv/config'
import { createApp } from './app'
import { createMemoryTodoStore } from './store/memory'

const app = createApp({
  todoStore: createMemoryTodoStore(),
})

const PORT = process.env.PORT ?? 4000

app.listen(PORT, () => {
  console.log(`🚀 API: http://localhost:${PORT}`)
})
