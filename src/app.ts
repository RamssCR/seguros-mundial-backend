import express, { json, urlencoded } from 'express'
import { NODE_ENV, PORT } from '#config/env.config'
import { basename } from 'node:path'
import { cors } from '#middlewares/cors'
import { errorHandler } from '#middlewares/error'
import { errorPath } from '#middlewares/path'
import { fileURLToPath } from 'node:url'
import helmet from 'helmet'
import { logger } from '#utils/logger'
import { rateLimiter } from '#middlewares/limiter'
import { router } from '#routes/index.routes'

const app = express()

app.use(urlencoded({ extended: true }))
app.use(json())
app.use(helmet())
app.use(rateLimiter(NODE_ENV === 'development'))
app.use(cors({ skip: NODE_ENV === 'development' }))
app.use('/api/v1', router)
app.use(errorHandler)

/**
 * Middleware to log requests that hit the API.
 * This will log the HTTP method and URL of each request.
 */
app.use((req, _res, next) => {
  logger.info(`Request: ${req.method} ${req.url}`)
  next()
})

/**
 * Health check endpoint.
 * This will return the health status of the API.
 * @example
 * GET /health
 */
app.get('/health', (_, res) => {
  res.send({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: Date.now(),
  })
})

app.use(errorPath)

if (
  basename(fileURLToPath(import.meta.url)) === basename(process.argv[1]) &&
  NODE_ENV !== 'test'
) {
  app.listen(PORT, () => logger.info(`Server is running on port ${PORT}`))
}
