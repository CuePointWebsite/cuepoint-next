#!/usr/bin/env bash
# Creates the shared intake folder and the private rights store from the
# templates. Run it from Terminal (needs access to iCloud Drive). Never overwrites.
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
icloud="$HOME/Library/Mobile Documents/com~apple~CloudDocs"
shared="${1:-$icloud/2026-12_cuepoint}"
private="${2:-$icloud/2026-12_cuepoint_rights-private}"
mkdir -p "$shared" "$private"
cp -Rn "$here/intake-template/." "$shared/" || true   # macOS cp -n exits non-zero when it skips existing files
cp -Rn "$here/intake-template-private/." "$private/" || true
echo "Shared intake:  $shared"
echo "Private rights: $private  (do NOT share this folder)"
