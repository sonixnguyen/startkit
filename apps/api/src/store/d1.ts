import type { Todo, CreateTodoDto, UpdateTodoDto } from '@saas/types'
import type { TodoStore } from './types'

function rowToTodo(row: {
  id: string
  title: string
  completed: number
  created_at: string
}): Todo {
  return {
    id: row.id,
    title: row.title,
    completed: row.completed === 1,
    createdAt: row.created_at,
  }
}

export function createD1TodoStore(db: D1Database): TodoStore {
  return {
    async list() {
      const { results } = await db
        .prepare(
          'SELECT id, title, completed, created_at FROM todos ORDER BY created_at DESC'
        )
        .all<{ id: string; title: string; completed: number; created_at: string }>()
      return (results ?? []).map(rowToTodo)
    },
    async getById(id: string) {
      const row = await db
        .prepare(
          'SELECT id, title, completed, created_at FROM todos WHERE id = ?'
        )
        .bind(id)
        .first<{ id: string; title: string; completed: number; created_at: string }>()
      return row ? rowToTodo(row) : undefined
    },
    async create(dto: CreateTodoDto) {
      const id = crypto.randomUUID()
      const createdAt = new Date().toISOString()
      await db
        .prepare(
          'INSERT INTO todos (id, title, completed, created_at) VALUES (?, ?, 0, ?)'
        )
        .bind(id, dto.title.trim(), createdAt)
        .run()
      return {
        id,
        title: dto.title.trim(),
        completed: false,
        createdAt,
      }
    },
    async update(id: string, dto: UpdateTodoDto) {
      const row = await db
        .prepare(
          'SELECT id, title, completed, created_at FROM todos WHERE id = ?'
        )
        .bind(id)
        .first<{ id: string; title: string; completed: number; created_at: string }>()
      if (!row) throw new Error('NOT_FOUND')
      const existing = rowToTodo(row)
      const title =
        dto.title !== undefined ? dto.title.trim() : existing.title
      const completed =
        dto.completed !== undefined ? dto.completed : existing.completed
      await db
        .prepare(
          'UPDATE todos SET title = ?, completed = ? WHERE id = ?'
        )
        .bind(title, completed ? 1 : 0, id)
        .run()
      return { ...existing, title, completed }
    },
    async delete(id: string) {
      const result = await db
        .prepare('DELETE FROM todos WHERE id = ?')
        .bind(id)
        .run()
      if (result.meta.changes === 0) throw new Error('NOT_FOUND')
    },
  }
}
