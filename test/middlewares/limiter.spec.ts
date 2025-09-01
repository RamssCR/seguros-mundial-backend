import { describe, expect, test, vi } from 'vitest'
import { NextFunction } from 'express'
import { createRequest, createResponse } from 'node-mocks-http'
import { rateLimiter } from '#middlewares/limiter'

vi.mock('express-rate-limit', () => ({
  default: vi.fn((config) => {
    return (_req: Request, _res: Response, next: NextFunction) => {
      if (config.skip()) {
        return next()
      }
      return next()
    }
  }),
}))

describe('Rate Limiter Middleware', () => {
  test('should call next middleware', () => {
    const req = createRequest()
    const res = createResponse()
    const next = vi.fn()

    rateLimiter()(req, res, next)

    expect(next).toHaveBeenCalled()
  })

  test('should skip limiter validation if disabled', () => {
    const req = createRequest()
    const res = createResponse()
    const next = vi.fn()

    rateLimiter(true)(req, res, next)

    expect(next).toHaveBeenCalled()
  })
})
