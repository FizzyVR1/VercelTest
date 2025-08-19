'use client';
import { useEffect, useMemo, useState } from 'react';

type Row = { rowIndex: number; position: string; name: string; id: number | string };
type Employee = { name: string; id: number };

export default function RosterPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await fetch('/api/roster');
      const data = await res.json();
      setRows(data.roster);
      setEmployees(data.employees);
    })();
  }, []);

  const idByName = useMemo(() => Object.fromEntries(employees.map(e => [e.name, e.id])), [employees]);

  const onNameChange = (i: number, name: string) => {
    setRows(prev => prev.map((r, idx) => idx === i ? { ...r, name, id: idByName[name] ?? '' } : r));
  };

  const onSave = async () => {
    setSaving(true);
    const payload = { rows: rows.map(r => ({ rowIndex: r.rowIndex, name: r.name, id: Number(r.id) })) };
    const res = await fetch('/api/roster', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    setSaving(false);
    if (res.ok) alert('Saved!');
    else alert('Save failed: ' + (await res.text()));
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Roster</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left">
            <tr>
              <th className="p-2">Row</th>
              <th className="p-2">Position</th>
              <th className="p-2">Name</th>
              <th className="p-2">ID</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.rowIndex} className="border-t border-neutral-700 hover:bg-neutral-700">
                <td className="p-2">{r.rowIndex}</td>
                <td className="p-2">{r.position}</td>
                <td className="p-2">
                  <select className="select" value={r.name} onChange={e => onNameChange(i, e.target.value)}>
                    <option value="">-- Select --</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.name}>{emp.name}</option>
                    ))}
                  </select>
                </td>
                <td className="p-2">{r.id}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4">
          <button className="btn" onClick={onSave} disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
        </div>
      </div>
    </div>
  );
}
