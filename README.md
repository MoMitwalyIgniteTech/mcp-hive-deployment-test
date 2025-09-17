# Time MCP Server

Simple HTTP MCP server exposing demo tools/resources via `@modelcontextprotocol/sdk`.

## Run locally

```sh
npm ci || npm install
npm run start
# Server listens on PORT (default 3001): http://localhost:3001/mcp
```

## MCP Hive Onboarding

- `setup.sh` prints required JSON to stdout and logs to stderr.
- Command used by Hive: `npm run start`.
- Port is configurable via `PORT` env.

### Package zip

```sh
npm run zip
```

Zip contains `setup.sh`, `package.json`, and sources as required by MCP Hive.

