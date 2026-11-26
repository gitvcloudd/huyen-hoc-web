// Bản rút gọn lớp đa ngôn ngữ của astro-lens: chỉ tiếng Việt.
// Ở tiếng Việt, astro-lens dùng chính chữ Việt làm khóa thuật ngữ, nên v() là hàm đồng nhất.
import vi from "./messages-vi";

export type Domain = string;
export type Locale = "vi";
export const INTL_LOCALE: Record<Locale, string> = { vi: "vi-VN" };

const value = {
  locale: "vi" as Locale,
  t: vi,
  v: (x: string | undefined | null, _domain?: Domain) => x ?? "", // eslint-disable-line @typescript-eslint/no-unused-vars
};

export function useI18n() {
  return value;
}
