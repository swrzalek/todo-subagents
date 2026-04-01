---
id: tod-ucqb
status: open
deps: [tod-r5b3]
links: []
created: 2026-04-01T16:01:17Z
type: feature
priority: 2
assignee: swrzalek
---
# Frontend: toggle complete & strikethrough

Add a checkbox to each todo in App.vue. On change, call PATCH /api/todos/:id and update the local todo's completed field. Apply a CSS class (e.g. .done) when completed=true that renders strikethrough text.

## Acceptance Criteria

Clicking the checkbox toggles completed visually (strikethrough) and persists after page reload.

