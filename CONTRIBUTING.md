# Contributing

Thanks for helping improve `nitro-local-auth`. Bug reports, fixes and documentation improvements are welcome. Report a bug with the [bug template](https://github.com/nhonn/nitro-local-auth/issues/new/choose).

## Set up

You need [Bun](https://bun.sh) 1.4.4 or newer. iOS work needs Xcode 27; Android work needs the Android SDK and NDK that NitroUI requires.

```sh
bun install          # links the workspace, generates bindings and prepares the example
```

| Path                                                | Contents                                                              |
| --------------------------------------------------- | --------------------------------------------------------------------- |
| `packages/nitro-local-auth/src`                     | The TypeScript API and the `LocalAuthentication.nitro.ts` Nitro spec. |
| `packages/nitro-local-auth/ios`                     | The Swift implementation, on `LocalAuthentication`.                   |
| `packages/nitro-local-auth/android/src/main/java/…` | The Kotlin implementation, on the framework `BiometricPrompt`.        |
| `example`                                           | A NitroUI app that shows every value and prompts, and native tests.   |

After changing `LocalAuthentication.nitro.ts` or a type in `src/types`, regenerate the bindings with `bun run specs`. Never edit `nitrogen/generated`.

## Checks

CI runs these on every pull request. Run them before you push:

```sh
bun run lint
bun run format:check   # `bun run format` fixes formatting
bun run typecheck
```

`bun install` sets up a pre-commit hook (`.githooks/pre-commit`) that runs these three checks.

Native behaviour is covered by [nitro-ui-harness](https://www.npmjs.com/package/nitro-ui-harness) tests in `example/__tests__`, which run inside the example app:

```sh
bun run test:ios --device "<simulator name or UDID>"
bun run test:android --device <adb-serial>
```

CI builds the example and runs the harness tests on an iOS simulator and an Android emulator. Those have no enrolled biometrics and no passcode, so the tests cover the status APIs and failure paths; check a successful prompt by hand on a device, or on a simulator with Features > Face ID > Enrolled. Name tests that only apply to one platform `*.ios.harness.ts` or `*.android.harness.ts`.
