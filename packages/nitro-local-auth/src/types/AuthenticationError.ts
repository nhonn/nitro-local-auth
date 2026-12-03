/**
 * Why an authentication did not succeed.
 *
 * - `not_available`: the device has no biometric hardware, or the app may not use it.
 * - `not_enrolled`: no biometrics are enrolled, and the device fallback is disabled or unavailable.
 * - `passcode_not_set`: the device has no passcode, PIN, pattern or password.
 * - `lockout`: too many failed attempts locked biometrics.
 * - `user_cancel`: the user dismissed the prompt.
 * - `system_cancel`: the system dismissed the prompt, for example when the app moved to the background.
 * - `app_cancel`: the app called {@linkcode LocalAuthentication.cancelAuthenticate}.
 * - `user_fallback`: the user tapped the fallback button on iOS.
 * - `authentication_failed`: the user did not match.
 * - `timeout`: the prompt timed out on Android.
 * - `no_space`: Android has no storage left to finish authentication.
 * - `unable_to_process`: the sensor could not read the biometric, for example a dirty sensor.
 * - `invalid_context`: the authentication context was invalidated on iOS.
 * - `not_interactive`: the app may not show the prompt, for example while it is in the background.
 * - `unknown`: any other platform error. The `warning` field describes it.
 */
export type AuthenticationError =
  | 'not_available'
  | 'not_enrolled'
  | 'passcode_not_set'
  | 'lockout'
  | 'user_cancel'
  | 'system_cancel'
  | 'app_cancel'
  | 'user_fallback'
  | 'authentication_failed'
  | 'timeout'
  | 'no_space'
  | 'unable_to_process'
  | 'invalid_context'
  | 'not_interactive'
  | 'unknown'
