const releases = "https://github.com/RoderAI/roder/releases";
const archive = "Roder-Flash-aarch64-apple-darwin.zip";

type Release = {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  assets: Array<{ name: string; state: string; size: number }>;
};

function download(tag: string) {
  return {
    version: tag.split("/v")[1],
    href: `${releases}/download/${tag}/${archive}`,
    notes: `${releases}/tag/${tag}`,
  };
}

// Flash shares a release feed with the CLI. The tag may appear before the
// signed archive finishes building, so only promote an uploaded Mac build.
export async function flashDownload(fetchImpl = fetch) {
  try {
    const response = await fetchImpl("https://api.github.com/repos/RoderAI/roder/releases?per_page=100", {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "roder-site" },
      signal: AbortSignal.timeout(5000),
    });
    if (response.ok) {
      const entries: Release[] = await response.json();
      const release = entries.find((entry) =>
        !entry.draft && !entry.prerelease && /^roder-gpui\/v\d+\.\d+\.\d+$/.test(entry.tag_name)
        && entry.assets.some((asset) => asset.name === archive && asset.state === "uploaded" && asset.size > 0)
      );
      if (release) return download(release.tag_name);
    }
  } catch {
    // Static builds can run offline or hit GitHub's anonymous rate limit.
  }
  return download("roder-gpui/v0.1.17");
}
