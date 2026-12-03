/**
 * The biometric class Android accepts. `strong` allows only Class 3 biometrics, `weak` also allows Class 2.
 * iOS biometrics are always `strong`.
 */
export type BiometricsSecurityLevel = 'weak' | 'strong'
