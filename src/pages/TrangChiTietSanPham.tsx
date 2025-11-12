import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSanPham } from '../context/NguCanhSanPham';

const TrangChiTietSanPham = () => {
  const { id } = useParams<{ id: string }>();
  const { state } = useSanPham();

  const sanPham = state.danhSachSanPham.find(
    sp => sp.id.toString() === id
  );

  if (!sanPham) {
    return (
      <div>
        <p>Không tìm thấy sản phẩm!</p>
        <Link to="/">Quay lại Trang chủ</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', backgroundColor: 'white', borderRadius: '8px' }}>
      <Link to="/">&larr; Quay lại Trang chủ</Link>
      <h1>{sanPham.ten}</h1>
      <p><strong>ID:</strong> {sanPham.id}</p>
      <p><strong>Danh mục:</strong> {sanPham.danhMuc}</p>
      <p><strong>Giá:</strong> {sanPham.gia.toLocaleString('vi-VN')} VNĐ</p>
      <p><strong>Số lượng còn lại:</strong> {sanPham.soLuong}</p>
      <p><strong>Mô tả:</strong> {sanPham.moTa || 'Không có mô tả.'}</p>
    </div>
  );
};

export default TrangChiTietSanPham;