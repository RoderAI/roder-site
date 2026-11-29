import type { APIRoute } from "astro";
import { BLOG_DESCRIPTION, BLOG_FEED, BLOG_TITLE, blogPath, getBlogPosts } from "../../lib/blog";
import { absoluteUrl } from "../../lib/seo";

const entities: Record<string, string> = {
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;",
};
const xml = (text: string) => text.replace(/[&<>"']/g, (character) => entities[character]);

export const GET: APIRoute = async () => {
  const posts = await getBlogPosts();
  const items = posts.map((post) => {
    const link = xml(absoluteUrl(blogPath(post)));
    return `<item>
      <title>${xml(post.data.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${xml(post.data.description)}</description>
      <pubDate>${post.data.publishedAt.toUTCString()}</pubDate>
      <category>${xml(post.data.category)}</category>
    </item>`;
  }).join("\n");

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${BLOG_TITLE}</title>
    <link>${absoluteUrl("/blog/")}</link>
    <description>${xml(BLOG_DESCRIPTION)}</description>
    <language>en</language>
    <atom:link href="${absoluteUrl(BLOG_FEED)}" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>
`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
