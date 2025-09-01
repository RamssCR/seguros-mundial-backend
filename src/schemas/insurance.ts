import {
  COUNTRY_ID,
  DOCUMENT_ID,
  PRODUCT_ID,
  SERVICE_TYPE,
} from '#utils/constants'
import { z } from 'zod'

export const insuranceSchema = z.object({
  ID_PAIS: z.string().max(5).default(COUNTRY_ID),
  ID_PRODUCTO: z.string().max(20).default(PRODUCT_ID),
  TIPO_SOLICITUD: z.number().int().default(SERVICE_TYPE),
  TIPO_ID: z.string().max(3).default(DOCUMENT_ID),
  NUM_ID: z.string().max(20),
  PRIMER_NOMBRE: z.string().max(25),
  SEGUNDO_NOMBRE: z.string().max(25).optional().nullable(),
  PRIMER_APELLIDO: z.string().max(25),
  SEGUNDO_APELLIDO: z.string().max(25).optional().nullable(),
  FECHA_NACIMIENTO: z.string().max(50),
  CELULAR: z.string().max(20),
  CORREO_ELECTRONICO: z.string().max(100),
  DEPARTAMENTO: z.string().max(50),
  CIUDAD: z.string().max(50),
  DIRECCION: z.string().max(200),
  ACEPTA_TRATAMIENTODATOS: z.string().max(8),
  TIPO_ARTICULO: z.string().max(100),
  VALOR_ASEGURADO_ARTICULO: z.string().max(20),
  IMEI_SERIAL_ARTICULO: z.string().max(50),
  FACTURA_ARTICULO: z.string().max(50),
  MODELO_ARTICULO: z.string().max(100).optional(),
  MARCA_ARTICULO: z.string().max(150).optional(),
  DESCRIPCION_ARTICULO: z.string().max(500).optional().nullable(),
  FIRMA_URL: z.url(),
})

const coverageSchema = z.object({
  FECHA_INI_VIGENCIA: z.string().max(10),
  FECHA_FIN_VIGENCIA: z.string().max(10),
})

const {
  FIRMA_URL: _FIRMA_URL,
  DIRECCION: _DIRECCION,
  ACEPTA_TRATAMIENTODATOS: _ACEPTA_TRATAMIENTODATOS,
  ...insurance
} = insuranceSchema.shape

const abstractInsurance = z.object({
  ...insurance,
  CODIGO_DEPARTAMENTO: z.string().max(5),
  CODIGO_CIUDAD: z.string().max(10),
  NUMERO_CERTIFICADO: z.string().max(25),
  FECHA_AFILIACION: z.string().max(10),
  CERTIFICADOPDF_BASE64: z.base64(),
})

export const inscriptionResponse = z.object({
  ...abstractInsurance.shape,
  VALOR_ASEGURADO_ARTICULO: z.string().max(20),
  COBERTURA: coverageSchema,
})

export const checkCoverageResponse = z.object({
  ...abstractInsurance.shape,
  VALOR_ASEGURADO_ARTICULO: z.number().int().positive(),
  COBERTURAS: z.array(coverageSchema),
})

export type Insurance = z.infer<typeof insuranceSchema>
export type Inscription = z.infer<typeof inscriptionResponse>
export type CheckCoverage = z.infer<typeof checkCoverageResponse>
