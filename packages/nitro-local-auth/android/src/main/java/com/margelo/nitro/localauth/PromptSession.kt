package com.margelo.nitro.localauth

import android.app.Activity
import android.content.Intent
import android.hardware.biometrics.BiometricManager.Authenticators
import android.hardware.biometrics.BiometricPrompt
import android.os.Build
import android.os.CancellationSignal
import androidx.activity.result.ActivityResultLauncher
import androidx.activity.result.contract.ActivityResultContracts
import androidx.fragment.app.FragmentActivity
import com.margelo.nitro.core.Promise

private const val MISSING_PERMISSION =
  "Add <uses-permission android:name=\"android.permission.USE_BIOMETRIC\" /> to the app's AndroidManifest.xml."
private const val NO_CREDENTIAL = "The device has no PIN, pattern or password."

/**
 * Shows one system prompt. Android 10 and later use the framework `BiometricPrompt`; Android 8 and 9, and Android 10
 * without enrolled biometrics, confirm the device credential through the keyguard screen.
 *
 * Every callback goes through [finish], which resolves the promise once, so a late callback from a cancelled prompt
 * cannot resolve a newer one.
 */
internal class PromptSession private constructor(private val options: AuthenticateOptions?) {
  val promise = Promise<AuthenticationResult>()
  private var finished = false
  private var cancelledByApp = false
  private var cancellation: CancellationSignal? = null
  private var credentialLauncher: ActivityResultLauncher<Intent>? = null

  private fun run(activity: FragmentActivity) {
    val allowCredential = options?.disableDeviceFallback != true
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
      if (allowCredential) confirmDeviceCredential(activity)
      else finish(failure(AuthenticationError.NOT_AVAILABLE, "Biometric prompts need Android 10 or later."))
      return
    }
    val level = options?.biometricsSecurityLevel ?: BiometricsSecurityLevel.WEAK
    val status = BiometricStatus.read(activity, level)
    val error = status?.error
    when {
      status == null -> finish(failure(AuthenticationError.NOT_AVAILABLE, MISSING_PERMISSION))
      // From Android 11 the prompt itself falls back to the device credential.
      error == null || (allowCredential && Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) ->
        showBiometricPrompt(activity, level, allowCredential)
      allowCredential -> confirmDeviceCredential(activity)
      else -> finish(failure(error, "BiometricManager returned ${status.code}."))
    }
  }

  private fun cancel() {
    if (finished) return
    cancelledByApp = true
    val signal = cancellation
    if (signal != null) {
      // The prompt then reports BIOMETRIC_ERROR_CANCELED, which resolves with app_cancel.
      signal.cancel()
    } else {
      // The keyguard screen cannot be closed from outside, so its result is dropped.
      finish(failure(AuthenticationError.APP_CANCEL, null))
    }
  }

  private fun showBiometricPrompt(activity: Activity, level: BiometricsSecurityLevel, allowCredential: Boolean) {
    val title: CharSequence = options?.promptMessage ?: activity.applicationInfo.loadLabel(activity.packageManager)
    val builder = BiometricPrompt.Builder(activity).setTitle(title).setConfirmationRequired(options?.requireConfirmation ?: true)
    options?.promptSubtitle?.let(builder::setSubtitle)
    options?.promptDescription?.let(builder::setDescription)
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
      val credential = if (allowCredential) Authenticators.DEVICE_CREDENTIAL else 0
      builder.setAllowedAuthenticators(level.authenticators or credential)
    } else if (allowCredential) {
      @Suppress("DEPRECATION")
      builder.setDeviceCredentialAllowed(true)
    }
    // The prompt rejects a negative button together with the device credential.
    if (!allowCredential) {
      val label = options?.cancelLabel ?: activity.getString(android.R.string.cancel)
      builder.setNegativeButton(label, activity.mainExecutor) { _, _ ->
        finish(failure(AuthenticationError.USER_CANCEL, null))
      }
    }
    val signal = CancellationSignal()
    cancellation = signal
    val callback =
      object : BiometricPrompt.AuthenticationCallback() {
        override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) {
          isLockedOut = false
          finish(success)
        }

        override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
          val error = errorCode.toAuthenticationError()
          if (error == AuthenticationError.LOCKOUT) isLockedOut = true
          finish(failure(error, errString.toString()))
        }

        // A failed match keeps the prompt open for another attempt.
        override fun onAuthenticationFailed() = Unit
      }
    try {
      builder.build().authenticate(signal, activity.mainExecutor, callback)
    } catch (_: SecurityException) {
      finish(failure(AuthenticationError.NOT_AVAILABLE, MISSING_PERMISSION))
    } catch (error: IllegalArgumentException) {
      finish(failure(AuthenticationError.NOT_AVAILABLE, error.message))
    }
  }

  private fun confirmDeviceCredential(activity: FragmentActivity) {
    val keyguard = activity.keyguard
    @Suppress("DEPRECATION")
    val intent =
      if (keyguard.isDeviceSecure) keyguard.createConfirmDeviceCredentialIntent(options?.promptMessage, options?.promptDescription)
      else null
    if (intent == null) {
      finish(failure(AuthenticationError.PASSCODE_NOT_SET, NO_CREDENTIAL))
      return
    }
    val launcher =
      activity.activityResultRegistry.register(RESULT_KEY, ActivityResultContracts.StartActivityForResult()) { result ->
        finish(if (result.resultCode == Activity.RESULT_OK) success else failure(AuthenticationError.USER_CANCEL, null))
      }
    credentialLauncher = launcher
    launcher.launch(intent)
  }

  private fun finish(result: AuthenticationResult) {
    if (finished) return
    finished = true
    cancellation = null
    credentialLauncher?.unregister()
    credentialLauncher = null
    if (current === this) current = null
    promise.resolve(if (cancelledByApp && !result.success) failure(AuthenticationError.APP_CANCEL, result.warning) else result)
  }

  companion object {
    private const val RESULT_KEY = "nitro-local-auth.confirm-device-credential"
    private val success = AuthenticationResult(success = true, error = null, warning = null)
    private var current: PromptSession? = null

    /** The lockout reported by the latest prompt in this process. The framework offers no way to query it. */
    var isLockedOut = false
      private set

    fun start(activity: FragmentActivity, options: AuthenticateOptions?): Promise<AuthenticationResult> {
      cancel()
      val session = PromptSession(options)
      current = session
      session.run(activity)
      return session.promise
    }

    fun cancel() {
      current?.cancel()
      current = null
    }

    private fun failure(error: AuthenticationError, warning: String?) =
      AuthenticationResult(success = false, error = error, warning = warning)

    private fun Int.toAuthenticationError(): AuthenticationError =
      when (this) {
        BiometricPrompt.BIOMETRIC_ERROR_HW_UNAVAILABLE,
        BiometricPrompt.BIOMETRIC_ERROR_HW_NOT_PRESENT,
        BiometricPrompt.BIOMETRIC_ERROR_SECURITY_UPDATE_REQUIRED -> AuthenticationError.NOT_AVAILABLE
        BiometricPrompt.BIOMETRIC_ERROR_UNABLE_TO_PROCESS -> AuthenticationError.UNABLE_TO_PROCESS
        BiometricPrompt.BIOMETRIC_ERROR_TIMEOUT -> AuthenticationError.TIMEOUT
        BiometricPrompt.BIOMETRIC_ERROR_NO_SPACE -> AuthenticationError.NO_SPACE
        BiometricPrompt.BIOMETRIC_ERROR_CANCELED -> AuthenticationError.SYSTEM_CANCEL
        BiometricPrompt.BIOMETRIC_ERROR_LOCKOUT,
        BiometricPrompt.BIOMETRIC_ERROR_LOCKOUT_PERMANENT -> AuthenticationError.LOCKOUT
        // The negative button reports through its own listener, not as an error.
        BiometricPrompt.BIOMETRIC_ERROR_USER_CANCELED -> AuthenticationError.USER_CANCEL
        BiometricPrompt.BIOMETRIC_ERROR_NO_BIOMETRICS -> AuthenticationError.NOT_ENROLLED
        BiometricPrompt.BIOMETRIC_ERROR_NO_DEVICE_CREDENTIAL -> AuthenticationError.PASSCODE_NOT_SET
        else -> AuthenticationError.UNKNOWN
      }
  }
}
