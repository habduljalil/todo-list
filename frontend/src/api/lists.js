const BASE_URL = "/api/lists";

const opts = { headers: { "Content-Type": "application/json" }, credentials: "include" };

export async function fetchLists() {
  const res = await fetch(BASE_URL, { credentials: "include" });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Failed to fetch lists");
  return json.data;
}

export async function createList(name) {
  const res = await fetch(BASE_URL, { ...opts, method: "POST", body: JSON.stringify({ name }) });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Failed to create list");
  return json.data;
}

export async function deleteList(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { ...opts, method: "DELETE" });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Failed to delete list");
  return json.data;
}
