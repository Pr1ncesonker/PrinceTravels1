#!/usr/bin/env bash
# Apply migrations (idempotent), seed sample data once, and register the admin email.
set -euo pipefail
cd "$(dirname "$0")/../.."
sql=scripts/ci/supabase-sql.sh

for f in supabase/migrations/*.sql; do
  echo "→ Applying $f"
  bash "$sql" "$f" > /dev/null
done

seeded="$(bash "$sql" -c "select value from public.app_config where key = 'seeded'" | jq -r '.[0].value // empty')"
if [[ -z "$seeded" ]]; then
  echo "→ Seeding sample data"
  bash "$sql" supabase/seed.sql > /dev/null
  bash "$sql" -c "insert into public.app_config (key, value) values ('seeded', now()::text) on conflict (key) do nothing" > /dev/null
else
  echo "→ Sample data already seeded on $seeded, skipping"
fi

if [[ -n "${ADMIN_EMAIL:-}" ]]; then
  if [[ ! "$ADMIN_EMAIL" =~ ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$ ]]; then
    echo "ADMIN_EMAIL is not a valid email address" >&2
    exit 1
  fi
  echo "→ Registering admin email"
  bash "$sql" -c "insert into public.app_config (key, value) values ('admin_email', lower('$ADMIN_EMAIL'))
    on conflict (key) do update set value = excluded.value;
    update public.profiles set role = 'admin' where lower(email) = lower('$ADMIN_EMAIL');" > /dev/null
fi
echo "✓ Database ready"
