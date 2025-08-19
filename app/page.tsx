// app/page.tsx
export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-neutral-900 text-neutral-100">
      <h2 className="text-4xl font-bold text-[#45A29E] mb-6">Welcome to Roster CAD</h2>
      <p className="mb-6 text-[#C5C6C7] text-lg">Secure Roster Management System</p>
      <a
        href="/login"
        className="px-6 py-3 bg-[#45A29E] text-black font-bold rounded hover:bg-[#66d1c8] transition"
      >
        Go to Login
      </a>
    </main>
  );
}
