import React, { useState } from 'react';

interface Props {
  onSearch: (tuKhoa: string) => void;
}

const ThanhTimKiem = ({ onSearch }: Props) => {
  const [tuKhoa, setTuKhoa] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const giaTri = e.target.value;
    setTuKhoa(giaTri);
    onSearch(giaTri);
  };

  return (
    <input
      type="text"
      placeholder="Tìm kiếm sản phẩm"
      value={tuKhoa}
      onChange={handleChange}
      className="w-full md:w-auto flex-grow px-4 py-2 border border-gray-150 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
    />
  );
};

export default ThanhTimKiem;