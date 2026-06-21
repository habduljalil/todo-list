const BASE_URL = "/api/todos";

const opts = { headers: { "Content-Type": "application/json" }, credentials: "include" };

export async function fetchTodos(listId) {
  const url = listId ? `${BASE_URL}?listId=${listId}` : BASE_URL;
  const res = await fetch(url, { credentials: "include" });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Failed to fetch todos");
  return json.data;
}

export async function createTodo(data) {
  const res = await fetch(BASE_URL, { ...opts, method: "POST", body: JSON.stringify(data) });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Failed to create todo");
  return json.data;
}

export async function updateTodo(id, data) {
  const res = await fetch(`${BASE_URL}/${id}`, { ...opts, method: "PATCH", body: JSON.stringify(data) });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Failed to update todo");
  return json.data;
}

export async function deleteTodo(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { ...opts, method: "DELETE" });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Failed to delete todo");
  return json.data;
}
