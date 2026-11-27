/* Ba theme Sáng, Ấm, Tối (bộ biến ở styles/pa4/theme.css). Lưu trong trình duyệt.
   THEME_SCRIPT chạy trong <head> trước lần vẽ đầu để không nháy màu. */
export type Theme = "sang" | "am" | "toi";
export const THEMES: Record<Theme, string> = { sang: "Sáng", am: "Ấm", toi: "Tối" };
export const KHOA_THEME = "hh-theme";

export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${KHOA_THEME}");if(t!=="sang"&&t!=="am"&&t!=="toi")t=matchMedia("(prefers-color-scheme: dark)").matches?"toi":"sang";document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="sang";}})();`;

export function layTheme(): Theme {
  const t = document.documentElement.dataset.theme as Theme;
  return t in THEMES ? t : "sang";
}
export function datTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem(KHOA_THEME, t); } catch { /* bỏ qua */ }
  window.dispatchEvent(new CustomEvent("hh-theme", { detail: t }));
}
