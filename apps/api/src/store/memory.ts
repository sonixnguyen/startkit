import { randomUUID } from 'crypto'
import type { Todo, CreateTodoDto, UpdateTodoDto } from '@saas/types'
import type { TodoStore } from './types'

export function createMemoryTodoStore(): TodoStore {
  const todos: Todo[] = []

  return {
    async list() {
      return [...todos]
    },
    async getById(id: string) {
      return todos.find(t => t.id === id)
    },
    async create(dto: CreateTodoDto) {
      const todo: Todo = {
        id: randomUUID(),
        title: dto.title.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
      }
      todos.push(todo)
      return todo
    },
    async update(id: string, dto: UpdateTodoDto) {
      const index = todos.findIndex(t => t.id === id)
      if (index === -1) throw new Error('NOT_FOUND')
      const next = { ...todos[index] }
      if (dto.title !== undefined) next.title = dto.title.trim()
      if (dto.completed !== undefined) next.completed = dto.completed
      todos[index] = next
      return todos[index]
    },
    async delete(id: string) {
      const index = todos.findIndex(t => t.id === id)
      if (index === -1) throw new Error('NOT_FOUND')
      todos.splice(index, 1)
    },
  }
}
