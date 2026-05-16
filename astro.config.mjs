import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: "https://example-pete-portfolio.pages.dev",
  integrations: [tailwind(), sitemap()],
  adapter: cloudflare()
});