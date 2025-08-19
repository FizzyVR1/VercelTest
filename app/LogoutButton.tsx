'use client';

import { useRouter } from 'next/navigation';

export default function LogoutButton({ onLogout }: { onLogout: () => void }) {
  const router = useRouter();

  const handleLogout = async () => {
    const res = await fetch('/api/auth/logout', { method: 'POST' });
    if (res.ok) {
      onLogout(); // notify parent component
      router.push('/login');
    } else {
      alert('Logout failed');
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="btn w-full mt-4 bg-red-600 hover:bg-red-700 text-white"
    >
      Logout
    </button>
  );
}
