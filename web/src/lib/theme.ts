/* Ba theme Sáng, Ấm, Tối (bộ biến ở styles/pa4/theme.css). Lưu trong trình duyệt.
   THEME_SCRIPT chạy trong <head> trước lần vẽ đầu để không nháy màu. */
export type Theme = "sang" | "am" | "toi";
export const THEMES: Record<Theme, string> = { sang: "Sáng", am: "Ấm", toi: "Tối" };
export const KHOA_THEME = "hh-theme";

/** Màu nền trang theo theme (--bg của pa4/theme.css), cho thẻ meta theme-color. */
export const MAU_THANH: Record<Theme, string> = { sang: "#FFFFFF", am: "#F7F3EA", toi: "#17191D" };
export const THEME_SCRIPT = `(function(){var M=${JSON.stringify(MAU_THANH)},t;try{t=localStorage.getItem("${KHOA_THEME}");}catch(e){}if(t!=="sang"&&t!=="am"&&t!=="toi")t=matchMedia("(prefers-color-scheme: dark)").matches?"toi":"sang";document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=M[t];})();`;

export function layTheme(): Theme {
  const t = document.documentElement.dataset.theme as Theme;
  return t in THEMES ? t : "sang";
}
export function datTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", MAU_THANH[t]);
  try { localStorage.setItem(KHOA_THEME, t); } catch { /* bỏ qua */ }
  window.dispatchEvent(new CustomEvent("hh-theme", { detail: t }));
}
