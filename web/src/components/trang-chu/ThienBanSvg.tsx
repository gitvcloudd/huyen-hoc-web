"use client";
/* Vòng Thiên Bàn SVG 12 cung Tử Vi vẽ mới hoàn toàn cho Trang chủ alt-thien-ban.
   - Vành ngoài: 12 cung Tử Vi (Mệnh, Phụ Mẫu, Phúc Đức...) + chữ Hán VTC Han.
   - Vành trong: 12 Địa Chi (Tý..Hợi).
   - Tâm: mặc định hiện ngày âm lịch & Can Chi hôm nay; khi chọn/rê một cung thì hiện tên cung & ý nghĩa.
   - Chuyển động rất chậm trên vành khắc độ, tự tắt khi prefers-reduced-motion: reduce. */
import Link from "next/link";
import { TRANG_CHU } from "@/chu/vi";
import { CHI_HAN, type ThongTinNgay } from "@/lib/lich/lich";
import { CUNG } from "@/lib/tuvi/core";

const CUNG_12: readonly { ten: string; chi: string; han: string }[] = [
  { ten: "Mệnh", chi: "Tý", han: "命宮" },
  { ten: "Huynh Đệ", chi: "Hợi", han: "兄弟" },
  { ten: "Phu Thê", chi: "Tuất", han: "夫妻" },
  { ten: "Tử Tức", chi: "Dậu", han: "子女" },
  { ten: "Tài Bạch", chi: "Thân", han: "財帛" },
  { ten: "Tật Ách", chi: "Mùi", han: "疾厄" },
  { ten: "Thiên Di", chi: "Ngọ", han: "遷移" },
  { ten: "Nô Bộc", chi: "Tỵ", han: "奴僕" },
  { ten: "Quan Lộc", chi: "Thìn", han: "官祿" },
  { ten: "Điền Trạch", chi: "Mão", han: "田宅" },
  { ten: "Phúc Đức", chi: "Dần", han: "福德" },
  { ten: "Phụ Mẫu", chi: "Sửu", han: "父母" },
];

export default function ThienBanSvg({
  ngay,
  chonCung,
  onChonCung,
}: {
  ngay: ThongTinNgay;
  chonCung: number | null;
  onChonCung: (i: number | null) => void;
}) {
  const S = 520;
  const cx = S / 2;
  const cy = S / 2;
  const rOut = 246;
  const rMid = 178;
  const rIn = 128;

  const muc = chonCung != null ? CUNG_12[chonCung] : null;
  const f = (n: number) => n.toFixed(2);

  return (
    <div className="alt-tb-wrap">
      <div className="alt-tb-svg-box">
        <svg viewBox={`0 0 ${S} ${S}`} className="alt-tb-svg" role="group" aria-label={TRANG_CHU.vongThienBan}>
          {/* Vành khắc độ ngoài xoay chậm */}
          <g className="alt-tb-rot">
            <circle cx={cx} cy={cy} r={rOut} fill="none" stroke="var(--gold)" strokeWidth="1" opacity="0.55" />
            <circle cx={cx} cy={cy} r={rOut - 8} fill="none" stroke="var(--rule)" strokeWidth="1" strokeDasharray="2 5" />
            {Array.from({ length: 24 }, (_, k) => {
              const a = ((k * 15 - 90) * Math.PI) / 180;
              const r1 = k % 2 === 0 ? rOut - 9 : rOut - 5;
              return (
                <line
                  key={k}
                  x1={f(cx + r1 * Math.cos(a))}
                  y1={f(cy + r1 * Math.sin(a))}
                  x2={f(cx + rOut * Math.cos(a))}
                  y2={f(cy + rOut * Math.sin(a))}
                  stroke="var(--gold)"
                  strokeWidth={k % 2 === 0 ? "1.3" : "0.8"}
                  opacity="0.6"
                />
              );
            })}
          </g>

          {/* Nền đĩa 12 cung */}
          <circle cx={cx} cy={cy} r={rOut - 10} fill="var(--paper)" stroke="var(--line)" strokeWidth="1.2" />
          <circle cx={cx} cy={cy} r={rMid} fill="none" stroke="var(--rule)" strokeWidth="1" />
          <circle cx={cx} cy={cy} r={rIn} fill="var(--soft)" stroke="var(--gold)" strokeWidth="1.3" />

          {/* 12 cánh quạt cung */}
          {CUNG_12.map((c, i) => {
            const a1 = (((i * 30 - 15) - 90) * Math.PI) / 180;
            const a2 = (((i * 30 + 15) - 90) * Math.PI) / 180;
            const aMid = ((i * 30 - 90) * Math.PI) / 180;
            const x1o = f(cx + (rOut - 10) * Math.cos(a1));
            const y1o = f(cy + (rOut - 10) * Math.sin(a1));
            const x2o = f(cx + (rOut - 10) * Math.cos(a2));
            const y2o = f(cy + (rOut - 10) * Math.sin(a2));
            const x2i = f(cx + rIn * Math.cos(a2));
            const y2i = f(cy + rIn * Math.sin(a2));
            const x1i = f(cx + rIn * Math.cos(a1));
            const y1i = f(cy + rIn * Math.sin(a1));
            const d = `M ${x1o} ${y1o} A ${rOut - 10} ${rOut - 10} 0 0 1 ${x2o} ${y2o} L ${x2i} ${y2i} A ${rIn} ${rIn} 0 0 0 ${x1i} ${y1i} Z`;

            const active = chonCung === i;
            const rCung = (rOut - 10 + rMid) / 2;
            const rChi = (rMid + rIn) / 2;
            const tx = cx + rCung * Math.cos(aMid);
            const ty = cy + rCung * Math.sin(aMid);
            const cx2 = cx + rChi * Math.cos(aMid);
            const cy2 = cy + rChi * Math.sin(aMid);

            return (
              <g
                key={c.ten}
                className={`alt-tb-wedge${active ? " is-active" : ""}`}
                tabIndex={0}
                role="button"
                aria-pressed={active}
                aria-label={`Cung ${c.ten} (${c.chi})`}
                onMouseEnter={() => onChonCung(i)}
                onClick={() => onChonCung(active ? null : i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onChonCung(active ? null : i);
                  }
                }}
              >
                <path d={d} className="alt-tb-path" />
                <text x={f(tx)} y={f(ty - 4)} textAnchor="middle" className="alt-tb-han" lang="zh">{c.han}</text>
                <text x={f(tx)} y={f(ty + 11)} textAnchor="middle" className="alt-tb-ten">{c.ten}</text>
                <text x={f(cx2)} y={f(cy2 + 4)} textAnchor="middle" className="alt-tb-chi">{c.chi} {CHI_HAN[c.chi]}</text>
              </g>
            );
          })}

          {/* Tâm Thiên Bàn: lịch âm hôm nay hoặc ý nghĩa cung đang chọn */}
          <circle cx={cx} cy={cy} r={rIn - 6} fill="var(--paper)" stroke="var(--rule)" strokeWidth="1" />
        </svg>

        <div className="alt-tb-center" aria-live="polite">
          {muc ? (
            <>
              <span className="alt-tb-c-eyebrow">{muc.chi} · <span className="han" lang="zh">{muc.han}</span></span>
              <strong>Cung {muc.ten}</strong>
              <p>{CUNG[muc.ten]}.</p>
              <Link className="alt-tb-c-link" href="/lap-la-so?mon=tu-vi">{TRANG_CHU.lapTuViTat}</Link>
            </>
          ) : (
            <>
              <span className="alt-tb-c-eyebrow">{TRANG_CHU.amLichHomNay}</span>
              <strong className="alt-tb-c-day">{ngay.am.day}/{ngay.am.month}</strong>
              <span className="alt-tb-c-cc">{ngay.canChiNgay.label}</span>
              <p className="alt-tb-c-sub">{ngay.hoangDao ? "Ngày Hoàng đạo" : "Ngày Hắc đạo"} · Trực {ngay.truc.ten}</p>
            </>
          )}
        </div>
      </div>

      {/* Dải nút chọn nhanh cung (hỗ trợ bàn phím & điện thoại đạt vùng chạm 44px) */}
      <div className="alt-tb-pills" role="group" aria-label={TRANG_CHU.goiYThienBan}>
        {CUNG_12.map((c, i) => (
          <button
            key={c.ten}
            type="button"
            aria-pressed={chonCung === i}
            onClick={() => onChonCung(chonCung === i ? null : i)}
          >
            {c.ten}
          </button>
        ))}
      </div>
    </div>
  );
}
