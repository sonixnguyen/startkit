const devOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173'] as const

/** Node: đọc từ process.env */
export function allowListFromProcessEnv(): string[] {
  const single = process.env.ALLOWED_ORIGIN?.trim()
  const multi = process.env.ALLOWED_ORIGINS?.split(',') ?? []
  const fromMulti = multi.map(o => o.trim()).filter(Boolean)
  const list = [...fromMulti]
  if (single) list.push(single)
  return [...devOrigins, ...new Set(list)]
}

/** Worker: đọc từ wrangler [vars] ALLOWED_ORIGIN / ALLOWED_ORIGINS */
export function allowListFromWorkerEnv(env: {
  ALLOWED_ORIGIN?: string
  ALLOWED_ORIGINS?: string
}): string[] {
  const single = env.ALLOWED_ORIGIN?.trim()
  const multi = env.ALLOWED_ORIGINS?.split(',') ?? []
  const fromMulti = multi.map(o => o.trim()).filter(Boolean)
  const list = [...fromMulti]
  if (single) list.push(single)
  return [...devOrigins, ...new Set(list)]
}
