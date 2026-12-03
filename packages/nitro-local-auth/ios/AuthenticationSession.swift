internal import Foundation
internal import LocalAuthentication
internal import NitroModules

/// Runs one `LAContext` evaluation at a time. Starting another, or cancelling, invalidates the current context, which
/// then finishes with `appCancel`.
final class AuthenticationSession {
  private static var current: AuthenticationSession?

  private let context = LAContext()
  private let promise = Promise___NitroLocalAuth__AuthenticationResult.pending()

  static func start(options: AuthenticateOptions?) -> any Promise<AuthenticationResult> {
    cancel()
    let session = AuthenticationSession()
    current = session
    session.evaluate(options: options)
    return session.promise
  }

  static func cancel() {
    current?.context.invalidate()
    current = nil
  }

  private func evaluate(options: AuthenticateOptions?) {
    let biometricsOnly = options?.disableDeviceFallback == true
    let policy: LAPolicy = biometricsOnly ? .deviceOwnerAuthenticationWithBiometrics : .deviceOwnerAuthentication
    if let cancelLabel = options?.cancelLabel {
      context.localizedCancelTitle = cancelLabel
    }
    // An empty title hides the fallback button. Without a device fallback the button would only report userFallback.
    if let fallbackLabel = options?.fallbackLabel {
      context.localizedFallbackTitle = fallbackLabel
    } else if biometricsOnly {
      context.localizedFallbackTitle = ""
    }

    var error: NSError?
    let canEvaluate = context.canEvaluatePolicy(policy, error: &error)
    // Face ID terminates the app when Info.plist lacks a usage description.
    if context.biometryType == .faceID, Bundle.main.object(forInfoDictionaryKey: "NSFaceIDUsageDescription") == nil {
      finish(.failure(.notAvailable, warning: "Add NSFaceIDUsageDescription to the app's Info.plist to use Face ID."))
      return
    }
    guard canEvaluate else {
      finish(.failure(error))
      return
    }

    let reason = options?.promptMessage.flatMap { $0.isEmpty ? nil : $0 } ?? "Authenticate"
    context.evaluatePolicy(policy, localizedReason: reason) { success, error in
      DispatchQueue.main.async {
        self.finish(success ? .success : .failure(error))
      }
    }
  }

  private func finish(_ result: AuthenticationResult) {
    if AuthenticationSession.current === self {
      AuthenticationSession.current = nil
    }
    promise.resolve(result: result)
  }
}

extension AuthenticationResult {
  static let success = AuthenticationResult(success: true, error: nil, warning: nil)

  static func failure(_ error: AuthenticationError, warning: String?) -> AuthenticationResult {
    return AuthenticationResult(success: false, error: error, warning: warning)
  }

  static func failure(_ error: (any Error)?) -> AuthenticationResult {
    guard let error = error as NSError? else {
      return .failure(.unknown, warning: nil)
    }
    let code = error.domain == LAErrorDomain ? LAError.Code(rawValue: error.code) : nil
    return .failure(AuthenticationError(code), warning: error.localizedDescription)
  }
}

extension AuthenticationError {
  init(_ code: LAError.Code?) {
    switch code {
    case .authenticationFailed:
      self = .authenticationFailed
    case .userCancel:
      self = .userCancel
    case .userFallback:
      self = .userFallback
    case .systemCancel:
      self = .systemCancel
    case .appCancel:
      self = .appCancel
    case .passcodeNotSet:
      self = .passcodeNotSet
    case .biometryNotAvailable:
      self = .notAvailable
    case .biometryNotEnrolled:
      self = .notEnrolled
    case .biometryLockout:
      self = .lockout
    case .invalidContext:
      self = .invalidContext
    case .notInteractive:
      self = .notInteractive
    default:
      self = .unknown
    }
  }
}
