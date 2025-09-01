import { describe, expect, test, vi } from 'vitest'
import { createRequest, createResponse } from 'node-mocks-http'
import { validateSchema } from '#middlewares/schema'
import status from 'http-status'
import { z } from 'zod'

const mockSchema = z.object({
  id: z.string(),
  name: z.string(),
  age: z.number().optional(),
})

describe('Schema Validator Middleware', () => {
  test('should call next middleware if validation passes', () => {
    const req = createRequest({
      body: {
        id: '123',
        name: 'John Doe',
        age: 30,
      },
    })
    const res = createResponse()
    const next = vi.fn()

    validateSchema({ schema: mockSchema })(req, res, next)

    expect(next).toHaveBeenCalled()
  })

  test('does not perform a partial schema validation', () => {
    const req = createRequest({
      body: {
        id: 123,
        name: 'John Doe',
        age: '30',
      },
    })
    const res = createResponse()
    res.status = vi.fn().mockReturnThis()
    res.json = vi.fn()
    const next = vi.fn()

    validateSchema({ schema: mockSchema, type: 'partial' })(req, res, next)
    expect(res.status).toHaveBeenCalledWith(status.BAD_REQUEST)
  })

  test('should return 400 if validation fails', () => {
    const req = createRequest({
      body: {
        id: 123,
        name: 'John Doe',
        age: '30',
      },
    })
    const res = createResponse()
    res.status = vi.fn().mockReturnThis()
    res.json = vi.fn()
    const next = vi.fn()

    validateSchema({ schema: mockSchema })(req, res, next)
    expect(res.status).toHaveBeenCalledWith(status.BAD_REQUEST)
  })
})
