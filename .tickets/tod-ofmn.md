---
id: tod-ofmn
status: open
deps: []
links: []
created: 2026-04-01T16:00:40Z
type: chore
priority: 2
assignee: swrzalek
---
# Root workspace & package.json setup

Initialize the root package.json with Bun workspace config. Set up the top-level scripts: 'bun run server.ts' for backend and 'bun run --cwd client dev' for frontend dev server.

## Acceptance Criteria

Root package.json exists with workspace config. Both dev scripts are runnable.

