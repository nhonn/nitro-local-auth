import type * as Preset from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'
import { themes as prismThemes } from 'prism-react-renderer'

const repo = 'https://github.com/nhonn/nitro-local-auth'
const npm = 'https://www.npmjs.com/package/nitro-local-auth'

const config: Config = {
  title: 'nitro-local-auth',
  tagline: 'Biometric and device passcode authentication for NitroUI apps, built with Nitro 1.0.',
  favicon: 'img/logo.svg',

  url: 'https://nitro-local-auth.otterspark.xyz',
  baseUrl: '/',
  trailingSlash: false,

  headTags: [
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: 'nitro-local-auth',
        description:
          'Face ID, Touch ID, Optic ID and Android fingerprint authentication with passcode fallback for NitroUI apps. An expo-local-authentication alternative built as a Nitro module.',
        url: 'https://nitro-local-auth.otterspark.xyz',
        codeRepository: repo,
        programmingLanguage: ['TypeScript', 'Swift', 'Kotlin'],
        runtimePlatform: ['iOS', 'Android', 'NitroUI'],
        license: 'https://opensource.org/licenses/MIT',
        author: { '@type': 'Person', name: 'Noah Nguyen' },
      }),
    },
  ],

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },

  future: {
    v4: true,
    // Everything `faster: true` enables, minus swcHtmlMinimizer: @swc/html's
    // native binding fails to load in Cloudflare Pages builds.
    faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: false,
      lightningCssMinimizer: true,
      mdxCrossCompilerCache: true,
      rspackBundler: true,
      rspackPersistentCache: true,
      ssgWorkerThreads: true,
      gitEagerVcs: true,
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: `${repo}/tree/master/website/`,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    metadata: [
      {
        name: 'keywords',
        content:
          'nitro-ui, nitro modules, biometric authentication, face id, touch id, optic id, fingerprint, biometricprompt, expo-local-authentication alternative, ios, android',
      },
    ],
    // The MiniMax design has no dark palette; enable the switch only after adding dark tokens.
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    announcementBar: {
      id: 'release-0-1-0',
      content:
        'nitro-local-auth 0.2.0 is out. <a href="/docs/resources/changelog">Read the changelog</a>',
      isCloseable: true,
    },
    navbar: {
      title: 'nitro-local-auth',
      logo: { alt: 'nitro-local-auth', src: 'img/logo.svg' },
      items: [
        { type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs' },
        { to: '/docs/guides/checking-availability', position: 'left', label: 'Guides' },
        { to: '/docs/api/local-authentication', position: 'left', label: 'API' },
        { to: '/docs/resources/changelog', position: 'left', label: 'Changelog' },
        { href: npm, position: 'right', label: 'npm' },
        // `navbar-cta` renders as the black pill (src/css/custom.css).
        { href: repo, position: 'right', label: 'GitHub', className: 'navbar-cta' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get started',
          items: [
            { label: 'Overview', to: '/docs' },
            { label: 'Installation', to: '/docs/getting-started/installation' },
            { label: 'Quick start', to: '/docs/getting-started/quick-start' },
          ],
        },
        {
          title: 'Reference',
          items: [
            { label: 'LocalAuthentication', to: '/docs/api/local-authentication' },
            { label: 'Types', to: '/docs/api/types' },
            { label: 'Error codes', to: '/docs/api/error-codes' },
          ],
        },
        {
          title: 'Project',
          items: [
            { label: 'GitHub', href: repo },
            { label: 'npm', href: npm },
            { label: 'Report an issue', href: `${repo}/issues/new/choose` },
          ],
        },
      ],
      copyright: `MIT License · Copyright © ${new Date().getFullYear()} Noah Nguyen · Part of <a href="https://oss.otterspark.xyz/">OtterSpark OSS</a>`,
    },
    prism: {
      theme: prismThemes.github,
      additionalLanguages: ['bash', 'diff'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  } satisfies Preset.ThemeConfig,
}

export default config
