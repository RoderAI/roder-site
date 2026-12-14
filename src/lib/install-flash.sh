#!/bin/sh
# Install Roder Flash for the current Linux user.
set -eu
install_flash() {
  case "$(uname -s)-$(uname -m)" in
    Linux-x86_64) url='@X64_URL@'; hash='@X64_HASH@' ;;
    Linux-aarch64|Linux-arm64) url='@ARM_URL@'; hash='@ARM_HASH@' ;;
    *) echo "Flash requires x86-64 or ARM64 Linux." >&2; exit 1 ;;
  esac

  libc=$(getconf GNU_LIBC_VERSION 2>/dev/null || true)
  if ! printf '%s\n' "$libc" | awk -F'[ .]' '$1=="glibc" && ($2>2 || ($2==2 && $3>=39)) {ok=1} END {exit !ok}'; then
    echo "Flash requires glibc 2.39 or newer. Try Ubuntu 24.04 or build from source." >&2
    exit 1
  fi

  root="$HOME/.local/share/roder-flash"
  launcher="$HOME/.local/bin/roder-flash"
  if [ -L "$launcher" ]; then
    case "$(readlink "$launcher")" in
      "$root"/*/bin/*) ;;
      *) echo "A different link exists at $launcher." >&2; exit 1 ;;
    esac
  elif [ -e "$launcher" ]; then
    echo "An existing installation is at $launcher." >&2
    exit 1
  fi

  mkdir -p "$root" "$HOME/.local/bin"
  tmp=$(mktemp -d "$root/.install.XXXXXXXX")
  trap 'rm -rf "$tmp"' EXIT
  if [ ! -d "$root/$hash/bin" ]; then
    echo "Downloading Roder Flash…"
    curl -fLSs --proto '=https' "$url" -o "$tmp/flash.tar.gz"
    (cd "$tmp" && printf '%s  flash.tar.gz\n' "$hash" | sha256sum -c -)
    tar -xzf "$tmp/flash.tar.gz" -C "$tmp"
    test -d "$tmp/Roder-Flash/bin"
    mv -T "$tmp/Roder-Flash" "$root/$hash"
  fi
  # Each verified portable archive contains exactly one application executable.
  set -- "$root/$hash/bin/"*
  if [ "$#" -ne 1 ] || [ ! -f "$1" ] || [ ! -x "$1" ]; then
    echo "Expected one Flash executable in the archive." >&2
    exit 1
  fi
  if ! libraries=$(ldd "$1" 2>&1) || printf '%s\n' "$libraries" | grep -q 'not found'; then
    echo "Flash needs desktop libraries. On Ubuntu install libxcb1 libxkbcommon0 libxkbcommon-x11-0." >&2
    printf '%s\n' "$libraries" >&2
    exit 1
  fi
  ln -s "$1" "$tmp/launcher"
  mv -Tf "$tmp/launcher" "$launcher"
  echo "Installed Roder Flash. Open your project folder and run ~/.local/bin/roder-flash"
}
install_flash
