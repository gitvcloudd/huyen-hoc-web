"use client";
/* Trang Chọn ngày tốt (Hướng 2 — Bàn lọc 6 việc & kết quả đối chiếu là tâm điểm ngay trên màn hình 1). */
import { useMemo, useState } from "react";
import NetKhac from "@/components/khung/NetKhac";
import { TieuDeCongCu } from "@/components/khung/DauTrang";
import { CHON_NGAY_UI as C } from "@/chu/vi";
import { locNgayTot, VIEC_CHON_NGAY, type LoaiViec } from "@/lib/lich/chon-ngay";
import { dinhDangNgayDuong, yearCanChi, nhanNgayAm } from "@/lib/lich/lich";
import { useHomNay } from "@/lib/lich/use-hom-nay";


export default function TrangChonNgayTot() {
  const { ngay: homNay } = useHomNay();
  const [viec, setViec] = useState<LoaiViec>("khai-truong");
  const [thangChon, setThangChon] = useState<number | null>(null);
  const [namChon, setNamChon] = useState<number | null>(null);
  const [namSinh, setNamSinh] = useState<string>("");
  const [chiRatThuan, setChiRatThuan] = useState(false);

  const thang = thangChon ?? homNay.duong.month;
  const nam = namChon ?? homNay.duong.year;

  const dsNamXem = useMemo(() => {
    const out: number[] = [];
    for (let y = 2035; y >= 2020; y--) out.push(y);
    return out;
  }, []);

  const dsNamSinh = useMemo(() => {
    const out: number[] = [];
    for (let y = Math.max(2026, homNay.duong.year); y >= 1920; y--) out.push(y);
    return out;
  }, [homNay.duong.year]);

  const ketQua = useMemo(
    () =>
      locNgayTot({
        thang,
        nam,
        viec,
        namSinhGiaChu: namSinh ? +namSinh : null,
      }),
    [thang, nam, viec, namSinh],
  );

  const hienThi = useMemo(
    () => (chiRatThuan ? ketQua.filter((x) => x.muc === "rat-thuan") : ketQua),
    [ketQua, chiRatThuan],
  );

  const soRatThuan = useMemo(() => ketQua.filter((x) => x.muc === "rat-thuan").length, [ketQua]);
  const soCanNhac = useMemo(() => ketQua.filter((x) => x.muc === "can-nhac").length, [ketQua]);
  const moTaViec = VIEC_CHON_NGAY.find((v) => v.ma === viec)!;

  const tomTatThang = (
    <div className="alt-tc-stat" aria-live="polite">
      <span className="alt-tc-stat-k">THÁNG {thang}/{nam} · {moTaViec.ten.toUpperCase()}</span>
      <div className="alt-tc-stat-v">
        <span className="is-tot"><b>{soRatThuan}</b> ngày rất thuận</span>
        <span className="is-cn"><b>{soCanNhac}</b> ngày cân nhắc</span>
      </div>
    </div>
  );

  return (
    <main id="noi-dung" className="alt-main alt-util-main">
      <TieuDeCongCu
        nhan={C.nhan}
        tieuDe="Chọn ngày"
        tieuDeNghieng="tốt lành"
        moTa={C.moTa}
        phuPhai={tomTatThang}
      />

      <section className="alt-util-stage" id="bo-loc-ngay">
        <div className="alt-in">
          <div className="alt-filter-box alt-so-panel" role="region" aria-label={C.chonViec}>
            <span className="bt-ke bt-ke-tl" aria-hidden="true" />
            <span className="bt-ke bt-ke-br" aria-hidden="true" />

            <div className="alt-viec-pills" role="group" aria-label={C.chonViec}>
              {VIEC_CHON_NGAY.map((v) => (
                <button
                  key={v.ma}
                  type="button"
                  aria-pressed={viec === v.ma}
                  onClick={() => setViec(v.ma)}
                >
                  <i className="alt-viec-han" aria-hidden="true"><NetKhac loai={v.ma} size={15} /></i>
                  <span>{v.ten}</span>
                </button>
              ))}
            </div>

            <div className="alt-filter-row">
              <label>
                <span>{C.thang}</span>
                <select value={thang} onChange={(e) => setThangChon(+e.target.value)}>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i} value={i + 1}>Tháng {i + 1}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>{C.nam}</span>
                <select value={nam} onChange={(e) => setNamChon(+e.target.value)}>
                  {dsNamXem.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>{C.namSinhChu}</span>
                <select value={namSinh} onChange={(e) => setNamSinh(e.target.value)}>
                  <option value="">{C.boQuaTuoi}</option>
                  {dsNamSinh.map((y) => (
                    <option key={y} value={y}>{y} ({yearCanChi(y).label})</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="alt-filter-foot">
              <p className="alt-filter-note-inline">{moTaViec.moTa}</p>
              <label className="ck">
                <input type="checkbox" checked={chiRatThuan} onChange={(e) => setChiRatThuan(e.target.checked)} />
                <span>{C.chiRatThuan}</span>
              </label>
            </div>
          </div>
        </div>
      </section>

      <section className="kq-sec kq-sec-alt alt-util-res" aria-label="Danh sách ngày trong tháng">
        <div className="alt-in">
          <div className="alt-ngay-ds">
            {hienThi.length === 0 ? (
              <div className="alt-empty khung-kep"><p>{C.khongCoKetQua}</p></div>
            ) : (
              hienThi.map((kq) => {
                const { ngay } = kq;
                return (
                  <article
                    key={`${ngay.duong.year}-${ngay.duong.month}-${ngay.duong.day}`}
                    className={`alt-ngay-item khung-kep muc-${kq.muc}`}
                  >
                    <div className="alt-ngay-date">
                      <span className="alt-ngay-thu">{ngay.thuTen}</span>
                      <strong className="alt-ngay-so">{String(ngay.duong.day).padStart(2, "0")}</strong>
                      <small className="alt-ngay-thang">Tháng {ngay.duong.month} · {ngay.duong.year}</small>
                    </div>

                    <div className="alt-ngay-body">
                      <div className="alt-ngay-head">
                        <div>
                          <span className="alt-ngay-duong">{dinhDangNgayDuong(ngay.duong)}</span>
                          <h3>
                            {nhanNgayAm(ngay.am.day, true)}/{ngay.am.month}{ngay.am.leap ? " nhuận" : ""} âm · <span className="alt-ngay-cc">Ngày {ngay.canChiNgay.label}</span>
                          </h3>
                        </div>
                        <span className={`alt-muc-pill is-${kq.muc}`}>{kq.nhanMuc}</span>
                      </div>

                      <div className="alt-ngay-meta">
                        <span>Trực {ngay.truc.ten}</span>
                        <span>{ngay.thanNgay.ten} ({ngay.hoangDao ? "Hoàng đạo" : "Hắc đạo"})</span>
                        <span>Sao {ngay.sao.ten}</span>
                        <span>Nạp âm {ngay.napAmNgay.ten}</span>
                      </div>

                      <div className="alt-ngay-reasons">
                        {kq.lyDoThuan.length ? (
                          <ul className="alt-lydo-tot">
                            {kq.lyDoThuan.map((r) => <li key={r}>{r}</li>)}
                          </ul>
                        ) : null}
                        {kq.luuY.length ? (
                          <ul className="alt-lydo-luuy">
                            {kq.luuY.map((r) => <li key={r}>{r}</li>)}
                          </ul>
                        ) : null}
                      </div>

                      <p className="alt-ngay-gio">
                        <b>{C.gioTot}</b>{" "}
                        {kq.gioTot.map((g) => `${g.canChi.label} (${g.range.replace("-", "–")})`).join(" · ")}
                      </p>
                    </div>
                  </article>
                );
              })
            )}
          </div>

          <p className="alt-foot-note">{C.ghiChu}</p>
        </div>
      </section>
    </main>
  );
}
