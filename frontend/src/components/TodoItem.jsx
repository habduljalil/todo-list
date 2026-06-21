import { useState } from "react";

export default function TodoItem({ todo, index, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description || "");
  const [loading, setLoading] = useState(false);

  async function handleSave() {
    setLoading(true);
    try {
      await onUpdate(todo.id, { title: title.trim(), description: description.trim() || null });
      setEditing(false);
    } finally { setLoading(false); }
  }

  function handleCancel() {
    setTitle(todo.title);
    setDescription(todo.description || "");
    setEditing(false);
  }

  return (
    <li className={'group flex items-start gap-3 px-4 py-3.5 border-b border-zinc-800 last:border-0 hover:bg-zinc-800/30 transition-colors' + (todo.completed ? ' opacity-50' : '')}>
      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600/20 text-indigo-400 text-xs font-bold flex items-center justify-center mt-0.5 select-none">
        {index}
      </span>
      <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id, todo.completed)} className="mt-1 flex-shrink-0 w-4 h-4 accent-indigo-500 cursor-pointer" />
      <div className="flex-1 min-w-0">
        {editing ? (
          <div className="space-y-2">
            <input value={title} onChange={e => setTitle(e.target.value)} autoFocus className="w-full bg-zinc-800 border border-zinc-600 text-white rounded-lg px-3 py-1.5 text-sm outline-none focus:border-indigo-500" />
            <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Description (optional)" className="w-full bg-zinc-800 border border-zinc-600 text-zinc-300 placeholder-zinc-500 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-indigo-500" />
            <div className="flex gap-2">
              <button onClick={handleSave} disabled={loading} className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-semibold rounded-md px-3 py-1.5 transition-all">
                {loading ? 'Saving...' : 'Save'}
              </button>
              <button onClick={handleCancel} className="bg-zinc-700 hover:bg-zinc-600 text-zinc-300 text-xs font-semibold rounded-md px-3 py-1.5 transition-all">
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div>
            <span className={'text-sm font-medium ' + (todo.completed ? 'line-through text-zinc-500' : 'text-white')}>
              {todo.title}
            </span>
            {todo.description && <p className="text-xs text-zinc-500 mt-0.5 truncate">{todo.description}</p>}
          </div>
        )}
      </div>
      {!editing && (
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <button onClick={() => setEditing(true)} className="text-zinc-500 hover:text-indigo-400 text-xs px-2 py-1 rounded transition-colors">Edit</button>
          <button onClick={() => onDelete(todo.id)} className="text-zinc-500 hover:text-red-400 text-xs px-2 py-1 rounded transition-colors">Delete</button>
        </div>
      )}
    </li>
  );
}