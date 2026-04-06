import type { Todo, CreateTodoDto, UpdateTodoDto } from '@saas/types'

export interface TodoStore {
  list(): Promise<Todo[]>
  getById(id: string): Promise<Todo | undefined>
  create(dto: CreateTodoDto): Promise<Todo>
  update(id: string, dto: UpdateTodoDto): Promise<Todo>
  delete(id: string): Promise<void>
}
