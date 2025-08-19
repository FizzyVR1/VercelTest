// app/login/page.tsx
'use client';
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (res.ok) window.location.href = '/dashboard';
    else setError(await res.text());
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-900">
      <form onSubmit={onSubmit} className="card w-full max-w-md space-y-4">
        <h1 className="text-3xl font-bold text-blue-400">Sign in</h1>
        <input className="input" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <p className="text-red-500 font-medium">{error}</p>}
        <button className="btn w-full" type="submit">Login</button>
      </form>
    </div>
  );
}
