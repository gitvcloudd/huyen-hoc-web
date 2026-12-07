"use client";
/* Trang gộp /lap-la-so đã bỏ hẳn: tự động chuyển hướng sang trang riêng /tu-vi hoặc /bat-tu (giữ nguyên phần #). */
import { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    const qs = new URLSearchParams(location.search);
    const qh = new URLSearchParams(location.hash.replace(/^#/, ""));
    const mon = qs.get("mon") === "bat-tu" || qh.get("mon") === "bat-tu" ? "bat-tu" : "tu-vi";
    qh.delete("mon");
    const sua = qh.get("sua");
    if (sua && !qh.get("ma")) qh.set("ma", sua);
    const h = qh.toString();
    window.location.replace(`/${mon}${h ? `#${h}` : ""}`);
  }, []);
  return (
    <div className="alt-page alt-page-he-thong">
      <main className="alt-main alt-main-he-thong" id="noi-dung">
        <p className="dang-tai khung-kep" role="status">Đang chuyển tới trang chuyên môn…</p>
      </main>
    </div>
  );
}
