# Earth Kit by Grassy

**The activity layer of Earth, for developers and AI agents.** Maps tell an agent where a place is. Earth Kit tells it what it is like to play there: hiking trails with their climb, conditions and way in, ski areas with every run and lift, and golf courses down to the greens. One API key, over REST or MCP.

- **Website and docs:** <https://earthkit.dev>
- **MCP server (Streamable HTTP):** `https://api.earthkit.dev/mcp`
- **REST:** `POST https://api.earthkit.dev/v1/tools/{tool}`
- **OpenAPI:** <https://api.earthkit.dev/openapi.json>
- **For agents:** <https://api.earthkit.dev/llms.txt>
- **Pricing:** prepaid credit, billed per call, from $0.001. No subscription and no license fee. A call that fails or finds nothing is free. [All prices](https://earthkit.dev/pricing)

This repository holds setup snippets and small examples. The Earth Kit service itself is not open source.

## Three kits, one key

| Kit | What it knows | Where |
| --- | --- | --- |
| **TrailKit** | 192,000 hiking trails, 15,000 of them measured on a terrain model: climb and elevation profile, difficulty, way in, weather, snow, closures, avalanche bulletins, own routes, GPX, PDF maps and offline packages | 10 US states, Austria, Switzerland, Norway, New Zealand and Rhône-Alpes (France) |
| **SkiKit** | 11,250 ski areas and 200,000 runs: length, vertical, steepness, lifts, GeoJSON maps and the mountain in 3D | 79 countries and territories |
| **GolfKit** | 30,000+ golf courses: scorecards, distances from where you stand, how holes climb and fall, greens in 3D, wind and tee times | 99 countries |

Counted December 27, 2026. Golf answers come from [GolfKit](https://golfkit.dev), our golf API, at the same price. Earth Kit has accounts, keys and credit of its own: a GolfKit key does not work here.

## 1. Get a key

Sign in at <https://earthkit.dev/login?start=1> and create an API key (`ek_live_...`). Keep it in an environment variable, never in code:

```sh
export EARTHKIT_API_KEY="ek_live_..."
```

## 2. Connect an AI agent (MCP)

**Claude Code**

```sh
claude mcp add --transport http earthkit https://api.earthkit.dev/mcp --header "Authorization: Bearer $EARTHKIT_API_KEY"
```

**Cursor** (`.cursor/mcp.json`, also in [`mcp/cursor.json`](mcp/cursor.json))

```json
{
  "mcpServers": {
    "earthkit": {
      "url": "https://api.earthkit.dev/mcp",
      "headers": { "Authorization": "Bearer ${env:EARTHKIT_API_KEY}" }
    }
  }
}
```

**Codex** (`~/.codex/config.toml`, also in [`mcp/codex.toml`](mcp/codex.toml))

```toml
[mcp_servers.earthkit]
url = "https://api.earthkit.dev/mcp"
bearer_token_env_var = "EARTHKIT_API_KEY"
```

**VS Code** (`.vscode/mcp.json`, also in [`mcp/vscode.json`](mcp/vscode.json)). It asks for the key once and stores it securely.

**Any other MCP client**

```
URL:       https://api.earthkit.dev/mcp
Transport: Streamable HTTP
Header:    Authorization: Bearer $EARTHKIT_API_KEY
```

Only one kit, for a shorter tool list: `https://api.earthkit.dev/mcp/trail`, `https://api.earthkit.dev/mcp/ski` or `https://api.earthkit.dev/mcp/golf`. The full server has all trail and ski tools and ten for golf; `/mcp/golf` has all 44.

## 3. Call it over REST

```sh
curl -X POST https://api.earthkit.dev/v1/tools/search_trails \
  -H "Authorization: Bearer $EARTHKIT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query":"Hallett Peak"}'
```

A success returns `{ data, usage }`; `usage.costMicros` is what the call cost (1,000,000 micros = $1). Errors return `{ error: { code, message } }`.

Examples that find a hike by name and then get its climb (two calls, $0.015 together):

- [`examples/curl.sh`](examples/curl.sh)
- [`examples/typescript/find-hike.ts`](examples/typescript/find-hike.ts) (Node 22.6+, tsx or Deno; no dependencies)
- [`examples/python/find_hike.py`](examples/python/find_hike.py) (Python 3.9+, standard library only)

## What you may do with it

- **Answers** ($0.001 to $0.015 a call) are for showing to your users now. You may cache trail and ski answers for up to 24 hours and store ids. Weather, snow, closures and other live answers go stale after 10 minutes.
- **Files** ($0.25 to $2: GPX, KML and GeoJSON tracks, PDF maps, offline packages, ski area maps, 3D terrain) are yours to keep. The link works for 7 days or 100 downloads, and until then the same file again is free. Store them, change them and ship them in your own apps and games, online or offline. No license fee.
- For golf, [GolfKit's terms](https://api.golfkit.dev/terms) say what you may keep.
- Daily limits per account keep the database from being copied. They rise by themselves with the credit you bought: [limits](https://earthkit.dev/docs#limits).
- Being outdoors is dangerous. Nothing here says that a trail or slope is safe: pass on every hazard, closure and "unknown" in an answer.

The full text: [API terms](https://api.earthkit.dev/terms).

## License

- The code and snippets in this repository are under the [MIT license](LICENSE). The license covers these examples only, not the API or its data.
- Trails, places, ski runs and lifts come from OpenStreetMap: © OpenStreetMap contributors, ODbL 1.0. How they are made from it, with Grassy's alterations, is in [`osm/`](osm/) (ODbL 1.0, not MIT).
- Questions or a security report: developers@grassy.golf. See [SECURITY.md](SECURITY.md).

Made by [Grassy](https://grassy.golf).
