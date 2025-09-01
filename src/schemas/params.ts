import { z } from 'zod'

export const coverageParamsSchema = z.object({
  id: z.string().refine((val) => val !== 'undefined', {
    error: 'Invalid certification number',
  }),
})
