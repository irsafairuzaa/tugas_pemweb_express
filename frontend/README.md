# Manajemen Produk (React Router + Tailwind CSS)

Aplikasi frontend Manajemen Produk berbasis React + Vite yang dilengkapi navigasi multi-halaman menggunakan React Router dan styling Tailwind CSS.

## Cara Menjalankan Aplikasi
1. Masuk ke folder `frontend`:
   ```bash
   cd frontend
   ```
2. Install dependency:
   ```bash
   npm install
   ```
3. Jalankan server development:
   ```bash
   npm run dev
   ```

## Daftar Route
- `/` : **DashboardPage** — Menampilkan ringkasan statistik (total jenis produk, total nilai aset, dan rata-rata harga).
- `/products` : **ProductsPage** — Halaman katalog produk dengan pencarian realtime, mode tampilan Grid/List, serta modal Tambah, Edit, dan Hapus produk.
- `/products/:id` : **ProductDetailPage** — Halaman detail produk dinamis berdasarkan parameter `id` dari URL (menampilkan fallback jika ID tidak ditemukan).
- `/settings` : **SettingsPage** — Halaman pengaturan mode tampilan katalog (`grid` atau `list`).
- `*` : **NotFoundPage** — Halaman 404 jika URL yang diakses tidak terdaftar.

## Lokasi Shared State
State bersama (`products` dan `displayMode`) disimpan di komponen induk `frontend/src/App.jsx` di atas `<Routes>`, lalu diteruskan melalui props ke komponen layout dan halaman terkait agar data tetap sinkron saat berpindah halaman.

## Pembagian Komponen
- `components/AppLayout.jsx`: Layout utama berisi Navbar (`NavLink`), badge jumlah produk, dan `<Outlet />` sebagai wadah konten halaman aktif.
- `pages/DashboardPage.jsx`: Ringkasan metrik inventaris dan tautan ke katalog.
- `pages/ProductsPage.jsx`: Manajemen daftar produk, filter pencarian, dan 3 modal CRUD.
- `pages/ProductDetailPage.jsx`: Tampilan detail produk per ID menggunakan `useParams` dan `useNavigate`.
- `pages/SettingsPage.jsx`: Pengaturan mode tampilan `grid` / `list`.
- `pages/NotFoundPage.jsx`: Halaman error 404 beserta tombol kembali ke Dashboard.