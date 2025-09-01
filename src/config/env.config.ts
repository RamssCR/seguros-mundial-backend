import { type Env, envSchema } from '#schemas/env'
import { treeifyError } from 'zod'

const environments = envSchema.safeParse(process.env)

if (environments.error) {
  console.error(treeifyError(environments.error)?.properties)
  process.exit(1)
}

export const {
  NODE_ENV,
  PORT,
  LIMIT,
  WS_URL,
  WS_NAMESPACE,
  WS_XMLNS,
  WS_AUTHENTICATION_HEADER,
  WS_USER,
  WS_PASSWORD,
} = environments.data as Env
