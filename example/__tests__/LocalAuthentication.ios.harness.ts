import { LocalAuthentication } from 'nitro-local-auth'
import { expect, it } from 'nitro-ui-harness'

it('reports Face ID on the simulated iPhone', () => {
  // CI simulates an iPhone 17, which has Face ID hardware but nothing enrolled.
  expect(LocalAuthentication.getSupportedAuthenticationTypes()).toEqual(['facial_recognition'])
  expect(LocalAuthentication.isEnrolled()).toBe(false)
})

it('fails without a passcode when the device fallback is allowed', async () => {
  const result = await LocalAuthentication.authenticate()
  expect(result.success).toBe(false)
  expect(result.error).toBe('passcode_not_set')
})
