---
id: tod-dpqx
status: open
deps: [tod-ofmn]
links: []
created: 2026-04-01T16:00:53Z
type: task
priority: 2
assignee: swrzalek
---
# DB module: SQLite init & todos table

Create a db.ts module using bun:sqlite. Open (or create) todos.db. Run a CREATE TABLE IF NOT EXISTS for todos with columns: id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, completed INTEGER NOT NULL DEFAULT 0.

## Acceptance Criteria

Importing db.ts creates the DB file and table. Running the server twice doesn't error on existing table.

