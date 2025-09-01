import { Router } from 'express'
import { insurancesRouter } from './insurances.routes'

export const router = Router()

router.use('/insurances', insurancesRouter)
