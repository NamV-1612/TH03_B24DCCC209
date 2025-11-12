import React from 'react';
import { type SanPham } from '../types';
import TheSanPham from './TheSanPham';

interface Props {
  danhSach: SanPham[];
}

const DanhSachSanPham = ({ danhSach }: Props) => {
  if (danhSach.length === 0) {
    return <p style={{textAlign: 'center'}}>Không tìm thấy sản phẩm nào.</p>;
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
      {danhSach.map(sp => (
        <TheSanPham key={sp.id} sanPham={sp} />
      ))}
    </div>
  );
};

export default DanhSachSanPham;