import { defineConfig } from 'astro/config';
import { site } from './src/data/site.js';

export default defineConfig({ site: site.url, trailingSlash: 'always' });
