const releases = "https://github.com/RoderAI/roder/releases";
type Release = {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  assets: Array<{ name: string; state: string; size: number; digest?: string }>;
};

// The CLI and Flash share a release feed. Platform uploads finish independently.
export function resolveFlashDownloads(entries: Release[]) {
  const stable = entries.filter(entry => !entry.draft && !entry.prerelease
    && /^roder-gpui\/v\d+\.\d+\.\d+$/.test(entry.tag_name));

  function archive(name: string, fallback: string, checksum = "") {
    let tag = "roder-gpui/v" + fallback;
    for (const entry of stable) {
      const asset = entry.assets.find(a => a.name === name && a.state === "uploaded" && a.size > 0);
      if (!asset) continue;
      if (checksum) {
        const hash = /^sha256:([a-f0-9]{64})$/.exec(asset.digest ?? "");
        if (!hash) continue;
        checksum = hash[1];
      }
      tag = entry.tag_name;
      break;
    }
    return { version: tag.split("/v")[1], href: `${releases}/download/${tag}/${name}`,
      notes: `${releases}/tag/${tag}`, checksum };
  }

  return {
    mac: archive("Roder-Flash-aarch64-apple-darwin.zip", "0.1.23"),
    x64: archive("Roder-Flash-x86_64-unknown-linux-gnu.tar.gz", "0.1.21",
      "db3acabbf739fbef21fc7b8ae29a5b42fd46891bb4f0b2c8d4970270381479a0"),
    arm: archive("Roder-Flash-aarch64-unknown-linux-gnu.tar.gz", "0.1.21",
      "c2dc4777600f6b7bc9f1f4dbe98772ab0acc055133aa9003dea1739111b2818e"),
  };
}

async function fetchDownloads() {
  try {
    const response = await fetch("https://api.github.com/repos/RoderAI/roder/releases?per_page=100", {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "roder-site" },
      signal: AbortSignal.timeout(5000),
    });
    if (response.ok) return resolveFlashDownloads(await response.json());
  } catch {
    // Static builds can run offline or hit GitHub's anonymous rate limit.
  }
  return resolveFlashDownloads([]);
}

let downloads: ReturnType<typeof fetchDownloads> | undefined;
export function flashDownloads() {
  return downloads ??= fetchDownloads();
}
