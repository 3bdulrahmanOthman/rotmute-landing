import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Canonical origin used for canonicals, Open Graph URLs, JSON-LD and the sitemap.
// Set SITE_URL in the deploy environment (for example https://rotmute.com).
const site = process.env.SITE_URL || "https://rotmute.example";

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "never",
  compressHTML: true,
  i18n: {
    locales: ["en", "ar"],
    defaultLocale: "en",
    routing: {
      prefixDefaultLocale: false,
    },
  },
  // The dev server runs behind the v0 preview proxy, so the browser sends
  // `Sec-Fetch-Site: cross-site` for requests that Astro's dev-only Sec-Fetch
  // guard would otherwise answer with "Cross-origin request blocked". Trusting
  // the preview hosts keeps `astro dev` working in the v0 Preview tab; this
  // has no effect on the static production build.
  security: {
    allowedDomains: [
      // The preview shell at the bare `v0.build` host fetches the preview
      // document cross-origin, while the document itself is served from
      // `*.v0.build`. `**.v0.build` does not match the bare domain, so list it.
      { hostname: ".trycloudflare.com", protocol: "https" },
    ],
  },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en",
          ar: "ar",
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Vite's dev-only host check runs before Astro's own guards. The preview
    // proxy forwards the *.v0.build / *.v0.app hostname, so allow those hosts;
    // this has no effect on the static production build.
    server: {
      allowedHosts: ["https://visual-vital-layer-seating.trycloudflare.com", ".trycloudflare.com"],
    },
  },
});
