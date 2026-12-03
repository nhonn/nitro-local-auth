import type { AuthenticationError } from './AuthenticationError'

/**
 * The outcome of {@linkcode LocalAuthentication.authenticate}. `error` is set exactly when `success` is `false`.
 */
export interface AuthenticationResult {
  success: boolean
  error?: AuthenticationError
  /** The platform's description of a failure, for logging. Do not show it to users. */
  warning?: string
}
