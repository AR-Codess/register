'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [form, setForm] = useState({
    full_name: '',
    phone_number: '',
    email: '',
    outlet_id: '',
    username: '',
    password: '',
    password_confirmation: '',
    source_info: '',
    referral_code: '',
  });
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [acceptPromo, setAcceptPromo] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms) {
      setError('Harap setuju dengan syarat dan ketentuan');
      return;
    }
    try {
      await register(form);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registrasi gagal');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="text-center text-3xl font-bold text-gray-900">Buat Akun Pemilik</h2>
        <p className="text-center text-gray-600 mt-2">Anda pemilik/pengelola? Yuk daftar!</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
              <input type="text" name="full_name" required value={form.full_name} onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="Masukan Nama Lengkap" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">No. Handphone (untuk verifikasi)</label>
              <input type="tel" name="phone_number" required value={form.phone_number} onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="Masukan No. Handphone" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" name="email" required value={form.email} onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="Masukan Email" />
            </div>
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
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="Masukkan password" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Konfirmasi Password</label>
              <input type="password" name="password_confirmation" required value={form.password_confirmation} onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="Masukkan password confirmation" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Mengetahui informasi Apotek Digital dari?</label>
              <select name="source_info" value={form.source_info} onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                <option value="">Pilih sumber informasi</option>
                <option value="google">Google</option>
                <option value="facebook">Facebook</option>
                <option value="instagram">Instagram</option>
                <option value="teman">Teman</option>
                <option value="lainnya">Lainnya</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Kode Referal (Jika ada)</label>
              <input type="text" name="referral_code" value={form.referral_code} onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="Masukan Kode Referal" />
            </div>

            <div className="flex items-center">
              <input type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
              <label className="ml-2 block text-sm text-gray-900">Saya sudah membaca dan setuju dengan syarat dan ketentuan</label>
            </div>
            <div className="flex items-center">
              <input type="checkbox" checked={acceptPromo} onChange={(e) => setAcceptPromo(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
              <label className="ml-2 block text-sm text-gray-900">Kirimkan saya info dan promosi menarik</label>
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              Daftar
            </button>
            <p className="text-center text-sm text-gray-600">
              Sudah punya akun?{' '}
              <Link href="/login" className="text-blue-600 hover:text-blue-500">Masuk</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}