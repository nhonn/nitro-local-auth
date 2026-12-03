import type { BiometricsSecurityLevel } from './BiometricsSecurityLevel'

/**
 * Options for {@linkcode LocalAuthentication.authenticate}.
 */
export interface AuthenticateOptions {
  /**
   * The reason shown in the prompt. Defaults to "Authenticate" on iOS, and to the app name on Android, where the prompt
   * requires a title.
   */
  promptMessage?: string
  /** A subtitle under the title. Android only. */
  promptSubtitle?: string
  /** A description under the subtitle. Android only. */
  promptDescription?: string
  /**
   * The label of the cancel button. On Android it is required when the device fallback is disabled, and defaults to
   * "Cancel".
   */
  cancelLabel?: string
  /**
   * Whether only biometrics may authenticate. When `false`, the default, the user can fall back to the device passcode,
   * PIN, pattern or password.
   */
  disableDeviceFallback?: boolean
  /**
   * Whether the user must confirm after a passive biometric, such as face unlock, matches. Android only. Defaults to
   * `true`.
   */
  requireConfirmation?: boolean
  /** The biometric class Android accepts. Defaults to `weak`. Android only. */
  biometricsSecurityLevel?: BiometricsSecurityLevel
  /**
   * The label of the fallback button that shows after a failed biometric attempt. iOS only. An empty string hides the
   * button. Defaults to the system's "Enter Passcode", or hidden when the device fallback is disabled.
   */
  fallbackLabel?: string
}
