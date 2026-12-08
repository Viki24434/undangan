#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 2 || ! -d "$1" || ! -f "$2" ]]; then
  echo "Gunakan: bash activate-hostinger.sh <public_html> <paket.zip>" >&2
  exit 2
fi

site=$(cd -- "$1" && pwd -P)
archive=$(cd -- "$(dirname -- "$2")" && pwd -P)/$(basename -- "$2")
parent=$(dirname -- "$site")
lock="$parent/.ciptala-deploy.lock"
if ! mkdir -- "$lock"; then
  echo "Deploy lain sedang berjalan atau folder lock tidak dapat dibuat." >&2
  exit 1
fi

stage=
cleanup() {
  if [[ "$stage" == "$parent"/.ciptala-deploy.* ]]; then
    rm -rf -- "$stage"
  fi
  rmdir -- "$lock"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

stage=$(mktemp -d "$parent/.ciptala-deploy.XXXXXX")
unzip -q "$archive" -d "$stage"
if [[ ! -s "$stage/index.html" || ! -d "$stage/assets" ]]; then
  echo "Paket tidak memuat index.html dan aset build." >&2
  exit 1
fi

# Check the entry styles and scripts before touching the published files.
references=$(grep -oE '(src|href)="/assets/[^"]+\.(js|css)"' "$stage/index.html" || true)
if [[ "$references" != *'.js"'* || "$references" != *'.css"'* ]]; then
  echo "index.html tidak merujuk file JavaScript dan CSS hasil build." >&2
  exit 1
fi
while IFS= read -r reference; do
  reference=${reference#*\"/}
  reference=${reference%\"}
  if [[ ! -s "$stage/$reference" ]]; then
    echo "File build tidak ditemukan: $reference" >&2
    exit 1
  fi
done <<< "$references"

# Keep previous hashed chunks available for browsers with older pages open.
shopt -s globstar nullglob dotglob
for file in "$stage"/**/*; do
  [[ -f "$file" && "$file" != "$stage/index.html" ]] || continue
  relative=${file#"$stage"/}
  target="$site/$relative"
  mkdir -p -- "$(dirname -- "$target")"
  mv -f -- "$file" "$target"
done

mv -f -- "$stage/index.html" "$site/index.html"
echo "Rilis Ciptala sudah aktif."
