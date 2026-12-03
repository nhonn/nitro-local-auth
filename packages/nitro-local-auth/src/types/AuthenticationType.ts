/**
 * A biometric method the device supports.
 *
 * - `fingerprint`: Touch ID on iOS, a fingerprint sensor on Android.
 * - `facial_recognition`: Face ID on iOS, face unlock on Android.
 * - `iris`: an iris scanner on Android.
 * - `optic_id`: Optic ID on Apple Vision Pro.
 */
export type AuthenticationType = 'fingerprint' | 'facial_recognition' | 'iris' | 'optic_id'
