import {
  WS_AUTHENTICATION_HEADER,
  WS_NAMESPACE,
  WS_PASSWORD,
  WS_URL,
  WS_USER,
  WS_XMLNS,
} from '#config/env.config'
import { type Client, createClientAsync } from 'soap'
import { logger } from '#utils/logger'

/**
 * Creates a SOAP client.
 * @returns A promise that resolves to a SOAP client.
 * @throws Will throw an error if the client cannot be created.
 * @example
 * const client = await soapClient()
 * // Use the client to make SOAP requests
 */
export const soapClient = async (): Promise<Client> => {
  try {
    const client = await createClientAsync(WS_URL, { endpoint: WS_URL })
    client.addSoapHeader(
      {
        [WS_AUTHENTICATION_HEADER]: {
          Usuario: WS_USER,
          Clave: WS_PASSWORD,
        },
        connection: 'keep-alive',
      },
      WS_AUTHENTICATION_HEADER,
      WS_NAMESPACE,
      WS_XMLNS,
    )

    return client
  } catch (error) {
    logger.error('Error creating SOAP client:', error)
    throw error
  }
}
