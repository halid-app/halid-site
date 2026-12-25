import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { GUIDES } from './scripts/guides.mjs';

function siteUrl() {
  if (process.env.SITE_URL) return process.env.SITE_URL;
  if (process.argv.includes('build')) throw new Error('Set SITE_URL to the site\'s address, e.g. SITE_URL=https://example.org');
  return 'http://localhost:4321';
}

export default defineConfig({
  site: siteUrl(),
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Halid',
      description: 'Halid turns camera scans of film negatives into photos, a whole roll at a time.',
      logo: { src: './src/assets/logo.svg', alt: '' },
      favicon: '/favicon.svg',
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: new URL('/og.png', siteUrl()).href } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Halid: your whole roll, converted the lab way. Free and open source for macOS, Windows and Linux.' } },
      ],
      customCss: ['./src/styles/tokens.css', './src/styles/starlight.css'],
      sidebar: GUIDES.map(([label, slugs], i) => ({ label, items: [...(i === 0 ? [{ label: 'Install', link: '/download/' }] : []), ...slugs.map(s => `guides/${s}`)] })),
      components: {
        SocialIcons: './src/components/HeaderLinks.astro',
        ThemeSelect: './src/components/Empty.astro',
        ThemeProvider: './src/components/DarkOnly.astro',
        Footer: './src/components/GuideFooter.astro',
      },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 2 },
      lastUpdated: false,
      pagination: true,
    }),
  ],
});
