import { NextRequest } from 'next/server';
import { getSheets, SHEET_ID, PREFILL } from '@/lib/googleSheets';
import { requireAuth, isAdmin } from '@/lib/auth';
import { EmployeeSchema } from '@/lib/validators';

export async function GET() {
  requireAuth();
  const sheets = await getSheets();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: `${PREFILL}!A:B`,
  });
  const values = res.data.values || [];
  const rows = values.slice(1).map(([name, id]) => ({ name, id: Number(id) }));
  return Response.json(rows);
}

export async function POST(req: NextRequest) {
  const s = requireAuth();
  if (!isAdmin(s.email)) return new Response('Forbidden', { status: 403 });

  const body = await req.json();
  const parsed = EmployeeSchema.safeParse(body);
  if (!parsed.success) return new Response('Bad Request', { status: 400 });

  const sheets = await getSheets();
  await sheets.spreadsheets.values.append({
    spreadsheetId: SHEET_ID,
    range: `${PREFILL}!A:B`,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [[parsed.data.name, parsed.data.id]] }
  });
  return Response.json({ ok: true });
}

export async function PATCH(req: NextRequest) {
  const s = requireAuth();
  if (!isAdmin(s.email)) return new Response('Forbidden', { status: 403 });

  const body = await req.json();
  const sheets = await getSheets();
  const data = await sheets.spreadsheets.values.get({ spreadsheetId: SHEET_ID, range: `${PREFILL}!A:B` });
  const values = data.data.values || [];
  const rows = values.slice(1);

  const idx = rows.findIndex(([name, id]) => name === body.oldName || Number(id) === Number(body.oldId));
  if (idx < 0) return new Response('Not found', { status: 404 });
  const rowNumber = idx + 2;

  const newName = body.name ?? rows[idx][0];
  const newId = body.id ?? rows[idx][1];

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: `${PREFILL}!A${rowNumber}:B${rowNumber}`,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [[newName, newId]] }
  });
  return Response.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const s = requireAuth();
  if (!isAdmin(s.email)) return new Response('Forbidden', { status: 403 });

  const body = await req.json();
  const sheets = await getSheets();

  // Read all data
  const data = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: `${PREFILL}!A:B`,
  });

  const values = data.data.values || [];
  const rows = values.slice(1); // skip header
  const idx = rows.findIndex(([name, id]) =>
    body.name ? name === body.name : Number(id) === Number(body.id)
  );
  if (idx < 0) return new Response('Not found', { status: 404 });

  const remaining = rows.filter((_, i) => i !== idx);

  // Clear the sheet (except header)
  await sheets.spreadsheets.values.clear({
    spreadsheetId: SHEET_ID,
    range: `${PREFILL}!A2:B`,
  });

  // Write back remaining rows
  if (remaining.length > 0) {
    await sheets.spreadsheets.values.update({
      spreadsheetId: SHEET_ID,
      range: `${PREFILL}!A2:B`,
      valueInputOption: 'RAW',
      requestBody: { values: remaining },
    });
  }

  return Response.json({ ok: true });
}
