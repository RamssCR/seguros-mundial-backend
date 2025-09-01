import { describe, expect, test, vi } from 'vitest'
import { createRequest, createResponse } from 'node-mocks-http'
import { cors } from '#middlewares/cors'

describe('CORS Middleware', () => {
  test('skips cors validation if skip param set to true', () => {
    const req = createRequest({
      headers: { origin: 'http://allowed-origin.com' },
    })
    const res = createResponse()
    const next = vi.fn()

    res.setHeader = vi.fn()

    cors({ skip: true })(req, res, next)

    expect(res.setHeader).not.toHaveBeenCalled()
    expect(next).toHaveBeenCalled()
  })

  test('sets cors headers if skip param is not set', () => {
    const req = createRequest({
      headers: { origin: 'http://allowed-origin.com' },
    })
    const res = createResponse()
    const next = vi.fn()
    const allowedOrigin = 'http://allowed-origin.com'

    res.setHeader = vi.fn()

    cors({ skip: false, origin: allowedOrigin })(req, res, next)

    expect(res.setHeader).toHaveBeenCalledWith(
      'Access-Control-Allow-Origin',
      allowedOrigin,
    )
    expect(next).toHaveBeenCalled()
  })
})
