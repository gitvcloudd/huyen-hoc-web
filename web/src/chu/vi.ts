/* Chữ giao diện tiếng Việt của website, gom một chỗ (03_QUY_TAC_THIET_KE_WEB.md mục 4, YEU_CAU_VIEC2B.md mục 3).
   Soát chữ là soát tệp này, theo 05_CHUAN_TIENG_VIET_VA_AUDIT.md. Không chứa bài luận mẫu và dữ liệu luận.
   Tên trang chỉ nằm ở TEN_TRANG: đổi tên về sau thì sửa một dòng. */

export const TEN_TRANG = "Vấn Thiên Các";
/** Mô tả chung (thẻ meta, Open Graph, manifest): không có dữ liệu người. */
export const MO_TA_TRANG = "Lập lá số Tử Vi, Bát tự và đọc luận giải theo sách. Trang cá nhân, dùng cho bạn bè.";

/** Trang không tìm thấy, trang lỗi (YEU_CAU_HAU_TRUONG.md A4). */
export const LOI_TRANG = {
  khongCo: { tieuDe: "Không có trang này", cau: "Đường dẫn có thể gõ sai, hoặc trang đã đổi chỗ." },
  loi: { tieuDe: "Trang gặp lỗi", cau: "Có lỗi khi dựng trang này. Danh sách lá số đã lập trong trình duyệt không bị ảnh hưởng." },
  thuLai: "Thử lại",
  lapLaSo: "Lập lá số",
  trangChu: "Trang chủ",
};

/** "Lá số đã lập" (YEU_CAU_HAU_TRUONG.md A5). */
export const DA_LAP = {
  tieuDe: "Lá số đã lập",
  luuO: "Lưu trong trình duyệt này",
  trong: "Chưa có lá số nào. Lá số bạn lập sẽ hiện ở đây.",
  khongGio: "chưa rõ giờ",
  mo: "Mở",
  xoa: "Xóa",
  xoaMot: (ten: string) => `Xóa lá số ${ten} khỏi danh sách`,
  xoaHet: "Xóa danh sách",
  daXoaMot: (ten: string) => `Đã xóa ${ten}`,
  daXoaHet: "Đã xóa danh sách",
  hoanTac: "Hoàn tác",
  xuat: "Xuất tệp",
  nhap: "Nhập tệp",
  daNhap: (them: number, capNhat: number) => `Đã nhập: ${them} lá số mới${capNhat ? `, ${capNhat} lá số cập nhật` : ""}.`,
  tepSai: "Tệp này không phải danh sách lá số đã xuất từ trang này.",
  khongLuuDuoc: "Trình duyệt này không lưu được danh sách. Lá số vẫn mở được qua đường dẫn.",
  ganDay: (n: number, toiDa: number) => `Danh sách đã có ${n}/${toiDa} lá số. Xuất tệp để giữ, rồi xóa bớt.`,
  lapMoi: "Lập lá số mới",
};

/** Chia sẻ đường dẫn (YEU_CAU_HAU_TRUONG.md B2). */
export const CHIA_SE = {
  nut: "Chia sẻ",
  nhac: "Ai có đường dẫn này đều xem được lá số.",
  kemTen: "Kèm tên",
  saoChep: "Sao chép đường dẫn",
  chiaSe: "Chia sẻ đường dẫn",
  daChep: "Đã sao chép đường dẫn.",
  tieuDeChiaSe: "Lá số",
};

/** Trình duyệt trong ứng dụng (YEU_CAU_HAU_TRUONG.md B8). */
export const UNG_DUNG = {
  moTrinhDuyet: "Trong Zalo, Messenger hay Facebook, nút tải ảnh và in có thể không chạy. Bấm dấu ⋯ ở góc rồi chọn Mở bằng trình duyệt (Chrome, Safari).",
};
