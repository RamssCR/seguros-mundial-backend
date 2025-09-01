import { beforeEach, vi } from 'vitest'

// Setting environment variables
process.env.NODE_ENV = 'test'
process.env.PORT = '3000'
process.env.LIMIT = '30'
process.env.WS_URL = 'https://api.example.com/api'
process.env.WS_NAMESPACE = 'test'
process.env.WS_XMLNS = 'http://localhost:3000/ws'
process.env.WS_AUTHENTICATION_HEADER = 'Authorization'
process.env.WS_USER = 'test'
process.env.WS_PASSWORD = Buffer.from('test1231270389').toString('base64')

beforeEach(() => {
  // Cleaning up mocks
  vi.clearAllMocks()
  vi.clearAllTimers()
  vi.resetModules()

  // Cleaning up console tools
  vi.spyOn(console, 'log').mockImplementation(vi.fn())
  vi.spyOn(console, 'error').mockImplementation(vi.fn())
  vi.spyOn(console, 'warn').mockImplementation(vi.fn())
})
