---
id: tod-f558
status: open
deps: [tod-r5b3]
links: []
created: 2026-04-01T16:01:12Z
type: feature
priority: 2
assignee: swrzalek
---
# Frontend: add & delete todos

Extend App.vue with:\n- A text input + 'Add' button that POSTs { title } to /api/todos and appends the result to the local list\n- A 'Delete' button on each todo that calls DELETE /api/todos/:id and removes it from the local list

## Acceptance Criteria

Typing a title and clicking Add creates a new todo. Clicking Delete removes it. No full-page reload needed.

