#!/usr/bin/env bash
# Find a hike by name, then get its climb. Two calls, US$0.015 together.
# Needs: EARTHKIT_API_KEY in the environment, curl and jq.
set -euo pipefail
: "${EARTHKIT_API_KEY:?Set EARTHKIT_API_KEY (get a key at https://earthkit.dev/login?start=1)}"

API="${EARTHKIT_API_URL:-https://api.earthkit.dev}/v1/tools"
call() {
  curl -sS -X POST "$API/$1" \
    -H "Authorization: Bearer $EARTHKIT_API_KEY" \
    -H "Content-Type: application/json" \
    -d "$2"
}

QUERY="${1:-Hallett Peak}"
search=$(call search_trails "$(jq -n --arg q "$QUERY" '{query: $q, limit: 3}')")
echo "$search" | jq -e '.error == null' >/dev/null || { echo "$search" | jq .error >&2; exit 1; }
echo "$search" | jq '{trails: [.data.trails[]? | {id, name, park, lengthKm, difficulty}], usage}'

id=$(echo "$search" | jq -r '.data.trails[0].id // empty')
[ -n "$id" ] || { echo "No trail found (that call was free)."; exit 0; }

profile=$(call get_trail_profile "$(jq -n --arg id "$id" '{trailId: $id, samples: 20}')")
echo "$profile" | jq -e '.error == null' >/dev/null || { echo "$profile" | jq .error >&2; exit 1; }
# Show the attribution lines wherever you show the data.
echo "$profile" | jq '{name: .data.name, lengthM: .data.lengthM, elevationGainM: .data.elevationGainM, estimatedHours: .data.estimatedHours, difficulty: .data.difficulty, attribution: .data.attribution, usage}'
