/* Bộ 12 Con Giáp cổ đại Á Đông & chữ Tiểu Triện (Seal Script, Thuyết Văn Giải Tự) dạng vector thuần.
   - Dùng cho Vòng xoay Thiên Bàn ở Trang chủ và mặt trước 12 thẻ Con Giáp 3D (đúng lịch Việt Nam: Mão = Mèo).
   - Nét khắc đồng nhất kiểu phù điêu / mộc bản Á Đông (strokeWidth mảnh đều, đầu bo tròn, hoa văn vân xoắn). */

export interface MucConGiap {
  readonly chi: string;
  readonly ten: string;
  readonly han: string;
  readonly gio: string;
  readonly phuong: string;
  readonly hanh: string;
  readonly namChinh: number;
  readonly namMau: string;
  readonly moTa: string;
}

export const THAP_NHI_GIAP: readonly MucConGiap[] = [
  {
    chi: "Tý",
    ten: "Chuột",
    han: "子",
    gio: "23:00–00:59",
    phuong: "Chính Bắc",
    hanh: "Thủy",
    namChinh: 1996,
    namMau: "1984 · 1996 · 2008",
    moTa: "Khởi thủy vòng thập nhị chi, ứng canh giờ đầu ngày và phương Chính Bắc.",
  },
  {
    chi: "Sửu",
    ten: "Trâu",
    han: "丑",
    gio: "01:00–02:59",
    phuong: "Đông Bắc",
    hanh: "Thổ",
    namChinh: 1997,
    namMau: "1985 · 1997 · 2009",
    moTa: "Tượng trưng bền bỉ canh nông, chuyển giao đêm thâu sang rạng sáng.",
  },
  {
    chi: "Dần",
    ten: "Hổ",
    han: "寅",
    gio: "03:00–04:59",
    phuong: "Đông Bắc",
    hanh: "Mộc",
    namChinh: 1986,
    namMau: "1986 · 1998 · 2010",
    moTa: "Khí đầu xuân và tiết Lập Xuân, tượng trưng uy lực và tiên phong.",
  },
  {
    chi: "Mão",
    ten: "Mèo",
    han: "卯",
    gio: "05:00–06:59",
    phuong: "Chính Đông",
    hanh: "Mộc",
    namChinh: 1987,
    namMau: "1987 · 1999 · 2011",
    moTa: "Giờ mặt trời mọc Chính Đông, biểu trưng tinh anh, khéo léo và hòa nhã.",
  },
  {
    chi: "Thìn",
    ten: "Rồng",
    han: "辰",
    gio: "07:00–08:59",
    phuong: "Đông Nam",
    hanh: "Thổ",
    namChinh: 1988,
    namMau: "1988 · 2000 · 2012",
    moTa: "Kho thủy khố cuối xuân, hội tụ mây mưa và chí hướng lớn lao.",
  },
  {
    chi: "Tỵ",
    ten: "Rắn",
    han: "巳",
    gio: "09:00–10:59",
    phuong: "Đông Nam",
    hanh: "Hỏa",
    namChinh: 1989,
    namMau: "1989 · 2001 · 2013",
    moTa: "Dương khí vượng dần đầu hạ, sâu sắc, kín kẽ và giàu trực giác.",
  },
  {
    chi: "Ngọ",
    ten: "Ngựa",
    han: "午",
    gio: "11:00–12:59",
    phuong: "Chính Nam",
    hanh: "Hỏa",
    namChinh: 1990,
    namMau: "1978 · 1990 · 2002",
    moTa: "Chính giữa ban ngày tại Chính Nam, nhiệt huyết, phóng khoáng và nhanh nhạy.",
  },
  {
    chi: "Mùi",
    ten: "Dê",
    han: "未",
    gio: "13:00–14:59",
    phuong: "Tây Nam",
    hanh: "Thổ",
    namChinh: 1991,
    namMau: "1979 · 1991 · 2003",
    moTa: "Mộc khố giữa hạ chuyển thu, ôn hòa, điềm đạm và nặng tình nghĩa.",
  },
  {
    chi: "Thân",
    ten: "Khỉ",
    han: "申",
    gio: "15:00–16:59",
    phuong: "Tây Nam",
    hanh: "Kim",
    namChinh: 1992,
    namMau: "1980 · 1992 · 2004",
    moTa: "Đầu thu khí Kim sáng rõ, lanh lợi, ứng biến và ham học hỏi.",
  },
  {
    chi: "Dậu",
    ten: "Gà",
    han: "酉",
    gio: "17:00–18:59",
    phuong: "Chính Tây",
    hanh: "Kim",
    namChinh: 1993,
    namMau: "1981 · 1993 · 2005",
    moTa: "Hoàng hôn Chính Tây, trọng chữ tín, chỉn chu và rõ ràng chuẩn mực.",
  },
  {
    chi: "Tuất",
    ten: "Chó",
    han: "戌",
    gio: "19:00–20:59",
    phuong: "Tây Bắc",
    hanh: "Thổ",
    namChinh: 1994,
    namMau: "1982 · 1994 · 2006",
    moTa: "Hỏa khố canh đầu đêm, trung hậu, thẳng thắn và giữ gìn bổn phận.",
  },
  {
    chi: "Hợi",
    ten: "Lợn",
    han: "亥",
    gio: "21:00–22:59",
    phuong: "Tây Bắc",
    hanh: "Thủy",
    namChinh: 1995,
    namMau: "1983 · 1995 · 2007",
    moTa: "Khép lại vòng Địa Chi cuối ngày, khoan hòa, phúc hậu và bao dung.",
  },
];

/** Chữ Tiểu Triện 12 Địa Chi (子–亥), chuẩn tỷ lệ ấn triện 28×36. */
export function ChuTrienDiaChi({ idx, className }: { idx: number; className?: string }) {
  const i = ((idx % 12) + 12) % 12;
  return (
    <svg viewBox="0 0 28 36" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {i === 0 && ( // 子
        <>
          <circle cx="14" cy="7.5" r="3" />
          <path d="M7.5 11.5 C10 15 18 15 20.5 11.5" />
          <path d="M14 14 L14 29.5 C14 31.8 11 32.5 9 31" />
          <path d="M5.5 20 C11 18.5 17 18.5 22.5 20" />
        </>
      )}
      {i === 1 && ( // 丑
        <>
          <path d="M7 9 C7 19 9 23 14 23 C19 23 21 19 21 9" />
          <path d="M14 6 L14 30" />
          <path d="M9 15.5 L19 15.5" />
          <path d="M5.5 30 L22.5 30" />
        </>
      )}
      {i === 2 && ( // 寅
        <>
          <path d="M6 12 C6 7 22 7 22 12" />
          <path d="M14 4 L14 8" />
          <path d="M10 13.5 L18 13.5" />
          <rect x="8.5" y="16.5" width="11" height="7.5" rx="3" />
          <path d="M14 13.5 L14 27.5" />
          <path d="M10.5 27.5 L7.5 32 M17.5 27.5 L20.5 32" />
        </>
      )}
      {i === 3 && ( // 卯
        <>
          <path d="M11.5 7.5 C6 7.5 6 17.5 11.5 17.5 L11.5 30.5" />
          <path d="M16.5 7.5 C22 7.5 22 17.5 16.5 17.5 L16.5 30.5" />
          <path d="M11.5 7.5 L11.5 17.5 M16.5 7.5 L16.5 17.5" />
          <path d="M9 5.5 L19 5.5" />
        </>
      )}
      {i === 4 && ( // 辰
        <>
          <path d="M7 7.5 L21.5 7.5" />
          <path d="M8.5 7.5 C7.5 19 7 26 5 31" />
          <path d="M11 13 L20.5 13" />
          <path d="M10.5 18.5 L22 18.5" />
          <path d="M12.5 18.5 L12.5 30.5 L16 27.5" />
          <path d="M16.5 22 C18 27 20.5 29.5 23 31" />
        </>
      )}
      {i === 5 && ( // 巳
        <>
          <path d="M10 10 C10 5.5 20 5.5 20 11 C20 15.5 15 17 11 17" />
          <path d="M10 10 L10 25 C10 30 21 31 22 25 L22 21.5" />
          <path d="M10 17 L16 17" />
        </>
      )}
      {i === 6 && ( // 午
        <>
          <path d="M14 5.5 L14 31" />
          <path d="M9 6.5 C9 11.5 11.5 13.5 14 13.5 C16.5 13.5 19 11.5 19 6.5" />
          <path d="M5.5 19 L22.5 19" />
        </>
      )}
      {i === 7 && ( // 未
        <>
          <path d="M14 5.5 L14 31" />
          <path d="M7.5 11 C10.5 13.5 17.5 13.5 20.5 11" />
          <path d="M5.5 19 L22.5 19" />
          <path d="M14 19 C11.5 24 8.5 27.5 6 30" />
          <path d="M14 19 C16.5 24 19.5 27.5 22 30" />
        </>
      )}
      {i === 8 && ( // 申
        <>
          <path d="M14 4.5 L14 31.5" />
          <path d="M8.5 11 C8.5 22 19.5 22 19.5 11" />
          <rect x="7" y="12.5" width="14" height="11" rx="5.5" />
        </>
      )}
      {i === 9 && ( // 酉
        <>
          <path d="M7 7 L21 7" />
          <path d="M11.5 7 L11.5 12 C11.5 16 9.5 18 8.5 19" />
          <path d="M16.5 7 L16.5 12 C16.5 16 18.5 18 19.5 19" />
          <path d="M8 12 L20 12 L21 27 C21 30.5 7 30.5 7 27 Z" />
          <path d="M9.5 24 L18.5 24" />
        </>
      )}
      {i === 10 && ( // 戌
        <>
          <path d="M6.5 10.5 L21.5 10.5" />
          <path d="M8.5 10.5 C8.5 20 7.5 26 5.5 30.5" />
          <path d="M15.5 6 C16 18 18.5 26.5 22.5 30" />
          <path d="M10.5 19 L17 19" />
          <path d="M19.5 18 C17 24.5 13.5 28 10 30.5" />
        </>
      )}
      {i === 11 && ( // 亥
        <>
          <path d="M14 4.5 L14 8" />
          <path d="M6 9 L22 9" />
          <path d="M13.5 9 L9 17 L18 17" />
          <path d="M17.5 12.5 C16.5 20 11.5 25 6.5 29.5" />
          <path d="M19 19 C17 24.5 12.5 28.5 9 31.5" />
          <path d="M15.5 25.5 L21.5 31" />
        </>
      )}
    </svg>
  );
}

/** Chữ Tiểu Triện 10 Thiên Can (甲–癸), dùng cho vòng ngoài xoay Thiên Bàn. */
export function ChuTrienThienCan({ idx, className }: { idx: number; className?: string }) {
  const i = ((idx % 10) + 10) % 10;
  return (
    <svg viewBox="0 0 24 30" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {i === 0 && ( // 甲
        <>
          <path d="M5 7 C5 17 19 17 19 7" />
          <path d="M5 7 L19 7" />
          <path d="M12 4.5 L12 26.5" />
        </>
      )}
      {i === 1 && ( // 乙
        <path d="M6.5 7 C11 5 17 6 16.5 11.5 C16 17 7.5 17 8 22 C8.5 26 16.5 26 18.5 22" />
      )}
      {i === 2 && ( // 丙
        <>
          <path d="M5 7 L19 7" />
          <path d="M6.5 13 L17.5 13 L17.5 25 M6.5 13 L6.5 25" />
          <path d="M12 7 L12 18 M12 18 L9 24 M12 18 L15 24" />
        </>
      )}
      {i === 3 && ( // 丁
        <>
          <path d="M5.5 7 C9.5 6 14.5 6 18.5 7" />
          <path d="M12 6.5 L12 24.5 C12 26 10 26.5 8.5 25" />
        </>
      )}
      {i === 4 && ( // 戊
        <>
          <path d="M5.5 9.5 L18.5 9.5" />
          <path d="M7.5 9.5 C7.5 17 6.5 22 5 26" />
          <path d="M14 5 C14.5 15 16.5 22.5 19.5 25.5" />
          <path d="M17 16 C15 21 12 24 9 26" />
        </>
      )}
      {i === 5 && ( // 己
        <path d="M6.5 7 L17.5 7 L17.5 14.5 L6.5 14.5 L6.5 23.5 C6.5 26 18.5 26 18.5 22" />
      )}
      {i === 6 && ( // 庚
        <>
          <path d="M7 6.5 L17 6.5" />
          <path d="M6.5 12 C6.5 18 17.5 18 17.5 12" />
          <path d="M12 6.5 L12 25.5" />
          <path d="M6 21 L18 21" />
        </>
      )}
      {i === 7 && ( // 辛
        <>
          <path d="M12 4.5 L12 26" />
          <path d="M7 9.5 L17 9.5" />
          <path d="M9.5 9.5 L10.5 15 M14.5 9.5 L13.5 15" />
          <path d="M5.5 15.5 L18.5 15.5" />
          <path d="M7.5 20.5 L16.5 20.5" />
        </>
      )}
      {i === 8 && ( // 壬
        <>
          <path d="M7 7 C10 6 14 6 17 7" />
          <path d="M5 15 L19 15" />
          <path d="M7 24 L17 24" />
          <path d="M12 6.5 L12 24" />
        </>
      )}
      {i === 9 && ( // 癸
        <>
          <path d="M6 8.5 L11 13.5 M18 8.5 L13 13.5" />
          <path d="M5.5 18 L18.5 18" />
          <path d="M12 13.5 L12 26" />
          <path d="M12 18 L7.5 25 M12 18 L16.5 25" />
        </>
      )}
    </svg>
  );
}

/** 12 Linh thú phong cách khắc mộc bản / ngọc bội Á Đông cổ đại (0=Tý .. 11=Hợi). */
export function LinhThuCoDai({ idx, className }: { idx: number; className?: string }) {
  const i = ((idx % 12) + 12) % 12;
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {i === 0 && ( // Tý · Chuột cổ đại đuôi xoắn
        <>
          <path d="M9 28 C12 21 20 18 28 20 C34 21.5 37 26 36 31 C34 35 28 36 18 35 C12 34.5 9 32 9 28 Z" />
          <circle cx="16.5" cy="18.5" r="4" />
          <circle cx="22.5" cy="17.5" r="3.5" />
          <path d="M9 28 L5.5 29.5" />
          <path d="M35.5 31.5 C41 31 43 24 39.5 18 C36.5 13 31 14 31 18" />
          <path d="M22 27.5 C24.5 25.5 28 26.5 28 29 C28 31 25 31.5 24 29.5" />
          <circle cx="13.5" cy="26" r="1.2" fill="currentColor" stroke="none" />
        </>
      )}
      {i === 1 && ( // Sửu · Trâu sừng trăng khuyết
        <>
          <path d="M9 13 C9 20 14 23 19 23 L29 23 C34 23 39 20 39 13" />
          <path d="M16.5 23 L14.5 31.5 C14.5 35.5 19 38.5 24 38.5 C29 38.5 33.5 35.5 33.5 31.5 L31.5 23" />
          <path d="M14.5 22 L10 24.5 M33.5 22 L38 24.5" />
          <path d="M19.5 34.5 C22 33 26 33 28.5 34.5" />
          <circle cx="24" cy="39.5" r="2.2" />
          <circle cx="19.5" cy="28" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="28.5" cy="28" r="1.2" fill="currentColor" stroke="none" />
        </>
      )}
      {i === 2 && ( // Dần · Hổ uy dũng khắc vằn
        <>
          <path d="M12 20 L14 12 L19.5 16.5 L28.5 16.5 L34 12 L36 20" />
          <path d="M12 20 C9.5 24 11 32 16 35.5 C20 38 28 38 32 35.5 C37 32 38.5 24 36 20" />
          <path d="M24 17.5 L24 23 M20.5 20.5 L27.5 20.5" />
          <path d="M16 29.5 C19.5 32.5 28.5 32.5 32 29.5" />
          <path d="M14 25.5 L17.5 26 M30.5 26 L34 25.5" />
          <circle cx="18.5" cy="24" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="29.5" cy="24" r="1.3" fill="currentColor" stroke="none" />
        </>
      )}
      {i === 3 && ( // Mão · Mèo ngọc thanh nhã (chuẩn Việt Nam)
        <>
          <path d="M15 20 L15.5 11 L21 15.5 L27 15.5 L32.5 11 L33 20" />
          <path d="M15 20 C14.5 25.5 18 28.5 24 28.5 C30 28.5 33.5 25.5 33 20" />
          <path d="M19 28.5 C17 33 17.5 38 22 39.5 L27 39.5 C31.5 38 32 33 29 28.5" />
          <path d="M31.5 37.5 C38 37 40 29 36.5 25" />
          <path d="M10.5 23 L14.5 23.5 M11 26 L15 25.5 M37.5 23 L33.5 23.5 M37 26 L33 25.5" />
          <circle cx="20.5" cy="22" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="27.5" cy="22" r="1.2" fill="currentColor" stroke="none" />
        </>
      )}
      {i === 4 && ( // Thìn · Rồng thời Lý uốn lượn
        <>
          <path d="M10 19 C13 15 18 15 21 18.5 C23 21 19 24.5 16 23.5" />
          <path d="M14 15.5 L12 10 M17.5 15 L19 9.5" />
          <path d="M18 22 C23 23 23 32 28.5 32.5 C34 33 34 23 39 23.5" />
          <path d="M23 36 C27.5 38 34 36 37 31" />
          <path d="M11 28 C14 27 16 29.5 14 31.5" />
          <circle cx="15" cy="18.5" r="1.2" fill="currentColor" stroke="none" />
        </>
      )}
      {i === 5 && ( // Tỵ · Linh xà cuộn vòng ngọc bội
        <>
          <path d="M24 10 C19 10 17.5 14.5 21.5 17 C27 20.5 33 23 33 29 C33 34.5 27.5 38 21.5 37.5 C15 37 12.5 31 16 26.5 C19.5 22 28 21 31 16.5 C33.5 12.5 29.5 10 24 10 Z" />
          <path d="M24 10 L24 6.5 M24 6.5 L22 5 M24 6.5 L26 5" />
          <circle cx="22.5" cy="12.5" r="1.1" fill="currentColor" stroke="none" />
        </>
      )}
      {i === 6 && ( // Ngọ · Thiên mã tung vó
        <>
          <path d="M27 10.5 L31 15 L36.5 18.5 L34.5 22 L29 20.5 C26.5 24 27.5 28 31 32 L30 39" />
          <path d="M27 10.5 C22 11 17 15 16 21 C15 26.5 18 30 22 30.5 L18 39" />
          <path d="M23 13 C20.5 15.5 19.5 18 20.5 21" />
          <path d="M16 22 C11.5 21 9.5 26 11.5 31.5" />
          <path d="M23.5 25 C25 23.5 27.5 24 27.5 26" />
          <circle cx="31.5" cy="16.8" r="1.1" fill="currentColor" stroke="none" />
        </>
      )}
      {i === 7 && ( // Mùi · Dê sừng xoắn cổ đại
        <>
          <path d="M19 19 C13 18.5 10.5 13.5 14 10 C17 7.5 20.5 10.5 19 13.5" />
          <path d="M29 19 C35 18.5 37.5 13.5 34 10 C31 7.5 27.5 10.5 29 13.5" />
          <path d="M18.5 18.5 L17 29.5 C17 33.5 20.5 37 24 37 C27.5 37 31 33.5 31 29.5 L29.5 18.5 Z" />
          <path d="M24 37 L24 41.5 M22 40 L26 40" />
          <circle cx="21" cy="24.5" r="1.15" fill="currentColor" stroke="none" />
          <circle cx="27" cy="24.5" r="1.15" fill="currentColor" stroke="none" />
        </>
      )}
      {i === 8 && ( // Thân · Hầu vương vân xoắn
        <>
          <circle cx="24" cy="17.5" r="6" />
          <path d="M16.5 16 C14.5 16 14.5 19.5 16.5 19.5 M31.5 16 C33.5 16 33.5 19.5 31.5 19.5" />
          <path d="M19.5 23 C16.5 26 16.5 33 21 35.5 L27 35.5 C31.5 33 31.5 26 28.5 23" />
          <path d="M30 33 C36.5 33 39.5 25.5 36.5 21 C34 17.5 30 20 32 23" />
          <path d="M21 19.5 C23 21 25 21 27 19.5" />
          <circle cx="22" cy="16.5" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="26" cy="16.5" r="1.1" fill="currentColor" stroke="none" />
        </>
      )}
      {i === 9 && ( // Dậu · Hùng kê mào lửa
        <>
          <path d="M22 14 C21 10 23.5 8 25.5 11 C27 8.5 30 9.5 29.5 13" />
          <path d="M21.5 15 C18.5 16 18 19.5 20.5 21.5 L16 25 C14.5 30 18.5 35.5 25 35.5 C31 35.5 34.5 30 33 23.5" />
          <path d="M32 22 C36.5 18 39.5 21 37.5 26 C39 29 36.5 33 32 32.5" />
          <path d="M20 18.5 L15.5 19 L19 21" />
          <path d="M22.5 35.5 L22.5 40 M27.5 35.5 L27.5 40" />
          <circle cx="24" cy="17.5" r="1.1" fill="currentColor" stroke="none" />
        </>
      )}
      {i === 10 && ( // Tuất · Linh khuyển trung hậu
        <>
          <path d="M17 17 L14.5 11.5 L21 14 L27 14 L33.5 11.5 L31 17" />
          <path d="M17 17 C16.5 22 19.5 25.5 24 25.5 C28.5 25.5 31.5 22 31 17" />
          <path d="M19 25.5 L17.5 37.5 L21.5 37.5 L21.5 31.5 L26.5 31.5 L26.5 37.5 L30.5 37.5 L29 25.5" />
          <path d="M30 33 C36 32.5 38.5 26 35.5 22" />
          <circle cx="21" cy="18.5" r="1.15" fill="currentColor" stroke="none" />
          <circle cx="27" cy="18.5" r="1.15" fill="currentColor" stroke="none" />
          <circle cx="24" cy="22" r="1.4" fill="currentColor" stroke="none" />
        </>
      )}
      {i === 11 && ( // Hợi · Hợi phúc hậu vân xoắn
        <>
          <path d="M11 26 C11 19 17.5 15.5 26 16 C33.5 16.5 37.5 21 37.5 27 C37.5 32.5 33 35.5 28 35.5 L16 35.5 C12 35.5 10.5 31.5 11 26 Z" />
          <path d="M15.5 18 L18.5 12 L22 16.5" />
          <ellipse cx="9.5" cy="27.5" rx="2.5" ry="3.5" />
          <path d="M24 24.5 C26.5 23 29.5 24.5 29.5 27 C29.5 29.5 26.5 30 25.5 28" />
          <path d="M37.5 25 C40.5 23.5 41 26.5 39 27.5" />
          <path d="M18 35.5 L18 39 M29 35.5 L29 39" />
          <circle cx="15" cy="23.5" r="1.2" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}
