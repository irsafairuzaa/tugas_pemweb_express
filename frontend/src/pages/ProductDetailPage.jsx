import { useParams, Link, useNavigate } from 'react-router-dom';

export default function ProductDetailPage({ products }) {
  const { id } = useParams(); // Membaca :id dari URL
  const navigate = useNavigate();

  // Cari produk berdasarkan ID dari parameter URL
  const product = products.find((p) => p.id === Number(id));

  const formatRupiah = (num) => 'Rp' + num.toLocaleString('id-ID');

  // Jika ID tidak ditemukan (misal user asal ketik /products/999)
  if (!product) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center max-w-lg mx-auto shadow-sm">
        <span className="text-4xl">⚠️</span>
        <h3 className="text-xl font-bold text-slate-800 mt-3">Produk Tidak Ditemukan</h3>
        <p className="text-sm text-slate-500 mt-2">
          Produk dengan ID <strong>{id}</strong> tidak ada dalam sistem atau telah dihapus.
        </p>
        <Link
          to="/products"
          className="inline-block mt-5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2 rounded-lg transition-colors"
        >
          &larr; Kembali ke Daftar Produk
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-4">
      {/* Tombol Kembali */}
      <button
        onClick={() => navigate('/products')}
        className="text-sm text-blue-600 hover:text-blue-800 font-medium inline-flex items-center gap-1"
      >
        &larr; Kembali ke Daftar Produk
      </button>

      {/* Kartu Detail Produk */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex justify-between items-start border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
              ID Produk: {product.id}
            </span>
            <h2 className="text-2xl font-bold text-slate-900 mt-2">{product.name}</h2>
          </div>
          <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            Tersedia
          </span>
        </div>

        {/* Info Harga & Keterangan */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <p className="text-xs text-slate-500 font-medium">Harga Satuan</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">{formatRupiah(product.price)}</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <p className="text-xs text-slate-500 font-medium">Kategori</p>
            <p className="text-base font-semibold text-slate-800 mt-1">Alat Tulis Kantor (ATK)</p>
          </div>
        </div>

        <div className="text-xs text-slate-400 border-t border-slate-100 pt-4">
          Data diambil secara dinamis menggunakan parameter URL <code>/products/{id}</code>
        </div>
      </div>
    </div>
  );
}