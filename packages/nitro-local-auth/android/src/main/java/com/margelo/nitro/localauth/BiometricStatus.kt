package com.margelo.nitro.localauth

import android.content.Context
import android.hardware.biometrics.BiometricManager
import android.os.Build
import androidx.annotation.RequiresApi

/** Reads the framework `BiometricManager`, which needs the `USE_BIOMETRIC` permission in the app manifest. */
@RequiresApi(Build.VERSION_CODES.Q)
internal class BiometricStatus private constructor(val code: Int) {
  val hasHardware: Boolean
    get() =
      code != BiometricManager.BIOMETRIC_ERROR_NO_HARDWARE && code != BiometricManager.BIOMETRIC_ERROR_HW_UNAVAILABLE

  val isEnrolled: Boolean
    get() = code == BiometricManager.BIOMETRIC_SUCCESS

  /** The error that prevents a biometric prompt, or `null` when it can show. */
  val error: AuthenticationError?
    get() =
      when (code) {
        BiometricManager.BIOMETRIC_SUCCESS -> null
        BiometricManager.BIOMETRIC_ERROR_NONE_ENROLLED -> AuthenticationError.NOT_ENROLLED
        else -> AuthenticationError.NOT_AVAILABLE
      }

  companion object {
    /** Returns `null` when the app manifest lacks the `USE_BIOMETRIC` permission. */
    fun read(context: Context, level: BiometricsSecurityLevel): BiometricStatus? {
      val manager = context.getSystemService(BiometricManager::class.java) ?: return null
      return try {
        val code =
          if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) manager.canAuthenticate(level.authenticators)
          else @Suppress("DEPRECATION") manager.canAuthenticate()
        BiometricStatus(code)
      } catch (_: SecurityException) {
        null
      }
    }
  }
}

internal val BiometricsSecurityLevel.authenticators: Int
  @RequiresApi(Build.VERSION_CODES.R)
  get() =
    when (this) {
      BiometricsSecurityLevel.STRONG -> BiometricManager.Authenticators.BIOMETRIC_STRONG
      BiometricsSecurityLevel.WEAK -> BiometricManager.Authenticators.BIOMETRIC_WEAK
    }
