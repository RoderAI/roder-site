import { getCollection, type CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;

export const BLOG_TITLE = "Roder Blog";
export const BLOG_DESCRIPTION =
  "Engineering notes from Roder: coding-agent benchmarks, design decisions, and lessons from building an open harness.";
export const BLOG_FEED = "/blog/rss.xml";

export async function getBlogPosts() {
  return (await getCollection("blog")).sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime() || a.id.localeCompare(b.id),
  );
}

export function blogPath(post: BlogPost) {
  return `/blog/${post.id}/`;
}

export function blogImage(post: BlogPost) {
  return `/og/blog/${post.id}.png`;
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export function blogDate(date: Date) {
  return dateFormatter.format(date);
}
