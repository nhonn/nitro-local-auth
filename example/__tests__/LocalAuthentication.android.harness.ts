import { LocalAuthentication } from 'nitro-local-auth'
import { expect, it } from 'nitro-ui-harness'

it('never reports Optic ID', () => {
  expect(LocalAuthentication.getSupportedAuthenticationTypes()).not.toContain('optic_id')
})

it('reports no secret on an emulator without a screen lock', () => {
  expect(LocalAuthentication.getEnrolledLevel()).toBe('none')
})
