import { Router, type Request, type Response, type NextFunction } from 'express'
import type { CreateTodoDto, UpdateTodoDto, ApiResponse } from '@saas/types'
import type { TodoStore } from '../store/types'
import { AppError } from '../middleware/error.middleware'

export function createTodoRouter(store: TodoStore) {
  const todoRouter = Router()

  todoRouter.get('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const todos = await store.list()
      const response: ApiResponse<typeof todos> = {
        data: todos,
        success: true,
        message: 'OK',
      }
      res.json(response)
    } catch (e) {
      next(e)
    }
  })

  todoRouter.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const todo = await store.getById(req.params.id)
      if (!todo) return next(new AppError('Không tìm thấy!', 404))
      res.json({ data: todo, success: true, message: 'OK' })
    } catch (e) {
      next(e)
    }
  })

  todoRouter.post('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const body: CreateTodoDto = req.body
      if (!body.title?.trim()) return next(new AppError('Title trống!'))
      const todo = await store.create(body)
      res.status(201).json({ data: todo, success: true, message: 'Tạo xong!' })
    } catch (e) {
      next(e)
    }
  })

  todoRouter.patch('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const body: UpdateTodoDto = req.body
      let todo
      try {
        todo = await store.update(req.params.id, body)
      } catch (e) {
        if ((e as Error).message === 'NOT_FOUND')
          return next(new AppError('Không tìm thấy!', 404))
        throw e
      }
      res.json({ data: todo, success: true, message: 'Cập nhật xong!' })
    } catch (e) {
      next(e)
    }
  })

  todoRouter.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
      try {
        await store.delete(req.params.id)
      } catch (e) {
        if ((e as Error).message === 'NOT_FOUND')
          return next(new AppError('Không tìm thấy!', 404))
        throw e
      }
      res.json({ data: null, success: true, message: 'Xóa xong!' })
    } catch (e) {
      next(e)
    }
  })

  return todoRouter
}
