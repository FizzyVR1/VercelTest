'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { clearSessionCookie } from '../../lib/session'; // <-- fix path

export default function Navbar({ loggedIn }: { loggedIn: boolean }) {
  const router = useRouter();

  const handleLogout = () => {
    clearSessionCookie();
    router.push('/login');
  };

  if (!loggedIn) return <p className="text-gray-400 text-sm mt-2">Login to access dashboard</p>;

  return (
    <nav className="flex flex-col gap-2">
      <Link className="btn w-full text-left bg-[#0B0C10] hover:bg-[#1F2833]" href="/dashboard/roster">Roster</Link>
      <Link className="btn w-full text-left bg-[#0B0C10] hover:bg-[#1F2833]" href="/dashboard/employees">Manage Employees</Link>
      <Link className="btn w-full text-left bg-[#0B0C10] hover:bg-[#1F2833]" href="/dashboard/register-user">Register User</Link>
      <button
        onClick={handleLogout}
        className="btn w-full mt-4 bg-red-600 hover:bg-red-700 text-white"
      >
        Logout
      </button>
    </nav>
  );
}
