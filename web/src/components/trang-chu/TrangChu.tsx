"use client";
/* Trang chủ alt-thien-ban (Mức 3):
   1. Hero 2 cột: trái thông điệp & CTA, phải Vòng Thiên Bàn 12 cung tương tác.
   2. Danh mục 6 công cụ Mức 3 (không liên kết rỗng, không mục giải trí).
   3. Lịch hôm nay & 12 canh giờ + Cung Mặt Trời.
   4. Minh họa lá số Tử Vi 4×4 tương tác Tam hợp & Xung chiếu trên lá số giả chuẩn. */
import { useMemo, useState } from "react";
import Link from "next/link";
import { TRANG_CHU as C } from "@/chu/vi";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import BangLichNgay from "@/components/lich/BangLichNgay";
import { useHomNay } from "@/lib/lich/use-hom-nay";
import { duongDan, GIA_TU_VI } from "@/lib/ho-so";
import { CUNG, GRID, lap, mod, quanHe } from "@/lib/tuvi/core";
import ThienBanSvg from "./ThienBanSvg";

const MAU_LA_SO = lap({
  lich: GIA_TU_VI.lich,
  d: GIA_TU_VI.d,
  gio: GIA_TU_VI.gio,
  gt: GIA_TU_VI.gt,
  ten: GIA_TU_VI.ten,
  nam: 2026,
});

function MinhHoa4x4() {
  const [sel, setSel] = useState<number>(MAU_LA_SO.life);
  const q = useMemo(() => quanHe(sel), [sel]);
  const pChon = MAU_LA_SO.palaces[sel];

  // Tọa độ tâm của từng ô 4×4 trên không gian 0..400 để vẽ tia Tam hợp (nét liền) & Xung chiếu (nét đứt)
  const tamO = (i: number): [number, number] => {
    const [row, col] = GRID[i];
    return [(col - 0.5) * 100, (row - 0.5) * 100];
  };
  const [x0, y0] = tamO(sel);
  const [xx, yx] = tamO(q.xung);
  const [xa, ya] = tamO(q.tamHop[0]);
  const [xb, yb] = tamO(q.tamHop[1]);

  return (
    <div className="alt-mh-grid">
      <div className="alt-mh-info">
        <span className="alt-eyebrow">{C.minhHoaPhu}</span>
        <h2>{C.minhHoaTieuDe}</h2>
        <p>{C.minhHoaMoTa}</p>

        <div className="alt-mh-card khung-kep" aria-live="polite">
          <div className="alt-mh-card-h">
            <strong>Cung {pChon.name}</strong>
            <span>{pChon.cc}{pChon.body ? " · Thân cư" : ""}</span>
          </div>
          <p className="alt-mh-y">{CUNG[pChon.name]}.</p>
          <p className="alt-mh-sao">
            <b>Chính tinh:</b>{" "}
            {pChon.major.length
              ? pChon.major.map((s) => `${s.name}${s.br ? ` (${s.br})` : ""}`).join(", ")
              : `Vô chính diệu (mượn ${MAU_LA_SO.palaces[mod(pChon.i + 6)].major.map((s) => s.name).join(", ") || "không"})`}
          </p>
          <p className="alt-mh-rel">
            <span className="alt-leg-th">Nét liền: Tam hợp ({MAU_LA_SO.palaces[q.tamHop[0]].name}, {MAU_LA_SO.palaces[q.tamHop[1]].name})</span>
            <span className="alt-leg-xc">Nét đứt: Xung chiếu ({MAU_LA_SO.palaces[q.xung].name})</span>
          </p>
        </div>

        <p className="alt-mh-note">{C.minhHoaGhiChu}</p>
        <div className="alt-mh-act">
          <Link className="alt-btn-pri" href={duongDan(GIA_TU_VI, "tu-vi")}>{C.moTronLaSoMau}</Link>
          <Link className="alt-btn-sec" href="/lap-la-so?mon=tu-vi">Lập lá số của bạn</Link>
        </div>
      </div>

      <div className="alt-mini-wrap khung-kep">
        <div className="alt-mini-grid" role="group" aria-label="Bàn lá số Tử Vi 4×4 tương tác">
          {MAU_LA_SO.palaces.map((p) => {
            const [r, col] = GRID[p.i];
            const rel =
              p.i === sel
                ? "goc"
                : p.i === q.xung
                  ? "xung"
                  : q.tamHop.includes(p.i)
                    ? "tamhop"
                    : "xa";
            return (
              <button
                key={p.i}
                type="button"
                className={`alt-mini-cell${p.life ? " is-life" : ""}`}
                data-rel={rel}
                aria-pressed={p.i === sel}
                style={{ gridRow: r, gridColumn: col }}
                onClick={() => setSel(p.i)}
              >
                <span className="alt-mc-top">
                  <small>{p.cc}</small>
                  <b>{p.name}</b>
                </span>
                <span className="alt-mc-sao">
                  {p.major.length ? p.major.map((s) => s.name).join(" · ") : "Vô chính diệu"}
                </span>
              </button>
            );
          })}
          <div className="alt-mini-center">
            <span className="han" lang="zh" aria-hidden="true">紫微斗數</span>
            <b>LÁ SỐ MẪU</b>
            <small>19/09/1990 · 20:00 · Nam</small>
            <small>{MAU_LA_SO.cuc}</small>
          </div>
          <svg className="alt-mini-svg" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true">
            <line x1={x0} y1={y0} x2={xa} y2={ya} className="alt-tia-th" />
            <line x1={x0} y1={y0} x2={xb} y2={yb} className="alt-tia-th" />
            <line x1={xa} y1={ya} x2={xb} y2={yb} className="alt-tia-th-day" />
            <line x1={x0} y1={y0} x2={xx} y2={yx} className="alt-tia-xc" />
            <circle cx={x0} cy={y0} r="4.5" fill="var(--son)" />
            <circle cx={xa} cy={ya} r="3.5" fill="var(--son)" />
            <circle cx={xb} cy={yb} r="3.5" fill="var(--son)" />
            <circle cx={xx} cy={yx} r="3.5" fill="var(--gold)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function TrangChu() {
  const { ngay, canhGioHienTai } = useHomNay();
  const [chonCung, setChonCung] = useState<number | null>(null);

  return (
    <div className="alt-page">
      <ThanhDau />
      <main id="noi-dung" className="alt-main">
        {/* Khối Hero Thiên Bàn */}
        <section className="alt-hero">
          <div className="alt-in alt-hero-grid">
            <div className="alt-hero-l">
              <p className="alt-eyebrow">{C.nhanDan}</p>
              <h1 className="alt-h1">
                {C.tieuDeChinh}
                <em>{C.tieuDeNghieng}</em>
              </h1>
              <p className="alt-hero-p">{C.moTa}</p>
              <div className="alt-hero-cta">
                <Link className="alt-btn-pri" href="/lap-la-so">{C.ctaChinh}</Link>
                <a className="alt-btn-sec" href="#lich-hom-nay">{C.ctaPhu}</a>
              </div>
              <dl className="alt-stats">
                {C.chiSo.map((x) => (
                  <div key={x.so}>
                    <dt>{x.so}</dt>
                    <dd>{x.nhan}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="alt-hero-r">
              <ThienBanSvg ngay={ngay} chonCung={chonCung} onChonCung={setChonCung} />
            </div>
          </div>
        </section>

        {/* Khối 1: Danh mục công cụ Mức 3 */}
        <section className="alt-sec alt-sec-alt">
          <div className="alt-in">
            <div className="alt-sec-head">
              <span className="alt-eyebrow">SÁU CÔNG CỤ CỐT LÕI</span>
              <h2>{C.danhMucTieuDe}</h2>
              <p>{C.danhMucMoTa}</p>
            </div>
            <div className="alt-tools-grid">
              {C.congCu.map((m) => (
                <Link key={m.k} href={m.href} className="alt-tool-card khung-kep">
                  <div className="alt-tool-top">
                    <span className="alt-tool-han han" lang="zh" aria-hidden="true">{m.han}</span>
                    <span className="alt-tool-phu">{m.phu}</span>
                  </div>
                  <h3>{m.ten}</h3>
                  <p>{m.moTa}</p>
                  <span className="alt-tool-go" aria-hidden="true">Mở công cụ →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Khối 2: Lịch hôm nay & 12 canh giờ */}
        <section className="alt-sec" id="lich-hom-nay">
          <div className="alt-in">
            <div className="alt-sec-head alt-sec-row">
              <div>
                <span className="alt-eyebrow">HOÀNG ĐẠO · TIẾT KHÍ · 12 CANH GIỜ</span>
                <h2>{C.lichHomNayTieuDe}</h2>
                <p>{C.lichHomNayMoTa}</p>
              </div>
              <Link className="alt-btn-sec" href="/lich-van-nien">{C.moLichDayDu}</Link>
            </div>
            <BangLichNgay ngay={ngay} canhGioHienTai={canhGioHienTai} />
          </div>
        </section>

        {/* Khối 3: Minh họa lá số Tử Vi 4×4 */}
        <section className="alt-sec alt-sec-alt">
          <div className="alt-in">
            <MinhHoa4x4 />
          </div>
        </section>
      </main>
      <ChanTrang />
    </div>
  );
}
