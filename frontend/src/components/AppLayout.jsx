import { NavLink, Outlet } from 'react-router-dom';

export default function AppLayout({ productCount }) {
  // Fungsi penentu style class NavLink saat aktif vs tidak aktif
  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-blue-600 text-white shadow-sm'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
    }`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Navbar Atas */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          {/* Logo & Judul Brand */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">📦</span>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight">
                Manajemen Produk
              </h1>
              <p className="text-xs text-slate-500">Katalog & Inventaris</p>
            </div>
          </div>

          {/* Menu Navigasi Berpindah Halaman */}
          <nav className="flex items-center gap-2">
            <NavLink to="/" end className={navLinkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/products" className={navLinkClass}>
              Daftar Produk
            </NavLink>
            <NavLink to="/settings" className={navLinkClass}>
              Pengaturan
            </NavLink>
          </nav>

          {/* Badge Total Produk */}
          <div className="hidden sm:flex items-center bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-blue-200">
            {productCount} Produk Terdata
          </div>
        </div>
      </header>

      {/* Konten Halaman yang Berganti Sesuai URL */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6">
        <Outlet />
      </main>

      {/* Footer Sederhana */}
      <footer className="mt-16 border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        Pemrograman Web - Pertemuan 13 &copy; 2026
      </footer>
    </div>
  );
}