#!/bin/sh
set -eu
install_flash() {
  case "$(dpkg --print-architecture)" in
    amd64|arm64) ;;
    *) echo "Flash requires 64-bit Intel/AMD or ARM64 Linux." >&2; exit 1 ;;
  esac
  if ! dpkg --compare-versions "$(dpkg-query -W -f='${Version}' libc6)" ge 2.39; then
    echo "Flash requires Ubuntu 24.04+, Debian 13+ or glibc 2.39+." >&2
    exit 1
  fi
  tmp=$(mktemp -d)
  trap 'rm -r "$tmp"' EXIT
  curl -fsSL https://roder.sh/apt/roder.asc -o "$tmp/roder.asc"
  echo "7489c24c7369c5a492cbf0e8a24b1fe3d82a7e30428300e68eb618c5fd6071dc  $tmp/roder.asc" | sha256sum -c -
  echo 'deb [signed-by=/etc/apt/keyrings/roder.asc] https://roder.sh/apt/ ./' >"$tmp/roder.list"
  sudo install -Dm644 "$tmp/roder.asc" /etc/apt/keyrings/roder.asc
  sudo install -m644 "$tmp/roder.list" /etc/apt/sources.list.d/roder.list
  sudo apt-get update
  sudo apt-get install -y roder-flash
}
install_flash
