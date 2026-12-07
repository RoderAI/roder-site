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
import { renderAdemarkOgImage, renderBenchmarkOgImage, renderOgImage } from "../../lib/ogImage";

type OgProps = { page: OgImageMetadata; benchmark?: "apply-patch" | "ademark-v2" };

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
  if (props.benchmark === "apply-patch") return renderBenchmarkOgImage();
  if (props.benchmark === "ademark-v2") return renderAdemarkOgImage();
  return renderOgImage(props.page);
};
