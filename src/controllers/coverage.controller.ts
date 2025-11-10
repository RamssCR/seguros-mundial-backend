import { checkCoverageResponse, inscriptionResponse } from '#schemas/insurance'
import { LATEST_COVERAGE, SUCCESS_CODE } from '#utils/constants'
import type { RequestHandler } from 'express'
import { logger } from '#utils/logger'
import { parseToSoap } from '#utils/parseToSoap'
import { soapClient } from '#config/soap.config'
import status from 'http-status'

/**
 * Checks the coverage for a given certification
 * @param req - Express request object
 * @param res - Express response object
 * @param next - Express next middleware function
 * @returns A promise that resolves to void
 * @example
 * app.get('/coverage/:id', checkCoverage)
 */
export const checkCoverage: RequestHandler = async (req, res, next) => {
  const { id } = req.params
  const request = parseToSoap('JsonEntrada', {
    'ID_PAIS': 'COL',
    'ID_PRODUCTO': 'COL_GC_HOG',
    'TIPO_SOLICITUD': 7,
    'NUM_ID': id,
  })

  try {
    const client = await soapClient()
    const response = await client.AsignacionMicroServicioAsync(request)
    const rawResult = response[0].AsignacionMicroServicioResult
    const { result, msg, code } = JSON.parse(
      typeof rawResult === 'string' ? rawResult : String(rawResult),
    )

    if (code !== SUCCESS_CODE) {
      return res.status(status.BAD_REQUEST).json({
        error: 'BAD REQUEST',
        code: status.BAD_REQUEST,
        details: msg,
      })
    }

    const checkResult = checkCoverageResponse.parse(result)
    res.json({
      certification: checkResult.NUMERO_CERTIFICADO,
      imei_serial: checkResult.IMEI_SERIAL_ARTICULO,
      coverage: checkResult.COBERTURAS.filter(
        (coverage) =>
          coverage.FECHA_INI_VIGENCIA === checkResult.FECHA_AFILIACION,
      )[LATEST_COVERAGE],
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Creates a new coverage inscription
 * @param req - Express request object
 * @param res - Express response object
 * @param next - Express next middleware function
 * @returns A promise that resolves to void
 * @example
 * app.post('/coverage', createCoverage)
 */
export const createCoverage: RequestHandler = async (req, res, next) => {
  const request = parseToSoap('JsonEntrada', {
    ...(req.body as Record<string, unknown>),
  })

  try {
    const client = await soapClient()
    const response = await client.AsignacionMicroServicioAsync(request)
    const rawResult = response[0].AsignacionMicroServicioResult
    const { result, msg, code } = JSON.parse(
      typeof rawResult === 'string' ? rawResult : String(rawResult),
    )

    if (code !== SUCCESS_CODE) {
      logger.error('Error creating coverage:', msg)
      return res.status(status.BAD_REQUEST).json({
        error: 'BAD REQUEST',
        code: status.BAD_REQUEST,
        details: msg,
      })
    }

    const createResult = inscriptionResponse.parse(result)

    res.status(status.CREATED).json({
      certification: createResult.NUMERO_CERTIFICADO,
      coverage: createResult.COBERTURA,
    })
  } catch (error) {
    next(error)
  }
}
