#!/bin/bash
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  echo 'Please install Node.js 20 or newer first: https://nodejs.org/'
  read -r -p 'Press Enter to close...'
  exit 1
fi
(sleep 2; open 'http://localhost:3000') &
node server.js
