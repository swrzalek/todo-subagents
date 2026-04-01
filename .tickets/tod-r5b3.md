---
id: tod-r5b3
status: open
deps: [tod-8qfr, tod-v0zh]
links: []
created: 2026-04-01T16:01:07Z
type: feature
priority: 2
assignee: swrzalek
---
# Frontend: fetch & display todo list

In App.vue (Composition API), fetch todos from GET /api/todos on mount. Render a <ul> with one <li> per todo showing the title. Use a ref for the todos array. No mutations yet.

## Acceptance Criteria

App loads and displays todos fetched from the backend. Empty state shows an empty list without errors.

