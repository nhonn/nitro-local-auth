# Changelog

All notable changes to `nitro-local-auth` are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Until 1.0, minor versions may contain breaking changes.

## [0.1.0] - 2026-12-03

### Added

- `LocalAuthentication` Nitro module for NitroUI apps, with a Swift implementation on `LocalAuthentication` and a Kotlin implementation on the framework `BiometricManager` and `BiometricPrompt`.
- `hasHardware`, `isEnrolled`, `getSupportedAuthenticationTypes`, `getEnrolledLevel` and `isLockedOut`.
- `authenticate` with prompt texts, cancel and fallback labels, device fallback, confirmation and Android biometric class options, resolving with an `AuthenticationResult` instead of rejecting.
- `cancelAuthenticate`.

[0.1.0]: https://github.com/nhonn/nitro-local-auth/commits/master
