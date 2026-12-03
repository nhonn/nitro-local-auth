internal import LocalAuthentication

/// What `LAContext` reports for biometrics-only authentication.
struct BiometryStatus {
  let canEvaluate: Bool
  let error: LAError.Code?
  let biometryType: LABiometryType

  static func current() -> BiometryStatus {
    let context = LAContext()
    var error: NSError?
    let canEvaluate = context.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: &error)
    let code = error.flatMap { $0.domain == LAErrorDomain ? LAError.Code(rawValue: $0.code) : nil }
    // `biometryType` is set only after `canEvaluatePolicy` runs.
    return BiometryStatus(canEvaluate: canEvaluate, error: code, biometryType: context.biometryType)
  }

  /// The sensor exists, whether or not biometrics are enrolled or locked.
  var hasHardware: Bool {
    return canEvaluate || (error != .biometryNotAvailable && biometryType != .none)
  }

  /// Biometrics are enrolled. A lockout does not remove the enrollment.
  var isEnrolled: Bool {
    return canEvaluate || error == .biometryLockout
  }
}

extension AuthenticationType {
  init?(_ type: LABiometryType) {
    switch type {
    case .touchID:
      self = .fingerprint
    case .faceID:
      self = .facialRecognition
    default:
      guard #available(iOS 17, *), type == .opticID else { return nil }
      self = .opticId
    }
  }
}
