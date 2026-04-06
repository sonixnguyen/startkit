// ─── Todo ───────────────────────────────────────
export interface Todo {
  id: string
  title: string
  completed: boolean
  createdAt: string
}

export type CreateTodoDto = Pick<Todo, 'title'>
export type UpdateTodoDto = Partial<Pick<Todo, 'title' | 'completed'>>

// ─── API Response ────────────────────────────────
export interface ApiResponse<T> {
  data: T
  success: boolean
  message: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
  }
}

// ─── Error ───────────────────────────────────────
export interface ApiError {
  success: false
  message: string
  errors?: Record<string, string>
}
