import axios from 'axios'
import { logger } from '#utils/logger'

/**
 * Fetches the signature from a remote URL.
 * @param url The URL to fetch the signature from.
 * @returns The base64-encoded signature.
 * @throws Error if the signature cannot be fetched.
 * @example
 * const signature = await getSignature('https://example.com/signature')
 * console.log(signature)
 */
export const getSignature = async (url: string): Promise<string | null> => {
  try {
    const response = await axios.get(url, { responseType: 'stream' })

    let signature = ''
    response.data.on('data', (chunk: Buffer) => {
      signature += chunk.toString('base64')
    })

    return new Promise((resolve) => {
      response.data.on('end', () => {
        resolve(signature)
      })
    })
  } catch (error) {
    if (error instanceof Error) {
      logger.error(`Error fetching signature from ${url}: ${error.message}`)
    }
    return null
  }
}
