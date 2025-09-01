import { describe, expect, test } from 'vitest'
import { envSchema } from '#schemas/env'

describe('Schema Validator for Environment Variables', () => {
  test('successfully validates all environment variables', () => {
    const validEnv = {
      NODE_ENV: 'test',
      PORT: '3000',
      LIMIT: 30,
      WS_URL: 'http://example.com/ws',
      WS_NAMESPACE: 'example',
      WS_XMLNS: 'http://example.com/ws/xmlns',
      WS_AUTHENTICATION_HEADER: 'Autenticacion',
      WS_USER: 'dXNlci1zdHJpbmc=',
      WS_PASSWORD: 'cGFzc29yZDE=',
    }

    const result = envSchema.safeParse(validEnv)
    expect(result.success).toBe(true)
  })

  test('fails validation for missing environment variables', () => {
    const invalidEnv = {
      NODE_ENV: 'test',
      PORT: '3000',
      LIMIT: 30,
    }

    const result = envSchema.safeParse(invalidEnv)
    expect(result.success).toBe(false)
  })
})
