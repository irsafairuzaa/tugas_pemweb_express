import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="py-16 text-center max-w-md mx-auto space-y-4">
      <span className="text-6xl font-extrabold text-blue-600">404</span>
      <h2 className="text-2xl font-bold text-slate-800">Halaman Tidak Ditemukan</h2>
      <p className="text-sm text-slate-500">
        Alamat URL yang kamu tuju salah atau halaman tersebut telah dipindahkan.
      </p>
      <div className="pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-5 py-2.5 rounded-xl transition-colors shadow-sm"
        >
          &larr; Kembali ke Dashboard
        </Link>
      </div>
    </div>
  );
}