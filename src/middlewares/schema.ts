import type { Request, RequestHandler } from 'express'
import status from 'http-status'
import { z } from 'zod'

type Review = 'full' | 'partial'
type Section = 'body' | 'query' | 'params'

type SchemaParser = {
  object?: Record<string, unknown>
  schema: z.ZodType
  request?: Request
  type?: Review
}

/**
 * Parses the schema and validates the object against it.
 * @param options - The parameters for schema parsing.
 * @returns An array of error messages, if any.
 * @example
 * const errors = parseSchema({
 *   object: { id: 1, name: "John Doe" },
 *   schema: z.object({
 *     id: z.number().min(1),
 *     name: z.string().min(2).max(100)
 *   }),
 *   type: "full"
 * });
 */
export const parseSchema = ({
  object,
  schema,
  request,
  type = 'full',
}: SchemaParser): string[] => {
  const errors: string[] = []

  let parsed: Record<string, unknown> = {}
  try {
    if (type === 'partial' && schema instanceof z.ZodObject) {
      parsed = schema.partial().parse(object)
    } else if (schema instanceof z.ZodObject) {
      parsed = schema.parse(object)
    }

    if (request) {
      request.body = parsed
    }
    return errors
  } catch (err) {
    if (err instanceof z.ZodError) {
      errors.push(
        ...err.issues.map(
          (error) => `${error.path.join('.')} - ${error.message}`,
        ),
      )
    }

    return errors
  }
}

/**
 * Middleware to validate request schemas.
 * @param options - The schema validation options.
 * @param section - The section of the request to validate (body, query, params).
 * @returns An Express request handler.
 * @example
 * app.post('/users', validateSchema({
 *   object: { id: 1, name: "John Doe" },
 *   schema: z.object({
 *     id: z.number().min(1),
 *     name: z.string().min(2).max(100)
 *   }),
 *   type: "full"
 * }), (req, res) => {
 *   res.json({ message: "User created successfully" });
 * });
 */
export const validateSchema =
  (options: SchemaParser, section: Section = 'body'): RequestHandler =>
  (req, res, next) => {
    const errors = parseSchema({
      object: req[section],
      schema: options.schema,
      type: options.type,
      request: req,
    })

    if (errors.length > 0) {
      res.status(status.BAD_REQUEST).json({
        error: 'Bad Request',
        code: status.BAD_REQUEST,
        details: errors,
      })
      return
    }

    next()
  }
