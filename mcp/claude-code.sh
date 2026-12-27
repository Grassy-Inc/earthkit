#!/usr/bin/env sh
# Add Earth Kit to Claude Code. Needs EARTHKIT_API_KEY in the environment.
: "${EARTHKIT_API_KEY:?Set EARTHKIT_API_KEY (get a key at https://earthkit.dev/login?start=1)}"
claude mcp add --transport http earthkit https://api.earthkit.dev/mcp --header "Authorization: Bearer $EARTHKIT_API_KEY"
