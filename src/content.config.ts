import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const semver = /^\d+\.\d+\.\d+$/;

const releaseFields = {
  version: z.string().regex(semver),
  releaseDate: z.coerce.date(),
  githubUrl: z.string().url(),
  headline: z.string().min(1),
  summary: z.string().min(1),
  // Set when one entry summarizes every release from sinceVersion through version.
  sinceVersion: z.string().regex(semver).optional(),
};

const changelog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/changelog" }),
  schema: z.object({
    ...releaseFields,
    tag: z.string().regex(/^roder\/v\d+\.\d+\.\d+$/),
    demo: z
      .object({
        command: z.string().min(1),
        caption: z.string().min(1),
        image: z.string().startsWith("/"),
        alt: z.string().min(1),
      })
      .optional(),
  }),
});

// Roder Desktop releases, sourced from RoderAI/roder-desktop tags (`v<semver>`).
const desktopChangelog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/desktop-changelog" }),
  schema: z.object({
    ...releaseFields,
    tag: z.string().regex(/^v\d+\.\d+\.\d+$/),
    // Embedded Roder harness version pinned by the Desktop release.
    harnessVersion: z.string().regex(semver).optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    category: z.string().min(1),
    tags: z.array(z.string()).default([]),
    benchmark: z.enum(["apply-patch", "ademark-v2", "terminal-bench"]).optional(),
  }),
});

const flashChangelog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/flash-changelog" }),
  schema: z.object({
    ...releaseFields,
    tag: z.string().regex(/^roder-gpui\/v\d+\.\d+\.\d+$/),
    demo: z.object({
      image: z.string().startsWith("/product/flash/"),
      alt: z.string().min(1),
      caption: z.string().min(1),
    }).optional(),
  }),
});

export const collections = { changelog, desktopChangelog, flashChangelog, blog };
