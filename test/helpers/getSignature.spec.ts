import { describe, expect, test, vi } from 'vitest'
import axios from 'axios'
import { getSignature } from '#helpers/getSignature'

vi.mock('axios')

describe('getSignature Helper Function', () => {
  test('returns a valid signature', async () => {
    ;(axios.get as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({
      data: {
        on: vi.fn(
          (event: string, callback: (_chunk?: Buffer | Error) => void) => {
            if (event === 'data') {
              callback(Buffer.from('valid_signature'))
            } else {
              callback(new Error('Invalid event'))
            }
          },
        ),
      },
    })

    const result = await getSignature('input_data')
    expect(typeof result).toEqual('string')
  })

  test('rejects with an error', async () => {
    ;(axios.get as unknown as ReturnType<typeof vi.fn>).mockRejectedValue(
      new Error('Network error'),
    )

    const result = await getSignature('input_data')
    expect(result).toEqual(null)
  })
})
