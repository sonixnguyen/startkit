import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { todoApi } from '../api'
import type { CreateTodoDto } from '@saas/types'

export const keys = {
  todos: ['todos'] as const,
}

export function useTodos() {
  return useQuery({
    queryKey: keys.todos,
    queryFn: todoApi.getAll,
  })
}

export function useCreateTodo() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (dto: CreateTodoDto) => todoApi.create(dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.todos }),
  })
}

export function useDeleteTodo() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => todoApi.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.todos }),
  })
}
