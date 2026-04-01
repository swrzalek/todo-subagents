---
id: tod-v0zh
status: open
deps: [tod-dpqx]
links: []
created: 2026-04-01T16:00:58Z
type: feature
priority: 2
assignee: swrzalek
---
# API: GET & POST /api/todos

In server.ts, implement two endpoints using Bun.serve():\n- GET /api/todos — query all todos, return as JSON array\n- POST /api/todos — read { title } from request body, insert row, return created todo as JSON with 201 status

## Acceptance Criteria

GET returns [] on empty DB. POST with { title: 'test' } returns the created todo. GET after POST returns it in the list.

