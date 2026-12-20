import { defineConfig } from "astro/config";
import { writeFile } from "node:fs/promises";

const site = "https://roder.sh";

const sitemap = {
  name: "roder-sitemap",
  hooks: {
    "astro:build:done": async ({ dir, pages }) => {
      const paths = new Set(pages.map(({ pathname }) => `/${pathname}/`.replace(/\/+/g, "/")));
      paths.delete("/404/");
      paths.delete("/evals/"); // Redirects to /benchmarks/terminal-bench/.
      paths.delete("/font-lab/"); // Internal typography page with noindex metadata.
      paths.delete("/llms.txt/");
      paths.delete("/llms-full.txt/");
      const urls = [...paths].sort().map((path) => {
        const loc = new URL(path, site).href.replaceAll("&", "&amp;");
        return `  <url><loc>${loc}</loc></url>`;
      }).join("\n");
      await writeFile(new URL("sitemap.xml", dir),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
    },
  },
};

export default defineConfig({
  site,
  integrations: [sitemap],
});
