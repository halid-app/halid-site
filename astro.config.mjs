import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { GUIDES } from './scripts/guides.mjs';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://halid.example',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Halid',
      description: 'Halid turns camera scans of film negatives into photos, a whole roll at a time.',
      logo: { src: './src/assets/logo.svg', alt: '' },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/tokens.css', './src/styles/starlight.css'],
      sidebar: GUIDES.map(([label, slugs]) => ({ label, items: slugs.map(s => `guides/${s}`) })),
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
