# Định dạng đặc trưng chuẩn lá số Tử Vi (`dac_trung`)

## Mục đích
Làm cầu nối thống nhất giữa bộ lập lá số TypeScript trên web (`@nhatnguyet/ziwei`, xem `web/src/lib/tuvi/core.ts`) và bộ khớp luật Python tham chiếu (`nghien_cuu/tu_vi/tvdsl.py` và `luan/tu_vi/ghep/`).

## Lược đồ JSON mỗi lá số
```json
{
  "ma": "TV_GIA_01",
  "dau_vao": {
    "lich": "duong",
    "d": "1988-04-12",
    "gio": "09:30",
    "gt": "nam",
    "nam_xem": 2026
  },
  "thong_tin": {
    "cung_menh": 4,
    "cung_menh_chi": "Thìn",
    "cung_than": 8,
    "cung_than_ten": "Quan Lộc",
    "gioi_tinh": "Nam",
    "can_chi_nam": "Mậu Thìn",
    "am_duong_menh": "Dương Nam",
    "ban_menh_nap_am": "Đại Lâm Mộc",
    "ten_cuc": "Thủy Nhị Cục",
    "gio_sinh": "Tỵ",
    "am_lich": { "nam": 1988, "thang": 2, "ngay": 26, "nhuan": false },
    "tu_vi_vi_tri": 2,
    "tu_vi_chi": "Dần"
  },
  "cung": [
    {
      "vi_tri": 0,
      "chi": "Tý",
      "can_chi": "Giáp Tý",
      "ten": "Tài Bạch",
      "la_menh": false,
      "la_than": false,
      "tuan": false,
      "triet": false,
      "sao": [
        { "ten": "Vũ Khúc", "loai": "chinh", "nhom": null, "trang_thai": "Miếu", "tu_hoa": null }
      ]
    }
  ]
}
```

## Quy ước chuẩn hóa
1. `vi_tri`: chỉ số địa chi `0..11` theo thứ tự `Tý(0), Sửu(1), Dần(2), ..., Hợi(11)`.
2. Tên cung `ten` và tên sao `ten`: giữ chuẩn tiếng Việt có dấu của `@nhatnguyet/ziwei` (khi chuyển sang `tvdsl.Chart` qua `chuyen_doi.py`, ánh xạ các biến thể như `Tả Phụ` -> `Tả Phù`, `Thiên Riêu` -> `Thiên Diêu`, `Tràng Sinh`/`Trường Sinh`, `Bác Sỹ`).
3. `trang_thai`: `"Miếu" | "Vượng" | "Đắc" | "Bình" | "Hãm" | null`.
4. `tu_hoa`: `"Hóa Lộc" | "Hóa Quyền" | "Hóa Khoa" | "Hóa Kỵ" | null`.
5. `tu_vi_vi_tri`: dùng để kiểm tra độ phủ đều 12 vị trí sao Tử Vi (ứng với 132 thế sao) trong bộ 50 lá số giả.
