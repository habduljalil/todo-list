import { useState } from 'react';

export default function ListSidebar({ lists, selectedListId, onSelect, onCreate, onDelete }) {
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleCreate(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await onCreate(name.trim());
      setName('');
      setCreating(false);
    } finally {
      setLoading(false);
    }
  }

  const itemBase = 'group w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium transition-colors text-left';
  const activeItem = itemBase + ' bg-indigo-600/10 text-indigo-400 border-r-2 border-indigo-500';
  const inactiveItem = itemBase + ' text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200';

  return (
    <aside className='w-64 h-full bg-zinc-900 border-r border-zinc-800 flex flex-col flex-shrink-0 overflow-hidden shadow-2xl md:shadow-none'>
      <div className='px-4 py-4 border-b border-zinc-800'>
        <p className='text-xs font-semibold text-zinc-500 uppercase tracking-widest'>My Lists</p>
      </div>
      <ul className='flex-1 overflow-y-auto py-2'>
        <li>
          <button onClick={() => onSelect(null)} className={selectedListId === null ? activeItem : inactiveItem}>
            <svg className='w-4 h-4 flex-shrink-0' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 10h16M4 14h16M4 18h16' />
            </svg>
            All Todos
          </button>
        </li>
        {lists.map(list => (
          <li key={list.id}>
            <button onClick={() => onSelect(list.id)} className={selectedListId === list.id ? activeItem : inactiveItem}>
              <svg className='w-4 h-4 flex-shrink-0' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' />
              </svg>
              <span className='flex-1 truncate'>{list.name}</span>
              <button onClick={e => { e.stopPropagation(); onDelete(list.id); }} className='opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-red-400 text-lg leading-none transition-all ml-1'>×</button>
            </button>
          </li>
        ))}
      </ul>
      <div className='p-4 border-t border-zinc-800'>
        {creating ? (
          <form onSubmit={handleCreate} className='space-y-2'>
            <input autoFocus value={name} onChange={e => setName(e.target.value)} placeholder='List name...' maxLength={100} className='w-full bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500' />
            <div className='flex gap-2'>
              <button type='button' onClick={() => { setCreating(false); setName(''); }} className='flex-1 bg-zinc-700 hover:bg-zinc-600 text-zinc-300 text-xs font-semibold rounded-md py-1.5 transition-all'>Cancel</button>
            </div>
          </form>
        ) : (
          <button onClick={() => setCreating(true)} className='w-full flex items-center justify-center gap-1.5 text-zinc-500 hover:text-zinc-300 text-sm font-medium border border-dashed border-zinc-700 hover:border-zinc-500 rounded-lg py-2 transition-all'>
            + New List
          </button>
        )}
      </div>
    </aside>
  );
}
