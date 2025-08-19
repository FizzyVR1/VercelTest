import { google } from 'googleapis';

const scopes = ['https://www.googleapis.com/auth/spreadsheets'];

function getAuth() {
  const key = (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n');
  const auth = new google.auth.JWT(
    process.env.GOOGLE_CLIENT_EMAIL,
    undefined,
    key,
    scopes
  );
  return auth;
}

export async function getSheets() {
  const auth = getAuth();
  return google.sheets({ version: 'v4', auth });
}

export const SHEET_ID = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;
export const ROSTER = process.env.ROSTER_SHEET_NAME || 'Roster';
export const PREFILL = process.env.PREFILL_SHEET_NAME || 'Prefill Data';
