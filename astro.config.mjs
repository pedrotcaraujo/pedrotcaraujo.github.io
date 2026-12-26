import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://pedrotcaraujo.github.io',
  trailingSlash: 'always',
  markdown: {
    shikiConfig: {
      // As cores são escolhidas no CSS, conforme o tema do sistema.
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
      defaultColor: false,
    },
  },
});
