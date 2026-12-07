#!/usr/bin/env bash
# Mirrors the project rules from Git (main) into the shared iCloud intake as a
# READ-ONLY copy for authors: ADRs, process, rights policy, code of conduct.
# Git stays the source of truth. The rights register is never copied.
# Run from Terminal (needs access to iCloud Drive). Re-run after each merge.
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
icloud="$HOME/Library/Mobile Documents/com~apple~CloudDocs"
dest="${1:-$icloud/2026-12_cuepoint/06_project-docs}"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
git -C "$here" fetch -q origin main
git -C "$here" archive origin/main docs/adr docs/process docs/rights CODE_OF_CONDUCT.md | tar -x -C "$tmp"
mkdir -p "$dest"
rsync -a --delete --exclude README.txt --exclude CODE_OF_CONDUCT.md "$tmp/docs/" "$dest/"
cp "$tmp/CODE_OF_CONDUCT.md" "$dest/CODE_OF_CONDUCT.md"
echo "Read-only copy of the project rules from the Git repository (main), synced $(date +%Y-%m-%d). The Git repository is the source of truth. Please do not edit files here. Start with rights/contributor-agreement.md and process/intake-workflow.md." > "$dest/README.txt"
echo "Synced to: $dest"
