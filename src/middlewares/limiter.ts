import limiter from 'express-rate-limit'
import { LIMIT } from '#config/env.config'

/**
 * Rate limiter middleware
 * @param skip - Whether to skip the rate limiting
 * @returns The rate limiter middleware
 * @example
 * app.use(rateLimiter()) // Globally
 * @example
 * app.get('/api/v1/resource', rateLimiter(), (req, res) => {
 *   res.send('This is a rate limited resource');
 * });
 */
export const rateLimiter = (skip = false) =>
  limiter({
    skip: () => skip,
    windowMs: 30 * 1000,
    limit: LIMIT,
    message: 'Too many requests, please try again later.',
    legacyHeaders: false,
  })
