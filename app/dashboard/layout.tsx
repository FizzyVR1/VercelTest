// app/dashboard/layout.tsx
import '../globals.css';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-[260px_1fr] bg-neutral-900 text-neutral-100">
      <aside className="bg-neutral-800 p-4 h-screen sticky top-0 flex flex-col justify-between">
        <div className="text-2xl font-bold mb-6 text-[#45A29E]">
          {process.env.NEXT_PUBLIC_APP_NAME}
        </div>
        {/* Navbar component or buttons */}
        {/* You can pass loggedIn here if needed */}
      </aside>

      <main className="p-6 space-y-6">
        {children} {/* This is critical: child pages render here */}
      </main>
    </div>
  );
}
