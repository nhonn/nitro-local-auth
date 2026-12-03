package com.margelo.nitro.localauth

import android.app.KeyguardManager
import android.content.Context
import android.content.pm.PackageManager
import android.os.Build
import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.margelo.nitro.core.Promise
import com.margelo.nitro.renderer.AndroidHost

/** NitroUI runs JavaScript on the main thread, so every entry point runs there. */
@Keep
@DoNotStrip
class HybridLocalAuthentication : HybridLocalAuthenticationSpec() {
  companion object : HybridLocalAuthenticationSpec.Companion {
    /** NitroUI attaches the host before it runs JavaScript. */
    private val context: Context
      get() = AndroidHost.context.applicationContext

    override fun hasHardware(): Boolean {
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
        val status = BiometricStatus.read(context, BiometricsSecurityLevel.WEAK)
        if (status != null) return status.hasHardware
      }
      return getSupportedAuthenticationTypes().isNotEmpty()
    }

    override fun isEnrolled(): Boolean {
      if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) return false
      return BiometricStatus.read(context, BiometricsSecurityLevel.WEAK)?.isEnrolled ?: false
    }

    override fun getSupportedAuthenticationTypes(): Array<AuthenticationType> {
      val packageManager = context.packageManager
      return buildList {
        if (packageManager.hasSystemFeature(PackageManager.FEATURE_FINGERPRINT)) add(AuthenticationType.FINGERPRINT)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
          if (packageManager.hasSystemFeature(PackageManager.FEATURE_FACE)) add(AuthenticationType.FACIAL_RECOGNITION)
          if (packageManager.hasSystemFeature(PackageManager.FEATURE_IRIS)) add(AuthenticationType.IRIS)
        }
      }.toTypedArray()
    }

    override fun getEnrolledLevel(): SecurityLevel {
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
        if (BiometricStatus.read(context, BiometricsSecurityLevel.STRONG)?.isEnrolled == true) {
          return SecurityLevel.BIOMETRIC_STRONG
        }
      }
      if (isEnrolled()) return SecurityLevel.BIOMETRIC_WEAK
      return if (context.keyguard.isDeviceSecure) SecurityLevel.SECRET else SecurityLevel.NONE
    }

    override fun isLockedOut(): Boolean = PromptSession.isLockedOut

    override fun authenticate(options: AuthenticateOptions?): Promise<AuthenticationResult> =
      PromptSession.start(AndroidHost.activity, options)

    override fun cancelAuthenticate() = PromptSession.cancel()
  }
}

internal val Context.keyguard: KeyguardManager
  get() = getSystemService(Context.KEYGUARD_SERVICE) as KeyguardManager
