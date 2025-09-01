import type { NextFunction } from 'express'
import { describe, expect, test, vi } from 'vitest'
import { checkCoverage, createCoverage } from '#controllers/coverage.controller'
import { createRequest, createResponse } from 'node-mocks-http'
import { createClientAsync } from 'soap'
import status from 'http-status'

vi.mock('soap')

describe('Coverage Controller - Inscription', () => {
  test('should create a new coverage inscription', async () => {
    ;(
      createClientAsync as unknown as ReturnType<typeof vi.fn>
    ).mockResolvedValue({
      addSoapHeader: vi.fn(),
      AsignacionMicroServicioAsync: vi.fn().mockResolvedValue([
        {
          AsignacionMicroServicioResult: JSON.stringify({
            result: {
              ID_PAIS: 'CO',
              ID_PRODUCTO: 'PROD123',
              TIPO_SOLICITUD: 1,
              TIPO_ID: 'CC',
              NUM_ID: '123456789',
              PRIMER_NOMBRE: 'Juan',
              SEGUNDO_NOMBRE: 'Carlos',
              PRIMER_APELLIDO: 'Perez',
              SEGUNDO_APELLIDO: 'Gomez',
              FECHA_NACIMIENTO: '1990-01-01',
              CELULAR: '3001234567',
              CORREO_ELECTRONICO: 'juan.perez@example.com',
              DEPARTAMENTO: 'Cundinamarca',
              TIPO_ARTICULO: 'CELULAR',
              CIUDAD: 'Bogotá',
              CODIGO_DEPARTAMENTO: '11',
              IMEI_SERIAL_ARTICULO: '123456789012345',
              FACTURA_ARTICULO: '119287',
              CODIGO_CIUDAD: '11001',
              NUMERO_CERTIFICADO: '123456',
              FECHA_AFILIACION: '2023-01-01',
              CERTIFICADOPDF_BASE64: 'UERGQmFzZTY0U3RyaW5n',
              VALOR_ASEGURADO_ARTICULO: '1000000',
              COBERTURA: {
                FECHA_INI_VIGENCIA: '2023-01-01',
                FECHA_FIN_VIGENCIA: '2024-01-01',
              },
            },
            msg: 'Success',
            code: 1,
          }),
        },
      ]),
    })

    const req = createRequest({
      method: 'POST',
      body: { foo: 'bar' },
    })
    const res = createResponse()
    res.status = vi.fn().mockReturnThis()
    res.json = vi.fn()

    const next: NextFunction = vi.fn()
    await createCoverage(req, res, next)

    expect(res.status).toHaveBeenCalled()
    expect(res.json).toHaveBeenCalledWith({
      certification: '123456',
      coverage: {
        FECHA_INI_VIGENCIA: '2023-01-01',
        FECHA_FIN_VIGENCIA: '2024-01-01',
      },
    })
  })

  test('handles errors successfully', async () => {
    ;(
      createClientAsync as unknown as ReturnType<typeof vi.fn>
    ).mockRejectedValue(new Error('SOAP error'))

    const req = createRequest({
      method: 'POST',
      body: { foo: 'bar' },
    })
    const res = createResponse()
    res.status = vi.fn().mockReturnThis()
    res.json = vi.fn()

    const next: NextFunction = vi.fn()
    await createCoverage(req, res, next)

    expect(next).toHaveBeenCalledWith(expect.any(Error))
  })

  test('returns a response with a code different than 1 (success)', async () => {
    ;(
      createClientAsync as unknown as ReturnType<typeof vi.fn>
    ).mockResolvedValue({
      addSoapHeader: vi.fn(),
      AsignacionMicroServicioAsync: vi.fn().mockResolvedValue([
        {
          AsignacionMicroServicioResult: JSON.stringify({
            result: {
              NUMERO_CERTIFICADO: '123456',
              COBERTURAS: ['Coverage 1', 'Coverage 2'],
            },
            msg: 'Success',
            code: 2,
          }),
        },
      ]),
    })

    const req = createRequest({
      method: 'GET',
      params: { certification: '123456' },
    })
    const res = createResponse()
    res.status = vi.fn().mockReturnThis()
    res.json = vi.fn()

    const next: NextFunction = vi.fn()
    await createCoverage(req, res, next)

    expect(res.status).toHaveBeenCalledWith(status.BAD_REQUEST)
    expect(res.json).toHaveBeenCalledWith({
      error: 'BAD REQUEST',
      code: status.BAD_REQUEST,
      details: 'Success',
    })
  })
})

describe('Coverage Controller - Check Coverage', () => {
  test('should check coverage for a given certification', async () => {
    ;(
      createClientAsync as unknown as ReturnType<typeof vi.fn>
    ).mockResolvedValue({
      addSoapHeader: vi.fn(),
      AsignacionMicroServicioAsync: vi.fn().mockResolvedValue([
        {
          AsignacionMicroServicioResult: JSON.stringify({
            result: {
              ID_PAIS: 'CO',
              ID_PRODUCTO: 'PROD123',
              TIPO_SOLICITUD: 1,
              TIPO_ID: 'CC',
              NUM_ID: '123456789',
              PRIMER_NOMBRE: 'Juan',
              SEGUNDO_NOMBRE: 'Carlos',
              PRIMER_APELLIDO: 'Perez',
              SEGUNDO_APELLIDO: 'Gomez',
              FECHA_NACIMIENTO: '1990-01-01',
              CELULAR: '3001234567',
              CORREO_ELECTRONICO: 'juan.perez@example.com',
              DEPARTAMENTO: 'Cundinamarca',
              TIPO_ARTICULO: 'CELULAR',
              CIUDAD: 'Bogotá',
              CODIGO_DEPARTAMENTO: '11',
              IMEI_SERIAL_ARTICULO: '123456789012345',
              FACTURA_ARTICULO: '119287',
              CODIGO_CIUDAD: '11001',
              NUMERO_CERTIFICADO: '123456',
              FECHA_AFILIACION: '2023-01-01',
              CERTIFICADOPDF_BASE64: 'UERGQmFzZTY0U3RyaW5n',
              VALOR_ASEGURADO_ARTICULO: 1000000,
              COBERTURAS: [
                {
                  FECHA_INI_VIGENCIA: '2023-01-01',
                  FECHA_FIN_VIGENCIA: '2024-01-01',
                },
                {
                  FECHA_INI_VIGENCIA: '2024-01-02',
                  FECHA_FIN_VIGENCIA: '2025-01-01',
                },
              ],
            },
            msg: 'Success',
            code: 1,
          }),
        },
      ]),
    })

    const req = createRequest({
      method: 'GET',
      params: { id: '123456' },
    })
    const res = createResponse()
    res.status = vi.fn().mockReturnThis()
    res.json = vi.fn()

    const next: NextFunction = vi.fn()
    await checkCoverage(req, res, next)

    expect(res.json).toHaveBeenCalledWith({
      certification: '123456',
      coverage: {
        FECHA_INI_VIGENCIA: '2023-01-01',
        FECHA_FIN_VIGENCIA: '2024-01-01',
      },
    })
  })

  test('handles errors successfully', async () => {
    ;(
      createClientAsync as unknown as ReturnType<typeof vi.fn>
    ).mockRejectedValue(new Error('SOAP error'))

    const req = createRequest({
      method: 'GET',
      params: { id: '123456' },
    })
    const res = createResponse()
    res.status = vi.fn().mockReturnThis()
    res.json = vi.fn()

    const next: NextFunction = vi.fn()
    await checkCoverage(req, res, next)

    expect(next).toHaveBeenCalledWith(expect.any(Error))
  })

  test('returns a response with a code different than 1 (success)', async () => {
    ;(
      createClientAsync as unknown as ReturnType<typeof vi.fn>
    ).mockResolvedValue({
      addSoapHeader: vi.fn(),
      AsignacionMicroServicioAsync: vi.fn().mockResolvedValue([
        {
          AsignacionMicroServicioResult: JSON.stringify({
            result: {
              ID_PAIS: 'CO',
              ID_PRODUCTO: 'PROD123',
              TIPO_SOLICITUD: 1,
              TIPO_ID: 'CC',
              NUM_ID: '123456789',
              PRIMER_NOMBRE: 'Juan',
              SEGUNDO_NOMBRE: 'Carlos',
              PRIMER_APELLIDO: 'Perez',
              SEGUNDO_APELLIDO: 'Gomez',
              FECHA_NACIMIENTO: '1990-01-01',
              CELULAR: '3001234567',
              CORREO_ELECTRONICO: 'juan.perez@example.com',
              DEPARTAMENTO: 'Cundinamarca',
              TIPO_ARTICULO: 'CELULAR',
              CIUDAD: 'Bogotá',
              CODIGO_DEPARTAMENTO: '11',
              IMEI_SERIAL_ARTICULO: '123456789012345',
              FACTURA_ARTICULO: '119287',
              CODIGO_CIUDAD: '11001',
              NUMERO_CERTIFICADO: '123456',
              FECHA_AFILIACION: '2023-01-01',
              CERTIFICADOPDF_BASE64: 'UERGQmFzZTY0U3RyaW5n',
              VALOR_ASEGURADO_ARTICULO: '1000000',
              COBERTURA: {
                FECHA_INI_VIGENCIA: '2023-01-01',
                FECHA_FIN_VIGENCIA: '2024-01-01',
              },
            },
            msg: 'Success',
            code: 2,
          }),
        },
      ]),
    })

    const req = createRequest({
      method: 'GET',
      params: { id: '123456' },
    })
    const res = createResponse()
    res.status = vi.fn().mockReturnThis()
    res.json = vi.fn()

    const next: NextFunction = vi.fn()
    await checkCoverage(req, res, next)

    expect(res.status).toHaveBeenCalledWith(status.BAD_REQUEST)
    expect(res.json).toHaveBeenCalledWith({
      error: 'BAD REQUEST',
      code: status.BAD_REQUEST,
      details: 'Success',
    })
  })
})
