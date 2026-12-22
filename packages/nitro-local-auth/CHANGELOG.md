# Changelog

All notable changes to `nitro-local-auth` are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Until 1.0, minor versions may contain breaking changes.

## [Unreleased]

### Changed

- The example app now uses NitroUI 0.7.0. The `nitro-ui-renderer` peer range `>=0.3.0` already covers it, and NitroUI 0.7.0 still pins `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8`, so no API or native changes.

### Fixed

- Android: the module no longer fails to compile on `BiometricPrompt.BIOMETRIC_ERROR_NEGATIVE_BUTTON`, a hidden framework constant. The prompt's Cancel button already resolves `user_cancel` through its own listener.

## [0.2.0] - 2026-12-18

### Changed

- Pinned `nitro-core` (and `nitrogen`) to `1.0.0-alpha.nightly.137.gd4793c40b8b8`, the nightly that NitroUI 0.3.0 through 0.6.1 pin, so apps no longer need a package-manager override.

## [0.1.0] - 2026-12-03

### Added

- `LocalAuthentication` Nitro module for NitroUI apps, with a Swift implementation on `LocalAuthentication` and a Kotlin implementation on the framework `BiometricManager` and `BiometricPrompt`.
- `hasHardware`, `isEnrolled`, `getSupportedAuthenticationTypes`, `getEnrolledLevel` and `isLockedOut`.
- `authenticate` with prompt texts, cancel and fallback labels, device fallback, confirmation and Android biometric class options, resolving with an `AuthenticationResult` instead of rejecting.
- `cancelAuthenticate`.

[0.2.0]: https://github.com/nhonn/nitro-local-auth/releases/tag/v0.2.0
[0.1.0]: https://github.com/nhonn/nitro-local-auth/commits/master
