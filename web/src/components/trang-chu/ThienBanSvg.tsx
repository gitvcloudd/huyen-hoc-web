"use client";
/* Vòng Thiên Bàn đồng tâm 4 lớp + 12 huy hiệu tròn đối xoay mang 12 cung Tử Vi.
   - Bỏ hẳn dải 12 nút chữ nhật thừa bên dưới vòng.
   - 4 lớp SVG q3 (100s thuận, 24+72 vạch), q2 (150s ngược, 12 Địa Chi 子–亥), q1 (240s thuận, 20 Thiên Can 甲–癸, ẩn <=640px), q4 (18s thuận).
   - 12 huy hiệu tròn 76px (56px mobile) xoay theo q1 nhưng nút con xoay ngược 240s để chữ luôn đứng thẳng; hover/focus tạm dừng cả vòng.
   - Tâm nổi 38% (44% mobile) cross-fade giữa lịch âm hôm nay và cung đang chọn/rê. */
import { useState } from "react";
import Link from "next/link";
import { TRANG_CHU } from "@/chu/vi";
import { GIA_TU_VI, thamSo } from "@/lib/ho-so";
import type { ThongTinNgay } from "@/lib/lich/lich";
import { tabOf } from "@/lib/tuvi/luan";

export const CUNG_THIEN_BAN: readonly {
  ten: string;
  han: string;
  chiMauIdx: number;
  moTa: string;
}[] = [
  { ten: "Mệnh", han: "命", chiMauIdx: 11, moTa: "Bản mệnh, tính cách và khuynh hướng tổng quát của cả đời." },
  { ten: "Phụ Mẫu", han: "父", chiMauIdx: 0, moTa: "Cha mẹ, bề trên, thầy dạy và giấy tờ học vấn." },
  { ten: "Phúc Đức", han: "福", chiMauIdx: 1, moTa: "Phúc phần dòng họ, đời sống tinh thần và sự an yên." },
  { ten: "Điền Trạch", han: "田", chiMauIdx: 2, moTa: "Nhà cửa, đất đai, chỗ ở và tài sản tích lũy lâu dài." },
  { ten: "Quan Lộc", han: "官", chiMauIdx: 3, moTa: "Công việc, sự nghiệp, vị thế nghề nghiệp và cách làm việc." },
  { ten: "Nô Bộc", han: "奴", chiMauIdx: 4, moTa: "Bạn bè, cộng sự, đồng nghiệp và người hỗ trợ." },
  { ten: "Thiên Di", han: "遷", chiMauIdx: 5, moTa: "Những lúc đi xa, chuyển chỗ và cách xã hội nhìn nhận." },
  { ten: "Tật Ách", han: "疾", chiMauIdx: 6, moTa: "Thể trạng, sức khỏe và cách ứng phó khi gặp biến cố." },
  { ten: "Tài Bạch", han: "財", chiMauIdx: 7, moTa: "Tiền bạc, nguồn thu nhập và thói quen giữ của." },
  { ten: "Tử Tức", han: "子", chiMauIdx: 8, moTa: "Con cái, người nối tiếp và những gì bạn tạo dựng." },
  { ten: "Phu Thê", han: "夫", chiMauIdx: 9, moTa: "Tình duyên, hôn nhân và sự đồng hành lâu dài." },
  { ten: "Huynh Đệ", han: "兄", chiMauIdx: 10, moTa: "Anh chị em trong nhà và người ngang hàng gần gũi." },
];

const THIEN_CAN_HAN = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"] as const;
const DIA_CHI_HAN = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;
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
  const [hoverCung, setHoverCung] = useState<number | null>(null);
  const hienIdx = hoverCung ?? chonCung;
  const muc = hienIdx != null ? CUNG_THIEN_BAN[hienIdx] : null;
  const linkMau = muc
    ? `/ho-so/${GIA_TU_VI.ma}/tu-vi#${thamSo({ ...GIA_TU_VI, nx: 2026 })}&c=${tabOf(muc.ten)}&cung=${muc.chiMauIdx}`
    : `/ho-so/${GIA_TU_VI.ma}/tu-vi#${thamSo({ ...GIA_TU_VI, nx: 2026 })}`;

  return (
    <div className="tb-wrap">
      <div
        className="tb-ban"
        role="region"
        aria-label={TRANG_CHU.vongThienBan}
        onMouseLeave={() => setHoverCung(null)}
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

          {/* Lớp q1: 20 chữ Thiên Can 甲–癸 lặp đôi (ẩn ở <= 640px) */}
          <g className="tb-q1">
            <circle cx="300" cy="300" r="232" fill="none" stroke="var(--line-vach)" strokeWidth="1" />
            {Array.from({ length: 20 }, (_, k) => {
              const a = ((k * 18 - 90) * Math.PI) / 180;
              const x = +(300 + 212 * Math.cos(a)).toFixed(2);
              const y = +(300 + 212 * Math.sin(a)).toFixed(2);
              return (
                <text
                  key={k}
                  className="tb-can han"
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  transform={`rotate(${k * 18} ${x} ${y})`}
                >
                  {THIEN_CAN_HAN[k % 10]}
                </text>
              );
            })}
          </g>

          {/* Lớp q2: vòng chấm 190, vòng 146 và 12 Địa Chi 子–亥 xoay ngược */}
          <g className="tb-q2">
            <circle cx="300" cy="300" r="190" fill="none" stroke="var(--gold)" strokeWidth="1.2" strokeDasharray="2 6" opacity="0.65" />
            <circle cx="300" cy="300" r="146" fill="none" stroke="var(--line-vach)" strokeWidth="1" />
            {DIA_CHI_HAN.map((ch, k) => {
              const a = ((k * 30 - 90) * Math.PI) / 180;
              const x = +(300 + 168 * Math.cos(a)).toFixed(2);
              const y = +(300 + 168 * Math.sin(a)).toFixed(2);
              return (
                <text
                  key={ch}
                  className="tb-chi han"
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  transform={`rotate(${k * 30} ${x} ${y})`}
                >
                  {ch}
                </text>
              );
            })}
          </g>

          {/* Lớp q4: điểm sao chu du */}
          <g className="tb-q4">
            <circle cx="300" cy="94" r="10" fill="var(--son)" opacity="0.16" />
            <circle cx="300" cy="94" r="4" fill="var(--son)" />
          </g>
        </svg>

        {/* 12 huy hiệu tròn đối xoay mang 12 cung Tử Vi */}
        <ul className="tb-cc" aria-label={TRANG_CHU.vongThienBan}>
          {CUNG_THIEN_BAN.map((c, k) => {
            const rad = (k * 30 * Math.PI) / 180;
            const left = (50 + 41 * Math.sin(rad)).toFixed(3) + "%";
            const top = (50 - 41 * Math.cos(rad)).toFixed(3) + "%";
            const pinned = chonCung === k;
            const active = hienIdx === k;
            return (
              <li key={c.ten} style={{ left, top }}>
                <button
                  type="button"
                  className={`tb-nut${active ? " is-active" : ""}`}
                  aria-pressed={pinned}
                  aria-label={`Cung ${c.ten}`}
                  onMouseEnter={() => setHoverCung(k)}
                  onFocus={() => setHoverCung(k)}
                  onBlur={() => setHoverCung((cur) => (cur === k ? null : cur))}
                  onClick={() => onChonCung(pinned ? null : k)}
                >
                  <span className="tb-nut-in">
                    <i className="tb-nut-han han" lang="zh" aria-hidden="true">{c.han}</i>
                    <b className="tb-nut-ten">{c.ten}</b>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Tâm tròn nổi 38% (44% mobile) cross-fade */}
        <div className="tb-tam" aria-live="polite">
          <span className="tb-tam-chim han" lang="zh" aria-hidden="true">命</span>

          <div className={`tb-tam-lop${!muc ? " is-show" : ""}`}>
            <span className="tb-tam-eb">{TRANG_CHU.amLichHomNay}</span>
            <strong className="tb-tam-ngay">{ngay.am.day}/{ngay.am.month}</strong>
            <span className="tb-tam-cc">Ngày {ngay.canChiNgay.label}</span>
            <span className="tb-tam-sub">
              {ngay.hoangDao ? "Ngày Hoàng đạo" : "Ngày Hắc đạo"} · Trực {ngay.truc.ten}
            </span>
          </div>

          <div className={`tb-tam-lop${muc ? " is-show" : ""}`}>
            {muc ? (
              <>
                <span className="tb-tam-eb">
                  Cung <span className="han" lang="zh">{muc.han}</span>
                </span>
                <strong className="tb-tam-ten">{muc.ten}</strong>
                <p className="tb-tam-mo">{muc.moTa}</p>
                <Link className="tb-tam-link" href={linkMau}>
                  Xem trên lá số mẫu →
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
