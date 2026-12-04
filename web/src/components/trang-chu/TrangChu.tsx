"use client";
/* Trang chủ alt-thien-ban Vòng 2 (5 khối giàu chiều sâu):
   1. Hero 2 cột (0.9fr / 1.1fr): quầng sáng + 45 hạt sao, cột trái stagger 5 bước, cột phải Thiên Bàn 4 vòng + 12 huy hiệu đối xoay.
   2. Danh mục công cụ Mức 3 gọn 3 nhóm lớn bo mềm 16px, 0 liên kết rỗng.
   3. Lịch hôm nay, Cung Mặt Trời Bézier theo giờ thực UTC+7 & dải 12 canh giờ (1 hàng 12 cột / 6×2 mobile).
   4. Lưới thẻ lật 3D 12 con giáp (6×2 / 4×3 / 3×4) nối dữ liệu xemTuoiNhanh thật từ xem-tuoi.ts.
   5. Minh họa lá số Tử Vi 4×4 tự vẽ nét Tam hợp / Xung chiếu trên lá số giả chuẩn. */
import { useMemo, useState } from "react";
import Link from "next/link";
import { TRANG_CHU as C } from "@/chu/vi";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import BangLichNgay from "@/components/lich/BangLichNgay";
import { useHomNay } from "@/lib/lich/use-hom-nay";
import { xemTuoiNhanh } from "@/lib/lich/xem-tuoi";
import { duongDan, GIA_TU_VI } from "@/lib/ho-so";
import { CUNG, GRID, lap, mod, quanHe } from "@/lib/tuvi/core";
import { useReveal } from "@/lib/use-reveal";
import ThienBanSvg from "./ThienBanSvg";

const MAU_LA_SO = lap({
  lich: GIA_TU_VI.lich,
  d: GIA_TU_VI.d,
  gio: GIA_TU_VI.gio,
  gt: GIA_TU_VI.gt,
  ten: GIA_TU_VI.ten,
  nam: 2026,
});

// 45 hạt sao nền Hero tính tất định để khớp SSR/CSR 100%
const HAT_SAO = Array.from({ length: 45 }, (_, i) => {
  const x = ((i * 73 + 17) % 94) + 3;
  const y = ((i * 41 + 11) % 88) + 6;
  const s = i % 3 === 0 ? 3 : 2;
  const d = ((i * 0.37) % 4).toFixed(2);
  return { x: `${x}%`, y: `${y}%`, s, d: `${d}s` };
});

const NHOM_CONG_CU = [
  {
    han: "命",
    ten: "Mệnh lý & Lá số",
    moTa: "Lập lá số theo ngày giờ sinh, lưu trạng thái đọc trên đường dẫn và trích dẫn sách gốc.",
    links: [
      { han: "紫", ten: "Lá số Tử Vi Nam phái", href: "/lap-la-so?mon=tu-vi" },
      { han: "八", ten: "Bát Tự Tứ Trụ điều hậu", href: "/lap-la-so?mon=bat-tu" },
      { han: "樣", ten: "Xem thử lá số mẫu", href: duongDan(GIA_TU_VI, "tu-vi") },
    ],
  },
  {
    han: "曆",
    ten: "Lịch pháp & Chọn ngày",
    moTa: "Tra lịch âm dương Việt Nam UTC+7, 24 tiết khí, 12 canh giờ hoàng đạo và chọn ngày theo việc.",
    links: [
      { han: "日", ten: "Lịch vạn niên & 12 canh giờ", href: "/lich-van-nien" },
      { han: "換", ten: "Đổi ngày Âm – Dương", href: "/lich-van-nien?che=doi-ngay" },
      { han: "吉", ten: "Chọn ngày tốt theo tuổi", href: "/chon-ngay-tot" },
    ],
  },
  {
    han: "冊",
    ten: "Xem tuổi & Hồ sơ",
    moTa: "Tra cứu phong tục đầu năm theo năm sinh và quản lý bộ hồ sơ lưu gọn trên trình duyệt.",
    links: [
      { han: "歲", ten: "Xem tuổi, Thái Tuế, Tam Tai", href: "/xem-tuoi" },
      { han: "書", ten: "Hồ sơ lá số đã lập", href: "/ho-so" },
      { han: "理", ten: "Phương pháp & nguồn sách", href: "/phuong-phap" },
    ],
  },
] as const;

const CON_GIAP_12 = [
  { chi: "Tý", ten: "Chuột", han: "子", namChinh: 1996, namMau: "1984 · 1996 · 2008" },
  { chi: "Sửu", ten: "Trâu", han: "丑", namChinh: 1997, namMau: "1985 · 1997 · 2009" },
  { chi: "Dần", ten: "Hổ", han: "寅", namChinh: 1986, namMau: "1986 · 1998 · 2010" },
  { chi: "Mão", ten: "Mèo", han: "卯", namChinh: 1987, namMau: "1987 · 1999 · 2011" },
  { chi: "Thìn", ten: "Rồng", han: "辰", namChinh: 1988, namMau: "1988 · 2000 · 2012" },
  { chi: "Tỵ", ten: "Rắn", han: "巳", namChinh: 1989, namMau: "1989 · 2001 · 2013" },
  { chi: "Ngọ", ten: "Ngựa", han: "午", namChinh: 1990, namMau: "1978 · 1990 · 2002" },
  { chi: "Mùi", ten: "Dê", han: "未", namChinh: 1991, namMau: "1979 · 1991 · 2003" },
  { chi: "Thân", ten: "Khỉ", han: "申", namChinh: 1992, namMau: "1980 · 1992 · 2004" },
  { chi: "Dậu", ten: "Gà", han: "酉", namChinh: 1993, namMau: "1981 · 1993 · 2005" },
  { chi: "Tuất", ten: "Chó", han: "戌", namChinh: 1994, namMau: "1982 · 1994 · 2006" },
  { chi: "Hợi", ten: "Lợn", han: "亥", namChinh: 1995, namMau: "1983 · 1995 · 2007" },
] as const;

function ConGiap3D({ namAm, chiNam }: { namAm: number; chiNam: string }) {
  const [latIdx, setLatIdx] = useState<number | null>(null);
  const ds = useMemo(
    () =>
      CON_GIAP_12.map((g) => {
        const kq = xemTuoiNhanh(g.namChinh, "nam", namAm);
        return { ...g, kq };
      }),
    [namAm]
  );

  return (
    <section className="alt-sec alt-sec-alt vtc-reveal" id="con-giap">
      <div className="alt-in">
        <div className="alt-sec-head alt-sec-row">
          <div>
            <span className="alt-eyebrow">THẬP NHỊ ĐỊA CHI · NĂM {namAm}</span>
            <h2>
              Mười hai con giáp <em>trong năm nay</em>
            </h2>
            <p>Rê chuột hoặc chạm vào từng thẻ để lật xem Thái Tuế, Tam Tai và mở tra cứu chi tiết.</p>
          </div>
          <Link className="alt-btn-sec" href="/xem-tuoi">Tra theo năm sinh →</Link>
        </div>

        <div className="alt-cg-grid">
          {ds.map((g, idx) => {
            const laNamNay = g.chi === chiNam;
            const dangLat = latIdx === idx;
            return (
              <article
                key={g.chi}
                className={`cg-card${laNamNay ? " is-namnay" : ""}${dangLat ? " is-lat" : ""}`}
              >
                <div className="cg-inner">
                  {/* Mặt trước sáng */}
                  <div className="cg-face cg-truoc">
                    {laNamNay ? <span className="cg-badge-nam">Năm {namAm}</span> : null}
                    <span className="cg-han han" lang="zh" aria-hidden="true">{g.han}</span>
                    <h3>Tuổi {g.chi}</h3>
                    <p className="cg-con">Con {g.ten}</p>
                    <p className="cg-nam">{g.namMau}</p>
                    <button
                      type="button"
                      className="cg-flip-btn"
                      aria-expanded={dangLat}
                      aria-label={`Lật xem vận tuổi ${g.chi} năm ${namAm}`}
                      onClick={() => setLatIdx(dangLat ? null : idx)}
                    >
                      Lật xem năm {namAm} ↻
                    </button>
                  </div>

                  {/* Mặt sau sơn mài tối */}
                  <div className="cg-face cg-sau">
                    <div className="cg-sau-head">
                      <strong>Tuổi {g.chi}</strong>
                      <span>{g.kq.canChiSinh}</span>
                    </div>
                    <p className="cg-sau-menh">{g.kq.napAmSinh.ten}</p>
                    <ul className="cg-sau-meta">
                      <li>
                        <b>Thái Tuế:</b> {g.kq.thaiTue.pham ? g.kq.thaiTue.loai : "Không phạm"}
                      </li>
                      <li>
                        <b>Tam Tai:</b> {g.kq.tamTai.pham ? `Năm thứ ${g.kq.tamTai.namThu}` : "Không phạm"}
                      </li>
                    </ul>
                    <div className="cg-sau-act">
                      <Link href={`/xem-tuoi?nam=${g.namChinh}`} className="cg-sau-link">
                        Xem tuổi {g.namChinh} →
                      </Link>
                      <button
                        type="button"
                        className="cg-unflip-btn"
                        aria-label={`Đóng mặt sau tuổi ${g.chi}`}
                        onClick={() => setLatIdx(null)}
                      >
                        Lật lại
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function MinhHoa4x4() {
  const [sel, setSel] = useState<number>(MAU_LA_SO.life);
  const q = useMemo(() => quanHe(sel), [sel]);
  const pChon = MAU_LA_SO.palaces[sel];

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
        <h2>
          {C.minhHoaTieuDe} <em>tự vẽ tia</em>
        </h2>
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
          <Link className="alt-btn-pri alt-cta-shimmer" href={duongDan(GIA_TU_VI, "tu-vi")}>{C.moTronLaSoMau}</Link>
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
          <svg key={sel} className="alt-mini-svg" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true">
            <line x1={x0} y1={y0} x2={xa} y2={ya} className="alt-tia-th" />
            <line x1={x0} y1={y0} x2={xb} y2={yb} className="alt-tia-th" />
            <line x1={xa} y1={ya} x2={xb} y2={yb} className="alt-tia-th alt-tia-th-day" />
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
  const { ngay, canhGioHienTai, phutTrongNgay } = useHomNay();
  const [chonCung, setChonCung] = useState<number | null>(null);
  useReveal();

  return (
    <div className="alt-page">
      <ThanhDau />
      <main id="noi-dung" className="alt-main">
        {/* Khối 1: Hero 2 cột (0.9fr / 1.1fr) + Thiên Bàn 4 vòng đồng tâm */}
        <section className="alt-hero">
          <div className="alt-hero-sky" aria-hidden="true">
            {HAT_SAO.map((st, idx) => (
              <i
                key={idx}
                className="alt-star"
                style={{ left: st.x, top: st.y, width: st.s, height: st.s, animationDelay: st.d }}
              />
            ))}
          </div>

          <div className="alt-in alt-hero-grid">
            <div className="alt-hero-l">
              <p className="alt-eyebrow alt-stagger" style={{ animationDelay: "0s" }}>{C.nhanDan}</p>
              <h1 className="alt-h1 alt-stagger" style={{ animationDelay: "0.12s" }}>
                {C.tieuDeChinh}
                <em className="gold-text">{C.tieuDeNghieng}</em>
              </h1>
              <p className="alt-hero-p alt-stagger" style={{ animationDelay: "0.24s" }}>{C.moTa}</p>
              <div className="alt-hero-cta alt-stagger" style={{ animationDelay: "0.36s" }}>
                <Link className="alt-btn-pri alt-cta-shimmer alt-cta-auto" href="/lap-la-so">{C.ctaChinh} →</Link>
                <a className="alt-btn-sec" href="#lich-hom-nay">{C.ctaPhu}</a>
              </div>
              <dl className="alt-stats alt-stagger" style={{ animationDelay: "0.48s" }}>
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

        {/* Khối 2: Danh mục công cụ Mức 3 (3 nhóm lớn, 0 liên kết rỗng) */}
        <section className="alt-sec alt-sec-alt vtc-reveal">
          <div className="alt-in">
            <div className="alt-sec-head">
              <span className="alt-eyebrow">CÔNG CỤ CỐT LÕI</span>
              <h2>
                {C.danhMucTieuDe} <em>Mức 3</em>
              </h2>
              <p>{C.danhMucMoTa}</p>
            </div>
            <div className="alt-tools-grid">
              {NHOM_CONG_CU.map((m) => (
                <article key={m.ten} className="alt-tool-card khung-kep">
                  <div className="alt-tool-head">
                    <span className="alt-tool-badge han" lang="zh" aria-hidden="true">{m.han}</span>
                    <div>
                      <h3>{m.ten}</h3>
                      <p>{m.moTa}</p>
                    </div>
                  </div>
                  <ul className="alt-tool-links">
                    {m.links.map((lk) => (
                      <li key={lk.href}>
                        <Link href={lk.href}>
                          <span className="alt-tool-chip han" lang="zh" aria-hidden="true">{lk.han}</span>
                          <span>{lk.ten}</span>
                          <i aria-hidden="true">→</i>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Khối 3: Lịch hôm nay & 12 canh giờ + Cung Mặt Trời Bézier */}
        <section className="alt-sec vtc-reveal" id="lich-hom-nay">
          <div className="alt-in">
            <div className="alt-sec-head alt-sec-row">
              <div>
                <span className="alt-eyebrow">HOÀNG ĐẠO · TIẾT KHÍ · 12 CANH GIỜ</span>
                <h2>
                  Lịch hôm nay <em>và 12 canh giờ</em>
                </h2>
                <p>{C.lichHomNayMoTa}</p>
              </div>
              <Link className="alt-btn-sec" href="/lich-van-nien">{C.moLichDayDu}</Link>
            </div>
            <BangLichNgay ngay={ngay} canhGioHienTai={canhGioHienTai} phutTrongNgay={phutTrongNgay} />
          </div>
        </section>

        {/* Khối 4: Lật thẻ 3D 12 con giáp nối xem-tuoi.ts thật */}
        <ConGiap3D namAm={ngay.am.year} chiNam={ngay.canChiNam.chi} />

        {/* Khối 5: Minh họa lá số Tử Vi 4×4 tự vẽ tia */}
        <section className="alt-sec vtc-reveal">
          <div className="alt-in">
            <MinhHoa4x4 />
          </div>
        </section>
      </main>
      <ChanTrang />
    </div>
  );
}
