#!/usr/bin/env bash
# Commit and push the generated site to its GitHub repository.
set -euo pipefail
cd "$(dirname "$0")"
git add -A
git commit -m "Update exported courses site" || echo "Nothing to commit"
git push
