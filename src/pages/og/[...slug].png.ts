import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { sortChangelog } from "../../lib/changelog";
import { blogImage, getBlogPosts } from "../../lib/blog";
import {
  ogMetadataForChangelog,
  ogMetadataForDesktopChangelog,
  staticOgPages,
  type OgImageMetadata,
} from "../../lib/seo";
import { renderBenchmarkOgImage, renderOgImage } from "../../lib/ogImage";

type OgProps = { page: OgImageMetadata; benchmark?: "apply-patch" };

export const getStaticPaths: GetStaticPaths = async () => {
  const changelogEntries = sortChangelog(await getCollection("changelog"));
  const changelogImages = changelogEntries.map(ogMetadataForChangelog);
  const desktopEntries = sortChangelog(await getCollection("desktopChangelog"));
  const desktopImages = desktopEntries.map(ogMetadataForDesktopChangelog);
  const pages = [...staticOgPages, ...changelogImages, ...desktopImages];

  const blogImages = (await getBlogPosts()).map((post) => {
    const slug = blogImage(post).slice("/og/".length, -".png".length);
    const page: OgImageMetadata = {
      slug,
      title: post.data.title,
      description: post.data.description,
      eyebrow: post.data.category,
      accent: "orange",
    };
    return { params: { slug }, props: { page, benchmark: post.data.benchmark } };
  });

  return [
    ...pages.map((page) => ({ params: { slug: page.slug }, props: { page } })),
    ...blogImages,
  ];
};

export const GET: APIRoute<OgProps> = ({ props }) => {
  return props.benchmark === "apply-patch" ? renderBenchmarkOgImage() : renderOgImage(props.page);
};
