import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ProductsPage({ products, setProducts, displayMode }) {
  const [searchTerm, setSearchTerm] = useState('');

  // State Modal Tambah
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');

  // State Modal Edit
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [editName, setEditName] = useState('');
  const [editPrice, setEditPrice] = useState('');

  // State Modal Hapus
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteProduct, setDeleteProduct] = useState(null);

  const formatRupiah = (number) => 'Rp' + number.toLocaleString('id-ID');

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handler Tambah Produk
  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newPrice || Number(newPrice) <= 0) {
      alert('Nama produk dan harga yang valid wajib diisi!');
      return;
    }
    const nextId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
    setProducts([...products, { id: nextId, name: newName.trim(), price: Number(newPrice) }]);
    setNewName('');
    setNewPrice('');
    setIsAddOpen(false);
  };

  // Handler Edit
  const handleOpenEdit = (product) => {
    setEditProduct(product);
    setEditName(product.name);
    setEditPrice(String(product.price));
    setIsEditOpen(true);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editName.trim() || !editPrice || Number(editPrice) <= 0) {
      alert('Nama produk dan harga yang valid wajib diisi!');
      return;
    }
    setProducts(
      products.map((p) =>
        p.id === editProduct.id ? { ...p, name: editName.trim(), price: Number(editPrice) } : p
      )
    );
    setIsEditOpen(false);
    setEditProduct(null);
  };

  // Handler Hapus
  const handleOpenDelete = (product) => {
    setDeleteProduct(product);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = () => {
    setProducts(products.filter((p) => p.id !== deleteProduct.id));
    setIsDeleteOpen(false);
    setDeleteProduct(null);
  };

  return (
    <div className="space-y-6">
      {/* Header Halaman Produk */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Daftar Produk</h2>
          <p className="text-sm text-slate-500 mt-1">
            Kelola katalog produk, edit informasi, atau klik nama produk untuk melihat detail.
          </p>
        </div>
        <button
          onClick={() => setIsAddOpen(true)}
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-colors"
        >
          + Tambah Produk
        </button>
      </div>

      {/* Filter Pencarian & Counter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative max-w-xs w-full">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
          <input
            type="text"
            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 shadow-sm"
            placeholder="Cari nama produk..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
          <span>{filteredProducts.length} produk ditemukan</span>
          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 uppercase text-[10px]">
            Mode: {displayMode}
          </span>
        </div>
      </div>

      {/* Daftar Produk: Mendukung Mode GRID atau LIST dari Settings */}
      {displayMode === 'grid' ? (
        // Grid View (3 Kolom)
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-400">ID: {product.id}</span>
                <Link
                  to={`/products/${product.id}`}
                  className="block text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors"
                >
                  {product.name}
                </Link>
                <p className="text-xl font-bold text-blue-600">{formatRupiah(product.price)}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
                <Link
                  to={`/products/${product.id}`}
                  className="flex-1 text-center py-2 text-xs font-semibold rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors"
                >
                  Detail
                </Link>
                <button
                  onClick={() => handleOpenEdit(product)}
                  className="flex-1 py-2 text-xs font-semibold rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleOpenDelete(product)}
                  className="flex-1 py-2 text-xs font-semibold rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // List View (Tampilan Baris Horizontal)
        <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 shadow-sm overflow-hidden">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-sm">
                  #{product.id}
                </span>
                <div>
                  <Link
                    to={`/products/${product.id}`}
                    className="font-bold text-slate-900 hover:text-blue-600 text-base"
                  >
                    {product.name}
                  </Link>
                  <p className="text-sm font-semibold text-blue-600 sm:hidden">
                    {formatRupiah(product.price)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                <span className="hidden sm:inline text-base font-bold text-blue-600">
                  {formatRupiah(product.price)}
                </span>
                <div className="flex items-center gap-2">
                  <Link
                    to={`/products/${product.id}`}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                  >
                    Detail
                  </Link>
                  <button
                    onClick={() => handleOpenEdit(product)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleOpenDelete(product)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Info Total */}
      <p className="text-xs text-slate-400 text-right">
        Menampilkan {filteredProducts.length} dari {products.length} produk
      </p>

      {/* ================= MODAL TAMBAH PRODUK (TAILWIND) ================= */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Tambah Produk</h3>
                <p className="text-xs text-slate-500">Masukkan informasi produk baru.</p>
              </div>
              <button
                onClick={() => setIsAddOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Produk</label>
                <input
                  type="text"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-600"
                  placeholder="Contoh: Pulpen"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Harga (Rp)</label>
                <input
                  type="number"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-600"
                  placeholder="Contoh: 5000"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                />
                <p className="text-[11px] text-slate-400 mt-1">Harga harus lebih dari 0.</p>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-600 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Simpan Produk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL EDIT PRODUK (TAILWIND) ================= */}
      {isEditOpen && editProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Edit Produk</h3>
                <p className="text-xs text-slate-500">Perbarui informasi produk yang dipilih.</p>
                <span className="inline-block mt-1 text-[11px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                  ID: {editProduct.id}
                </span>
              </div>
              <button
                onClick={() => setIsEditOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Produk</label>
                <input
                  type="text"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-600"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Harga (Rp)</label>
                <input
                  type="number"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-600"
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                />
                <p className="text-[11px] text-slate-400 mt-1">Harga harus lebih dari 0.</p>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-600 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL HAPUS PRODUK (TAILWIND) ================= */}
      {isDeleteOpen && deleteProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 text-2xl flex items-center justify-center mx-auto">
              🗑️
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Hapus Produk?</h3>
              <p className="text-xs text-slate-500 mt-1">
                Produk yang dihapus tidak dapat dikembalikan.
              </p>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-left">
              <span className="text-[10px] font-semibold text-slate-400">ID: {deleteProduct.id}</span>
              <p className="font-bold text-slate-800 text-sm">{deleteProduct.name}</p>
              <p className="text-xs font-bold text-blue-600">{formatRupiah(deleteProduct.price)}</p>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsDeleteOpen(false)}
                className="flex-1 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="flex-1 py-2 rounded-xl text-xs font-semibold bg-red-600 hover:bg-red-700 text-white"
              >
                Hapus Produk
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}