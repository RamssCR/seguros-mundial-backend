import { describe, expect, test, vi } from 'vitest'
import { createRequest, createResponse } from 'node-mocks-http'
import { AxiosError, InternalAxiosRequestConfig } from 'axios'
import { ZodError } from 'zod'
import { errorHandler } from '#middlewares/error'
import status from 'http-status'

describe('Error Handler', () => {
  test('handles errors correctly if it is a normal Error instance', () => {
    const req = createRequest()
    const res = createResponse()
    const next = vi.fn()
    const error = new Error('Test error')

    errorHandler(error, req, res, next)

    expect(res.statusCode).toBe(status.INTERNAL_SERVER_ERROR)
  })

  test('handles errors correctly if it is an AxiosError instance', () => {
    const req = createRequest()
    const res = createResponse()
    const next = vi.fn()
    const error = new AxiosError('Test Axios error', 'ERR_BAD_REQUEST')

    errorHandler(error, req, res, next)

    expect(res.statusCode).toBe(status.BAD_REQUEST)
  })

  test('handles errors correctly with a custom axios error message', () => {
    const req = createRequest()
    const res = createResponse()
    const next = vi.fn()
    const error = new AxiosError('Custom error message', 'ERR_CUSTOM')
    error.response = {
      data: { message: 'Custom error message' },
      status: 400,
      statusText: 'Bad Request',
      headers: {},
      config: {} as InternalAxiosRequestConfig,
    }

    errorHandler(error, req, res, next)

    expect(res.statusCode).toBe(status.BAD_REQUEST)
  })

  test('handles errors correctly if they are an instance of ZodError', () => {
    const req = createRequest()
    const res = createResponse()
    const next = vi.fn()
    const error = new ZodError([
      {
        message: 'Invalid input',
        path: ['body', 'foo'],
        code: 'invalid_type',
        expected: 'string',
      },
    ])

    errorHandler(error, req, res, next)

    expect(res.statusCode).toBe(status.BAD_REQUEST)
  })
})
