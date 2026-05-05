'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [form, setForm] = useState({ outlet_id: '', username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(form.outlet_id, form.username, form.password);
      router.push('/dashboard');
    } catch (err: any) {
      setError('ID Outlet, Username, atau Password salah');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="text-center text-3xl font-bold text-gray-900">Login Akun</h2>
        <p className="text-center text-gray-600 mt-2">Mulai gunakan Apotek Digital sekarang!</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">ID Outlet</label>
              <input type="text" name="outlet_id" required value={form.outlet_id} onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="Misal: apoteksehat" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Username</label>
              <input type="text" name="username" required value={form.username} onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="Misal: admin" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input type="password" name="password" required value={form.password} onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="Ketik password disini" />
            </div>
            <div className="text-right">
              <Link href="#" className="text-sm text-blue-600 hover:text-blue-500">Lupa password?</Link>
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
              Login
            </button>
            <p className="text-center text-sm text-gray-600">
              Belum punya akun?{' '}
              <Link href="/register" className="text-blue-600 hover:text-blue-500">Daftar Sekarang</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}