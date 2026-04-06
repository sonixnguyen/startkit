import type { Todo, CreateTodoDto, UpdateTodoDto, ApiResponse } from '@saas/types'

/** Dev: `/api` + Vite proxy → no CORS. Prod: set `VITE_API_URL` to full API base if needed. */
const BASE = import.meta.env.VITE_API_URL ?? '/api'

type ErrorBody = { success: false; message?: string }

async function fetcher<T>(url: string, options?: RequestInit): Promise<T> {
  let res: Response
  try {
    const h = new Headers(options?.headers)
    if (options?.body != null && !h.has('Content-Type')) {
      h.set('Content-Type', 'application/json')
    }
    res = await fetch(`${BASE}${url}`, {
      ...options,
      headers: h,
    })
  } catch {
    throw new Error(
      'Không gọi được API (mạng hoặc sai URL). Local: `pnpm dev`. Production: build Pages phải có `VITE_API_URL` = URL Worker + `/api`.'
    )
  }

  const text = await res.text()
  const trimmed = text.trim()

  if (!trimmed) {
    throw new Error(
      res.ok
        ? `API trả về body rỗng (${res.status}). Kiểm tra URL backend.`
        : `Lỗi API (${res.status}), không có nội dung phản hồi.`
    )
  }

  let json: ApiResponse<T> | ErrorBody
  try {
    json = JSON.parse(trimmed) as ApiResponse<T> | ErrorBody
  } catch {
    const hint = trimmed.startsWith('<')
      ? 'Có vẻ nhận HTML (sai URL hoặc SPA). Kiểm tra VITE_API_URL.'
      : 'Phản hồi không phải JSON.'
    throw new Error(`${hint} (${res.status})`)
  }

  if (!res.ok || !json.success) {
    const msg = 'message' in json ? json.message : undefined
    throw new Error(msg ?? 'Lỗi rồi!')
  }

  return (json as ApiResponse<T>).data
}

export const todoApi = {
  getAll: () => fetcher<Todo[]>('/todos'),

  create: (dto: CreateTodoDto) =>
    fetcher<Todo>('/todos', {
      method: 'POST',
      body: JSON.stringify(dto),
    }),

  update: (id: string, dto: UpdateTodoDto) =>
    fetcher<Todo>(`/todos/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(dto),
    }),

  delete: (id: string) =>
    fetcher<null>(`/todos/${id}`, { method: 'DELETE' }),
}
