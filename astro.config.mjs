import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages behind the custom domain. `site` feeds the sitemap, RSS and canonical links.
export default defineConfig({
  site: 'https://madbobbitt.com',
  integrations: [sitemap({ filter: (page) => !page.includes('/projects/quest-planner') })],
  redirects: { '/projects/quest-planner': '/projects/adventurers-log' },
});
