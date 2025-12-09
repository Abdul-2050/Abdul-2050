'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useUser } from '@/contexts/UserContext';

export default function RegisterPage() {
  const { register, loading, error } = useUser();
  const [form, setForm] = useState({ email: '', username: '', password: '' });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await register(form);
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-slate-100 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-3xl font-heading font-semibold">Create account</h1>
      <p className="mt-2 text-sm text-muted">Registers directly via /wc/v3/customers.</p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {['email', 'username', 'password'].map((field) => (
          <input
            key={field}
            type={field === 'password' ? 'password' : 'text'}
            placeholder={field}
            value={form[field as keyof typeof form]}
            onChange={(event) => setForm({ ...form, [field]: event.target.value })}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3"
            required
          />
        ))}
        <motion.button type="submit" className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-white" whileTap={{ scale: 0.97 }} disabled={loading}>
          {loading ? 'Creating…' : 'Create account'}
        </motion.button>
        {error && <p className="text-sm text-accent">{error}</p>}
      </form>
      <p className="mt-4 text-sm text-muted">
        Already have an account? <Link href="/account/login" className="text-accent">Sign in</Link>
      </p>
    </div>
  );
}
