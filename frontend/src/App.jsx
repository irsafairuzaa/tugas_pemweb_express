import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import DashboardPage from './pages/DashboardPage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';

// 5 Produk Awal Sesuai Studi Kasus
const initialProducts = [
  { id: 1, name: 'Pulpen', price: 5000 },
  { id: 2, name: 'Buku Tulis', price: 12000 },
  { id: 3, name: 'Spidol', price: 8000 },
  { id: 4, name: 'Penggaris', price: 6000 },
  { id: 5, name: 'Penghapus', price: 3000 },
];

export default function App() {
  // State bersama (shared state) agar data tidak hilang saat pindah halaman
  const [products, setProducts] = useState(initialProducts);
  const [displayMode, setDisplayMode] = useState('grid'); // 'grid' atau 'list'

  return (
    <Routes>
      {/* Route Induk Layout dengan Navbar */}
      <Route path="/" element={<AppLayout productCount={products.length} />}>
        {/* Halaman / (Dashboard Ringkasan) */}
        <Route index element={<DashboardPage products={products} />} />

        {/* Halaman /products (Daftar Produk CRUD) */}
        <Route
          path="products"
          element={
            <ProductsPage
              products={products}
              setProducts={setProducts}
              displayMode={displayMode}
            />
          }
        />

        {/* Dynamic Route: Halaman /products/:id (Detail Produk) */}
        <Route
          path="products/:id"
          element={<ProductDetailPage products={products} />}
        />

        {/* Halaman /settings (Pengaturan Tampilan Grid/List) */}
        <Route
          path="settings"
          element={
            <SettingsPage
              displayMode={displayMode}
              setDisplayMode={setDisplayMode}
            />
          }
        />

        {/* Catch-All 404 (Halaman Tidak Ditemukan) */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
} 