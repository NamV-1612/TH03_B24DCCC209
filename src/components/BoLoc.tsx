import React, { useState } from 'react';
import { type DanhMucSanPham } from '../types';

interface Props {
  onFilter: (danhMuc: DanhMucSanPham | 'all', giaMin: number, giaMax: number) => void;
}

const danhMucTuyChon: (DanhMucSanPham | 'all')[] = [
  'all', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'
];

interface FilterState {
  danhMuc: DanhMucSanPham | 'all';
  giaMin: string;
  giaMax: string;
}

const BoLoc = ({ onFilter }: Props) => {
  const [filters, setFilters] = useState<FilterState>({
    danhMuc: 'all',
    giaMin: '',
    giaMax: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    const newFilters = {
      ...filters,
      [name]: value,
    };
    setFilters(newFilters);

    const giaMinNum = newFilters.giaMin === '' ? 0 : parseFloat(newFilters.giaMin);
    const giaMaxNum = newFilters.giaMax === '' ? Infinity : parseFloat(newFilters.giaMax);

    onFilter(newFilters.danhMuc, giaMinNum, giaMaxNum);
  };

  return (
    <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
      <div>
        <label>Danh mục: </label>
        <select
          name="danhMuc"
          value={filters.danhMuc}
          onChange={handleInputChange}
        >
          {danhMucTuyChon.map(dm => (
            <option key={dm} value={dm}>{dm === 'all' ? 'Tất cả' : dm}</option>
          ))}
        </select>
      </div>
      <div>
        <label>Giá từ: </label>
        <input
          type="number"
          name="giaMin"
          placeholder="Min"
          value={filters.giaMin}
          onChange={handleInputChange}
          style={{ width: '100px' }}
        />
      </div>
      <div>
        <label>Đến: </label>
        <input
          type="number"
          name="giaMax"
          placeholder="Max"
          value={filters.giaMax}
          onChange={handleInputChange}
          style={{ width: '100px' }}
        />
      </div>
    </div>
  );
};

export default BoLoc;