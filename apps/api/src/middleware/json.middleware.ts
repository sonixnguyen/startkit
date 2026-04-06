import type { Request, Response, NextFunction } from 'express'

/**
 * Tránh `express.json()` → body-parser → iconv-lite (lỗi trên Workers nodejs_compat).
 * Dùng chung cho Node local và Cloudflare Worker.
 */
export function jsonBodyParser(
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') {
    return next()
  }

  const ct = String(req.headers['content-type'] ?? '')
  if (!ct.includes('application/json')) {
    return next()
  }

  const chunks: Buffer[] = []
  req.on('data', (chunk: Buffer) => chunks.push(chunk))
  req.on('end', () => {
    const raw = Buffer.concat(chunks).toString('utf8')
    if (!raw.trim()) {
      req.body = {}
      return next()
    }
    try {
      req.body = JSON.parse(raw) as unknown
    } catch {
      return res.status(400).json({
        success: false,
        message: 'JSON không hợp lệ',
      })
    }
    next()
  })
  req.on('error', next)
}
