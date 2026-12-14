import type { CollectionEntry } from "astro:content";

export type ChangelogEntry = CollectionEntry<"changelog">;
export type DesktopChangelogEntry = CollectionEntry<"desktopChangelog">;

type ReleaseEntry = { data: { releaseDate: Date; version: string; sinceVersion?: string } };

export function sortChangelog<T extends ReleaseEntry>(entries: T[]): T[] {
  return [...entries].sort((a, b) => {
    const dateDifference = b.data.releaseDate.valueOf() - a.data.releaseDate.valueOf();
    return dateDifference || b.data.version.localeCompare(a.data.version, undefined, { numeric: true });
  });
}

/** "0.4.8–0.4.26" for a summary entry, otherwise the single version. */
export function versionLabel(entry: ReleaseEntry): string {
  const { sinceVersion, version } = entry.data;
  return sinceVersion ? `${sinceVersion}–${version}` : version;
}

export function changelogUrl(entry: ChangelogEntry | CollectionEntry<"flashChangelog">): string {
  if (entry.collection === "flashChangelog") return `/flash/changelog/${entry.data.version}/`;
  return `/changelog/${entry.data.version}/`;
}

export function desktopChangelogUrl(entry: DesktopChangelogEntry): string {
  return `/desktop/changelog/${entry.data.version}/`;
}

export function formatReleaseDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
