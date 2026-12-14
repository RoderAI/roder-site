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
    const filename = (tag: string) => name.replace("{version}", tag.split("/v")[1]);
    let tag = "roder-gpui/v" + fallback;
    for (const entry of stable) {
      const asset = entry.assets.find(a => a.name === filename(entry.tag_name) && a.state === "uploaded" && a.size > 0);
      if (!asset) continue;
      if (checksum) {
        const hash = /^sha256:([a-f0-9]{64})$/.exec(asset.digest ?? "");
        if (!hash) continue;
        checksum = hash[1];
      }
      tag = entry.tag_name;
      break;
    }
    return { version: tag.split("/v")[1], href: `${releases}/download/${tag}/${filename(tag)}`,
      notes: `${releases}/tag/${tag}`, checksum };
  }

  return {
    mac: archive("Roder-Flash-aarch64-apple-darwin.zip", "0.1.23"),
    debX64: archive("roder-flash_{version}_amd64.deb", "0.1.23",
      "d5c1495c95c5d2a021f9cb16b94a34b375ded21d2f069c2642f7965d82e7ef87"),
    debArm: archive("roder-flash_{version}_arm64.deb", "0.1.23",
      "f0e227a8366a6bb098d40e54f57bb11767edfc720fd27f1bd6cf64fbdd87461a"),
    x64: archive("Roder-Flash-x86_64-unknown-linux-gnu.tar.gz", "0.1.23",
      "442253cbd455563395fdbbd30937e6ffdea33227d58705b2266392e87b588e2a"),
    arm: archive("Roder-Flash-aarch64-unknown-linux-gnu.tar.gz", "0.1.23",
      "94d340401e902555baea5dc56262508810ee691ba0482d5fecf7b365d6a8de0e"),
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
