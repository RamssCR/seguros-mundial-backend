import { checkCoverage, createCoverage } from '#controllers/coverage.controller'
import { Router } from 'express'
import { insuranceSchema } from '#schemas/insurance'
import { signature } from '#middlewares/signature'
import { validateSchema } from '#middlewares/schema'
import { coverageParamsSchema } from '#schemas/params'

export const insurancesRouter = Router()

insurancesRouter.get(
  '/:id',
  validateSchema({ schema: coverageParamsSchema }, 'params'),
  checkCoverage,
)
insurancesRouter.post(
  '/',
  validateSchema({ schema: insuranceSchema }),
  signature,
  createCoverage,
)
