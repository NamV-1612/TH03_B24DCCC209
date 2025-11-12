import React, { createContext, useReducer, useContext, type ReactNode } from 'react'; //
import { type SanPham } from '../types'; //
import { duLieuMau } from '../data/duLieuMau';

interface State {
  danhSachSanPham: SanPham[];
}

type Action =
  | { type: 'THEM_SAN_PHAM'; payload: SanPham }
  | { type: 'CAP_NHAT_SAN_PHAM'; payload: SanPham }
  | { type: 'XOA_SAN_PHAM'; payload: { id: string | number } };

const reducerSanPham = (state: State, action: Action): State => {
  switch (action.type) {
    case 'THEM_SAN_PHAM':
      const sanPhamMoi = { ...action.payload, id: new Date().getTime() };
      return {
        ...state,
        danhSachSanPham: [...state.danhSachSanPham, sanPhamMoi],
      };

    case 'CAP_NHAT_SAN_PHAM':
      return {
        ...state,
        danhSachSanPham: state.danhSachSanPham.map(sp =>
          sp.id === action.payload.id ? action.payload : sp
        ),
      };

    case 'XOA_SAN_PHAM':
      return {
        ...state,
        danhSachSanPham: state.danhSachSanPham.filter(
          sp => sp.id !== action.payload.id
        ),
      };

    default:
      return state;
  }
};

interface NguCanhSanPhamProps {
  state: State;
  dispatch: React.Dispatch<Action>;
}

const NguCanhSanPham = createContext<NguCanhSanPhamProps | undefined>(undefined);

export const SanPhamProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducerSanPham, {
    danhSachSanPham: duLieuMau,
  });

  return (
    <NguCanhSanPham.Provider value={{ state, dispatch }}>
      {children}
    </NguCanhSanPham.Provider>
  );
};

export const useSanPham = () => {
  const context = useContext(NguCanhSanPham);
  if (!context) {
    throw new Error('useSanPham phải được dùng bên trong SanPhamProvider');
  }
  return context;
};