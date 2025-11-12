export type DanhMucSanPham = "Đồ Điện Tử" | "Quần áo" | "Sách" | "Đồ ăn" | "Văn Phòng Phẩm" | "Khác";

export interface SanPham {
  id: string | number;
  ten: string;
  danhMuc: DanhMucSanPham;
  gia: number;
  soLuong: number;
  moTa?: string;
}