import { useTodos, useCreateTodo, useDeleteTodo } from '../hooks/useTodos'
import { useState, type FormEvent } from 'react'

export function TodoList() {
  const [title, setTitle] = useState('')
  const { data: todos = [], isLoading } = useTodos()
  const create = useCreateTodo()
  const remove = useDeleteTodo()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    create.mutate({ title }, { onSuccess: () => setTitle('') })
  }

  if (isLoading) return <p>Đang tải...</p>

  return (
    <div>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Nhập todo..."
          style={{ flex: 1, padding: 8, borderRadius: 6, border: '1px solid #ddd' }}
        />
        <button type="submit" disabled={create.isPending}>
          {create.isPending ? '...' : 'Thêm'}
        </button>
      </form>

      {create.isError && (
        <p style={{ color: 'red', marginTop: 8 }}>{create.error.message}</p>
      )}

      <ul style={{ marginTop: 16, padding: 0, listStyle: 'none' }}>
        {todos.length === 0 && <p style={{ color: '#999' }}>Chưa có todo nào</p>}
        {todos.map(todo => (
          <li
            key={todo.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 14px',
              marginBottom: 8,
              background: '#f9f9f9',
              borderRadius: 8,
              border: '1px solid #eee',
            }}
          >
            <span>{todo.title}</span>
            <button
              type="button"
              onClick={() => remove.mutate(todo.id)}
              style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
