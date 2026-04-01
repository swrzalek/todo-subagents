---
id: tod-qsbt
status: open
deps: [tod-v0zh, tod-q0jv, tod-k3qb]
links: []
created: 2026-04-01T16:01:29Z
type: chore
priority: 2
assignee: swrzalek
---
# Production build & static file serving

In server.ts, serve static files from client/dist/ for any non-API request. Add a root package.json build script: 'bun run --cwd client build'. Verify the production flow: build Vue app, start Bun server, visit localhost and get the full working app.

## Acceptance Criteria

After 'bun run build' + 'bun run server.ts', the full app is accessible at localhost with no Vite dev server running.

