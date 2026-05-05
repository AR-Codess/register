'use client';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push('/login');
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Dashboard Apotek Digital</h1>
        <p>Selamat datang, <strong>{user.full_name}</strong>!</p>
        <p>ID Outlet: {user.outlet_id}</p>
        <p>Username: {user.username}</p>
        <p>Email: {user.email}</p>
        <button onClick={logout} className="mt-6 bg-red-500 text-white px-4 py-2 rounded">Logout</button>
      </div>
    </div>
  );
}