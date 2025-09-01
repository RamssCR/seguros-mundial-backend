import { RequestHandler } from 'express'
import { getSignature } from '#helpers/getSignature'
import status from 'http-status'

/**
 * Middleware to add signature to the request
 * @param req - Express request object
 * @param res - Express response object
 * @param next - Express next middleware function
 * @returns A promise that resolves to void
 * @example
 * app.use(signature)
 */
export const signature: RequestHandler = async (req, res, next) => {
  const { FIRMA_URL } = req.body

  try {
    const signature = await getSignature(String(FIRMA_URL))

    if (!signature) {
      res.status(status.INTERNAL_SERVER_ERROR).json({
        error: 'Internal Server Error',
        code: status.INTERNAL_SERVER_ERROR,
        details: 'Failed to retrieve signature',
      })
      return
    }

    req.body.FIRMA_BASE64 = `data:image/jpeg;base64,${signature}`
    delete req.body.FIRMA_URL
    next()
  } catch (error) {
    next(error)
  }
}
