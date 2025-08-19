import './globals.css';
import Navbar from './components/Navbar';
import { readSession } from '../lib/session';

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await readSession();
  const loggedIn = !!session;

  return (
    <html lang="en">
      <body className="min-h-screen grid grid-cols-[260px_1fr] bg-neutral-900 text-neutral-100">
        <aside className="bg-neutral-800 p-4 h-screen sticky top-0 flex flex-col justify-between">
          <div>
            <div className="text-2xl font-bold mb-6 text-[#45A29E]">
              {process.env.NEXT_PUBLIC_APP_NAME}
            </div>

            {/* Client component handles interactivity */}
            <Navbar loggedIn={loggedIn} />
          </div>
        </aside>

        <main className="p-6 space-y-6">{children}</main>
      </body>
    </html>
  );
}
