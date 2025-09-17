#!/bin/sh

set -e

echo "Installing dependencies..." >&2
npm install > /dev/null 2>&1

# Output final JSON configuration to stdout (MANDATORY)
cat << EOF
{
  "command": "npm",
  "args": ["run", "start"],
  "env": {},
  "cwd": "$(pwd)"
}
EOF