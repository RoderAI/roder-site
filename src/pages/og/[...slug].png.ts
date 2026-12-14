import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { docsSections } from "../../data/docsNavigation";
import { getBlogPosts } from "../../lib/blog";
import { versionLabel } from "../../lib/changelog";
import {
  renderAdemarkOgImage,
  renderBenchmarkOgImage,
  renderOgImage,
  renderTerminalBenchOgImage,
  type SocialCard,
} from "../../lib/ogImage";

const benchmarkCards = {
  "apply-patch": renderBenchmarkOgImage,
  "ademark-v2": renderAdemarkOgImage,
  "terminal-bench": renderTerminalBenchOgImage,
};

type Props = { card: SocialCard } | { benchmark: keyof typeof benchmarkCards };

function preview(slug: string, title: string, label: string) {
  return { params: { slug }, props: { card: { title, label } } };
}

export const getStaticPaths: GetStaticPaths = async () => {
  const [cli, desktop, flash, posts] = await Promise.all([
    getCollection("changelog"), getCollection("desktopChangelog"), getCollection("flashChangelog"), getBlogPosts(),
  ]);
  return [
    preview("cli", "Roder CLI", "Terminal coding agent"),
    preview("desktop", "Roder Desktop", "Workspace for coding agents"),
    preview("harness", "The Roder harness", "Open-source Rust runtime"),
    preview("docs", "Roder Docs", "Getting started"),
    preview("changelog", "CLI changelog", "Release notes"),
    preview("flash/changelog", "Flash changelog", "Release notes"),
    ...flash.map(entry => preview(`flash/changelog/${entry.data.version}`, entry.data.headline, `Flash v${versionLabel(entry)}`)),
    preview("desktop/changelog", "Desktop changelog", "Release notes"),
    preview("benchmarks", "Benchmarks", "Performance and methodology"),
    preview("blog", "Engineering blog", "Inside Roder"),
    preview("mission", "Design principles", "Our mission"),
    preview("extensions", "Extension directory", "Build on Roder"),
    preview("contact", "Contact the team", "Get in touch"),
    ...docsSections.flatMap(({ label, items }) => items
      .filter(({ href }) => href.startsWith("/docs/") && href !== "/docs/")
      .map(({ href, title }) => preview(href.slice(1, -1), title, label))),
    ...cli.map(entry => preview(`changelog/${entry.data.version}`, entry.data.headline, `CLI v${versionLabel(entry)}`)),
    ...desktop.map(entry => preview(`desktop/changelog/${entry.data.version}`, entry.data.headline, `Desktop v${versionLabel(entry)}`)),
    ...Object.keys(benchmarkCards).map(benchmark => ({ params: { slug: `benchmarks/${benchmark}` }, props: { benchmark } })),
    ...posts.map(({ id, data }) => data.benchmark
      ? { params: { slug: `blog/${id}` }, props: { benchmark: data.benchmark } }
      : preview(`blog/${id}`, data.title, data.category)),
  ];
};

export const GET: APIRoute<Props> = ({ props }) =>
  "benchmark" in props ? benchmarkCards[props.benchmark]() : renderOgImage(props.card);
