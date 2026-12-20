import { absoluteUrl, OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, SITE_NAME, type SeoMetadata } from "./seo";

export type Application = {
  name: string;
  operatingSystem: string[];
  downloadUrl?: string | string[];
  softwareVersion?: string;
  isAccessibleForFree?: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};

const organization = {
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: SITE_NAME,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/roder-icon.png"),
  description:
    "Creators of Roder, an open-source Rust coding-agent harness with desktop, Flash, and terminal clients, typed extensions, and custom distributions.",
  sameAs: ["https://github.com/RoderAI", "https://github.com/RoderAI/roder"],
  knowsAbout: [
    "Coding agents",
    "Rust agent runtime",
    "Model Context Protocol (MCP)",
    "AI agent sandboxes",
    "Custom agent distributions",
  ],
};

const softwareProduct = {
  "@type": "SoftwareApplication",
  "@id": absoluteUrl("/#software"),
  name: "Roder",
  applicationCategory: "DeveloperApplication",
  operatingSystem: ["macOS", "Linux"],
  isAccessibleForFree: true,
  license: "https://github.com/RoderAI/roder/blob/master/LICENCE",
  codeRepository: "https://github.com/RoderAI/roder",
  url: absoluteUrl("/"),
  publisher: { "@id": organization["@id"] },
};

const website = {
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  name: SITE_NAME,
  url: absoluteUrl("/"),
  description:
    "Documentation, benchmarks, and downloads for Roder — the open-source Rust coding-agent runtime and harness.",
  publisher: { "@id": organization["@id"] },
  inLanguage: "en",
};

const sections: Record<string, string> = {
  "/benchmarks/": "Benchmarks",
  "/blog/": "Engineering blog",
  "/changelog/": "CLI changelog",
  "/desktop/": "Desktop",
  "/desktop/changelog/": "Desktop changelog",
  "/flash/changelog/": "Flash changelog",
  "/docs/": "Docs",
  "/extensions/": "Plugin & extension directory",
};

function breadcrumbs({ pathname, title }: SeoMetadata) {
  if (pathname === "/") return;
  const parts = pathname.split("/").filter(Boolean);
  const paths = ["/", ...parts.map((_, i) => "/" + parts.slice(0, i + 1).join("/") + "/")];
  return {
    "@type": "BreadcrumbList",
    itemListElement: paths.map((path, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: path === "/" ? SITE_NAME : sections[path] || title.replace(/ · Roder Docs$/, ""),
      item: absoluteUrl(path),
    })),
  };
}

const pageTypes: Record<string, string> = {
  "/contact/": "ContactPage",
  "/mission/": "AboutPage",
  "/blog/": "CollectionPage",
  "/docs/": "CollectionPage",
  "/extensions/": "CollectionPage",
  "/benchmarks/": "CollectionPage",
  "/changelog/": "CollectionPage",
  "/desktop/changelog/": "CollectionPage",
  "/flash/changelog/": "CollectionPage",
};

export function structuredData(
  seo: SeoMetadata,
  app?: Application,
  articleSection?: string,
  faq?: FaqItem[]
) {
  const { pathname, canonicalUrl, title, description, imageUrl } = seo;
  const image = { "@type": "ImageObject", url: imageUrl, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT };
  const publisher = { "@id": organization["@id"] };
  const isDocPage =
    (pathname.startsWith("/docs/") && pathname !== "/docs/") || pathname === "/extensions/";

  const page = {
    "@type": pageTypes[pathname] || "WebPage",
    "@id": canonicalUrl + "#page",
    url: canonicalUrl,
    name: title,
    description,
    isPartOf: { "@id": website["@id"] },
    inLanguage: "en",
    primaryImageOfPage: image,
    breadcrumb: breadcrumbs(seo),
  };

  let mainEntity;
  if (app) {
    mainEntity = {
      "@type": "SoftwareApplication",
      ...app,
      applicationCategory: "DeveloperApplication",
      url: canonicalUrl,
      description,
      image,
      publisher,
    };
  } else if (seo.type === "article" || isDocPage) {
    mainEntity = {
      "@type": pathname.startsWith("/blog/") ? "BlogPosting" : "TechArticle",
      headline: title.replace(/ · Roder Docs$/, ""),
      description,
      url: canonicalUrl,
      mainEntityOfPage: { "@id": page["@id"] },
      about: { "@id": softwareProduct["@id"] },
      datePublished: seo.publishedTime,
      dateModified: seo.modifiedTime,
      articleSection,
      keywords: seo.tags.length ? seo.tags.join(", ") : undefined,
      isAccessibleForFree: true,
      inLanguage: "en",
      author: publisher,
      publisher,
      image,
    };
  }

  const graph: Record<string, unknown>[] = [
    organization,
    softwareProduct,
    website,
    { ...page, mainEntity },
  ];

  if (faq && faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": canonicalUrl + "#faq",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
