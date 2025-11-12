import React, { useState, useMemo } from 'react';
import { useSanPham } from '../context/NguCanhSanPham';
import { type SanPham, type DanhMucSanPham } from '../types';
import ThanhTimKiem from '../components/ThanhTimKiem';
import BoLoc from '../components/BoLoc';
import DanhSachSanPham from '../components/DanhSachSanPham';
import PhanTrang from '../components/PhanTrang';
import { Link } from 'react-router-dom';

const SAN_PHAM_MOI_TRANG = 6;

export interface Filters {
  danhMuc: DanhMucSanPham | 'all';
  giaMin: number;
  giaMax: number;
}

const TrangChu = () => {
  const { state } = useSanPham();
  const { danhSachSanPham } = state;

  const [tuKhoaTimKiem, setTuKhoaTimKiem] = useState('');
  const [trangHienTai, setTrangHienTai] = useState(1);
  const [filters, setFilters] = useState<Filters>({
    danhMuc: 'all',
    giaMin: 0,
    giaMax: Infinity,
  });

  const sanPhamDaLoc = useMemo(() => {
    let dsLoc = [...danhSachSanPham];
    if (filters.danhMuc !== 'all') {
      dsLoc = dsLoc.filter(sp => sp.danhMuc === filters.danhMuc);
    }
    dsLoc = dsLoc.filter(
      sp => sp.gia >= filters.giaMin && sp.gia <= filters.giaMax
    );
    if (tuKhoaTimKiem.trim() !== '') {
      dsLoc = dsLoc.filter(sp =>
        sp.ten.toLowerCase().includes(tuKhoaTimKiem.toLowerCase())
      );
    }
    return dsLoc;
  }, [danhSachSanPham, filters, tuKhoaTimKiem]);

  const tongSoTrang = Math.ceil(sanPhamDaLoc.length / SAN_PHAM_MOI_TRANG);
  const sanPhamHienThi = useMemo(() => {
    const batDau = (trangHienTai - 1) * SAN_PHAM_MOI_TRANG;
    const ketThuc = batDau + SAN_PHAM_MOI_TRANG;
    return sanPhamDaLoc.slice(batDau, ketThuc);
  }, [sanPhamDaLoc, trangHienTai]);

  const handleFilterChange = (
    danhMuc: DanhMucSanPham | 'all',
    giaMin: number,
    giaMax: number
  ) => {
    setFilters({ danhMuc, giaMin, giaMax });
    setTrangHienTai(1);
  };

  const handleSearchChange = (tuKhoa: string) => {
    setTuKhoaTimKiem(tuKhoa);
    setTrangHienTai(1);
  };

  return (
    <div>
      <h1>Trang Chủ - Danh sách Sản Phẩm</h1>
      <Link to="/add">
        <button style={{ marginBottom: '20px' }}>Thêm Sản Phẩm Mới</button>
      </Link>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', margin: '20px 0', padding: '20px', backgroundColor: 'white', borderRadius: '8px' }}>
        <ThanhTimKiem onSearch={handleSearchChange} />
        <BoLoc onFilter={handleFilterChange} />
      </div>

      <p style={{ textAlign: 'center' }}>
        Hiển thị {sanPhamHienThi.length} trên tổng số {sanPhamDaLoc.length} sản phẩm.
      </p>

      <DanhSachSanPham danhSach={sanPhamHienThi} />

      <PhanTrang
        trangHienTai={trangHienTai}
        tongSoTrang={tongSoTrang}
        onPageChange={setTrangHienTai}
      />
    </div>
  );
};

export default TrangChu;