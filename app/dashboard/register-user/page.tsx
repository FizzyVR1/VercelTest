'use client';
import { useState } from 'react';

export default function RegisterUserPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [type, setType] = useState<'PERMANENT'|'TEMPORARY'>('PERMANENT');
  const [expiresAt, setExpiresAt] = useState('');

  const submit = async () => {
    const body: any = { email, password, accountType: type };
    if (type === 'TEMPORARY' && expiresAt) body.expiresAt = new Date(expiresAt).toISOString();
    const res = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (res.ok) alert('User created');
    else alert('Error: ' + (await res.text()));
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Register User (Admin)</h1>
      <div className="card space-y-3">
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <div className="grid md:grid-cols-2 gap-3">
          <select className="select" value={type} onChange={e=>setType(e.target.value as any)}>
            <option value="PERMANENT">Permanent</option>
            <option value="TEMPORARY">Temporary</option>
          </select>
          {type === 'TEMPORARY' && (
            <input className="input" type="date" value={expiresAt} onChange={e=>setExpiresAt(e.target.value)} />
          )}
        </div>
        <button className="btn" onClick={submit}>Create</button>
      </div>
    </div>
  );
}
