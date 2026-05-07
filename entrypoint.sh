#!/bin/bash
if [ -d "/app/.git" ]; then
  cd /app && git fetch origin $REPO_REF && git reset --hard origin/$REPO_REF
else
  git clone --depth 1 --branch $REPO_REF $REPO_URL /app
fi
pip install --no-cache-dir -r requirements.txt
exec "$@"