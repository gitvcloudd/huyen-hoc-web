# Định dạng đặc trưng chuẩn lá số Bát Tự (`dac_trung`)

## Mục đích
Làm cầu nối tất định, phẳng và thống nhất giữa đầu ra bộ tính R12.4 (`phieu.json`, `phieu_may.json` theo hợp đồng `1.0` ở `engine/bat_tu/HOP_DONG_PHIEU.md`) với bộ luận nền không cần AI (`luan/bat_tu/ghep/` bằng Python và `web/src/lib/luan/bat-tu/` bằng TypeScript).

**Bất biến quan trọng:**
1. Tuyệt đối **không suy diễn hay chốt Dụng thần, Hỉ thần, Kỵ thần**, không luận tốt xấu hên xui đại vận/lưu niên.
2. Loại bỏ hoàn toàn **5 thẻ kiểm chứng ngoài mẫu không ủng hộ** (`TY-01`, `TY-02`, `TY-03`, `TY-04`, `TY-09`) khỏi tập thẻ đầu vào `the_tinh_cach_may` của luận chính.
3. Thuần dữ kiện máy tính được từ `(phieu, phieu_may)`, băm SHA-256 lá số để chọn biến thể câu tất định ở tầng ghép văn.

---

## Lược đồ JSON mỗi lá số

```json
{
  "ma": "BT_GIA_01",
  "bam_id": "a1b2c3d4e5f6...",
  "hop_dong": "1.0",
  "gioi_tinh": "nam",
  "nam_xem": 2026,
  "nhat_chu": {
    "can": "Giáp",
    "hanh": "Mộc",
    "am_duong": "dương"
  },
  "nguyet_lenh": {
    "chi": "Tý",
    "mua": "giữa đông",
    "ban_khi": "Quý",
    "hanh_ban_khi": "Thủy"
  },
  "ma_nhom_loi": "BT.LOI.GIAP.TY",
  "o_dieu_hau": "DH-011",
  "tu_tru": [
    {
      "vi_tri": "nam",
      "ten": "Năm",
      "can_chi": "Ất Mão",
      "can": "Ất",
      "chi": "Mão",
      "hanh_can": "Mộc",
      "hanh_chi": "Mộc",
      "thap_than_can": "Kiếp Tài",
      "tang_can": [{ "can": "Ất", "thap_than": "Kiếp Tài", "vi_tri": "bản khí" }]
    }
  ],
  "ngu_hanh": {
    "luc": { "Mộc": 0.35, "Hỏa": 0.08, "Thổ": 0.12, "Kim": 0.15, "Thủy": 0.3 },
    "hanh_troi": "Mộc",
    "hanh_yeu_khuyet": ["Hỏa"],
    "nhan_than_may": "thân cường",
    "nac_than": 3,
    "nhan_nac_than": "cường",
    "f14": 2,
    "the_tinh_cach_may": ["TT-09", "TT-11"]
  },
  "thap_than_lo": {
    "nam": "Kiếp Tài",
    "thang": "Chính Ấn",
    "gio": "Thực Thần"
  },
  "thong_can": [
    { "can": "Giáp trụ Ngày", "so_goc": 2 }
  ],
  "quan_he_nguyen_cuc": [
    { "giua": "Năm - Tháng", "chi_tiet": ["Mão phá Tý"] }
  ],
  "to_hop_ba_chu": [],
  "luc_than": {
    "sao_phoi_ngau": ["Tài"],
    "cung_phoi_ngau": "Mão",
    "cung_thap_than": "Kiếp Tài",
    "sao_vi_tri": [["năm", "chi", "Hợi/Giáp"]],
    "goi_y_ma": ["HN-05", "TY-06"]
  },
  "cach_may_ung_vien": {
    "cach": "Chính Ấn",
    "chu": "Quý",
    "cach_lay": "bản khí"
  },
  "ds_dai_van": [
    {
      "thu_tu": 1,
      "can_chi": "Tân Mùi",
      "tuoi": "1-11",
      "tu": "01/1996",
      "den": "01/2006",
      "thap_than_can": "Kiếp Tài",
      "tang_can_chi": ["Kỷ (Chính Ấn)"],
      "quan_he_voi_nguyen_cuc": []
    }
  ],
  "ds_luu_nien": [
    {
      "nam": 2026,
      "can_chi": "Bính Ngọ",
      "tuoi_duong_lich": 32,
      "tuoi_mu": 33,
      "thap_than_can": "Thực Thần",
      "tang_can_chi": ["Đinh (Thương Quan)"],
      "giao_van_trong_nam": [],
      "theo_dai_van": [],
      "ghi_chu": [],
      "luu_nguyet": []
    }
  ],
  "du_kien_khoa": {
    "gio_dia_phuong": "12/08/1994 07:20",
    "mui_gio": "UTC+7",
    "quy_uoc_doi_ngay": "00:00",
    "am_lich_chuoi": "06/07/1994 (Giáp Tuất)",
    "tiet_truoc": "Lập Thu",
    "luc_tiet_truoc": "08/08/1994 01:04",
    "tiet_sau": "Bạch Lộ",
    "luc_tiet_sau": "08/09/1994 03:55",
    "canh_gio": "giờ Thìn",
    "khoi_van_chieu": "nghịch",
    "khoi_van_quy_doi": "1 năm 5 tháng 1 ngày",
    "ngay_khoi_van": "13/01/1996"
  }
}
```

## Quy ước chuẩn hóa giữa Python & TypeScript
1. `ma_nhom_loi`: dạng `BT.LOI.<CAN_KHONG_DAU_HOA>.<CHI_KHONG_DAU_HOA>` (ví dụ `Giáp` + `Tý` → `BT.LOI.GIAP.TY`, riêng `Tỵ` dùng `TI`), khớp 1-1 với `id` trong `luan/bat_tu/loi/nhat_chu_nguyet_lenh.yaml`.
2. `nac_than` (`0..4`): ánh xạ từ `cach_may.than` theo đúng hàm `nacThan()` trong `web/src/lib/bat-tu/phieu.ts` (`["cực nhược", "nhược", "trung hòa", "cường", "cực cường"]`).
3. `hanh_troi`: hành có tỉ lệ `luc_ngu_hanh` cao nhất (nếu bằng nhau lấy theo thứ tự cố định `Mộc, Hỏa, Thổ, Kim, Thủy`); `hanh_yeu_khuyet`: danh sách các hành có tỉ lệ `< 0.10`, sắp xếp tăng dần theo tỉ lệ.
4. `ngu_hanh.luc`: chuẩn hóa `Math.round(val * 10000) / 10000` (trị `0.0` đưa về `0` để Python và TypeScript ra cùng chuỗi JSON).
5. `luc_than.goi_y_ma`: chỉ giữ tập mã cấu trúc an toàn `{"HN-01", "HN-05", "HN-07", "HN-08", "HN-09", "TY-05", "TY-06", "TY-08"}`, loại bỏ hoàn toàn 5 thẻ không ủng hộ (`TY-01..04, TY-09`) và các thẻ đòi hỏi chốt Dụng/Hỉ/Kỵ.
6. `bam_id`: 16 ký tự hex đầu của SHA-256 chuỗi `"<can_chi_4_tru>|<gioi_tinh>"`, dùng chung cho Python và TypeScript để chọn biến thể câu đồng nhất.
7. `ds_dai_van`, `ds_luu_nien`, `du_kien_khoa`: chép thẳng các trường lịch pháp, vận trình đã tính sẵn từ `phieu.json` (tuyệt đối không lưu tên hay nơi sinh cá nhân).
