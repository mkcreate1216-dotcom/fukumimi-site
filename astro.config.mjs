// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://fukumimi.app',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
