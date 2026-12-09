// @ts-check
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightLinksValidator from 'starlight-links-validator'

const repo = 'https://github.com/nhonn/nitro-local-auth'
const npm = 'https://www.npmjs.com/package/nitro-local-auth'

export default defineConfig({
  site: 'https://nitro-local-auth.otterspark.xyz',
  // Keep the URLs of the previous site (/docs/page, no trailing slash); see wrangler.jsonc.
  trailingSlash: 'never',
  integrations: [
    starlight({
      title: 'nitro-local-auth',
      description:
        'Biometric and device passcode authentication for NitroUI apps, built with Nitro 1.0.',
      logo: { src: './src/assets/logo.svg', alt: 'nitro-local-auth' },
      favicon: '/img/logo.svg',
      social: [
        { icon: 'npm', label: 'npm', href: npm },
        { icon: 'github', label: 'GitHub', href: repo },
      ],
      editLink: { baseUrl: `${repo}/edit/master/website/` },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      customCss: ['@fontsource-variable/dm-sans', './src/styles/custom.css'],
      components: {
        Banner: './src/components/Banner.astro',
        // The design has no dark palette: the site is light only.
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      plugins: [starlightLinksValidator()],
      sidebar: [
        { label: 'Overview', link: '/docs' },
        {
          label: 'Get started',
          items: [
            'docs/getting-started/installation',
            'docs/getting-started/ios-setup',
            'docs/getting-started/android-setup',
            'docs/getting-started/quick-start',
          ],
        },
        {
          label: 'Guides',
          items: [
            'docs/guides/checking-availability',
            'docs/guides/authenticating',
            'docs/guides/handling-errors',
            'docs/guides/platform-differences',
            'docs/guides/migrating-from-expo',
          ],
        },
        {
          label: 'API reference',
          items: ['docs/api/local-authentication', 'docs/api/types', 'docs/api/error-codes'],
        },
        {
          label: 'Resources',
          items: [
            'docs/resources/example-app',
            'docs/resources/contributing',
            'docs/resources/changelog',
          ],
        },
      ],
    }),
  ],
})
