# nitro-local-auth

[![CI](https://github.com/nhonn/nitro-local-auth/actions/workflows/ci.yml/badge.svg)](https://github.com/nhonn/nitro-local-auth/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/nitro-local-auth)](https://www.npmjs.com/package/nitro-local-auth)

Biometric and device passcode authentication for [NitroUI](https://nitro-ui.com) apps, in the shape of `expo-local-authentication`, built with Nitro 1.0 (`nitro-core` `1.0.0-alpha.nightly.138`) on the platform frameworks: `LocalAuthentication` on iOS, `BiometricPrompt` on Android.

```sh
bun add nitro-local-auth
```

Requires `nitro-ui-renderer` 0.3.0 or later. Docs: [nitro-local-auth.otterspark.xyz](https://nitro-local-auth.otterspark.xyz). Setup and API: [package README](packages/nitro-local-auth/README.md).

| Path                                                     | Contents                                                                                                                                                                               |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`packages/nitro-local-auth`](packages/nitro-local-auth) | The published package: `LocalAuthentication` spec, Swift and Kotlin implementations and Swift package. See its [README](packages/nitro-local-auth/README.md).                          |
| [`example`](example)                                     | A NitroUI app that shows the status values and opens prompts, and the native harness tests.                                                                                            |
| [`website`](website)                                     | The documentation site (Astro Starlight), deployed to [nitro-local-auth.otterspark.xyz](https://nitro-local-auth.otterspark.xyz). Run with `cd website && bun install && bun run dev`. |

## Develop

```sh
bun install          # links the workspace and prepares the example
bun run specs        # regenerates nitrogen/generated after a spec change
bun run lint
bun run format       # or format:check in CI
bun run typecheck
bun run test:ios     # native harness tests in the example app, on a booted simulator
bun run test:android # native harness tests in the example app, on a running emulator or device
bun run example ios  # or android: run the example app
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the pull request checklist, and the [changelog](packages/nitro-local-auth/CHANGELOG.md) for releases.

The root `overrides` pin `nitro-core` and `nitrogen` to the same nightly for the whole workspace, including the NitroUI CLI that prepares the example.
