'use client';
import { useEffect, useState } from 'react';

type Employee = { name: string; id: number };

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [name, setName] = useState('');
  const [id, setId] = useState<number | ''>('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const res = await fetch('/api/employees');
    const data = await res.json();
    setEmployees(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const add = async () => {
    const res = await fetch('/api/employees', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, id }) });
    if (res.ok) { setName(''); setId(''); await load(); }
    else alert(await res.text());
  };

  const remove = async (n: string) => {
    const res = await fetch('/api/employees', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: n }) });
    if (res.ok) await load();
    else alert(await res.text());
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Manage Employees</h1>
      <div className="card space-y-3">
        <div className="grid md:grid-cols-3 gap-3">
          <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
          <input className="input" placeholder="ID" value={id} onChange={e=>setId(Number(e.target.value) || '')} />
          <button className="btn" onClick={add}>Add</button>
        </div>
      </div>
      <div className="card">
        {loading ? 'Loading...' : (
          <table className="w-full text-sm">
            <thead><tr><th className="p-2">Name</th><th className="p-2">ID</th><th className="p-2">Actions</th></tr></thead>
            <tbody>
              {employees.map(e => (
                <tr key={e.id} className="border-t border-neutral-800">
                  <td className="p-2">{e.name}</td>
                  <td className="p-2">{e.id}</td>
                  <td className="p-2"><button className="btn" onClick={()=>remove(e.name)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
