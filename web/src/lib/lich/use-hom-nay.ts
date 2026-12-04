"use client";
/* Hook đọc ngày giờ hiện tại ở trình duyệt (giờ Việt Nam) bằng useSyncExternalStore,
   tương thích Next.js 16 cacheComponents (SSR trả null, không đọc Date.now() khi dựng sẵn). */
import { useMemo, useSyncExternalStore } from "react";
import { homNay } from "@/lib/nam-xem";
import { chiSoCanhGio, thongTinNgay, type ThongTinNgay } from "./lich";

const nghe = (cb: () => void) => {
  const id = setInterval(cb, 60000);
  return () => clearInterval(id);
};

function layChuoiNgayGio(): string {
  const t = homNay();
  return `${t.y}-${t.m}-${t.d}-${t.h}-${t.mi}`;
}

export function useHomNay(): {
  sanSang: boolean;
  gioHienTai: number;
  phutTrongNgay: number;
  canhGioHienTai: number;
  ngay: ThongTinNgay;
} {
  const key = useSyncExternalStore(nghe, layChuoiNgayGio, () => null);
  return useMemo(() => {
    if (!key) {
      // Khung giữ chỗ ổn định cho SSR/prerender (sẽ cập nhật ngay khi hydrate ở trình duyệt)
      return {
        sanSang: false,
        gioHienTai: 9,
        phutTrongNgay: 9 * 60,
        canhGioHienTai: chiSoCanhGio(9),
        ngay: thongTinNgay(4, 12, 2026),
      };
    }
    const [y, m, d, h, mi] = key.split("-").map(Number);
    return {
      sanSang: true,
      gioHienTai: h,
      phutTrongNgay: h * 60 + mi,
      canhGioHienTai: chiSoCanhGio(h),
      ngay: thongTinNgay(d, m, y),
    };
  }, [key]);
}
