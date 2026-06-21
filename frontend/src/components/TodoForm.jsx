import { useState } from 'react';

export default function TodoForm({ onSubmit }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onSubmit({ title: title.trim(), description: description.trim() || undefined });
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className='mb-6 space-y-2'>
      <div className='flex gap-2'>
        <input
          type='text'
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder='What needs to be done?'
          maxLength={255}
          required
          className='flex-1 bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all'
        />
        <button
          type='submit'
          className='bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold rounded-lg px-4 py-2.5 text-sm transition-all whitespace-nowrap'
        >
          {loading ? 'Adding...' : '+ Add'}
        </button>
      </div>
      <input
        type='text'
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder='Add a description (optional)'
        className='w-full bg-zinc-800/50 border border-zinc-700/50 text-white placeholder-zinc-600 rounded-lg px-4 py-2 text-sm outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/10 transition-all'
      />
      {error && <p className='text-red-400 text-xs'>{error}</p>}
    </form>
  );
}
