"use client";
/* Vòng xoay Thiên Bàn đồng tâm 4 lớp với 12 con giáp phong cách cổ đại Á Đông & chữ Tiểu Triện xoay bên trong.
   - 4 lớp SVG q3 (100s thuận, 24+72 vạch đo), q2 (150s ngược, 12 Địa Chi chữ Tiểu Triện 子–亥),
     q1 (240s thuận, 20 Thiên Can chữ Tiểu Triện 甲–癸, ẩn <= 640px), q4 (18s thuận).
   - 12 ô tròn đối xoay 76px (56px mobile) chứa linh thú khắc nét cổ đại + tên Địa Chi, hover/focus tạm dừng cả vòng.
   - Tâm nổi 38% (44% mobile) cross-fade giữa Âm lịch hôm nay và thông tin canh giờ · phương vị · vận niên con giáp đang chọn. */
import { useMemo, useState } from "react";
import Link from "next/link";
import { TRANG_CHU } from "@/chu/vi";
import type { ThongTinNgay } from "@/lib/lich/lich";
import { xemTuoiNhanh } from "@/lib/lich/xem-tuoi";
import { ChuTrienDiaChi, ChuTrienThienCan, LinhThuCoDai, THAP_NHI_GIAP } from "./linh-thu-trien";

const f2 = (n: number) => n.toFixed(2);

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
  const chiNamIdx = useMemo(() => {
    const idx = THAP_NHI_GIAP.findIndex((g) => g.chi === ngay.canChiNam.chi);
    return idx >= 0 ? idx : 0;
  }, [ngay.canChiNam.chi]);

  const kqMuc = useMemo(
    () => (muc ? xemTuoiNhanh(muc.namChinh, "nam", ngay.am.year) : null),
    [muc, ngay.am.year]
  );

  return (
    <div className="tb-wrap">
      <div
        className="tb-ban"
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

          {/* Lớp q1: 20 chữ Tiểu Triện Thiên Can 甲–癸 lặp đôi (ẩn ở <= 640px) */}
          <g className="tb-q1">
            <circle cx="300" cy="300" r="232" fill="none" stroke="var(--line-vach)" strokeWidth="1" />
            {Array.from({ length: 20 }, (_, k) => {
              const a = ((k * 18 - 90) * Math.PI) / 180;
              const x = +(300 + 212 * Math.cos(a)).toFixed(2);
              const y = +(300 + 212 * Math.sin(a)).toFixed(2);
              return (
                <g
                  key={k}
                  className="tb-trien-can"
                  transform={`translate(${x} ${y}) rotate(${k * 18}) translate(-8 -10)`}
                >
                  <svg width="16" height="20" viewBox="0 0 24 30" overflow="visible">
                    <ChuTrienThienCan idx={k % 10} />
                  </svg>
                </g>
              );
            })}
          </g>

          {/* Lớp q2: vòng chấm 190, vòng 144 và 12 chữ Tiểu Triện Địa Chi 子–亥 xoay ngược */}
          <g className="tb-q2">
            <circle cx="300" cy="300" r="190" fill="none" stroke="var(--gold)" strokeWidth="1.2" strokeDasharray="2 6" opacity="0.65" />
            <circle cx="300" cy="300" r="144" fill="none" stroke="var(--line-vach)" strokeWidth="1" />
            {THAP_NHI_GIAP.map((g, k) => {
              const a = ((k * 30 - 90) * Math.PI) / 180;
              const x = +(300 + 167 * Math.cos(a)).toFixed(2);
              const y = +(300 + 167 * Math.sin(a)).toFixed(2);
              return (
                <g
                  key={g.chi}
                  className="tb-trien-chi"
                  transform={`translate(${x} ${y}) rotate(${k * 30}) translate(-11 -14)`}
                >
                  <svg width="22" height="28" viewBox="0 0 28 36" overflow="visible">
                    <ChuTrienDiaChi idx={k} />
                  </svg>
                </g>
              );
            })}
          </g>

          {/* Lớp q4: điểm sao chu du */}
          <g className="tb-q4">
            <circle cx="300" cy="94" r="10" fill="var(--son)" opacity="0.16" />
            <circle cx="300" cy="94" r="4" fill="var(--son)" />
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
            const laNamNay = g.chi === ngay.canChiNam.chi;
            return (
              <li key={g.chi} style={{ left, top }}>
                <button
                  type="button"
                  className={`tb-nut${active ? " is-active" : ""}${laNamNay ? " is-namnay" : ""}`}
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
          <span className="tb-tam-chim" aria-hidden="true">
            <ChuTrienDiaChi idx={hienIdx ?? chiNamIdx} />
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
            {muc && kqMuc ? (
              <>
                <span className="tb-tam-eb">ĐỊA CHI · GIỜ {muc.gio}</span>
                <strong className="tb-tam-ten">
                  Tuổi {muc.chi} · {muc.ten}
                </strong>
                <p className="tb-tam-mo">
                  {muc.phuong} · Hành {muc.hanh}
                  {kqMuc.thaiTue.pham ? ` · Năm ${ngay.am.year}: ${kqMuc.thaiTue.loai}` : ""}
                </p>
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
