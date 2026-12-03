import { Android, iOS, type HybridObject } from 'nitro-core'

import type { AuthenticateOptions } from './types/AuthenticateOptions'
import type { AuthenticationResult } from './types/AuthenticationResult'
import type { AuthenticationType } from './types/AuthenticationType'
import type { SecurityLevel } from './types/SecurityLevel'

export * from '#nitro/LocalAuthentication'

/**
 * Authenticates the user with biometrics or the device passcode, through `LocalAuthentication` on iOS and
 * `BiometricPrompt` on Android.
 *
 * On iOS, add `NSFaceIDUsageDescription` to the app's Info.plist before using Face ID.
 */
@iOS({ language: 'swift', implementation: { className: 'HybridLocalAuthentication' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridLocalAuthentication' } })
export declare class LocalAuthentication extends HybridObject {
  /** Returns whether the device has biometric hardware, enrolled or not. */
  static hasHardware(): boolean

  /** Returns whether the user has enrolled biometrics they can authenticate with. */
  static isEnrolled(): boolean

  /** Returns the biometric methods the device supports, enrolled or not. Empty when it has no biometric hardware. */
  static getSupportedAuthenticationTypes(): AuthenticationType[]

  /** Returns the strongest kind of authentication the device has enrolled. */
  static getEnrolledLevel(): SecurityLevel

  /**
   * Returns whether biometrics are locked after too many failed attempts. The device passcode unlocks them.
   * Android cannot query this, so it reports the lockout of the latest prompt the app showed in this process.
   */
  static isLockedOut(): boolean

  /**
   * Shows the system prompt and resolves when it closes. It never rejects: a failure resolves with
   * `success: false` and an {@linkcode AuthenticationError}. Only one prompt runs at a time; a call while a prompt is
   * open resolves with `app_cancel` for the earlier one.
   */
  static authenticate(options?: AuthenticateOptions): Promise<AuthenticationResult>

  /** Closes the open prompt, which then resolves with `app_cancel`. Does nothing when no prompt is open. */
  static cancelAuthenticate(): void
}
