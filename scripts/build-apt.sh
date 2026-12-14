#!/usr/bin/env bash
set -euo pipefail
cd dist/apt
mkdir -p pool
while read -r hash url; do
  [[ $url =~ ^https://github\.com/RoderAI/roder/releases/download/roder-gpui/v([0-9]+\.[0-9]+\.[0-9]+)/roder-flash_([0-9.]+)_(amd64|arm64)\.deb$ ]]
  version=${BASH_REMATCH[1]}
  arch=${BASH_REMATCH[3]}
  [[ $version == "${BASH_REMATCH[2]}" && $hash =~ ^[a-f0-9]{64}$ ]]
  file="pool/${url##*/}"
  curl --retry 3 -fsSL "$url" -o "$file"
  echo "$hash  $file" | sha256sum -c -
  test "$(dpkg-deb -f "$file" Package)" = roder-flash
  test "$(dpkg-deb -f "$file" Architecture)" = "$arch"
  test "$(dpkg-deb -f "$file" Version)" = "$version"
  # The initial upstream package predates the launcher rename.
  if [[ $version == 0.1.23 ]]; then
    dir=$(mktemp -d)
    dpkg-deb -R "$file" "$dir"
    mv "$dir/usr/lib/roder-flash/bin/"{roder-gpui,roder-flash}
    unlink "$dir/usr/bin/roder-gpui"
    ln -s ../lib/roder-flash/bin/roder-flash "$dir/usr/bin/roder-flash"
    sed -i 's/^Exec=roder-gpui$/Exec=roder-flash/' "$dir/usr/share/applications/sh.roder.workspace.desktop"
    sed -i 's/^Version: .*/Version: 0.1.23-1/' "$dir/DEBIAN/control"
    chmod 755 "$dir"
    SOURCE_DATE_EPOCH=1797206400 dpkg-deb --root-owner-group -Zgzip -z1 --build "$dir" "pool/roder-flash_0.1.23-1_$arch.deb"
    unlink "$file"
  fi
done <packages.tsv
apt-ftparchive packages pool >Packages
gzip -nc Packages >Packages.gz
apt-ftparchive -o APT::FTPArchive::Release::Origin=Roder -o APT::FTPArchive::Release::Architectures="amd64 arm64" release . >Release
