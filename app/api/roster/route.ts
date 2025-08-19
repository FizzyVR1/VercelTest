import { NextRequest } from 'next/server';
import { getSheets, SHEET_ID, ROSTER, PREFILL } from '@/lib/googleSheets';
import { requireAuth } from '@/lib/auth';
import { RosterUpdateSchema } from '@/lib/validators';

export async function GET() {
  requireAuth();
  const sheets = await getSheets();
  const [roster, prefill] = await Promise.all([
    sheets.spreadsheets.values.get({ spreadsheetId: SHEET_ID, range: `${ROSTER}!A:C` }),
    sheets.spreadsheets.values.get({ spreadsheetId: SHEET_ID, range: `${PREFILL}!A:B` }),
  ]);

  const rosterRows = (roster.data.values || []).slice(1).map(([position, name, id], i) => ({ rowIndex: i + 2, position, name, id }));
  const employees = (prefill.data.values || []).slice(1).map(([name, id]) => ({ name, id }));

  return Response.json({ roster: rosterRows, employees });
}

export async function PUT(req: NextRequest) {
  requireAuth();
  const body = await req.json();
  const parsed = RosterUpdateSchema.safeParse(body);
  if (!parsed.success) return new Response('Bad Request', { status: 400 });

  const sheets = await getSheets();
  const data = parsed.data.rows.map(r => ({
    range: `${ROSTER}!B${r.rowIndex}:C${r.rowIndex}`,
    values: [[r.name, r.id]]
  }));

  await sheets.spreadsheets.values.batchUpdate({
    spreadsheetId: SHEET_ID,
    requestBody: {
      valueInputOption: 'USER_ENTERED',
      data
    }
  });

  return Response.json({ ok: true });
}
