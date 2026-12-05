#!/usr/bin/env bash
# Run a SQL file (or a string with -c) against the Supabase project via the Management API.
# Needs SUPABASE_ACCESS_TOKEN and SUPABASE_PROJECT_REF.
set -euo pipefail

if [[ "${1:-}" == "-c" ]]; then
  sql="$2"
else
  sql="$(cat "$1")"
fi

body="$(jq -n --arg q "$sql" '{query: $q}')"
response="$(curl -sS -w '\n%{http_code}' -X POST \
  "https://api.supabase.com/v1/projects/${SUPABASE_PROJECT_REF}/database/query" \
  -H "Authorization: Bearer ${SUPABASE_ACCESS_TOKEN}" \
  -H "Content-Type: application/json" \
  --data "$body")"
status="${response##*$'\n'}"
payload="${response%$'\n'*}"

if [[ "$status" -lt 200 || "$status" -ge 300 ]]; then
  echo "SQL failed (HTTP $status): $payload" >&2
  exit 1
fi
echo "$payload"
