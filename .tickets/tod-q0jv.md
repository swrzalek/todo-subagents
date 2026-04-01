---
id: tod-q0jv
status: in_progress
deps: [tod-dpqx]
links: []
created: 2026-04-01T16:01:02Z
type: feature
priority: 2
assignee: swrzalek
---
# API: PATCH & DELETE /api/todos/:id

Add two more endpoints to server.ts:\n- PATCH /api/todos/:id — toggle the completed field (0→1, 1→0), return updated todo\n- DELETE /api/todos/:id — delete the todo by id, return 204 No Content

## Acceptance Criteria

PATCH toggles completed correctly. DELETE removes the row. Both return 404 for unknown ids.

