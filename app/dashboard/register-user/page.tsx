'use client';
import { useEffect, useState } from 'react';

interface User {
  _id: string;
  email: string;
  accountType: 'PERMANENT' | 'TEMPORARY';
  expiresAt?: string;
}

export default function RegisterUserPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [type, setType] = useState<'PERMANENT' | 'TEMPORARY'>('PERMANENT');
  const [expiresAt, setExpiresAt] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [myEmail, setMyEmail] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  // Fetch logged-in user info + registered users
  useEffect(() => {
    const fetchData = async () => {
      const meRes = await fetch('/api/auth/me'); // assumes you have /me route
      if (meRes.ok) {
        const me = await meRes.json();
        setMyEmail(me.email);

        const adminEmails = (process.env.NEXT_PUBLIC_ADMIN_EMAILS || '')
          .split(',')
          .map(e => e.trim());
        setIsAdmin(adminEmails.includes(me.email));
      }

      const res = await fetch('/api/auth/users');
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    };

    fetchData();
  }, []);

  const submit = async () => {
    const body: any = { email, password, accountType: type };
    if (type === 'TEMPORARY' && expiresAt) body.expiresAt = new Date(expiresAt).toISOString();
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      alert('User created');
      setEmail('');
      setPassword('');
      setExpiresAt('');
      const updated = await fetch('/api/auth/users');
      setUsers(await updated.json());
    } else {
      alert('Error: ' + (await res.text()));
    }
  };

  const removeUser = async (id: string) => {
    if (!confirm('Are you sure you want to remove this user?')) return;
    const res = await fetch(`/api/auth/users/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setUsers(users.filter(u => u._id !== id));
    } else {
      alert('Error: ' + (await res.text()));
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Register User (Admin)</h1>
      <div className="card space-y-3">
        <input className="input" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <div className="grid md:grid-cols-2 gap-3">
          <select className="select" value={type} onChange={e => setType(e.target.value as any)}>
            <option value="PERMANENT">Permanent</option>
            <option value="TEMPORARY">Temporary</option>
          </select>
          {type === 'TEMPORARY' && (
            <input className="input" type="date" value={expiresAt} onChange={e => setExpiresAt(e.target.value)} />
          )}
        </div>
        <button className="btn" onClick={submit}>Create</button>
      </div>

      <h2 className="text-xl font-semibold">Registered Users</h2>
      <ul className="space-y-2">
        {users.map(user => (
          <li key={user._id} className="flex justify-between items-center border p-2 rounded">
            <div>
              <p className="font-medium">{user.email}</p>
              <p className="text-sm text-gray-500">{user.accountType}{user.expiresAt ? ` (expires ${new Date(user.expiresAt).toLocaleDateString()})` : ''}</p>
            </div>
            {isAdmin && (
              <button className="btn btn-danger" onClick={() => removeUser(user._id)}>Remove</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
