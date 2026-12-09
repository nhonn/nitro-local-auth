---
title: nitro-local-auth
sidebar:
  label: Overview
description: Biometric and device passcode authentication for NitroUI apps.
---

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

| Capability                   | API                                                                                                                                           |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Hardware and enrollment      | [`hasHardware`](/docs/api/local-authentication#hashardware), [`isEnrolled`](/docs/api/local-authentication#isenrolled)                        |
| Supported biometric types    | [`getSupportedAuthenticationTypes`](/docs/api/local-authentication#getsupportedauthenticationtypes)                                           |
| Strongest enrolled method    | [`getEnrolledLevel`](/docs/api/local-authentication#getenrolledlevel)                                                                         |
| Lockout after failed tries   | [`isLockedOut`](/docs/api/local-authentication#islockedout)                                                                                   |
| System prompt                | [`authenticate`](/docs/api/local-authentication#authenticate), with passcode fallback, labels and the Android biometric class                 |
| Closing the prompt from code | [`cancelAuthenticate`](/docs/api/local-authentication#cancelauthenticate)                                                                     |
| Failures without exceptions  | [`AuthenticationResult`](/docs/api/types#authenticationresult) with one of 15 [error codes](/docs/api/error-codes); the promise never rejects |

## Requirements

| Requirement         | Version                                                                                                                        |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `nitro-ui-renderer` | 0.3.0 or later (peer dependency)                                                                                               |
| `nitro-core`        | `1.0.0-alpha.nightly.138.g43e09c161101` exactly; see [version overrides](/docs/getting-started/installation#version-overrides) |
| iOS                 | 16 or later (the Swift package's deployment target)                                                                            |
| Android             | 8 or later; biometric prompts need 10 or later, see [Android versions](/docs/guides/platform-differences#android-versions)     |

## Next steps

1. [Install the package](/docs/getting-started/installation) and run `nitro-ui prepare`.
2. Add the [iOS](/docs/getting-started/ios-setup) and [Android](/docs/getting-started/android-setup) declarations.
3. Follow the [quick start](/docs/getting-started/quick-start) for the smallest working prompt.
