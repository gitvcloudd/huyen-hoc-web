/* Lớp mã vào trang tối thiểu cho bản xem trước (YEU_CAU_VIEC2B.md mục 3). Lớp riêng tư đầy đủ (F8) làm sau.
   - Mã đặt bằng biến môi trường MA_VAO_TRANG, không ghi trong mã nguồn hay tệp nào trong kho. Biến trống thì không chặn.
   - Cookie không chứa mã: chứa băm SHA-256 của mã (kèm một chuỗi riêng của trang), so ở proxy.ts. */
export const COOKIE_VAO = "vtc_vao";
export const HAN_COOKIE_GIAY = 30 * 24 * 3600;
export const maVaoTrang = () => (process.env.MA_VAO_TRANG || "").trim();

export async function bamMa(ma: string) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`van-thien-cac|${ma}`));
  return Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, "0")).join("");
}
/** So hai chuỗi cùng độ dài theo thời gian không đổi. */
export function bangNhau(a: string, b: string) {
  if (a.length !== b.length) return false;
  let k = 0;
  for (let i = 0; i < a.length; i++) k |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return k === 0;
}
