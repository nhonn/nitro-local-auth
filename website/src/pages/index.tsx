// Marketing homepage in the MiniMax layout: hero, vibrant product matrix, white feature tiles,
// tabbed code showcase, stats strip, coral promo card. Every claim is backed by the package
// README or the source in packages/nitro-local-auth.
import { useState, type ReactNode } from 'react'
import { clsx } from 'clsx'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import CodeBlock from '@theme/CodeBlock'
import Layout from '@theme/Layout'

import styles from './index.module.css'

const installCommand = 'bun add nitro-local-auth'

function CopyIcon({ copied }: { copied: boolean }) {
  return copied ? (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <rect
        x="8"
        y="8"
        width="12"
        height="12"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function InstallPill() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(installCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <div className={styles.install}>
      <span className={styles.installPrompt}>$</span>
      <code>{installCommand}</code>
      <button
        type="button"
        className={styles.iconButton}
        onClick={copy}
        aria-label="Copy install command"
      >
        <CopyIcon copied={copied} />
      </button>
    </div>
  )
}

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroMeta}>
        <span className={styles.badgeNew}>v0.1.0</span>
        <span>For NitroUI 0.3, on Nitro 1.0</span>
      </div>
      {/* 80px display, -2px tracking: keep it to two short lines. */}
      <h1 className={styles.heroTitle}>
        Biometric unlock,
        <br />
        the native way.
      </h1>
      <p className={styles.heroSubtitle}>
        Face ID, Touch ID, fingerprint and device passcode for NitroUI apps. The
        expo-local-authentication API, calling LocalAuthentication on iOS and BiometricPrompt on
        Android directly.
      </p>
      <div className={styles.heroActions}>
        <Link className={styles.buttonPrimary} to="/docs/getting-started/quick-start">
          Get started
        </Link>
        <Link className={styles.buttonSecondary} to="/docs/api/local-authentication">
          API reference
        </Link>
      </div>
      <InstallPill />
    </header>
  )
}

interface ProductCard {
  tone: 'coral' | 'blue' | 'magenta' | 'dark'
  eyebrow: string
  /** Short: ~16 characters per line at 32px in a 280px card. Long identifiers go in the eyebrow. */
  title: string
  tagline: string
  to: string
  /** Big 44px mark at the card bottom: a short word or number such as "iOS 16+". */
  mark: string
}

const products: ProductCard[] = [
  {
    tone: 'coral',
    eyebrow: 'LocalAuthentication',
    title: 'Face ID, Touch ID, Optic ID',
    tagline: 'One LAContext prompt with passcode fallback, custom cancel and fallback labels.',
    to: '/docs/getting-started/ios-setup',
    mark: 'iOS 16+',
  },
  {
    tone: 'blue',
    eyebrow: 'BiometricPrompt',
    title: 'Fingerprint, face and iris',
    tagline: 'The framework prompt with Class 2 or Class 3 biometrics, no AndroidX biometric.',
    to: '/docs/getting-started/android-setup',
    mark: 'Android 8+',
  },
  {
    tone: 'magenta',
    eyebrow: 'expo-local-authentication',
    title: 'An API you know',
    tagline: 'The same methods without the Async suffix, with string unions instead of enums.',
    to: '/docs/guides/migrating-from-expo',
    mark: 'Expo',
  },
  {
    tone: 'dark',
    eyebrow: 'nitro-core 1.0',
    title: 'Linked by the CLI',
    tagline: 'nitro-ui prepare generates the bindings and links the Swift and Kotlin sources.',
    to: '/docs/getting-started/installation',
    mark: 'Nitro',
  },
]

function ProductMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Both platforms, one module</h2>
        <p className={styles.sectionSubtitle}>
          A Swift and a Kotlin implementation behind one TypeScript spec.
        </p>
      </div>
      <div className={styles.productMatrix}>
        {products.map((product) => (
          <Link
            key={product.title}
            to={product.to}
            className={clsx(styles.productCard, styles[product.tone])}
          >
            <span className={styles.cardEyebrow}>{product.eyebrow}</span>
            <h3 className={styles.cardTitle}>{product.title}</h3>
            <p className={styles.cardTagline}>{product.tagline}</p>
            <div className={styles.cardMark}>
              <span className={styles.cardMarkText}>{product.mark}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

const iconProps = {
  viewBox: '0 0 24 24',
  width: 28,
  height: 28,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

/** Line icons for feature tiles; pick per feature. */
const icons = {
  user: (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
    </svg>
  ),
  lock: (
    <svg {...iconProps}>
      <rect x="4" y="10" width="16" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  ),
  server: (
    <svg {...iconProps}>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </svg>
  ),
  refresh: (
    <svg {...iconProps}>
      <path d="M20 12a8 8 0 1 1-2.3-5.6" />
      <path d="M20 4v4h-4" />
    </svg>
  ),
  shield: (
    <svg {...iconProps}>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  warning: (
    <svg {...iconProps}>
      <path d="M12 3l9.5 17h-19z" />
      <path d="M12 10v4M12 17.5h.01" />
    </svg>
  ),
  minus: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8" />
    </svg>
  ),
  pill: (
    <svg {...iconProps}>
      <rect x="3" y="8" width="18" height="8" rx="4" />
      <path d="M8 12h8" />
    </svg>
  ),
}

interface Feature {
  title: string
  description: string
  to: string
  icon: keyof typeof icons
}

// 4 or 8 tiles: the grid is 4 columns on desktop, 2 on tablet, 1 on phones.
const features: Feature[] = [
  {
    title: 'Synchronous status',
    description: 'hasHardware, isEnrolled and getEnrolledLevel return at once, no await needed.',
    to: '/docs/guides/checking-availability',
    icon: 'refresh',
  },
  {
    title: 'Never rejects',
    description: 'authenticate resolves with success or one of 15 typed error codes.',
    to: '/docs/api/error-codes',
    icon: 'shield',
  },
  {
    title: 'Passcode fallback',
    description: 'Passcode, PIN, pattern or password by default; biometrics only on request.',
    to: '/docs/guides/authenticating#device-fallback',
    icon: 'lock',
  },
  {
    title: 'Biometric class',
    description: 'Accept Class 2 or only Class 3 biometrics on Android 11 and later.',
    to: '/docs/guides/authenticating#android-biometric-class',
    icon: 'user',
  },
  {
    title: 'Cancel from code',
    description: 'cancelAuthenticate closes the prompt; a new call replaces the open one.',
    to: '/docs/guides/authenticating#one-prompt-at-a-time',
    icon: 'minus',
  },
  {
    title: 'Lockout state',
    description: 'isLockedOut reports biometrics locked after too many failed attempts.',
    to: '/docs/guides/handling-errors#lockout',
    icon: 'warning',
  },
  {
    title: 'Setup guards',
    description: 'A missing Face ID key or permission gives not_available, not a crash.',
    to: '/docs/guides/handling-errors#troubleshooting',
    icon: 'server',
  },
  {
    title: 'Android 8 and later',
    description: 'BiometricPrompt from Android 10, the keyguard screen on 8 and 9.',
    to: '/docs/guides/platform-differences#android-versions',
    icon: 'pill',
  },
]

function FeatureMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Built for real prompts</h2>
        <p className={styles.sectionSubtitle}>
          The edge cases of the system prompt, handled in native code.
        </p>
      </div>
      <div className={styles.featureGrid}>
        {features.map((feature) => (
          <Link key={feature.title} to={feature.to} className={styles.featureTile}>
            <div className={styles.featureIcon}>{icons[feature.icon]}</div>
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.featureDescription}>{feature.description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

// Keep lines under ~80 characters: the code pane is ~640px wide on desktop.
const samples = [
  {
    id: 'quick',
    label: 'Quick start',
    code: `import { LocalAuthentication } from 'nitro-local-auth'

if (LocalAuthentication.hasHardware() && LocalAuthentication.isEnrolled()) {
  const result = await LocalAuthentication.authenticate({
    promptMessage: 'Unlock your account',
    cancelLabel: 'Not now',
  })
  if (result.success) {
    // Unlocked.
  }
}`,
  },
  {
    id: 'biometrics',
    label: 'Biometrics only',
    code: `const result = await LocalAuthentication.authenticate({
  promptMessage: 'Unlock the vault',
  promptSubtitle: 'Biometrics only', // Android
  cancelLabel: 'Not now',
  disableDeviceFallback: true,
  biometricsSecurityLevel: 'strong', // Android: Class 3 only
})`,
  },
  {
    id: 'errors',
    label: 'Errors',
    code: `const result = await LocalAuthentication.authenticate()
if (!result.success) {
  switch (result.error) {
    case 'user_cancel':
    case 'app_cancel':
      break // Dismissed.
    case 'lockout':
      showMessage('Unlock your device first')
      break
    default:
      console.warn(result.error, result.warning)
  }
}`,
  },
]

function CodeShowcase() {
  const [active, setActive] = useState(samples[0].id)
  const sample = samples.find((s) => s.id === active) ?? samples[0]
  return (
    <section className={styles.section}>
      <div className={styles.showcase}>
        <div className={styles.showcaseText}>
          <h2 className={styles.sectionTitle}>One call to unlock</h2>
          <p className={styles.sectionSubtitle}>
            Check the status synchronously, await the prompt, switch on a typed error.
          </p>
          <Link className={styles.buttonSecondary} to="/docs/guides/checking-availability">
            Read the guides
          </Link>
        </div>
        <div className={styles.showcaseCode}>
          <div className={styles.tabs} role="tablist">
            {samples.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={s.id === active}
                className={clsx(styles.tab, s.id === active && styles.tabActive)}
                onClick={() => setActive(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <CodeBlock language="ts">{sample.code}</CodeBlock>
        </div>
      </div>
    </section>
  )
}

// Four countable facts (methods, error codes, platform minimums...). Count them from the source.
const stats = [
  { value: '7', label: 'Static methods' },
  { value: '15', label: 'Typed error codes' },
  { value: '4', label: 'Biometric types' },
  { value: '6', label: 'Exported types' },
]

function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Promo() {
  return (
    <section className={styles.section}>
      <div className={styles.promo}>
        <div>
          <h2 className={styles.promoTitle}>Add biometric unlock today</h2>
          <p className={styles.promoText}>
            Install the package, add one Info.plist key and one permission, and open the prompt.
          </p>
        </div>
        <Link className={styles.buttonTertiary} to="/docs/getting-started/installation">
          Start the setup
        </Link>
      </div>
    </section>
  )
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext()
  return (
    <Layout title="Biometric authentication for NitroUI" description={siteConfig.tagline}>
      <main className={styles.main}>
        <Hero />
        <ProductMatrix />
        <FeatureMatrix />
        <CodeShowcase />
        <Stats />
        <Promo />
      </main>
    </Layout>
  )
}
