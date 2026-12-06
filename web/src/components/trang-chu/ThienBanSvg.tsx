"use client";
/* Vòng xoay Thiên Bàn đồng tâm 4 lớp với 12 con giáp mộc bản Á Đông cổ đại & chữ Triện Việt (Điền Thể Quốc ngữ).
   - 4 lớp SVG q3 (100s thuận, 24+72 vạch đo), q2 (150s ngược, 12 Địa Chi chữ Triện Việt Tý–Hợi),
     q1 (240s thuận, 20 Thiên Can chữ Triện Việt Giáp–Quý, ẩn <= 640px), q4 (18s thuận).
   - 12 ô tròn đối xoay 76px (56px mobile) chứa linh thú mộc bản + tên Địa Chi, hover/focus tạm dừng cả vòng.
   - Tâm nổi 38% (44% mobile) cross-fade giữa Âm lịch hôm nay và thông tin canh giờ · phương vị · vận niên con giáp đang chọn. */
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { TRANG_CHU } from "@/chu/vi";
import type { ThongTinNgay } from "@/lib/lich/lich";
import { xemTuoiNhanh } from "@/lib/lich/xem-tuoi";
import { ChuTrienDiaChi, ChuTrienThienCan, LinhThuCoDai, THAP_NHI_GIAP } from "./linh-thu-trien";

const f2 = (n: number) => n.toFixed(2);
const diemVong = (idx: number, r: number): [string, string] => {
  const a = ((idx * 30 - 90) * Math.PI) / 180;
  return [f2(300 + r * Math.cos(a)), f2(300 + r * Math.sin(a))];
};

export default function ThienBanSvg({
  ngay,
  chonCung,
  onChonCung,
}: {
  ngay: ThongTinNgay;
  chonCung: number | null;
  onChonCung: (i: number | null) => void;
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const hienIdx = hoverIdx ?? chonCung;
  const muc = hienIdx != null ? THAP_NHI_GIAP[hienIdx] : null;
  const th1 = hienIdx != null ? (hienIdx + 4) % 12 : null;
  const th2 = hienIdx != null ? (hienIdx + 8) % 12 : null;
  const xung = hienIdx != null ? (hienIdx + 6) % 12 : null;
  const chiNamIdx = useMemo(() => {
    const idx = THAP_NHI_GIAP.findIndex((g) => g.chi === ngay.canChiNam.chi);
    return idx >= 0 ? idx : 0;
  }, [ngay.canChiNam.chi]);

  const kqMuc = useMemo(
    () => (muc ? xemTuoiNhanh(muc.namChinh, "nam", ngay.am.year) : null),
    [muc, ngay.am.year]
  );

  useEffect(() => {
    if (chonCung == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChonCung(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [chonCung, onChonCung]);

  return (
    <div className="tb-wrap">
      <div
        className={`tb-ban${chonCung != null ? " is-pinned" : ""}`}
        role="region"
        aria-label={TRANG_CHU.vongThienBan}
        onMouseLeave={() => setHoverIdx(null)}
      >
        {/* Hệ vòng đồng tâm SVG 600×600 */}
        <svg viewBox="0 0 600 600" className="tb-svg" aria-hidden="true">
          {/* Lớp q3: 2 vòng ngoài + 24 vạch chính 15° + 72 vạch phụ 3.75° */}
          <g className="tb-q3">
            <circle cx="300" cy="300" r="296" fill="none" stroke="var(--gold)" strokeWidth="1" opacity="0.52" />
            <circle cx="300" cy="300" r="270" fill="none" stroke="var(--line-vach)" strokeWidth="1" />
            {Array.from({ length: 96 }, (_, k) => {
              const a = ((k * 3.75 - 90) * Math.PI) / 180;
              const lon = k % 4 === 0;
              const r1 = lon ? 272 : 284;
              const r2 = 294;
              return (
                <line
                  key={k}
                  className={lon ? "vach lon" : "vach"}
                  x1={f2(300 + r1 * Math.cos(a))}
                  y1={f2(300 + r1 * Math.sin(a))}
                  x2={f2(300 + r2 * Math.cos(a))}
                  y2={f2(300 + r2 * Math.sin(a))}
                  stroke={lon ? "var(--gold)" : "var(--line-vach)"}
                  strokeWidth={lon ? "1.5" : "1"}
                  opacity={lon ? "0.78" : "0.6"}
                />
              );
            })}
          </g>

          {/* Lớp q1: 10 chữ Triện Việt Thiên Can Giáp–Quý trên quỹ đạo trong r=138 (ẩn ở <= 640px, không chạm 12 huy hiệu ngoài) */}
          <g className="tb-q1">
            <circle cx="300" cy="300" r="122" fill="none" stroke="var(--line-vach)" strokeWidth="1" opacity="0.7" />
            {Array.from({ length: 10 }, (_, k) => {
              const a = ((k * 36 - 90) * Math.PI) / 180;
              const x = +(300 + 138 * Math.cos(a)).toFixed(2);
              const y = +(300 + 138 * Math.sin(a)).toFixed(2);
              return (
                <g
                  key={k}
                  className="tb-trien-can"
                  transform={`translate(${x} ${y}) rotate(${k * 36}) translate(-8 -8)`}
                >
                  <svg width="16" height="16" viewBox="0 0 48 48" overflow="visible">
                    <ChuTrienThienCan idx={k} />
                  </svg>
                </g>
              );
            })}
          </g>

          {/* Lớp q2: vòng chấm r=156, vòng r=201 và 12 chữ Triện Việt Địa Chi Tý–Hợi tại r=178 xoay ngược */}
          <g className="tb-q2">
            <circle cx="300" cy="300" r="201" fill="none" stroke="var(--line-vach)" strokeWidth="1" />
            <circle cx="300" cy="300" r="156" fill="none" stroke="var(--gold)" strokeWidth="1.2" strokeDasharray="2 6" opacity="0.65" />
            {THAP_NHI_GIAP.map((g, k) => {
              const a = ((k * 30 - 90) * Math.PI) / 180;
              const x = +(300 + 178.5 * Math.cos(a)).toFixed(2);
              const y = +(300 + 178.5 * Math.sin(a)).toFixed(2);
              return (
                <g
                  key={g.chi}
                  className="tb-trien-chi"
                  transform={`translate(${x} ${y}) rotate(${k * 30}) translate(-12.5 -12.5)`}
                >
                  <svg width="25" height="25" viewBox="0 0 48 48" overflow="visible">
                    <ChuTrienDiaChi idx={k} />
                  </svg>
                </g>
              );
            })}
          </g>

          {/* Lớp q4: điểm sao chu du trên quỹ đạo chấm vàng r=156 (không khuất sau huy hiệu) */}
          <g className="tb-q4">
            <circle cx="300" cy="144" r="8" fill="var(--son)" opacity="0.16" />
            <circle cx="300" cy="144" r="3.5" fill="var(--son)" />
          </g>

          {/* Lớp tia tương tác đồng tốc 240s với 12 huy hiệu: Tam giác Tam hợp, Xung chiếu & Kim chỉ */}
          <g className={`tb-tia${hienIdx != null ? " is-on" : ""}`}>
            {hienIdx != null && th1 != null && th2 != null && xung != null ? (() => {
              const [gx, gy] = diemVong(hienIdx, 206);
              const [tx1, ty1] = diemVong(th1, 206);
              const [tx2, ty2] = diemVong(th2, 206);
              const [xx, yx] = diemVong(xung, 206);
              const [cx0, cy0] = diemVong(hienIdx, 116);
              const [cx1, cy1] = diemVong(xung, 116);
              return (
                <>
                  <polygon
                    points={`${gx},${gy} ${tx1},${ty1} ${tx2},${ty2}`}
                    className="tb-tia-tamhop"
                  />
                  <line x1={cx1} y1={cy1} x2={xx} y2={yx} className="tb-tia-xung" />
                  <line x1={cx0} y1={cy0} x2={gx} y2={gy} className="tb-tia-kim" />
                  <circle cx={cx0} cy={cy0} r="3.5" className="tb-tia-dau" />
                  <circle cx={gx} cy={gy} r="3.5" className="tb-tia-dau" />
                </>
              );
            })() : null}
          </g>
        </svg>

        {/* 12 ô tròn đối xoay mang 12 con giáp cổ đại Á Đông */}
        <ul className="tb-cc" aria-label={TRANG_CHU.vongThienBan}>
          {THAP_NHI_GIAP.map((g, k) => {
            const rad = (k * 30 * Math.PI) / 180;
            const left = (50 + 41 * Math.sin(rad)).toFixed(3) + "%";
            const top = (50 - 41 * Math.cos(rad)).toFixed(3) + "%";
            const pinned = chonCung === k;
            const active = hienIdx === k;
            const tamHop = hienIdx != null && (k === th1 || k === th2);
            const doiXung = hienIdx != null && k === xung;
            const laNamNay = g.chi === ngay.canChiNam.chi;
            return (
              <li key={g.chi} style={{ left, top }}>
                <button
                  type="button"
                  className={`tb-nut${active ? " is-active" : ""}${tamHop ? " is-tamhop" : ""}${doiXung ? " is-xung" : ""}${laNamNay ? " is-namnay" : ""}`}
                  aria-pressed={pinned}
                  aria-label={`Tuổi ${g.chi} (${g.ten})`}
                  onMouseEnter={() => setHoverIdx(k)}
                  onFocus={() => setHoverIdx(k)}
                  onBlur={() => setHoverIdx((cur) => (cur === k ? null : cur))}
                  onClick={() => onChonCung(pinned ? null : k)}
                >
                  <span className="tb-nut-in">
                    <LinhThuCoDai idx={k} className="tb-nut-thu" />
                    <b className="tb-nut-ten">{g.chi}</b>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Tâm tròn nổi 38% (44% mobile) cross-fade */}
        <div className="tb-tam" aria-live="polite">
          <span className={`tb-tam-chim${hienIdx != null ? " is-on" : ""}`} aria-hidden="true">
            <ChuTrienDiaChi idx={hienIdx ?? chiNamIdx} khungAn={false} />
          </span>

          <div className={`tb-tam-lop${!muc ? " is-show" : ""}`}>
            <span className="tb-tam-eb">{TRANG_CHU.amLichHomNay}</span>
            <strong className="tb-tam-ngay">{ngay.am.day}/{ngay.am.month}</strong>
            <span className="tb-tam-cc">Ngày {ngay.canChiNgay.label}</span>
            <span className="tb-tam-sub">
              {ngay.hoangDao ? "Ngày Hoàng đạo" : "Ngày Hắc đạo"} · Trực {ngay.truc.ten}
            </span>
          </div>

          <div className={`tb-tam-lop${muc && kqMuc ? " is-show" : ""}`}>
            {muc && kqMuc && hienIdx != null && th1 != null && th2 != null ? (
              <>
                <span className="tb-tam-eb">ĐỊA CHI · GIỜ {muc.gio}</span>
                <strong className="tb-tam-ten">
                  Tuổi {muc.chi} · {muc.ten}
                </strong>
                <p className="tb-tam-mo">
                  {muc.phuong} · Hành {muc.hanh}
                  {kqMuc.thaiTue.pham ? ` · Năm ${ngay.am.year}: ${kqMuc.thaiTue.loai}` : ""}
                </p>
                <span className="tb-tam-th">
                  Tam hợp: {muc.chi} · {THAP_NHI_GIAP[th1].chi} · {THAP_NHI_GIAP[th2].chi}
                </span>
                <Link className="tb-tam-link" href={`/xem-tuoi?nam=${muc.namChinh}`}>
                  Xem vận tuổi {muc.chi} →
                </Link>
              </>
            ) : null}
          </div>
        </div>
      </div>
      <p className="tb-goi-y">{TRANG_CHU.goiYThienBan}</p>
    </div>
  );
}
