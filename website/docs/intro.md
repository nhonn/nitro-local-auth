---
title: Overview
slug: /
description: Biometric and device passcode authentication for NitroUI apps.
---

# nitro-local-auth

`nitro-local-auth` adds biometric and device passcode authentication to [NitroUI](https://nitro-ui.com) apps: Face ID, Touch ID and Optic ID on iOS, fingerprint, face and iris on Android. The API follows `expo-local-authentication`, and is built on Nitro 1.0 (`nitro-core`) calling the platform frameworks directly:

- iOS: `LocalAuthentication` (`LAContext`).
- Android: the framework `android.hardware.biometrics` `BiometricManager` and `BiometricPrompt`, with no AndroidX biometric dependency.

```tsx
import { LocalAuthentication } from 'nitro-local-auth'

const result = await LocalAuthentication.authenticate({ promptMessage: 'Unlock your account' })
if (result.success) {
  // Unlocked.
}
```

## What it covers

| Capability                   | API                                                                                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Hardware and enrollment      | [`hasHardware`](./api/local-authentication.md#hashardware), [`isEnrolled`](./api/local-authentication.md#isenrolled)                        |
| Supported biometric types    | [`getSupportedAuthenticationTypes`](./api/local-authentication.md#getsupportedauthenticationtypes)                                          |
| Strongest enrolled method    | [`getEnrolledLevel`](./api/local-authentication.md#getenrolledlevel)                                                                        |
| Lockout after failed tries   | [`isLockedOut`](./api/local-authentication.md#islockedout)                                                                                  |
| System prompt                | [`authenticate`](./api/local-authentication.md#authenticate), with passcode fallback, labels and the Android biometric class                |
| Closing the prompt from code | [`cancelAuthenticate`](./api/local-authentication.md#cancelauthenticate)                                                                    |
| Failures without exceptions  | [`AuthenticationResult`](./api/types.md#authenticationresult) with one of 15 [error codes](./api/error-codes.md); the promise never rejects |

## Requirements

| Requirement         | Version                                                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `nitro-ui-renderer` | 0.3.0 or later (peer dependency)                                                                                              |
| `nitro-core`        | `1.0.0-alpha.nightly.138.g43e09c161101` exactly; see [version overrides](./getting-started/installation.md#version-overrides) |
| iOS                 | 16 or later (the Swift package's deployment target)                                                                           |
| Android             | 8 or later; biometric prompts need 10 or later, see [Android versions](./guides/platform-differences.md#android-versions)     |

## Next steps

1. [Install the package](./getting-started/installation.md) and run `nitro-ui prepare`.
2. Add the [iOS](./getting-started/ios-setup.md) and [Android](./getting-started/android-setup.md) declarations.
3. Follow the [quick start](./getting-started/quick-start.md) for the smallest working prompt.
