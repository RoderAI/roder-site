export const SITE_URL = "https://roder.sh";
export const SITE_NAME = "Roder";
export const DEFAULT_DESCRIPTION =
  "Roder is an open-source coding agent for the desktop and terminal. Choose a model, edit code, run tests and review changes in your repository.";
export const DEFAULT_OG_IMAGE = "/og/roder.png";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export type SeoType = "website" | "article";

export type SeoInput = {
  title: string;
  description?: string;
  pathname: string;
  image?: string;
  imageAlt?: string;
  type?: SeoType;
  publishedTime?: Date | string;
  modifiedTime?: Date | string;
  tags?: string[];
  noindex?: boolean;
};

export type SeoMetadata = Required<Pick<SeoInput, "title" | "description" | "pathname" | "type">> & {
  canonicalUrl: string;
  imageUrl: string;
  imageAlt: string;
  publishedTime?: string;
  modifiedTime?: string;
  tags: string[];
  noindex: boolean;
};

export function absoluteUrl(pathOrUrl: string): string {
  return new URL(pathOrUrl, SITE_URL).toString();
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const withoutHash = pathname.split("#")[0].split("?")[0];
  return withoutHash.endsWith("/") ? withoutHash : `${withoutHash}/`;
}

export function buildSeo(input: SeoInput): SeoMetadata {
  const pathname = normalizePathname(input.pathname);
  const description = input.description || DEFAULT_DESCRIPTION;
  const image = input.image || (pathname === "/" || input.noindex
    ? DEFAULT_OG_IMAGE
    : `/og${pathname.slice(0, -1)}.png`);

  return {
    title: input.title,
    description,
    pathname,
    type: input.type || "website",
    canonicalUrl: absoluteUrl(pathname),
    imageUrl: absoluteUrl(image),
    imageAlt: input.imageAlt || input.title,
    publishedTime: input.publishedTime ? new Date(input.publishedTime).toISOString() : undefined,
    modifiedTime: input.modifiedTime ? new Date(input.modifiedTime).toISOString() : undefined,
    tags: input.tags || [],
    noindex: input.noindex || false,
  };
}
