import React from 'react';
import { type SanPham } from '../types';
import { useSanPham } from '../context/NguCanhSanPham';
import { Link } from 'react-router-dom';

interface Props {
  sanPham: SanPham;
}

const TheSanPham = ({ sanPham }: Props) => {
  const { dispatch } = useSanPham();

  const handleXoa = () => {
    //
    if (window.confirm(`Bạn có chắc muốn xóa "${sanPham.ten}"?`)) {
      dispatch({ type: 'XOA_SAN_PHAM', payload: { id: sanPham.id } });
    }
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: '16px', borderRadius: '8px', backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      {/*
*/}
      <h3 style={{marginTop: 0, textAlign: 'left'}}>{sanPham.ten}</h3> 
      <p>Danh mục: {sanPham.danhMuc}</p>
      <p>Giá: {sanPham.gia.toLocaleString('vi-VN')} VNĐ</p>
      <p>Số lượng: {sanPham.soLuong}</p>
      
      <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
        <Link to={`/products/${sanPham.id}`} style={{flex: 1}}>
          {/*
*/}
          <button style={{width: '100%', backgroundColor: '#6c757d'}}>Xem</button>
        </Link>
        <Link to={`/edit/${sanPham.id}`} style={{flex: 1}}>
          {/*
*/}
          <button style={{width: '100%', backgroundColor: '#ffe597ff', color: '#212529'}}>Sửa</button>
        </Link>
        {/*
*/}
        <button onClick={handleXoa} style={{ flex: 1, backgroundColor: '#dc3545', color: 'white' }}>
          Xóa
        </button>
      </div>
    </div>
  );
};

export default TheSanPham;