'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useUser } from '@/contexts/UserContext';

export default function LoginPage() {
  const { login, loading, error } = useUser();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await login(username, password);
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-slate-100 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-3xl font-heading font-semibold">Welcome back</h1>
      <p className="mt-2 text-sm text-muted">Authenticate via WooCommerce JWT endpoint.</p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input type="text" placeholder="Email or username" value={username} onChange={(event) => setUsername(event.target.value)} className="w-full rounded-2xl border border-slate-200 px-4 py-3" required />
        <input type="password" placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-2xl border border-slate-200 px-4 py-3" required />
        <motion.button type="submit" className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-white" whileTap={{ scale: 0.97 }} disabled={loading}>
          {loading ? 'Signing in…' : 'Sign in'}
        </motion.button>
        {error && <p className="text-sm text-accent">{error}</p>}
      </form>
      <p className="mt-4 text-sm text-muted">
        No account? <Link href="/account/register" className="text-accent">Create one</Link>
      </p>
    </div>
  );
}
