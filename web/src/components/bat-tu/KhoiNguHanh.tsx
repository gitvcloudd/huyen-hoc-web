"use client";
/* Khối Ngũ hành của khay (YEU_CAU_VIEC2.md mục 5 và 8): vòng ngũ hành, thanh lực "máy đo", thanh vượng/nhược 5 nấc,
   các chip Cách, Dụng, Hỉ, Kỵ. Lực lấy từ phieu_may.json; Dụng, Hỉ, Kỵ chỉ lấy từ dòng NỀN của phiếu luận. */
import { BAT_TU as C } from "@/chu/vi";
import { HANH, MA_HANH, NAC, hanhCua, nacThan, type Hanh, type PhieuMay } from "@/lib/bat-tu/phieu";

/** Thứ tự tương sinh quanh vòng, Hỏa ở đỉnh, đi theo chiều kim đồng hồ: Hỏa → Thổ → Kim → Thủy → Mộc. */
const VONG: Hanh[] = ["Hỏa", "Thổ", "Kim", "Thủy", "Mộc"];
const tachHanh = (s?: string) => (s || "").split(/[,;\s]+/).map((x) => x.trim()).filter((x): x is Hanh => (HANH as readonly string[]).includes(x));
const phanTram = (v: number) => `${Math.round(v * 100)}%`;

export type Nen = { cach?: string; dung: Hanh[]; hi: Hanh[]; ky: Hanh[] } | null;
export const docNen = (nen?: Record<string, string>): Nen => (nen ? { cach: nen["cách"], dung: tachHanh(nen["dụng"]), hi: tachHanh(nen["hỉ"]), ky: tachHanh(nen["kỵ"]) } : null);

export default function KhoiNguHanh({ may, nhatChu, nen, thanBai }: { may: PhieuMay; nhatChu: string; nen: Nen; thanBai?: string }) {
  const luc = may.luc_ngu_hanh;
  const max = Math.max(...HANH.map((h) => luc[h] || 0), 0.01);
  const hNC = hanhCua(nhatChu) as Hanh;
  const cx = 195, cy = 158, R = 80, rMax = 33, rMin = 12;
  const pos = VONG.map((h, i) => { const a = (-90 + i * 72) * (Math.PI / 180); return { h, x: cx + R * Math.cos(a), y: cy + R * Math.sin(a), a }; });
  const rCua = (h: Hanh) => Math.max(rMin, rMax * Math.sqrt((luc[h] || 0) / max));
  const vai = (h: Hanh) => (nen?.dung.includes(h) ? "dung" : nen?.hi.includes(h) ? "hi" : nen?.ky.includes(h) ? "ky" : "");
  // cung tương sinh: theo vòng, từ mép nút này tới mép nút kế, có mũi tên
  const cung = pos.map((a, i) => {
    const b = pos[(i + 1) % 5];
    const g1 = a.a + (rCua(a.h) + 6) / R, g2 = b.a - (rCua(b.h) + 8) / R + (i === 4 ? Math.PI * 2 : 0);
    const p1 = [cx + R * Math.cos(g1), cy + R * Math.sin(g1)], p2 = [cx + R * Math.cos(g2), cy + R * Math.sin(g2)];
    return `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}A${R} ${R} 0 0 1 ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  });
  // ngôi sao tương khắc: nối mỗi nút với nút cách một
  const sao = pos.map((a, i) => { const b = pos[(i + 2) % 5]; return `M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}`; }).join("");
  const nac = nacThan(thanBai || may.cach_may?.than || "");
  const tomTat = C.tomTatLuc(HANH.map((h) => `${h} ${phanTram(luc[h] || 0)}`).join(", "), nhatChu, hNC) + (nen ? C.tomTatNen(nen.dung.join(", "), nen.hi.join(", "), nen.ky.join(", ")) : "");
  const cachMay = may.cach_may?.cach;
  const cachSach = nen?.cach && !/^[A-ZĐ]{2,4}-\d+[a-z]?$/i.test(nen.cach.trim()) ? nen.cach : undefined;
  return (
    <section className="bt-nh" aria-label={C.nguHanh}>
      <div className="bt-nh-vong">
        <svg viewBox="0 0 390 300" role="img" aria-label={tomTat}>
          <defs>
            <marker id="bt-mui" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L8 4L0 8z" fill="var(--ink3)" /></marker>
          </defs>
          <path className="bt-khac" d={sao} />
          {cung.map((d, i) => <path key={i} className="bt-sinh" d={d} markerEnd="url(#bt-mui)" />)}
          {pos.map(({ h, x, y, a }) => {
            const r = rCua(h), m = MA_HANH[h], v = vai(h);
            const D = R + r + (v === "dung" ? 10 : v ? 7 : 0) + 6, ax = cx + D * Math.cos(a), ay = cy + D * Math.sin(a), sa = Math.sin(a);
            const neo = Math.cos(a) > 0.3 ? "start" : Math.cos(a) < -0.3 ? "end" : "middle";
            const lx = ax + (neo === "start" ? 2 : neo === "end" ? -2 : 0), ly = sa < -0.5 ? ay - 14 : sa > 0.5 ? ay + 12 : ay - 1;
            return (
              <g key={h} data-h={m}>
                {v === "dung" ? <><circle className="bt-vo" cx={x} cy={y} r={r + 5} /><circle className="bt-vo" cx={x} cy={y} r={r + 9} /></> : null}
                {v === "hi" ? <circle className="bt-vo" cx={x} cy={y} r={r + 6} /> : null}
                {v === "ky" ? <circle className="bt-vo ky" cx={x} cy={y} r={r + 6} /> : null}
                <circle className="bt-nut" cx={x} cy={y} r={r} />
                <text className="bt-nh-t" x={lx} y={ly} textAnchor={neo}>{h}{h === hNC ? <tspan className="bt-nh-nc">{C.nhatChuNho}</tspan> : null}</text>
                <text className="bt-nh-p" x={lx} y={ly + 16} textAnchor={neo}>{phanTram(luc[h] || 0)}{v ? ` · ${{ dung: C.dung, hi: C.hi, ky: C.ky }[v]}` : ""}</text>
              </g>
            );
          })}
        </svg>
        <div className="bt-luc" aria-hidden="true">
          {HANH.map((h) => <i key={h} data-h={MA_HANH[h]} style={{ flexGrow: luc[h] || 0 }} title={`${h} ${phanTram(luc[h] || 0)}`} />)}
        </div>
        {!nen ? <p className="bt-luc-n">{C.chuaDanhDau}</p> : null}
        {nen ? <p className="bt-vo-cg"><span><i className="d" aria-hidden="true" />{C.vongDoi}</span><span><i className="hi" aria-hidden="true" />{C.vongDon}</span><span><i className="k" aria-hidden="true" />{C.vongDut}</span></p> : null}
      </div>
      <div className="bt-nh-ben">
        <div className="bt-luc-bars" aria-label={C.mayDo}>
          {HANH.map((h) => {
            const v = luc[h] || 0;
            const tl = Math.max(4, Math.min(100, Math.round((v / max) * 100)));
            return (
              <div key={h} className="bt-luc-row" data-h={MA_HANH[h]}>
                <span className="bt-luc-ten">{h}</span>
                <span className="bt-luc-track" aria-hidden="true"><i style={{ ["--w" as string]: `${tl}%` }} /></span>
                <span className="bt-luc-val">{phanTram(v)}</span>
              </div>
            );
          })}
        </div>
        <div className="bt-vn" data-h={MA_HANH[hNC]}>
          <p className="bt-nh-h">{C.thanVuong}</p>
          <ol aria-label={C.nhatChuNac(NAC[nac])}>
            {NAC.map((t, i) => <li key={t} className={i === nac ? "on" : undefined} aria-current={i === nac ? "true" : undefined}><i aria-hidden="true" /><span>{t}</span></li>)}
          </ol>
          <p className="bt-vn-n">{thanBai ? C.theoPhieu : C.theoMay}</p>
        </div>
        <div className="bt-nen-c">
          {cachSach || cachMay ? <span className="bt-c"><small>{C.cach}</small><b>{cachMay || cachSach}</b>{cachSach && cachSach !== cachMay ? <em>{cachSach}</em> : null}</span> : null}
          {nen ? ([[C.dung, nen.dung], [C.hi, nen.hi], [C.ky, nen.ky]] as const).map(([t, ds]) => ds.length ? (
            <span key={t} className="bt-c"><small>{t}</small>{ds.map((h) => <b key={h} data-h={MA_HANH[h]} className="bt-c-h">{h}</b>)}</span>
          ) : null) : null}
        </div>
        <p className="bt-nh-luuy">
          Phần trăm chỉ đo độ có mặt của tám chữ trên bàn. Không tự suy thiếu hành nào là phải đi bù màu sắc hay đồ vật hành đó; hành hợp hay kỵ xét theo mùa sinh và toàn bài.
        </p>
      </div>
    </section>
  );
}
