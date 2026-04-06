import { createFileRoute } from '@tanstack/react-router'
import { TodoList } from '../components/TodoList'

export const Route = createFileRoute('/')({
  component: () => (
    <div>
      <h1>📝 Todo App</h1>
      <TodoList />
    </div>
  ),
})
