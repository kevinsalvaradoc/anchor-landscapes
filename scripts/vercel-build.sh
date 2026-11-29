#!/usr/bin/env sh
# Vercel build (package.json "vercel-build").
# - Production: apply the committed Payload migrations and make sure the first
#   admin exists (ADMIN_EMAIL / ADMIN_PASSWORD), then build.
# - Preview: migrate only when MIGRATE_PREVIEW=true (use it with a Neon branch
#   per preview; never point previews at the production database).
# - No database at all: build from the defaults in lib/content.
set -e
export DATABASE_URI="${DATABASE_URI:-$DATABASE_URL}"
if [ -z "$DATABASE_URI" ]; then
  echo "[build] No DATABASE_URI or DATABASE_URL: building from lib/content defaults"
elif [ "$VERCEL_ENV" = "production" ] || [ "$MIGRATE_PREVIEW" = "true" ]; then
  payload migrate
  payload run scripts/create-admin.ts
else
  echo "[build] Preview without MIGRATE_PREVIEW: skipping migrations"
fi
next build
