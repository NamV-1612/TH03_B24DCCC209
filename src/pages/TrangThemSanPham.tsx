import React from 'react';
import BieuMauSanPham from '../components/BieuMauSanPham';
import { Link } from 'react-router-dom';

const TrangThemSanPham = () => {
  return (
    <div>
      <Link to="/">&larr; Quay lại Trang chủ</Link>
      <h1>Thêm Sản Phẩm Mới</h1>
      <BieuMauSanPham />
    </div>
  );
};

export default TrangThemSanPham;