import React from 'react';

interface Props {
  trangHienTai: number;
  tongSoTrang: number;
  onPageChange: (trang: number) => void;
}

const PhanTrang = ({ trangHienTai, tongSoTrang, onPageChange }: Props) => {
  const cacSoTrang = Array.from({ length: tongSoTrang }, (_, i) => i + 1);

  return (
    <div style={{ marginTop: '20px', display: 'flex', gap: '5px' }}>
      <button
        onClick={() => onPageChange(trangHienTai - 1)}
        disabled={trangHienTai === 1}
      >
        Previous
      </button>

      {cacSoTrang.map(trang => (
        <button
          key={trang}
          onClick={() => onPageChange(trang)}
          style={{
            fontWeight: trang === trangHienTai ? 'bold' : 'normal',
            border: trang === trangHienTai ? '2px solid blue' : '1px solid #ccc'
          }}
        >
          {trang}
        </button>
      ))}

      <button
        onClick={() => onPageChange(trangHienTai + 1)}
        disabled={trangHienTai === tongSoTrang}
      >
        Next
      </button>
    </div>
  );
};

export default PhanTrang;