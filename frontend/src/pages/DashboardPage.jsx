import { Link } from 'react-router-dom';

export default function DashboardPage({ products }) {
  // Hitung data ringkasan
  const totalProducts = products.length;
  const totalValue = products.reduce((acc, curr) => acc + curr.price, 0);
  const averagePrice = totalProducts > 0 ? Math.round(totalValue / totalProducts) : 0;

  const formatRupiah = (num) => 'Rp' + num.toLocaleString('id-ID');

  return (
    <div className="space-y-6">
      {/* Banner Selamat Datang */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl p-6 sm:p-8 shadow-sm">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
          Selamat Datang di Dashboard Produk
        </h2>
        <p className="text-blue-100 text-sm sm:text-base max-w-xl">
          Pantau ringkasan inventaris produk, kelola katalog produk, serta sesuaikan preferensi tampilan dengan mudah.
        </p>
        <div className="mt-5">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors shadow-sm"
          >
            Lihat Semua Produk &rarr;
          </Link>
        </div>
      </div>

      {/* Grid Statistik Ringkasan */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            Total Jenis Produk
          </p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{totalProducts}</p>
          <p className="text-xs text-slate-400 mt-1">Item aktif dalam database</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            Total Nilai Aset Produk
          </p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{formatRupiah(totalValue)}</p>
          <p className="text-xs text-slate-400 mt-1">Akumulasi seluruh harga produk</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            Rata-rata Harga Produk
          </p>
          <p className="text-3xl font-bold text-indigo-600 mt-2">{formatRupiah(averagePrice)}</p>
          <p className="text-xs text-slate-400 mt-1">Estimasi harga per produk</p>
        </div>
      </div>
    </div>
  );
}