"use client";

import { useMemo, useRef, useState } from "react";
import NetKhac from "@/components/khung/NetKhac";
import { preload } from "react-dom";
import Link from "next/link";
import { kinhDoMatTroi, TIET_KHI_TABLE } from "@nhatnguyet/am-lich";
import { TRANG_CHU as C } from "@/chu/vi";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import BangLichNgay from "@/components/lich/BangLichNgay";
import { useHomNay } from "@/lib/lich/use-hom-nay";
import { xemTuoiNhanh } from "@/lib/lich/xem-tuoi";
import ThienVienDiaPhuongSvg from "./ThienVienDiaPhuongSvg";
import { ChuTrienDiaChi, LinhThuCoDai, THAP_NHI_GIAP } from "./linh-thu-trien";

const PHONG_MAN_DAU = [
  new URL("../../../node_modules/@fontsource/tinos/files/tinos-latin-700-normal.woff2", import.meta.url).href,
  new URL("../../../node_modules/@fontsource/tinos/files/tinos-vietnamese-700-normal.woff2", import.meta.url).href,
  new URL("../../../node_modules/@fontsource/tinos/files/tinos-latin-700-italic.woff2", import.meta.url).href,
  new URL("../../../node_modules/@fontsource/tinos/files/tinos-vietnamese-700-italic.woff2", import.meta.url).href,
] as const;

const TAI_TRANH = `(() => {
  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "image";
  link.fetchPriority = "high";
  const theme = document.documentElement.dataset.theme === "toi" ? "toi" : "sang";
  link.href = "/tranh/nen-lam-ngoc-" + theme + ".webp";
  document.head.appendChild(link);
})();`;

const QUYEN = [
  {
    mon: "tu-vi", href: "/tu-vi", nhan: "Quyển Giáp · Tinh đẩu", han: "12 cung · Tam hợp · Tứ hóa",
    ten: "Tử Vi Đẩu Số Nam Phái",
    moTa: "Lập mười hai cung theo Tam hợp và Tứ Hóa. Đọc mười ba chương luận giải, từ tính cách và sự nghiệp đến nhà đất, gia đình.",
    trich: "Bạn có dáng của người đứng đầu: tự trọng, quen tự quyết, không thích bị sai bảo.",
    ghiChu: "Đối chiếu 4.127 luật từ 14 bộ sách gốc", nut: "Bước vào Quyển Tử Vi",
  },
  {
    mon: "bat-tu", href: "/bat-tu", nhan: "Quyển Ất · Khí hậu", han: "Tứ trụ · Tiết khí · Điều hậu",
    ten: "Bát Tự Tử Bình Điều Hậu",
    moTa: "Xem bốn trụ theo tiết khí, tra nghĩa từng chữ và theo dõi đại vận, lưu niên, lưu nguyệt.",
    trich: "Bạn có vẻ ngoài điềm tĩnh, sống sâu sắc và giữ nhiều dự định dài hơi từ sớm.",
    ghiChu: "10 chương luận nền · Luận sâu từng bước", nut: "Bước vào Quyển Bát Tự",
  },
] as const;

const TIEN_ICH = [
  { han: "lich", ten: "Nhật lịch & 12 canh giờ", moTa: "Âm dương lịch Việt Nam UTC+7 và mốc tiết khí", href: "/lich-van-nien" },
  { han: "cat", ten: "Chọn ngày tốt", moTa: "Lọc ngày theo việc, trực, sao và tuổi gia chủ", href: "/chon-ngay-tot" },
  { han: "nien", ten: "Phong tục xem tuổi", moTa: "Nạp âm, Thái Tuế, Tam Tai và xông đất đầu năm", href: "/xem-tuoi" },
] as const;

const SAO = [[78, 98], [118, 76], [158, 86], [194, 98], [222, 122], [262, 114], [284, 85]] as const;
const TU_TRU = [
  { ten: "Năm", can: "戊", chi: "寅", hanh: "tho" },
  { ten: "Tháng", can: "壬", chi: "戌", hanh: "thuy" },
  { ten: "Nhật chủ", can: "丙", chi: "午", hanh: "hoa" },
  { ten: "Giờ", can: "乙", chi: "未", hanh: "moc" },
] as const;

function BiaSach({ tuVi }: { tuVi: boolean }) {
  return tuVi ? (
    <svg className="book-tinh-do" viewBox="0 0 620 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="#72A1B1"><path opacity=".25" d="M0 130C90 62 150 102 240 120S420 80 620 108V160H0Z"/><path opacity=".45" d="M0 148C130 106 180 160 300 132S470 114 620 138V160H0Z"/><path opacity=".70" d="M0 158C140 126 190 150 290 150S490 130 620 153V160H0Z"/></g>
      <path d="M-30 150A260 260 0 0 1 490 150M-15 150A245 245 0 0 1 475 150" fill="none" stroke="#E5C175" opacity=".36"/>
      <path d="M254 137c24-7 48-7 72 0m-56 9c20-5 42-5 62 0" fill="none" stroke="#FAFDFE" strokeWidth="1" opacity=".26"/>
      <g className="book-bac-dau">
        <polyline points={SAO.map(([x, y]) => x + "," + y).join(" ")} />
        {SAO.map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.4" />)}
      </g>
      <g className="book-tam-phuong" transform="translate(454 84) scale(0.84)">
        <circle r="64" /><circle r="48" className="book-vong-dut" />
        <path d="M0-56 50 28-50 28Z" />
        <path className="book-net-xung" d="M0-56V64" />
        <circle cy="-56" r="4.8" className="book-sao-menh" />
        <circle cx="-50" cy="28" r="3.8" /><circle cx="50" cy="28" r="3.8" /><circle cy="64" r="3.8" />
      </g>
    </svg>
  ) : (
    <>
      <svg className="book-son-thuy" viewBox="0 0 620 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><radialGradient id="bt-sun"><stop stopColor="#F4D996" stopOpacity=".6"/><stop offset="1" stopColor="#E5C175" stopOpacity="0"/></radialGradient></defs><circle cx="156" cy="64" r="26" fill="url(#bt-sun)"/>
        <path fill="#669CA9" opacity=".4" d="M0 118C50 114 65 42 104 65S153 103 191 63 245 46 278 83 352 101 400 68 514 88 620 61V160H0Z"/>
        <path fill="#39788E" opacity=".65" d="M0 138C65 136 96 70 138 88S198 133 243 96 313 86 359 111 483 80 620 100V160H0Z"/>
        <path fill="#143C52" d="M0 154C73 131 100 145 146 129S221 112 269 140 400 115 470 142 560 125 620 144V160H0Z"/>
        <path d="M19 113C57 97 78 57 104 65S153 103 191 63M8 150h78m-45 5h93m20-5h63" fill="none" stroke="#E5C175" strokeWidth=".8" opacity=".55"/>
      </svg>
      <div className="book-tu-tru" aria-hidden="true">
        {TU_TRU.map((tru) => (
          <div key={tru.ten} data-h={tru.hanh} className="book-tru">
            <b>{tru.ten}</b><span className="han" lang="zh-Hant">{tru.can}</span><span className="han" lang="zh-Hant">{tru.chi}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function SongQuyen() {
  return (
    <section className="alt-sec home-books" aria-labelledby="home-books-title">
      <div className="alt-in">
        <div className="home-books-head">
          <div>
            <span className="alt-eyebrow">Song quyển trụ cột</span>
            <h2 id="home-books-title">Hai cõi khảo cứu trong cùng một gác sách</h2>
          </div>
          <p>Mỗi môn có một cách lập lá số và một bộ luận riêng. Bạn có thể đọc bài trước rồi mở căn cứ sách khi cần.</p>
        </div>
        <div className="book-grid">
          {QUYEN.map((q) => (
            <article key={q.mon} className={`book-card book-card-${q.mon}`}>
              <div className="book-art">
                <BiaSach tuVi={q.mon === "tu-vi"} />
                <span className="book-nhan">{q.nhan}</span>
              </div>
              <div className="book-body">
                <div className="book-title"><h3>{q.ten}</h3><span className="book-phu">{q.han}</span></div>
                <p>{q.moTa}</p>
                <blockquote>“{q.trich}”</blockquote>
                <div className="book-foot">
                  <span>{q.ghiChu}</span>
                  <Link href={q.href}>{q.nut} <span aria-hidden="true">→</span></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <nav className="trio-grid" aria-label="Tiện ích lịch pháp">
          {TIEN_ICH.map((t) => (
            <Link key={t.href} href={t.href} className="trio-cell">
              <span className="trio-an"><NetKhac loai={t.han} /></span>
              <span><strong>{t.ten}</strong><small>{t.moTa}</small></span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

function DaiTietKhi({ kinhDo, index }: { kinhDo: number; index: number }) {
  const soTiet = TIET_KHI_TABLE.length;
  const tietXungQuanh = Array.from({ length: 7 }, (_, i) => TIET_KHI_TABLE[(index + i - 2 + soTiet) % soTiet]);
  return (
    <div className="ecliptic-bar" role="group" aria-label="Hoàng đạo 24 tiết khí">
      <p className="ecliptic-label">Hoàng đạo 24 tiết khí · Kinh độ {Math.floor(kinhDo)}°</p>
      <ul>
        {tietXungQuanh.map((tiet, viTri) => (
          <li key={viTri} aria-current={tiet.index === index ? "true" : undefined}>{tiet.ten}</li>
        ))}
      </ul>
      <span className="ecliptic-tz">Giờ Việt Nam UTC+7</span>
    </div>
  );
}

function ConGiap3D({ namAm, chiNam }: { namAm: number; chiNam: string }) {
  const [latIdx, setLatIdx] = useState<number | null>(null);
  const luoi = useRef<HTMLDivElement>(null);

  function doiMat(idx: number, lat: boolean) {
    setLatIdx(lat ? idx : null);
    const nut = lat ? ".cg-unflip-btn" : ".cg-flip-btn";
    requestAnimationFrame(() => {
      luoi.current?.querySelector<HTMLButtonElement>(`[data-giap="${idx}"] ${nut}`)?.focus({ preventScroll: true });
    });
  }
  const ds = useMemo(
    () =>
      THAP_NHI_GIAP.map((g) => {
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
            <p>Lật từng thẻ để xem Thái Tuế, Tam Tai và tra cứu theo năm sinh.</p>
          </div>
          <Link className="alt-btn-sec" href="/xem-tuoi">Tra theo năm sinh →</Link>
        </div>

        <div className="alt-cg-grid" ref={luoi}>
          {ds.map((g, idx) => {
            const laNamNay = g.chi === chiNam;
            const dangLat = latIdx === idx;
            return (
              <article
                key={g.chi}
                data-giap={idx}
                onKeyDown={(e) => {
                  if (e.key === "Escape" && dangLat) {
                    e.preventDefault();
                    doiMat(idx, false);
                  }
                }}
                className={`cg-card${laNamNay ? " is-namnay" : ""}${dangLat ? " is-lat" : ""}`}
              >
                <div className="cg-inner">
                  <div className="cg-face cg-truoc">
                    {laNamNay ? <span className="cg-badge-nam">Năm {namAm}</span> : null}
                    <ChuTrienDiaChi idx={idx} className="cg-trien" aria-hidden="true" />
                    <div className="cg-hinh" aria-hidden="true">
                      <LinhThuCoDai idx={idx} className="cg-thu" />
                    </div>
                    <h3>Tuổi {g.chi}</h3>
                    <p className="cg-con">Con {g.ten}</p>
                    <p className="cg-nam">{g.namMau}</p>
                    <button
                      type="button"
                      className="cg-flip-btn"
                      aria-expanded={dangLat}
                      aria-label={`Lật xem vận tuổi ${g.chi} năm ${namAm}`}
                      aria-controls={`cg-sau-${idx}`}
                      onClick={() => doiMat(idx, true)}
                    >
                      Lật xem <span className="cg-flip-nam">năm </span>{namAm} ↻
                    </button>
                  </div>

                  <div className="cg-face cg-sau" id={`cg-sau-${idx}`}>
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
                        onClick={() => doiMat(idx, false)}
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

export default function TrangChu() {
  const { ngay, canhGioHienTai, phutTrongNgay } = useHomNay();
  const { day, month, year } = ngay.duong;
  const kinhDo = useMemo(() => kinhDoMatTroi(day, month, year, phutTrongNgay / 60, 7), [day, month, year, phutTrongNgay]);
  const tiet = TIET_KHI_TABLE[Math.floor(kinhDo / 15)];

  for (const href of PHONG_MAN_DAU) preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    <div className="alt-page alt-home">
      <ThanhDau />
      <main id="noi-dung" className="alt-main">
        <section className="alt-hero" aria-labelledby="home-title">
          <script dangerouslySetInnerHTML={{ __html: TAI_TRANH }} />
          <div className="alt-in home-hero-in">
            <div className="home-hero-lead">
              <p className="alt-eyebrow">Thiên Viên Địa Phương · Khảo cứu cổ thư</p>
              <h1 id="home-title">Ngước nhìn tinh đẩu, <em>cúi xét tứ thời</em></h1>
              <p className="home-hero-sub">Luận giải Tử Vi Đẩu Số và Bát Tự Tử Bình bằng tiếng Việt rõ ràng, có căn cứ từ sách xưa.</p>
            </div>
            <ThienVienDiaPhuongSvg ngay={ngay} tiet={tiet.ten} canhGioHienTai={canhGioHienTai} />
            <div className="home-hero-actions">
              <Link className="alt-btn-pri" href="/tu-vi">Khởi lập lá số Tử Vi <span aria-hidden="true">→</span></Link>
              <Link className="alt-btn-sec" href="/bat-tu">Khởi lập bàn Tứ Trụ Bát Tự <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="alt-in">
            <DaiTietKhi kinhDo={kinhDo} index={tiet.index} />
          </div>
        </section>

        <SongQuyen />

        <section className="alt-sec home-calendar" id="lich-hom-nay">
          <div className="alt-in">
            <div className="alt-sec-head alt-sec-row">
              <div>
                <span className="alt-eyebrow">Hoàng đạo · Tiết khí · 12 canh giờ</span>
                <h2>Lịch hôm nay <em>và 12 canh giờ</em></h2>
                <p>{C.lichHomNayMoTa}</p>
              </div>
              <Link className="alt-btn-sec" href="/lich-van-nien">{C.moLichDayDu}</Link>
            </div>
            <BangLichNgay ngay={ngay} canhGioHienTai={canhGioHienTai} phutTrongNgay={phutTrongNgay} />
          </div>
        </section>

        <ConGiap3D namAm={ngay.am.year} chiNam={ngay.canChiNam.chi} />
      </main>
      <ChanTrang />
    </div>
  );
}
