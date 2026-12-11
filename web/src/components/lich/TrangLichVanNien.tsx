"use client";
/* Trang Lịch vạn niên (Hướng 2 — Công cụ là nhân vật chính ngay trên khung màn hình 1):
   1. Lịch ngày & 12 canh giờ
   2. Lịch tháng (bấm ô ngày để xem chi tiết)
   3. Đổi ngày âm–dương 2 chiều (hỗ trợ tháng nhuận, kèm lối mở /tu-vi) */
import { useMemo, useState } from "react";
import NetKhac from "@/components/khung/NetKhac";
import Link from "next/link";
import { TieuDeCongCu } from "@/components/khung/DauTrang";
import { LICH_UI as C } from "@/chu/vi";
import {
  congNgay,
  dinhDangNgayAm,
  dinhDangNgayDuong,
  doiAmSangDuong,
  doiDuongSangAm,
  lichThang,
  thongTinNgay,
  type SolarDate,
} from "@/lib/lich/lich";
import { useHomNay } from "@/lib/lich/use-hom-nay";
import BangLichNgay from "./BangLichNgay";

export type CheDoLich = "ngay" | "thang" | "doi-ngay";

const THU_NGAN = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"] as const;

export default function TrangLichVanNien({ cheDau = "ngay" }: { cheDau?: CheDoLich }) {
  const { ngay: homNay, canhGioHienTai, phutTrongNgay } = useHomNay();
  const [che, setChe] = useState<CheDoLich>(cheDau);

  // Lịch ngày
  const [ngayChon, setNgayChon] = useState<SolarDate | null>(null);
  const duongChon = ngayChon || homNay.duong;
  const ttNgay = useMemo(() => thongTinNgay(duongChon.day, duongChon.month, duongChon.year), [duongChon]);
  const laHomNay =
    duongChon.day === homNay.duong.day &&
    duongChon.month === homNay.duong.month &&
    duongChon.year === homNay.duong.year;

  // Lịch tháng
  const [thangChon, setThangChon] = useState<{ m: number; y: number } | null>(null);
  const mThang = thangChon?.m ?? homNay.duong.month;
  const yThang = thangChon?.y ?? homNay.duong.year;
  const luoiThang = useMemo(() => lichThang(mThang, yThang), [mThang, yThang]);

  const doiThang = (delta: number) => {
    let m = mThang + delta;
    let y = yThang;
    if (m < 1) { m = 12; y--; }
    if (m > 12) { m = 1; y++; }
    if (y >= 1900 && y <= 2100) setThangChon({ m, y });
  };

  // Đổi ngày âm–dương
  const [dNgay, setDNgay] = useState(String(homNay.duong.day));
  const [dThang, setDThang] = useState(String(homNay.duong.month));
  const [dNam, setDNam] = useState(String(homNay.duong.year));
  const [aNgay, setANgay] = useState(String(homNay.am.day));
  const [aThang, setAThang] = useState(String(homNay.am.month));
  const [aNam, setANam] = useState(String(homNay.duong.year));
  const [aNhuan, setANhuan] = useState(false);

  const kqDuongSangAm = useMemo(() => doiDuongSangAm(+dNgay, +dThang, +dNam), [dNgay, dThang, dNam]);
  const kqAmSangDuong = useMemo(() => doiAmSangDuong(+aNgay, +aThang, +aNam, aNhuan), [aNgay, aThang, aNam, aNhuan]);

  const dsNam = useMemo(() => {
    const out: number[] = [];
    for (let y = 2050; y >= 1920; y--) out.push(y);
    return out;
  }, []);

  const thanhCheDo = (
    <div className="alt-subtabs" role="tablist" aria-label={C.tieuDe}>
      {C.cheDo.map((x) => (
        <button
          key={x.k}
          type="button"
          role="tab"
          aria-selected={che === x.k}
          onClick={() => setChe(x.k)}
        >
          {x.t}
        </button>
      ))}
    </div>
  );

  return (
    <main id="noi-dung" className="alt-main alt-util-main">
      <TieuDeCongCu
        nhan={C.nhan}
        tieuDe="Lịch vạn niên"
        tieuDeNghieng="âm dương"
        moTa={C.moTa}
        phuPhai={thanhCheDo}
      />

      <section className="alt-util-stage" id="khung-lich">
        <div className="alt-in">
          {che === "ngay" ? (
            <section className="alt-tool-panel">
              <div className="alt-day-bar">
                <div className="alt-day-nav">
                  <button type="button" className="alt-btn-sec" onClick={() => setNgayChon(congNgay(duongChon, -1))}>{C.homTruoc}</button>
                  <button type="button" className="alt-btn-sec" onClick={() => setNgayChon(null)}>{C.homNay}</button>
                  <button type="button" className="alt-btn-sec" onClick={() => setNgayChon(congNgay(duongChon, 1))}>{C.homSau}</button>
                </div>
                <div className="alt-day-pick">
                  <span className="alt-day-pick-lbl">Chọn ngày dương</span>
                  <div className="alt-day-selects">
                    <select
                      aria-label="Chọn ngày dương"
                      value={duongChon.day}
                      onChange={(e) => setNgayChon({ ...duongChon, day: +e.target.value })}
                    >
                      {Array.from(
                        { length: new Date(duongChon.year, duongChon.month, 0).getDate() },
                        (_, i) => <option key={i} value={i + 1}>Ngày {i + 1}</option>
                      )}
                    </select>
                    <select
                      aria-label="Chọn tháng dương"
                      value={duongChon.month}
                      onChange={(e) => {
                        const mm = +e.target.value;
                        const maxD = new Date(duongChon.year, mm, 0).getDate();
                        setNgayChon({ year: duongChon.year, month: mm, day: Math.min(duongChon.day, maxD) });
                      }}
                    >
                      {Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>Tháng {i + 1}</option>)}
                    </select>
                    <select
                      aria-label="Chọn năm dương"
                      value={duongChon.year}
                      onChange={(e) => {
                        const yy = +e.target.value;
                        const maxD = new Date(yy, duongChon.month, 0).getDate();
                        setNgayChon({ year: yy, month: duongChon.month, day: Math.min(duongChon.day, maxD) });
                      }}
                    >
                      {dsNam.map((y) => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <BangLichNgay
                ngay={ttNgay}
                canhGioHienTai={laHomNay ? canhGioHienTai : undefined}
                phutTrongNgay={laHomNay ? phutTrongNgay : undefined}
                hienNutLap
              />
            </section>
          ) : null}

          {che === "thang" ? (
            <section className="alt-tool-panel">
              <div className="alt-cal-bar">
                <button type="button" className="alt-btn-sec" onClick={() => doiThang(-1)}>{C.thangTruoc}</button>
                <div className="alt-cal-title">
                  <h2 className="sr">Tháng {mThang} / {yThang}</h2>
                  <div className="alt-cal-selects">
                    <select aria-label="Tháng dương" value={mThang} onChange={(e) => setThangChon({ m: +e.target.value, y: yThang })}>
                      {Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>Tháng {i + 1}</option>)}
                    </select>
                    <select aria-label="Năm dương" value={yThang} onChange={(e) => setThangChon({ m: mThang, y: +e.target.value })}>
                      {dsNam.map((y) => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
                <button type="button" className="alt-btn-sec" onClick={() => doiThang(1)}>{C.thangSau}</button>
              </div>

              <div className="alt-cal-wrap khung-kep">
                <div className="alt-cal-dow" aria-hidden="true">
                  {THU_NGAN.map((t) => <span key={t}>{t}</span>)}
                </div>
                <div className="alt-cal-grid" role="grid" aria-label={`Lịch tháng ${mThang} năm ${yThang}`}>
                  {luoiThang.map((o) => {
                    const selected =
                      o.duong.day === duongChon.day &&
                      o.duong.month === duongChon.month &&
                      o.duong.year === duongChon.year;
                    const isToday =
                      o.duong.day === homNay.duong.day &&
                      o.duong.month === homNay.duong.month &&
                      o.duong.year === homNay.duong.year;
                    return (
                      <button
                        key={`${o.duong.year}-${o.duong.month}-${o.duong.day}`}
                        type="button"
                        className={`alt-cal-cell${o.trongThang ? "" : " is-out"}${selected ? " is-sel" : ""}${isToday ? " is-today" : ""}`}
                        aria-pressed={selected}
                        aria-label={`Ngày ${o.duong.day}/${o.duong.month}/${o.duong.year}, tức ${o.am.day}/${o.am.month} âm lịch, ${o.hoangDao ? C.hoangDao : C.hacDao}`}
                        onClick={() => { setNgayChon(o.duong); if (window.innerWidth <= 767) requestAnimationFrame(() => document.querySelector(".alt-cal-detail")?.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"})); }}
                      >
                        <span className="alt-cal-row">
                          <span className="alt-cal-d">{o.duong.day}</span>
                          <span className="alt-cal-top-r">
                            {o.hoangDao ? <i className="alt-cal-hd" aria-hidden="true" title={C.hoangDao} /> : null}
                            <span className={`alt-cal-a${o.am.day === 1 || o.am.day === 15 ? " is-mung1" : ""}`}>
                              {o.am.day === 1 ? `1/${o.am.month}${o.am.leap ? "n" : ""}` : o.am.day}
                            </span>
                          </span>
                        </span>
                        <span className="alt-cal-cc">{o.canChiNgay.label}</span>
                        {o.tietKhiBatDau ? <em className="alt-cal-tk">{o.tietKhiBatDau}</em> : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="alt-cal-legend"><i aria-hidden="true" /> Ngày Hoàng đạo · Chữ đỏ: Mùng 1 / Rằm · Viền vàng: Hôm nay · Viền đỏ: Đang chọn</p>
              <div className="alt-cal-detail">
                <BangLichNgay
                  ngay={ttNgay}
                  canhGioHienTai={laHomNay ? canhGioHienTai : undefined}
                  phutTrongNgay={laHomNay ? phutTrongNgay : undefined}
                  hienNutLap
                />
              </div>
            </section>
          ) : null}

          {che === "doi-ngay" ? (
            <section className="alt-tool-panel alt-doi-grid">
              <article className="alt-doi-card khung-kep">
                <div className="alt-doi-head">
                  <span className="han alt-doi-seal" aria-hidden="true"><NetKhac loai="duong" size={20} /></span>
                  <h2>{C.doiChieu.duongSangAm}</h2>
                </div>
                <div className="alt-doi-inputs">
                  <label>
                    <span>{C.doiChieu.ngay}</span>
                    <select value={dNgay} onChange={(e) => setDNgay(e.target.value)}>
                      {Array.from({ length: 31 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
                    </select>
                  </label>
                  <label>
                    <span>{C.doiChieu.thang}</span>
                    <select value={dThang} onChange={(e) => setDThang(e.target.value)}>
                      {Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>Tháng {i + 1}</option>)}
                    </select>
                  </label>
                  <label>
                    <span>{C.doiChieu.nam}</span>
                    <select value={dNam} onChange={(e) => setDNam(e.target.value)}>
                      {dsNam.map((y) => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </label>
                </div>
                <div className="alt-doi-res" aria-live="polite">
                  {kqDuongSangAm.ok ? (
                    <>
                      <span className="alt-doi-k">{C.doiChieu.ketQua}</span>
                      <strong>{kqDuongSangAm.ngay.thuTen}, {dinhDangNgayAm(kqDuongSangAm.ngay.am)} âm lịch</strong>
                      <p>
                        Ngày {kqDuongSangAm.ngay.canChiNgay.label} · Tháng {kqDuongSangAm.ngay.canChiThang.label} ·{" "}
                        {kqDuongSangAm.ngay.hoangDao ? C.hoangDao : C.hacDao} · Trực {kqDuongSangAm.ngay.truc.ten}
                      </p>
                      <Link
                        className="alt-link-line"
                        href={`/tu-vi#ngay=${kqDuongSangAm.ngay.duong.year}-${String(kqDuongSangAm.ngay.duong.month).padStart(2, "0")}-${String(kqDuongSangAm.ngay.duong.day).padStart(2, "0")}`}
                      >
                        {C.lapLaSoNgayNay}
                      </Link>
                      <Link className="alt-link-line" href={`/bat-tu#ngay=${kqDuongSangAm.ngay.duong.year}-${String(kqDuongSangAm.ngay.duong.month).padStart(2,"0")}-${String(kqDuongSangAm.ngay.duong.day).padStart(2,"0")}`}>Lập Bát Tự cho ngày này →</Link>
                    </>
                  ) : (
                    <p className="alt-loi-txt" role="alert">{kqDuongSangAm.loi}</p>
                  )}
                </div>
              </article>

              <article className="alt-doi-card khung-kep">
                <div className="alt-doi-head">
                  <span className="han alt-doi-seal" aria-hidden="true"><NetKhac loai="am" size={20} /></span>
                  <h2>{C.doiChieu.amSangDuong}</h2>
                </div>
                <div className="alt-doi-inputs">
                  <label>
                    <span>{C.doiChieu.ngay}</span>
                    <select value={aNgay} onChange={(e) => setANgay(e.target.value)}>
                      {Array.from({ length: 30 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
                    </select>
                  </label>
                  <label>
                    <span>{C.doiChieu.thang}</span>
                    <select value={aThang} onChange={(e) => setAThang(e.target.value)}>
                      {Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>Tháng {i + 1}</option>)}
                    </select>
                  </label>
                  <label>
                    <span>{C.doiChieu.nam}</span>
                    <select value={aNam} onChange={(e) => setANam(e.target.value)}>
                      {dsNam.map((y) => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </label>
                </div>
                <label className="ck alt-doi-ck">
                  <input type="checkbox" checked={aNhuan} onChange={(e) => setANhuan(e.target.checked)} />
                  <span>{C.doiChieu.thangNhuan}</span>
                </label>
                <div className="alt-doi-res" aria-live="polite">
                  {kqAmSangDuong.ok ? (
                    <>
                      <span className="alt-doi-k">{C.doiChieu.ketQua}</span>
                      <strong>{kqAmSangDuong.ngay.thuTen}, {dinhDangNgayDuong(kqAmSangDuong.ngay.duong)} dương lịch</strong>
                      <p>
                        Ngày {kqAmSangDuong.ngay.canChiNgay.label} · Tháng {kqAmSangDuong.ngay.canChiThang.label} ·{" "}
                        {kqAmSangDuong.ngay.hoangDao ? C.hoangDao : C.hacDao} · Tiết {kqAmSangDuong.ngay.tietKhi.ten}
                      </p>
                      <Link
                        className="alt-link-line"
                        href={`/tu-vi#ngay=${kqAmSangDuong.ngay.duong.year}-${String(kqAmSangDuong.ngay.duong.month).padStart(2, "0")}-${String(kqAmSangDuong.ngay.duong.day).padStart(2, "0")}`}
                      >
                        {C.lapLaSoNgayNay}
                      </Link>
                      <Link className="alt-link-line" href={`/bat-tu#ngay=${kqAmSangDuong.ngay.duong.year}-${String(kqAmSangDuong.ngay.duong.month).padStart(2,"0")}-${String(kqAmSangDuong.ngay.duong.day).padStart(2,"0")}`}>Lập Bát Tự cho ngày này →</Link>
                    </>
                  ) : (
                    <p className="alt-loi-txt" role="alert">{kqAmSangDuong.loi}</p>
                  )}
                </div>
              </article>
            </section>
          ) : null}
        </div>
      </section>
    </main>
  );
}
