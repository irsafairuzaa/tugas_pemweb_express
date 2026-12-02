export default function SettingsPage({ displayMode, setDisplayMode }) {
  return (
    <div className="max-w-xl mx-auto bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Pengaturan Tampilan</h2>
        <p className="text-sm text-slate-500 mt-1">
          Sesuaikan preferensi bagaimana daftar produk ditampilkan di halaman utama produk.
        </p>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-semibold text-slate-700 block">
          Mode Tampilan Katalog Produk:
        </label>

        {/* Pilihan Grid */}
        <label
          className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
            displayMode === 'grid'
              ? 'border-blue-600 bg-blue-50/50 text-blue-900'
              : 'border-slate-200 hover:bg-slate-50'
          }`}
        >
          <input
            type="radio"
            name="displayMode"
            value="grid"
            checked={displayMode === 'grid'}
            onChange={(e) => setDisplayMode(e.target.value)}
            className="text-blue-600"
          />
          <div>
            <p className="font-semibold text-sm">Grid View (Kartu Kotak)</p>
            <p className="text-xs text-slate-500">Tampilan default berjajar 3 kolom menyamping.</p>
          </div>
        </label>

        {/* Pilihan List */}
        <label
          className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
            displayMode === 'list'
              ? 'border-blue-600 bg-blue-50/50 text-blue-900'
              : 'border-slate-200 hover:bg-slate-50'
          }`}
        >
          <input
            type="radio"
            name="displayMode"
            value="list"
            checked={displayMode === 'list'}
            onChange={(e) => setDisplayMode(e.target.value)}
            className="text-blue-600"
          />
          <div>
            <p className="font-semibold text-sm">List View (Baris Memanjang)</p>
            <p className="text-xs text-slate-500">Tampilan baris horizontal memanjang dari atas ke bawah.</p>
          </div>
        </label>
      </div>

      <div className="bg-slate-50 p-4 rounded-xl text-xs text-slate-500 border border-slate-100">
        💡 Pengaturan ini langsung disimpan pada state aplikasi dan mempengaruhi halaman <strong>Daftar Produk</strong>.
      </div>
    </div>
  );
}
