import { absoluteUrl, OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, SITE_NAME, type SeoMetadata } from "./seo";

export type Application = {
  name: string;
  operatingSystem: string[];
  downloadUrl?: string | string[];
  softwareVersion?: string;
  isAccessibleForFree?: boolean;
};

const organization = {
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: SITE_NAME,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/roder-icon.png"),
  sameAs: ["https://github.com/RoderAI"],
};

const website = {
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  name: SITE_NAME,
  url: absoluteUrl("/"),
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
  "/benchmarks/": "CollectionPage",
  "/changelog/": "CollectionPage",
  "/desktop/changelog/": "CollectionPage",
  "/flash/changelog/": "CollectionPage",
};

export function structuredData(seo: SeoMetadata, app?: Application, articleSection?: string) {
  const { pathname, canonicalUrl, title, description, imageUrl } = seo;
  const image = { "@type": "ImageObject", url: imageUrl, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT };
  const publisher = { "@id": organization["@id"] };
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
      url: canonicalUrl, description, image, publisher,
    };
  } else if (seo.type === "article" || (pathname.startsWith("/docs/") && pathname !== "/docs/")) {
    mainEntity = {
      "@type": pathname.startsWith("/blog/") ? "BlogPosting" : "TechArticle",
      headline: title,
      description,
      url: canonicalUrl,
      mainEntityOfPage: { "@id": page["@id"] },
      datePublished: seo.publishedTime,
      dateModified: seo.modifiedTime,
      articleSection,
      keywords: seo.tags.length ? seo.tags : undefined,
      inLanguage: "en",
      author: publisher,
      publisher,
      image,
    };
  }

  return { "@context": "https://schema.org", "@graph": [organization, website, { ...page, mainEntity }] };
}
