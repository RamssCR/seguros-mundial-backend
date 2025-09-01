import { describe, expect, test, vi } from 'vitest'
import { createRequest, createResponse } from 'node-mocks-http'
import { getSignature } from '#helpers/getSignature'
import { signature } from '#middlewares/signature'
import status from 'http-status'

vi.mock('#helpers/getSignature')

describe('Signature Middleware', () => {
  test('should call next middleware if signature is valid', () => {
    ;(getSignature as unknown as ReturnType<typeof vi.fn>).mockResolvedValue(
      'valid-signature',
    )

    const req = createRequest({
      body: {
        FIRMA_URL: 'http://example.com/signature',
      },
      headers: {
        'x-signature': 'valid-signature',
      },
    })
    const res = createResponse()
    res.status = vi.fn().mockReturnThis()
    res.json = vi.fn()
    const next = vi.fn()

    signature(req, res, next)

    expect(res.status).not.toHaveBeenCalled()
  })

  test('should return 500 if signature is invalid', async () => {
    ;(getSignature as unknown as ReturnType<typeof vi.fn>).mockResolvedValue(
      null,
    )

    const req = createRequest({
      headers: {
        'x-signature': 'invalid-signature',
      },
    })
    const res = createResponse()
    res.status = vi.fn().mockReturnThis()
    res.json = vi.fn()
    const next = vi.fn()

    await signature(req, res, next)

    expect(res.status).toHaveBeenCalledWith(status.INTERNAL_SERVER_ERROR)
  })

  test('handles errors', async () => {
    ;(getSignature as unknown as ReturnType<typeof vi.fn>).mockRejectedValue(
      new Error('Failed to retrieve signature'),
    )

    const req = createRequest({
      headers: {
        'x-signature': 'invalid-signature',
      },
    })
    const res = createResponse()
    res.status = vi.fn().mockReturnThis()
    res.json = vi.fn()
    const next = vi.fn()

    await signature(req, res, next)

    expect(next).toHaveBeenCalled()
  })
})
