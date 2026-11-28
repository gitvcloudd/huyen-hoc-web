/* Dòng phiên bản hiện ở chân trang, bản in, ảnh PNG (YEU_CAU_HAU_TRUONG.md B5). Giá trị đọc lúc dựng trong next.config.ts. */
export const BAN_DUNG = process.env.NEXT_PUBLIC_BAN_DUNG || "máy nhà";
export const BO_TINH = process.env.NEXT_PUBLIC_BO_TINH || "không rõ";
export const BO_LUAT = process.env.NEXT_PUBLIC_BO_LUAT || "chưa có";
export const DONG_PHIEN_BAN = `bản dựng ${BAN_DUNG} · bộ tính ${BO_TINH} · bộ luật ${BO_LUAT}`;
