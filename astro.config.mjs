import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://sadikchow.com",
  integrations: [
    sitemap({
      // Keep the reserved empty Notes index out of search results until posts exist.
      filter: (page) => !page.endsWith("/notes/")
    })
  ]
});
