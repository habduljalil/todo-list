import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api/auth';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await registerUser(form);
      login(data.user);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const inp = 'w-full bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all';
  const lbl = 'block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2';

  return (
    <div className='min-h-screen flex items-center justify-center bg-zinc-950 p-4'>
      <div className='w-full max-w-md'>
        <div className='text-center mb-8'>
          <div className='inline-flex items-center justify-center w-12 h-12 bg-indigo-600 rounded-xl mb-4'>
            <svg className='w-6 h-6 text-white' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z' />
            </svg>
          </div>
          <h1 className='text-2xl font-bold text-white'>Create account</h1>
          <p className='text-zinc-400 text-sm mt-1'>Get started for free</p>
        </div>
        <div className='bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl'>
          {error && <div className='bg-red-950/50 border border-red-800/50 text-red-400 rounded-lg px-4 py-3 text-sm mb-5'>{error}</div>}
          <form onSubmit={handleSubmit} className='space-y-5'>
            <div>
              <label className={lbl}>Username</label>
              <input type='text' value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} placeholder='johndoe' required className={inp} />
            </div>
            <div>
              <label className={lbl}>Email</label>
              <input type='email' value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder='you@example.com' required className={inp} />
            </div>
            <div>
              <label className={lbl}>Password</label>
              <input type='password' value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder='min. 8 characters' required className={inp} />
            </div>
            <button type='submit' disabled={loading} className='w-full mt-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg py-2.5 text-sm transition-all'>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
        </div>
        <p className='text-center mt-5 text-zinc-500 text-sm'>
          Already have an account?{' '}
          <Link to='/login' className='text-indigo-400 hover:text-indigo-300 font-medium transition-colors'>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
