"use client";
/* Trang Chọn ngày tốt (1 bộ lọc chung theo 6 loại việc + năm sinh gia chủ). */
import { useMemo, useState } from "react";
import { CHON_NGAY_UI as C } from "@/chu/vi";
import { locNgayTot, VIEC_CHON_NGAY, type LoaiViec } from "@/lib/lich/chon-ngay";
import { dinhDangNgayDuong, yearCanChi } from "@/lib/lich/lich";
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
    for (let y = 2015; y >= 1940; y--) out.push(y);
    return out;
  }, []);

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

  return (
    <main id="noi-dung" className="alt-page-in">
      <div className="alt-in">
        <header className="alt-pg-head">
          <p className="alt-eyebrow">{C.nhan}</p>
          <h1>{C.tieuDe}</h1>
          <p className="alt-pg-sub">{C.moTa}</p>
        </header>

        <section className="alt-filter-box khung-kep" aria-label={C.chonViec}>
          <div className="alt-viec-pills" role="group" aria-label={C.chonViec}>
            {VIEC_CHON_NGAY.map((v) => (
              <button
                key={v.ma}
                type="button"
                aria-pressed={viec === v.ma}
                onClick={() => setViec(v.ma)}
              >
                {v.ten}
              </button>
            ))}
          </div>
          <p className="alt-filter-note">{moTaViec.moTa}</p>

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
            <label className="ck">
              <input type="checkbox" checked={chiRatThuan} onChange={(e) => setChiRatThuan(e.target.checked)} />
              <span>{C.chiRatThuan}</span>
            </label>
            <p className="alt-filter-sum" aria-live="polite">
              Tháng {thang}/{nam}: <b>{soRatThuan} ngày rất thuận</b> · {soCanNhac} ngày cân nhắc
            </p>
          </div>
        </section>

        <section className="alt-ngay-ds" aria-label="Danh sách ngày trong tháng">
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
                  <div className="alt-ngay-head">
                    <div>
                      <span className="alt-ngay-thu">{ngay.thuTen}, {dinhDangNgayDuong(ngay.duong)}</span>
                      <h3>
                        Mùng {ngay.am.day}/{ngay.am.month}{ngay.am.leap ? " nhuận" : ""} âm · Ngày {ngay.canChiNgay.label}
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
                </article>
              );
            })
          )}
        </section>

        <p className="alt-foot-note">{C.ghiChu}</p>
      </div>
    </main>
  );
}
