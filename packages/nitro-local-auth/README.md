# nitro-local-auth

[![npm](https://img.shields.io/npm/v/nitro-local-auth)](https://www.npmjs.com/package/nitro-local-auth) · [Documentation](https://nitro-local-auth.otterspark.xyz) · [GitHub](https://github.com/nhonn/nitro-local-auth)

Biometric and device passcode authentication for [NitroUI](https://nitro-ui.com) apps: Face ID, Touch ID and Optic ID on iOS, fingerprint, face and iris on Android. The API follows `expo-local-authentication`, built on Nitro 1.0 (`nitro-core`) and calling the platform frameworks directly: `LocalAuthentication` on iOS, and the framework `android.hardware.biometrics` `BiometricManager` and `BiometricPrompt` on Android, with no AndroidX biometric dependency.

## Install

```sh
bun add nitro-local-auth
bun run nitro-ui prepare
```

The NitroUI CLI finds the package through its `nitro.json`, generates its bindings with the app's Nitrogen, links its Swift package into the iOS build and its Kotlin sources into the Android runtime library.

The package depends on `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8` exactly. The NitroUI CLI requires every module to resolve the same `nitro-core` as the SDK. NitroUI 0.3.0 through 0.6.1 pin this same nightly, so those apps need no overrides. An app whose NitroUI release pins another nightly must override both packages in its `package.json`:

```json
"overrides": {
  "nitro-core": "1.0.0-alpha.nightly.137.gd4793c40b8b8",
  "nitrogen": "1.0.0-alpha.nightly.137.gd4793c40b8b8"
}
```

### iOS

Add a Face ID usage description to `ios/<App>/Info.plist`. Without it, iOS terminates the app on the first Face ID prompt, so `authenticate` resolves with `not_available` instead on Face ID devices:

```xml
<key>NSFaceIDUsageDescription</key>
<string>Unlock your account with Face ID.</string>
```

### Android

Declare the biometric permission in `android/app/src/main/AndroidManifest.xml`. It is a normal permission, granted at install. Without it, the status methods report no enrollment and `authenticate` resolves with `not_available`:

```xml
<uses-permission android:name="android.permission.USE_BIOMETRIC" />
```

## Usage

```tsx
import { LocalAuthentication } from 'nitro-local-auth'

if (LocalAuthentication.hasHardware() && LocalAuthentication.isEnrolled()) {
  const result = await LocalAuthentication.authenticate({
    promptMessage: 'Unlock your account',
    cancelLabel: 'Not now',
  })
  if (result.success) {
    // Unlocked.
  } else if (result.error === 'user_cancel') {
    // The user dismissed the prompt.
  }
}
```

## API

All methods are static on `LocalAuthentication`. The status methods are synchronous and cheap; call them again when the app returns to the foreground, since the user can change enrollment in Settings.

| Method                              | Returns                                                                                                                                  |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `hasHardware()`                     | Whether the device has biometric hardware, enrolled or not.                                                                              |
| `isEnrolled()`                      | Whether biometrics are enrolled. On Android it checks Class 2 (weak) biometrics.                                                         |
| `getSupportedAuthenticationTypes()` | `AuthenticationType[]`: `fingerprint`, `facial_recognition`, `iris` or `optic_id`. Empty without biometric hardware.                     |
| `getEnrolledLevel()`                | `SecurityLevel`: `none`, `secret` (passcode only), `biometric_weak` or `biometric_strong`.                                               |
| `isLockedOut()`                     | Whether biometrics are locked after failed attempts. Android cannot query it, so it reports the latest prompt's lockout in this process. |
| `authenticate(options?)`            | `Promise<AuthenticationResult>`: `{ success, error?, warning? }`. It never rejects. A new call cancels an open prompt with `app_cancel`. |
| `cancelAuthenticate()`              | Closes the open prompt, which resolves with `app_cancel`. Does nothing when none is open.                                                |

`AuthenticateOptions`:

| Option                    | iOS                                                                                                                  | Android                                                                        |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `promptMessage`           | The reason under the title. Defaults to "Authenticate".                                                              | The title. Defaults to the app name.                                           |
| `promptSubtitle`          | Ignored.                                                                                                             | The subtitle.                                                                  |
| `promptDescription`       | Ignored.                                                                                                             | The description.                                                               |
| `cancelLabel`             | The cancel button.                                                                                                   | The cancel button when `disableDeviceFallback` is set. Defaults to "Cancel".   |
| `disableDeviceFallback`   | Uses `deviceOwnerAuthenticationWithBiometrics` instead of `deviceOwnerAuthentication`.                               | Allows only biometrics instead of biometrics or `DEVICE_CREDENTIAL`.           |
| `requireConfirmation`     | Ignored.                                                                                                             | Whether a passive match, such as face unlock, needs a tap. Defaults to `true`. |
| `biometricsSecurityLevel` | Ignored. iOS biometrics are always strong.                                                                           | `weak` (default) allows Class 2 biometrics, `strong` only Class 3.             |
| `fallbackLabel`           | The fallback button after a failed attempt. `''` hides it, and it is hidden by default with `disableDeviceFallback`. | Ignored.                                                                       |

`AuthenticationError` values: `not_available`, `not_enrolled`, `passcode_not_set`, `lockout`, `user_cancel`, `system_cancel`, `app_cancel`, `user_fallback`, `authentication_failed`, `timeout`, `no_space`, `unable_to_process`, `invalid_context`, `not_interactive` and `unknown`. `warning` carries the platform's message, for logs only.

### Android versions

| Android | Biometrics                                                                                             | Device credential fallback                                     |
| ------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| 11+     | `BiometricPrompt` with `setAllowedAuthenticators`, honouring the class.                                | In the same prompt.                                            |
| 10      | `BiometricPrompt`; `biometricsSecurityLevel` is not enforced.                                          | In the same prompt, or the keyguard screen without biometrics. |
| 8 and 9 | Not available: `isEnrolled` is `false`, `authenticate` without fallback resolves with `not_available`. | The keyguard's confirm-credential screen.                      |

`cancelAuthenticate` cannot close the keyguard screen; the promise resolves with `app_cancel` at once and the screen's result is ignored.

## Differences from expo-local-authentication

- Status methods are synchronous; only `authenticate` returns a promise.
- Enums are string unions, such as `'facial_recognition'` and `'biometric_strong'`, instead of numeric enums.
- `isLockedOut` and the `optic_id` type are added.

## License

MIT
