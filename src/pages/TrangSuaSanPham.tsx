import React from 'react';
import { useParams, Link } from 'react-router-dom';
import BieuMauSanPham from '../components/BieuMauSanPham';
import { useSanPham } from '../context/NguCanhSanPham';

const TrangSuaSanPham = () => {
  const { id } = useParams<{ id: string }>();
  const { state } = useSanPham();

  const sanPhamDeSua = state.danhSachSanPham.find(
    sp => sp.id.toString() === id
  );

  if (!sanPhamDeSua) {
    return (
      <div>
        <p>Không tìm thấy sản phẩm!</p>
        <Link to="/">Quay lại Trang chủ</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/">&larr; Quay lại Trang chủ</Link>
      <h1>Chỉnh Sửa Sản Phẩm: {sanPhamDeSua.ten}</h1>
      <BieuMauSanPham initialData={sanPhamDeSua} />
    </div>
  );
};

export default TrangSuaSanPham;