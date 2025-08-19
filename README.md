# Roster App Starter (Next.js + Google Sheets)

## Quick Start
1. **Unzip** this project and `cd` into it.
2. Copy `.env.example` to `.env` and fill values.
3. Install deps: `npm i`
4. Prisma: `npx prisma generate` then `npx prisma migrate dev --name init`
5. Create a **Google Service Account**, download JSON, and paste values into `.env` (CLIENT_EMAIL & PRIVATE_KEY).  
   Share your spreadsheet with the service account email.
6. Run: `npm run dev` → http://localhost:3000
7. Manually insert your first admin user using Prisma Studio: `npm run prisma:studio` (create a User with email matching `ADMIN_EMAILS` and a password hash — or temporarily allow self-register by bypassing isAdmin as needed).
   Easiest: create a script or use a one-time route to seed an admin.

## Sheets Format
- **Roster** tab columns: A: Position, B: Name, C: ID
- **Prefill Data** tab columns: A: Name, B: ID

## Deploy
- **Frontend**: Vercel
- **Database**: Supabase / Railway / Neon
- Set all env vars in your host's dashboard.
