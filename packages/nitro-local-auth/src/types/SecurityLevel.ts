/**
 * The strongest kind of authentication the device has enrolled.
 *
 * - `none`: no passcode, PIN, pattern, password or biometrics.
 * - `secret`: a passcode, PIN, pattern or password, but no biometrics.
 * - `biometric_weak`: Class 2 biometrics on Android, such as most face unlock implementations.
 * - `biometric_strong`: Touch ID, Face ID or Optic ID on iOS, Class 3 biometrics on Android.
 */
export type SecurityLevel = 'none' | 'secret' | 'biometric_weak' | 'biometric_strong'
