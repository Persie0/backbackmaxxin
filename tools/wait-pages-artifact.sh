#!/usr/bin/env bash
# The artifact upload can succeed before the run's artifact metadata is visible.
# Verify the exact just-uploaded artifact before starting the deployment.
set -euo pipefail
: "${GITHUB_REPOSITORY:?Missing repository}"
: "${GITHUB_RUN_ID:?Missing workflow run}"
: "${PAGES_ARTIFACT_ID:?Missing uploaded Pages artifact ID}"
[[ "$PAGES_ARTIFACT_ID" =~ ^[0-9]+$ ]] || { echo "Invalid artifact ID" >&2; exit 1; }
endpoint="repos/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID/artifacts?name=github-pages&per_page=100"
for attempt in {1..8}; do
  if ids=$(gh api "$endpoint" --jq '.artifacts[] | select(.name == "github-pages" and .expired == false) | .id') &&
     [[ "$ids" == "$PAGES_ARTIFACT_ID" ]]; then
    echo "Pages artifact $PAGES_ARTIFACT_ID is visible to the run artifact API."
    exit 0
  fi
  echo "Waiting for Pages artifact metadata (attempt $attempt/8)."
  if [[ "$attempt" != 8 ]]; then sleep 5; fi
done
echo "::error::The newly uploaded Pages artifact did not become uniquely visible. Deployment was not attempted; retry after GitHub recovers."
exit 1
