---
title: Installation
description: Add nitro-local-auth to a NitroUI app.
---

# Installation

```bash
bun add nitro-local-auth
bun run nitro-ui prepare
```

The NitroUI CLI finds the package through its `nitro.json`, generates its bindings with the app's Nitrogen, links its Swift package into the iOS build and its Kotlin sources into the Android runtime library. There is no manual linking step.

## Peer dependencies

| Package             | Version                                                     |
| ------------------- | ----------------------------------------------------------- |
| `nitro-ui-renderer` | `>=0.3.0`                                                   |
| `nitro-core`        | `1.0.0-alpha.nightly.137.gd4793c40b8b8` (dependency, exact) |

## Version overrides

The package depends on `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8` exactly. The NitroUI CLI requires every module to resolve the same `nitro-core` as the SDK. NitroUI 0.3.0 through 0.6.1 pin this same nightly, so those apps need no overrides.

If your NitroUI release pins another nightly, `nitro-ui prepare` sees two `nitro-core` versions and the app does not build. Override both packages in the app's `package.json`:

```json
"overrides": {
  "nitro-core": "1.0.0-alpha.nightly.137.gd4793c40b8b8",
  "nitrogen": "1.0.0-alpha.nightly.137.gd4793c40b8b8"
}
```

## Platform setup

Both platforms need one declaration in the app before the prompt works:

- [iOS setup](./ios-setup.md): `NSFaceIDUsageDescription` in `Info.plist`.
- [Android setup](./android-setup.md): the `USE_BIOMETRIC` permission in `AndroidManifest.xml`.
