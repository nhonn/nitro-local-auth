internal import Foundation
internal import LocalAuthentication
internal import NitroModules

/// NitroUI runs JavaScript on the main thread, so every entry point runs there.
final class HybridLocalAuthentication: HybridLocalAuthenticationSpec {
  static func hasHardware() throws -> Bool {
    return BiometryStatus.current().hasHardware
  }

  static func isEnrolled() throws -> Bool {
    return BiometryStatus.current().isEnrolled
  }

  static func getSupportedAuthenticationTypes() throws -> [AuthenticationType] {
    let status = BiometryStatus.current()
    guard status.hasHardware, let type = AuthenticationType(status.biometryType) else { return [] }
    return [type]
  }

  static func getEnrolledLevel() throws -> SecurityLevel {
    if BiometryStatus.current().isEnrolled {
      return .biometricStrong
    }
    return LAContext().canEvaluatePolicy(.deviceOwnerAuthentication, error: nil) ? .secret : .none
  }

  static func isLockedOut() throws -> Bool {
    return BiometryStatus.current().error == .biometryLockout
  }

  static func authenticate(options: AuthenticateOptions?) throws -> any Promise<AuthenticationResult> {
    return AuthenticationSession.start(options: options)
  }

  static func cancelAuthenticate() throws {
    AuthenticationSession.cancel()
  }
}
