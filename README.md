# Apotek Digital - Register & Login System

Sistem autentikasi lengkap untuk aplikasi Apotek Digital. Dibangun dengan **Django REST Framework** (backend) dan **Next.js** (frontend), menggunakan JWT untuk otentikasi.

## Fitur
- Registrasi pemilik apotek (nama lengkap, no HP, email, ID Outlet, username, password, sumber info, kode referral)
- Login dengan ID Outlet + Username + Password
- Dashboard sederhana setelah login
- Perlindungan route dengan JWT
- UI modern sesuai desain Apotek Digital

## Teknologi
- Backend: Django, DRF, Simple JWT, CORS, SQLite
- Frontend: Next.js 14, Tailwind CSS, Axios, Context API
- Package Manager: `uv` (Python), `npm` (Node)

## Instalasi & Menjalankan

### Backend
```bash
cd backend
uv run python manage.py migrate
uv run python manage.py runserver