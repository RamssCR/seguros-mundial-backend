import { describe, expect, test } from 'vitest'
import { insuranceSchema } from '#schemas/insurance'
import { mock } from './mock'

describe('Insurance Schema', () => {
  test('validates the insurance schema with mock data', () => {
    const result = insuranceSchema.safeParse(mock)
    expect(result.success).toBe(true)
  })

  test('invalidates the insurance schema with incorrect data', () => {
    const result = insuranceSchema.safeParse({ random: 123 })
    expect(result.success).toBe(false)
  })
})
