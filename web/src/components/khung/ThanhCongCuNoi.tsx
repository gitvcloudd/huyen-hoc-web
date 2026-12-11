"use client";
/* Thanh công cụ mảnh neo sát lề phải khi cuộn đọc kết quả (thay thế hoàn toàn ThanhKetQua .kq-subwrap):
   - Màn rộng (>= 1340px): Viên thuốc dọc [冊 · CÔNG CỤ] neo giữa lề phải + nút tròn ↑ góc dưới phải.
   - Màn gọn / điện thoại (< 1340px): Nút nổi [冊 Công cụ] + nút tròn ↑ góc dưới phải (vùng chạm >= 44px).
   - Bấm mở ngăn kéo trượt bên phải chứa đủ: Hồ sơ đang xem, Đổi môn, Tầng vận hạn, Nhảy mục, Chia sẻ, Tải ảnh / In PDF / Ẩn tên. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import NetKhac from "@/components/khung/NetKhac";
import Link from "next/link";
import ChiaSe from "@/components/khung/ChiaSe";
import GhiChuUngDung from "@/components/khung/GhiChuUngDung";
import { KHUNG, KET_QUA as Q } from "@/chu/vi";
import { duongDan, ngayHien, type HoSo, type Mon } from "@/lib/ho-so";

export type MucNhay = { id: string; nhan: string };

export default function ThanhCongCuNoi({
  hs,
  mon,
  tangUI,
  mucNhay,
  onNhay,
  onSuaNgay,
  onTaiAnh,
  onInBai,
  onChepAI,
  daChepAI,
  coAnTen,
  anTen,
  onDoiAnTen,
  choIn,
  choAnh,
}: {
  hs: HoSo;
  mon: Mon;
  tangUI?: ReactNode;
  mucNhay: MucNhay[];
  onNhay?: (id: string) => void;
  onSuaNgay: () => void;
  onTaiAnh: () => void;
  onInBai: () => void;
  onChepAI: () => void;
  daChepAI?: boolean;
  coAnTen?: boolean;
  anTen?: boolean;
  onDoiAnTen?: () => void;
  choIn?: boolean;
  choAnh?: boolean;
}) {
  const [hien, setHien] = useState(false);
  const [mo, setMo] = useState(false);
  const nganRef = useRef<HTMLDivElement>(null);
  const nutMoRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setHien(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("zm-on", mo);
    if (mo) {
      requestAnimationFrame(() => {
        (nganRef.current?.querySelector("button, a[href]") as HTMLElement | null)?.focus();
      });
    }
    return () => document.documentElement.classList.remove("zm-on");
  }, [mo]);

  const dong = () => {
    setMo(false);
    nutMoRef.current?.focus();
  };

  useEffect(() => {
    if (!mo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !nganRef.current?.querySelector('.cs-b[aria-expanded="true"]')) {
        e.preventDefault();
        e.stopPropagation();
        dong();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [mo]);

  const cuon = (id: string) => {
    setMo(false);
    onNhay?.(id);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  const monKia: Mon = mon === "tu-vi" ? "bat-tu" : "tu-vi";

  return (
    <>
      {/* Viên thuốc dọc neo sát lề phải trên màn rộng */}
      <div className={`cc-le${hien ? " is-hien" : ""}`}>
        <button
          type="button"
          className="cc-pill-doc"
          aria-haspopup="dialog"
          aria-expanded={mo}
          aria-label="Mở ngăn công cụ lá số"
          onClick={(e) => { nutMoRef.current = e.currentTarget; setMo(true); }}
        >
          <span className="cc-pill-an" aria-hidden="true"><NetKhac loai="sach" size={20} /></span>
          <i className="cc-pill-cham" aria-hidden="true" />
          <span className="cc-pill-chu">CÔNG CỤ</span>
        </button>
      </div>

      {/* Cụm góc dưới phải: nút Công cụ ngang (màn gọn / điện thoại) + nút ↑ lên đầu trang */}
      <div className={`cc-goc-duoi${hien ? " is-hien" : ""}`}>
        <button
          type="button"
          className="cc-pill-ngang"
          aria-haspopup="dialog"
          aria-expanded={mo}
          onClick={(e) => { nutMoRef.current = e.currentTarget; setMo(true); }}
        >
          <span className="han" aria-hidden="true"><NetKhac loai="sach" size={14} /></span>
          <span>Công cụ</span>
        </button>
        <button
          type="button"
          className="cc-len-dau"
          aria-label="Cuộn lên đầu trang"
          title="Lên đầu trang"
          onClick={() => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
        >
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
            <path d="M10 15.5v-11M5 9.5L10 4.5l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Ngăn kéo trượt bên phải */}
      <div
        className="cc-backdrop"
        hidden={!mo}
        onClick={(e) => {
          if (e.target === e.currentTarget) dong();
        }}
      >
        <aside
          ref={nganRef}
          className="cc-ngan"
          role="dialog"
          aria-modal="true"
          aria-label="Công cụ lá số đang xem"
          onKeyDown={(e) => {
            if (e.key !== "Tab") return;
            const muc = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("button:not(:disabled),a[href],input:not(:disabled)"))
              .filter((el) => el.getClientRects().length);
            const dau = muc[0], cuoi = muc.at(-1);
            if (e.shiftKey && document.activeElement === dau) { e.preventDefault(); cuoi?.focus(); }
            else if (!e.shiftKey && document.activeElement === cuoi) { e.preventDefault(); dau?.focus(); }
          }}
        >
          <div className="cc-ngan-head">
            <div>
              <span className="cc-ngan-kicker">{mon === "tu-vi" ? "LÁ SỐ TỬ VI" : "BẢN MỆNH BÁT TỰ"}</span>
              <strong>{hs.ten || ngayHien(hs)}</strong>
              <small>{ngayHien(hs, true)} · {hs.gt === "nu" ? "Nữ" : "Nam"}{hs.gio ? ` · ${hs.gio}` : " · Chưa rõ giờ (tạm giờ Tý)"}</small>
            </div>
            <button type="button" className="hm-x" aria-label="Đóng ngăn công cụ" onClick={dong}>×</button>
          </div>

          <div className="cc-ngan-body">
            <div className="cc-sec">
              <span className="cc-sec-lbl">Hồ sơ &amp; đối chiếu môn</span>
              <div className="cc-row2">
                <button
                  type="button"
                  className="cc-btn"
                  onClick={() => {
                    setMo(false);
                    onSuaNgay();
                  }}
                >
                  Sửa ngày giờ sinh ↑
                </button>
                <Link className="cc-btn cc-btn-nhan" href={duongDan(hs, monKia)} onClick={() => setMo(false)}>
                  Xem {monKia === "bat-tu" ? KHUNG.monBatTu : KHUNG.monTuVi} →
                </Link>
              </div>
            </div>

            {tangUI ? (
              <div className="cc-sec">
                <span className="cc-sec-lbl">{Q.tangThoiGian}</span>
                <div className="cc-tang-box">{tangUI}</div>
              </div>
            ) : null}

            <div className="cc-sec">
              <span className="cc-sec-lbl">Đi nhanh tới phần</span>
              <div className="cc-jump-list">
                {mucNhay.map((m) => (
                  <button key={m.id} type="button" className="cc-jump" data-jump={m.id} onClick={() => cuon(m.id)}>
                    <span>{m.nhan}</span>
                    <i aria-hidden="true">→</i>
                  </button>
                ))}
              </div>
            </div>

            <div className="cc-sec">
              <span className="cc-sec-lbl">Chia sẻ &amp; xuất bản</span>
              <div className="cc-export-grid">
                <button type="button" className="cc-btn" disabled={choAnh} onClick={() => { setMo(false); onTaiAnh(); }}>
                  {Q.taiLaSo} (PNG)
                </button>
                <button type="button" className="cc-btn" disabled={choIn} onClick={() => { setMo(false); onInBai(); }}>
                  {Q.inBai}
                </button>
                <button type="button" className="cc-btn" disabled={choAnh} onClick={() => { onChepAI(); }}>
                  {daChepAI ? Q.daChepAI : Q.chepAIMenu}
                </button>
                <ChiaSe hs={hs} />
              </div>
              <GhiChuUngDung />
              {coAnTen && onDoiAnTen ? (
                <label className="ck cc-anten">
                  <input type="checkbox" checked={!!anTen} onChange={onDoiAnTen} />
                  <span>{Q.anTen}</span>
                </label>
              ) : null}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
