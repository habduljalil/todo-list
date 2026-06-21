import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from '../api/todos';
import { fetchLists, createList, deleteList } from '../api/lists';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';
import ListSidebar from '../components/ListSidebar';

export default function Todos() {
  const { user, logout } = useAuth();
  const [lists, setLists] = useState([]);
  const [selectedListId, setSelectedListId] = useState(null);
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => { loadLists(); }, []);
  useEffect(() => { loadTodos(); }, [selectedListId]);

  async function loadLists() {
    try { const data = await fetchLists(); setLists(data); }
    catch (err) { setError(err.message); }
  }

  async function loadTodos() {
    setLoading(true); setError('');
    try { const data = await fetchTodos(selectedListId); setTodos(data); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  async function handleCreateList(name) {
    const list = await createList(name);
    setLists(prev => [...prev, list]);
    setSelectedListId(list.id);
  }

  async function handleDeleteList(id) {
    await deleteList(id);
    setLists(prev => prev.filter(l => l.id !== id));
    if (selectedListId === id) setSelectedListId(null);
    else loadTodos();
  }

  async function handleCreate(data) {
    const todo = await createTodo({ ...data, listId: selectedListId });
    setTodos(prev => [...prev, todo]);
  }

  async function handleToggle(id, completed) {
    const updated = await updateTodo(id, { completed: !completed });
    setTodos(prev => prev.map(t => t.id === id ? updated : t));
  }

  async function handleUpdate(id, data) {
    const updated = await updateTodo(id, data);
    setTodos(prev => prev.map(t => t.id === id ? updated : t));
  }

  async function handleDelete(id) {
    await deleteTodo(id);
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  const currentList = lists.find(l => l.id === selectedListId);
  const pending = todos.filter(t => !t.completed).length;
  const done = todos.length - pending;

  function handleSelectList(id) {
    setSelectedListId(id);
    if (window.innerWidth < 768) setSidebarOpen(false);
  }

  return (
    <div className='h-screen flex flex-col bg-zinc-950 text-white overflow-hidden'>
      <header className='flex items-center justify-between px-4 sm:px-6 py-3.5 bg-zinc-900 border-b border-zinc-800 flex-shrink-0'>
        <div className='flex items-center gap-3'>
          <button
            onClick={() => setSidebarOpen(o => !o)}
            className='p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors'
            aria-label='Toggle sidebar'
          >
            <svg className='w-5 h-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
            </svg>
          </button>
          <div className='w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0'>
            <svg className='w-4 h-4 text-white' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' />
            </svg>
          </div>
          <span className='font-bold text-white text-lg tracking-tight'>TodoApp</span>
        </div>
        <div className='flex items-center gap-3 sm:gap-4'>
          <div className='hidden sm:flex items-center gap-2 text-sm'>
            <span className='text-zinc-400'>{pending} pending</span>
            <span className='text-zinc-700'>·</span>
            <span className='text-emerald-500'>{done} done</span>
          </div>
          <div className='flex items-center gap-2 sm:gap-3'>
            <div className='w-7 h-7 rounded-full bg-indigo-600/20 border border-indigo-600/30 flex items-center justify-center text-indigo-400 text-xs font-bold uppercase flex-shrink-0'>
              {user.username?.[0] || 'U'}
            </div>
            <span className='hidden sm:block text-sm text-zinc-300 font-medium'>{user.username}</span>
            <button onClick={logout} className='text-xs text-zinc-500 hover:text-zinc-200 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-3 py-1.5 rounded-lg transition-all'>
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className='flex flex-1 overflow-hidden relative'>
        {/* Overlay: mobile only */}
        {sidebarOpen && (
          <div className='fixed inset-0 bg-black/50 z-20 md:hidden' onClick={() => setSidebarOpen(false)} />
        )}
        {/* Sidebar: slides in/out on all screens */}
        <div className={`absolute md:relative z-30 md:z-auto h-full transition-all duration-300 ${sidebarOpen ? 'translate-x-0 md:w-64' : '-translate-x-full md:translate-x-0 md:w-0'} overflow-hidden`}>
          <ListSidebar lists={lists} selectedListId={selectedListId} onSelect={handleSelectList} onCreate={handleCreateList} onDelete={handleDeleteList} />
        </div>

        <main className='flex-1 overflow-y-auto p-4 sm:p-6'>
          <div className='max-w-2xl mx-auto'>
            <div className='flex items-center gap-3 mb-6'>
              <h2 className='text-xl font-bold text-white'>{currentList ? currentList.name : 'All Todos'}</h2>
              <span className='bg-zinc-800 text-zinc-400 text-xs font-semibold px-2 py-0.5 rounded-full'>{todos.length}</span>
            </div>

            <TodoForm onSubmit={handleCreate} />

            {error && <div className='bg-red-950/50 border border-red-800/50 text-red-400 rounded-lg px-4 py-3 text-sm mb-4'>{error}</div>}

            {loading ? (
              <div className='text-center py-12 text-zinc-500 text-sm'>Loading...</div>
            ) : todos.length === 0 ? (
              <div className='text-center py-16'>
                <div className='w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center mx-auto mb-3'>
                  <svg className='w-6 h-6 text-zinc-600' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' />
                  </svg>
                </div>
                <p className='text-zinc-500 text-sm'>{selectedListId ? 'No todos in this list yet.' : 'No todos yet. Add one above!'}</p>
              </div>
            ) : (
              <div className='bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden'>
                <ul>
                  {todos.map((todo, idx) => (
                    <TodoItem key={todo.id} todo={todo} index={idx + 1} onToggle={handleToggle} onUpdate={handleUpdate} onDelete={handleDelete} />
                  ))}
                </ul>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
