#!/usr/bin/env sh
# Vercel build (package.json "vercel-build"). With a database: apply the
# committed Payload migrations, then build. Without one (before Neon is
# connected): build from the defaults in lib/content.
set -e
# The Neon Vercel integration sets DATABASE_URL; Payload reads DATABASE_URI first.
export DATABASE_URI="${DATABASE_URI:-$DATABASE_URL}"
if [ -n "$DATABASE_URI" ]; then
  payload migrate
else
  echo "[build] No DATABASE_URI or DATABASE_URL: building from lib/content defaults"
fi
next build
