import React, { useState, useEffect } from 'react';
import { type SanPham, type DanhMucSanPham } from '../types';
import { useSanPham } from '../context/NguCanhSanPham';
import { useNavigate } from 'react-router-dom';

interface Props {
  initialData?: SanPham;
}

interface FormErrors {
  ten?: string;
  gia?: string;
  soLuong?: string;
  danhMuc?: string;
}

const danhMucTuyChon: DanhMucSanPham[] = [
  'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'
];

const BieuMauSanPham = ({ initialData }: Props) => {
  const [formData, setFormData] = useState<Omit<SanPham, 'id'>>({
    ten: '',
    danhMuc: 'Điện tử',
    gia: 0,
    soLuong: 0,
    moTa: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const { dispatch } = useSanPham();
  const navigate = useNavigate();

  const isEditMode = initialData !== undefined;

  useEffect(() => {
    if (isEditMode) {
      setFormData({
        ten: initialData.ten,
        danhMuc: initialData.danhMuc,
        gia: initialData.gia,
        soLuong: initialData.soLuong,
        moTa: initialData.moTa || '',
      });
    }
  }, [initialData, isEditMode]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (formData.ten.trim().length < 3) {
      newErrors.ten = 'Tên sản phẩm bắt buộc, tối thiểu 3 ký tự';
    }
    if (formData.gia <= 0) {
      newErrors.gia = 'Giá phải là số dương';
    }
    if (formData.soLuong <= 0 || !Number.isInteger(formData.soLuong)) {
      newErrors.soLuong = 'Số lượng phải là số nguyên dương';
    }
    if (!formData.danhMuc) {
      newErrors.danhMuc = 'Vui lòng chọn danh mục';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const giaTri = (name === 'gia' || name === 'soLuong') ? (value === '' ? '' : parseFloat(value)) : value;
    setFormData(prev => ({ ...prev, [name]: giaTri }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (isEditMode) {
      dispatch({
        type: 'CAP_NHAT_SAN_PHAM',
        payload: { ...initialData, ...formData } as SanPham,
      });
    } else {
      dispatch({
        type: 'THEM_SAN_PHAM',
        payload: formData as SanPham,
      });
    }
    navigate('/');
  };

  const formStyle: React.CSSProperties = { 
    padding: '20px', 
    maxWidth: '600px', 
    margin: '20px auto', 
    backgroundColor: 'white',
    borderRadius: '8px'
  };
  const divStyle: React.CSSProperties = { marginBottom: '15px' };
  const inputStyle: React.CSSProperties = { width: '100%', boxSizing: 'border-box' };
  const labelStyle: React.CSSProperties = { display: 'block', marginBottom: '5px', fontWeight: 'bold' };
  const errorStyle: React.CSSProperties = { color: 'red', fontSize: '0.9em', marginTop: '5px' };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <div style={divStyle}>
        <label style={labelStyle}>Tên sản phẩm:</label>
        <input
          type="text"
          name="ten"
          value={formData.ten}
          onChange={handleChange}
          style={inputStyle}
        />
        {errors.ten && <p style={errorStyle}>{errors.ten}</p>}
      </div>
      <div style={divStyle}>
        <label style={labelStyle}>Giá:</label>
        <input
          type="number"
          name="gia"
          value={formData.gia}
          onChange={handleChange}
          style={inputStyle}
        />
        {errors.gia && <p style={errorStyle}>{errors.gia}</p>}
      </div>
      <div style={divStyle}>
        <label style={labelStyle}>Số lượng:</label>
        <input
          type="number"
          name="soLuong"
          value={formData.soLuong}
          onChange={handleChange}
          style={inputStyle}
        />
        {errors.soLuong && <p style={errorStyle}>{errors.soLuong}</p>}
      </div>
      <div style={divStyle}>
        <label style={labelStyle}>Danh mục:</label>
        <select
          name="danhMuc"
          value={formData.danhMuc}
          onChange={handleChange}
          style={inputStyle}
        >
          {danhMucTuyChon.map(dm => (
            <option key={dm} value={dm}>{dm}</option>
          ))}
        </select>
        {errors.danhMuc && <p style={errorStyle}>{errors.danhMuc}</p>}
      </div>
      <div style={divStyle}>
        <label style={labelStyle}>Mô tả:</label>
        <textarea
          name="moTa"
          value={formData.moTa}
          onChange={handleChange}
          style={{...inputStyle, minHeight: '80px'}}
        />
      </div>
      <button type="submit" style={{width: '100%'}}>
        {isEditMode ? 'Cập nhật' : 'Thêm mới'}
      </button>
    </form>
  );
};

export default BieuMauSanPham;