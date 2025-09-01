import type { RequestHandler } from 'express'

const DEFAULT_METHODS = ['GET', 'POST', 'PUT', 'DELETE']
const DEFAULT_HEADERS = ['Content-Type', 'Authorization']

export type CorsOptions = {
  skip?: boolean
  origin?: string
  methods?: string[]
  headers?: string[]
}

/**
 * Converts an array of strings into a comma-separated string.
 * @param values The array of strings to convert.
 * @returns A comma-separated string.
 */
const stringify = (values: string[]): string => values.join(', ')

/**
 * CORS middleware to handle cross-origin requests.
 * @param options The CORS options.
 * @returns A request handler for CORS.
 */
export const cors =
  ({
    skip = false,
    origin = '*',
    methods = DEFAULT_METHODS,
    headers = DEFAULT_HEADERS,
  }: CorsOptions): RequestHandler =>
  (_, res, next) => {
    if (!skip) {
      res.header('Access-Control-Allow-Origin', origin)
      res.header(
        'Access-Control-Allow-Methods',
        stringify(methods.map((value) => value.toUpperCase())),
      )
      res.header('Access-Control-Allow-Headers', stringify(headers))
    }
    next()
  }
