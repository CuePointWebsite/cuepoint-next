#!/usr/bin/env bash
# Creates intake/ and rights-private/ next to the repository from the
# templates (ADR-0013). Never overwrites existing files.
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
root="$(dirname "$here")"
shared="${1:-$root/intake}"
private="${2:-$root/rights-private}"
mkdir -p "$shared" "$private"
cp -Rn "$here/intake-template/." "$shared/" || true   # macOS cp -n exits non-zero when it skips existing files
cp -Rn "$here/intake-template-private/." "$private/" || true
echo "Intake:         $shared"
echo "Private rights: $private  (never share, never commit)"
