import { db } from "./db";

const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);
    const path = url.pathname;

    // GET /api/todos — list all todos (to be implemented by another ticket)
    if (req.method === "GET" && path === "/api/todos") {
      const todos = db.query("SELECT * FROM todos").all();
      return Response.json(todos);
    }

    // POST /api/todos — create a todo (to be implemented by another ticket)
    if (req.method === "POST" && path === "/api/todos") {
      return new Response("Not implemented", { status: 501 });
    }

    // PATCH /api/todos/:id — toggle completed field
    const patchMatch = path.match(/^\/api\/todos\/(\d+)$/);
    if (req.method === "PATCH" && patchMatch) {
      const id = parseInt(patchMatch[1], 10);

      const todo = db
        .query("SELECT * FROM todos WHERE id = ?")
        .get(id) as { id: number; title: string; completed: number } | null;

      if (!todo) {
        return Response.json({ error: "Not found" }, { status: 404 });
      }

      const newCompleted = todo.completed === 0 ? 1 : 0;
      db.run("UPDATE todos SET completed = ? WHERE id = ?", [
        newCompleted,
        id,
      ]);

      const updated = db
        .query("SELECT * FROM todos WHERE id = ?")
        .get(id) as { id: number; title: string; completed: number };

      return Response.json(updated);
    }

    // DELETE /api/todos/:id — delete a todo by id
    const deleteMatch = path.match(/^\/api\/todos\/(\d+)$/);
    if (req.method === "DELETE" && deleteMatch) {
      const id = parseInt(deleteMatch[1], 10);

      const todo = db
        .query("SELECT * FROM todos WHERE id = ?")
        .get(id) as { id: number; title: string; completed: number } | null;

      if (!todo) {
        return Response.json({ error: "Not found" }, { status: 404 });
      }

      db.run("DELETE FROM todos WHERE id = ?", [id]);

      return new Response(null, { status: 204 });
    }

    return new Response("Not found", { status: 404 });
  },
});

console.log(`Server running at http://localhost:${server.port}`);
