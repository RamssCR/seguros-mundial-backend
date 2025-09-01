import { describe, expect, test } from 'vitest'
import { coverageParamsSchema } from '#schemas/params'

describe('Coverage Params Schema', () => {
  test('should validate valid coverage params', () => {
    const result = coverageParamsSchema.safeParse({ id: '123456' })
    expect(result.success).toBe(true)
  })

  test('should invalidate invalid coverage params', () => {
    const result = coverageParamsSchema.safeParse({ id: 123456 })
    expect(result.success).toBe(false)
  })
})
