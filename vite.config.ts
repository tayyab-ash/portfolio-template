import { resolve } from "node:path";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { profile, site } from "./src/data/profile.ts";
import { navItems } from "./src/lib/navigation.ts";
import { projects } from "./src/data/projects.ts";

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Fills index.html's {{tokens}} from src/data/profile.ts, and generates robots.txt and sitemap.xml
 * (every page plus every project page) from the same data, so the domain and name are written in one place.
 */
function siteFiles(): Plugin {
  const tokens: Record<string, string> = {
    name: site.titleSuffix,
    author: profile.name,
    description: site.shareDescription,
    url: `${site.url}/`,
    image: `${site.url}/og.png`,
  };

  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`;
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...navItems.map((item) => `  <url><loc>${site.url}${item.to}</loc></url>`),
    ...projects.map((project) => `  <url><loc>${site.url}/work/${project.slug}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");
  const files: Record<string, { type: string; body: string }> = {
    "/robots.txt": { type: "text/plain", body: robots },
    "/sitemap.xml": { type: "application/xml", body: sitemap },
  };

  return {
    name: "site-files",
    transformIndexHtml: {
      order: "pre",
      handler: (html) =>
        html.replace(/\{\{(\w+)\}\}/g, (match, key: string) => {
          if (!(key in tokens)) throw new Error(`index.html uses an unknown token ${match}`);
          return escapeHtml(tokens[key]);
        }),
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = req.url ? files[req.url] : undefined;
        if (!file) return next();
        res.setHeader("Content-Type", `${file.type}; charset=utf-8`);
        res.end(file.body);
      });
    },
    generateBundle() {
      for (const [path, file] of Object.entries(files)) {
        this.emitFile({ type: "asset", fileName: path.slice(1), source: file.body });
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] }), tailwindcss(), siteFiles()],
  // og.html is a dev-only artboard for exporting public/og.png. Don't ship it.
  build: {
    rollupOptions: {
      input: resolve(import.meta.dirname, "index.html"),
    },
  },
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
});
