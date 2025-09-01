import type { NextFunction, Request, Response } from 'express'
import { isAxiosError } from 'axios'
import { logger } from '#utils/logger'
import status from 'http-status'
import { treeifyError, ZodError } from 'zod'

/**
 * Error handling middleware
 * @param error - The error object
 * @param _req - The request object
 * @param res - The response object
 * @param _next - The next middleware function
 * @example
 * app.use(error)
 */
export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (isAxiosError(error)) {
    logger.error('An Axios error has occurred')
    console.error(error.stack)

    res.status(status.BAD_REQUEST).json({
      error: 'Bad Request',
      code: status.BAD_REQUEST,
      details:
        error.response?.data ??
        'An error occurred while processing your request.',
    })
    return
  }

  if (error instanceof ZodError) {
    logger.error('A Zod validation error has occurred', error.issues)
    res.status(status.BAD_REQUEST).json({
      error: 'Bad Request',
      code: status.BAD_REQUEST,
      details: treeifyError(error),
    })
    return
  }

  if (error instanceof Error) {
    logger.error('An error has occurred', error.stack)
    console.error(error.stack)

    res.status(status.INTERNAL_SERVER_ERROR).json({
      error: 'Internal Server Error',
      code: status.INTERNAL_SERVER_ERROR,
      details: error.message,
    })
  }
}
