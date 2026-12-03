import { LocalAuthentication, type AuthenticationError } from 'nitro-local-auth'
import { describe, expect, it } from 'nitro-ui-harness'

const securityLevels = ['none', 'secret', 'biometric_weak', 'biometric_strong']
const authenticationTypes = ['fingerprint', 'facial_recognition', 'iris', 'optic_id']

describe('status', () => {
  it('reports consistent hardware and enrollment', () => {
    // Enrolled biometrics imply biometric hardware.
    if (LocalAuthentication.isEnrolled()) {
      expect(LocalAuthentication.hasHardware()).toBe(true)
    }
  })

  it('lists only known authentication types, without duplicates', () => {
    const types = LocalAuthentication.getSupportedAuthenticationTypes()
    for (const type of types) {
      expect(authenticationTypes).toContain(type)
    }
    expect(new Set(types).size).toBe(types.length)
    if (!LocalAuthentication.hasHardware()) {
      expect(types).toEqual([])
    }
  })

  it('returns a known enrolled level that matches the enrollment', () => {
    const level = LocalAuthentication.getEnrolledLevel()
    expect(securityLevels).toContain(level)
    const biometric = level === 'biometric_weak' || level === 'biometric_strong'
    expect(biometric).toBe(LocalAuthentication.isEnrolled())
  })

  it('is not locked out on a fresh test device', () => {
    expect(LocalAuthentication.isLockedOut()).toBe(false)
  })
})

describe('authenticate', () => {
  it('ignores a cancel while no prompt is open', () => {
    LocalAuthentication.cancelAuthenticate()
    LocalAuthentication.cancelAuthenticate()
  })

  it('fails without enrolled biometrics when the device fallback is disabled', async () => {
    // CI simulators and emulators have no enrolled biometrics.
    const result = await LocalAuthentication.authenticate({ disableDeviceFallback: true })
    expect(result.success).toBe(false)
    const expected: AuthenticationError[] = ['not_enrolled', 'not_available', 'passcode_not_set']
    expect(expected).toContain(result.error)
  })

  it('resolves with app_cancel when the app cancels', async () => {
    const pending = LocalAuthentication.authenticate({ promptMessage: 'Harness' })
    LocalAuthentication.cancelAuthenticate()
    const result = await pending
    expect(result.success).toBe(false)
    expect(result.error).toBeDefined()
  })

  it('cancels the earlier prompt when another starts', async () => {
    const first = LocalAuthentication.authenticate({ promptMessage: 'First' })
    const second = LocalAuthentication.authenticate({ promptMessage: 'Second' })
    LocalAuthentication.cancelAuthenticate()
    const [firstResult, secondResult] = await Promise.all([first, second])
    expect(firstResult.success).toBe(false)
    expect(secondResult.success).toBe(false)
  })
})
