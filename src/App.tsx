import { Routes, Route } from 'react-router-dom';
import TrangChu from './pages/TrangChu';
import TrangChiTietSanPham from './pages/TrangChiTietSanPham';
import TrangThemSanPham from './pages/TrangThemSanPham';
import TrangSuaSanPham from './pages/TrangSuaSanPham';
import NotFoundPage from './pages/notfoundpage';

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<TrangChu />} />
        <Route path="/products/:id" element={<TrangChiTietSanPham />} />
        <Route path="/add" element={<TrangThemSanPham />} />
        <Route path="/edit/:id" element={<TrangSuaSanPham />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;