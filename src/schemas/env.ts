import { z } from 'zod'

export const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'staging', 'test'])
    .default('development'),
  PORT: z.coerce.number().min(1024).max(65535).default(3000),
  LIMIT: z.coerce.number().positive().default(30),
  WS_URL: z.url('The web service url is required'),
  WS_NAMESPACE: z
    .string({ error: 'The web service namespace is required' })
    .max(25),
  WS_XMLNS: z.url('The web service xmlns is required'),
  WS_AUTHENTICATION_HEADER: z
    .string({ error: 'The web service authentication header is required' })
    .max(100)
    .default('Autenticacion'),
  WS_USER: z.base64({ error: 'The web service user is required' }).max(200),
  WS_PASSWORD: z
    .base64({ error: 'The web service password is required' })
    .max(200),
})

export type Env = z.infer<typeof envSchema>
