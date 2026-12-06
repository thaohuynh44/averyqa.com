#!/usr/bin/env bash
# Regenerate the Linux visual baselines that CI compares against.
#
# They are made on GitHub's own x86_64 runner (workflow "Update Linux snapshots"),
# because Chromium crashes when emulated as x86_64 on Apple Silicon. This script
# starts that workflow on your current branch, waits for it, and downloads the
# images into tests/visual.spec.ts-snapshots/. Review and commit them yourself.
#
# Needs: the branch pushed to GitHub, and the gh CLI logged in.
set -euo pipefail

BRANCH="$(git rev-parse --abbrev-ref HEAD)"
DIR="tests/visual.spec.ts-snapshots"

if [ -n "$(git status --porcelain -- src tests)" ]; then
  echo "Commit and push your changes first: the workflow runs on what is on GitHub." >&2
  exit 1
fi

before="$(gh run list --workflow update-snapshots.yml --branch "$BRANCH" --limit 1 --json databaseId --jq '.[0].databaseId // 0')"
gh workflow run update-snapshots.yml --ref "$BRANCH"
echo "Started on $BRANCH; waiting for the run to appear…"
run=""
for _ in $(seq 1 30); do
  run="$(gh run list --workflow update-snapshots.yml --branch "$BRANCH" --limit 1 --json databaseId --jq '.[0].databaseId // 0')"
  [ "$run" != "$before" ] && [ "$run" != "0" ] && break
  sleep 2
done
[ "$run" = "$before" ] && { echo "The run did not start." >&2; exit 1; }

gh run watch "$run" --exit-status
# gh will not overwrite existing files, so download to a temp folder and copy over.
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
gh run download "$run" --name linux-snapshots --dir "$tmp"
cp "$tmp"/*-linux.png "$DIR"/
echo "Downloaded $(ls "$tmp" | wc -l | tr -d ' ') images. Review with: git status $DIR"
