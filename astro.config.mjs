// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// 部署目标切换：通过 DEPLOY_TARGET 环境变量选择发布到哪里
// - github（默认）: https://lioesquieu.github.io
// - cciu         : https://lioe.cciu.top （可用 DEPLOY_SITE 覆盖，例如 me.cciu.top）
const DEPLOY_TARGET = process.env.DEPLOY_TARGET || 'github';
const SITE_MAP = {
  github: 'https://lioesquieu.github.io',
  cciu: process.env.DEPLOY_SITE || 'https://lioe.cciu.top',
};
const site = SITE_MAP[/** @type {keyof typeof SITE_MAP} */ (DEPLOY_TARGET)] || SITE_MAP.github;
// eslint-disable-next-line no-console
console.log(`[astro] DEPLOY_TARGET=${DEPLOY_TARGET} site=${site}`);

// https://astro.build/config
export default defineConfig({
  site,
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  integrations: [tailwind({ applyBaseStyles: false }), sitemap()],
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
