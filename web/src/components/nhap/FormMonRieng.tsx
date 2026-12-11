"use client";
/* Bộ biểu mẫu nhập liệu riêng biệt theo từng trang (rộng đủ 1240px, không còn chọn môn gộp):
   - PhieuNhapTuVi: Phiếu ngà bo góc 24px viền lồng kép, 3 phân khu ngang (壹 Người xem · 貳 Ngày sinh · 參 Giờ sinh 12 canh giờ Tử Vi).
   - PhieuNhapBatTu: Khung cổ điển góc vuông đính ke chữ L vàng đồng, lưới 3 cột × 2 hàng theo đúng đặc thù Tứ Trụ Tử Bình.
   - PhieuTaoHoSo: Khung tạo / cập nhật hồ sơ nhanh trên trang /ho-so. */
import { useEffect, useMemo, useRef, useState } from "react";
import { NHAP as C } from "@/chu/vi";
import { CHI, GIO } from "@/lib/tuvi/core";
import { DS, GIA_BAT_TU, GIA_TU_VI, ngayHien, taoMa, type HoSo } from "@/lib/ho-so";
import { loiNgay } from "@/lib/kiem-ngay";
import { canHoiMien, lechTheoVung, lechVN, tatCaVung, VUNG_HAY_GAP, type Mien } from "@/lib/mui-gio";
import { lunarToSolar } from "@nhatnguyet/am-lich";
import { useNamHienTai } from "@/lib/nam-xem";

type O = "d" | "m" | "y" | "h" | "gt" | "mien" | "vung";
const GIO_DAU_CANH = [0, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21] as const;

function useFormSinh(
  formRef: React.RefObject<HTMLFormElement | null>,
  {
    hoSoDien,
    dangSua,
    ngayGoiY,
    focusGioKey,
  }: {
    hoSoDien?: HoSo | null;
    dangSua?: boolean;
    ngayGoiY?: string;
    focusGioKey?: number;
  },
) {
  const [lich, setLich] = useState<"duong" | "am">("duong");
  const [gt, setGt] = useState<"nam" | "nu" | "">("");
  const [y, setY] = useState("");
  const [m, setM] = useState("");
  const [d, setD] = useState("");
  const [h, setH] = useState("");
  const [mi, setMi] = useState("0");
  const [kbg, setKbg] = useState(false);
  const [nhuan, setNhuan] = useState(false);
  const [nxChon, setNxChon] = useState("");
  const [mien, setMien] = useState<Mien | "">("");
  const [nuocNgoai, setNuocNgoai] = useState(false);
  const [vung, setVung] = useState("");
  const [doiVe7, setDoiVe7] = useState<{ y: string; m: string; d: string; h: string; mi: string } | null>(null);
  const [ten, setTen] = useState("");
  const [noi, setNoi] = useState("");
  const [maSua, setMaSua] = useState<string | null>(null);
  const [moPhu, setMoPhu] = useState(false);
  const [loi, setLoi] = useState<{ o: O | null; t: string } | null>(null);

  const khoaDien = hoSoDien
    ? `${dangSua ? 1 : 0}|${hoSoDien.ma}|${hoSoDien.lich}|${hoSoDien.d}|${hoSoDien.nhuan ? 1 : 0}|${hoSoDien.gt}|${hoSoDien.gio || ""}|${hoSoDien.chi ?? ""}|${hoSoDien.nx || ""}|${hoSoDien.ten || ""}|${hoSoDien.noi || ""}|${hoSoDien.mien || ""}|${hoSoDien.mg || ""}`
    : "";

  const [daDien, setDaDien] = useState("");
  if (khoaDien && khoaDien !== daDien) {
    setDaDien(khoaDien);
    if (hoSoDien) {
      const [yy, mm, dd] = hoSoDien.d.split("-").map(Number);
      const luu = DS.lay().find((x) => x.ma === hoSoDien.ma);
      setMaSua(hoSoDien.ma);
      setLich(hoSoDien.lich);
      setGt(hoSoDien.gt);
      setY(String(yy));
      setM(String(mm));
      setD(String(dd));
      setNhuan(!!hoSoDien.nhuan);
      if (hoSoDien.gio) {
        const [hh, mn] = hoSoDien.gio.split(":").map(Number);
        setH(String(hh));
        setMi(String(mn));
        setKbg(false);
      } else if (hoSoDien.chi != null) {
        setH("");
        setMi("0");
        setKbg(!dangSua);
      } else {
        setH("");
        setKbg(false);
      }
      const tenVal = hoSoDien.ten || luu?.ten || "";
      const noiVal = hoSoDien.noi || luu?.noi || "";
      setTen(tenVal);
      setNoi(noiVal);
      setMien(hoSoDien.mien || "");
      setNuocNgoai(!!hoSoDien.mg);
      setVung(hoSoDien.mg || "");
      if (hoSoDien.mg || noiVal) setMoPhu(true);
      setDoiVe7(null);
      setNxChon(hoSoDien.nx ? String(hoSoDien.nx) : "");
      setLoi(null);
    }
  }

  const [ngayDaDoc, setNgayDaDoc] = useState("");
  if (!khoaDien && ngayGoiY && ngayGoiY !== ngayDaDoc) {
    setNgayDaDoc(ngayGoiY);
    if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(ngayGoiY)) {
      const [yy, mm, dd] = ngayGoiY.split("-").map(Number);
      setLich("duong");
      setY(String(yy));
      setM(String(mm));
      setD(String(dd));
    }
  }

  const [daFocusGio, setDaFocusGio] = useState(0);
  if (focusGioKey && focusGioKey !== daFocusGio) {
    setDaFocusGio(focusGioKey);
    setKbg(false);
  }

  useEffect(() => {
    if (!focusGioKey) return;
    requestAnimationFrame(() => {
      (formRef.current?.querySelector('[data-o="h"]') as HTMLElement | null)?.focus();
    });
  }, [focusGioKey, formRef]);

  const namNay = useNamHienTai();
  const yrs = useMemo(() => {
    const a: number[] = [];
    for (let k = Math.max(2026, namNay); k >= 1920; k--) a.push(k);
    return a;
  }, [namNay]);
  const yrsXem = useMemo(() => {
    const a: number[] = [];
    for (let k = 2040; k >= 1980; k--) a.push(k);
    return a;
  }, []);
  const ci = kbg || h === "" ? 0 : Math.floor(((+h + 1) % 24) / 2);

  const baoLoi = (o: O | null, t: string) => {
    setLoi({ o, t });
    if (o) {
      requestAnimationFrame(() => (formRef.current?.querySelector(`[data-o="${o}"]`) as HTMLElement | null)?.focus());
    }
  };

  const duong = useMemo(() => {
    if (!y || !m || !d) return null;
    if (lich === "duong") return { y: +y, m: +m, d: +d };
    const r = lunarToSolar(+d, +m, +y, nhuan, 7);
    return r.hopLe ? { y: r.duong.year, m: r.duong.month, d: r.duong.day } : null;
  }, [y, m, d, lich, nhuan]);

  const gh = kbg ? 0 : +(h || 0);
  const gm = kbg ? 30 : +mi;
  const hoiMien = !nuocNgoai && !!duong && canHoiMien(duong.y, duong.m, duong.d, gh, gm);
  const lvn = !nuocNgoai && duong && !doiVe7 ? lechVN(duong.y, duong.m, duong.d, gh, gm, mien || null) : null;
  const lnn = nuocNgoai && vung && duong ? lechTheoVung(vung, duong.y, duong.m, duong.d, gh, gm) : null;
  const dsVung = useMemo(() => [...VUNG_HAY_GAP, ...tatCaVung().filter((v) => !VUNG_HAY_GAP.includes(v))], []);
  const utc = (n: number) => `UTC${n >= 0 ? "+" : "−"}${Math.abs(n)}`;

  const doiGio = () => {
    if (!lvn || !duong || h === "") return;
    const t = new Date(Date.UTC(duong.y, duong.m - 1, duong.d, +h, +mi) - (lvn.lech - 7) * 3600000);
    setDoiVe7({ y, m, d, h, mi });
    setY(String(t.getUTCFullYear()));
    setM(String(t.getUTCMonth() + 1));
    setD(String(t.getUTCDate()));
    setH(String(t.getUTCHours()));
  };

  const taoHoSoHopLe = (): HoSo | null => {
    if (!d) { baoLoi("d", C.loi.ngay); return null; }
    if (!m) { baoLoi("m", C.loi.thang); return null; }
    if (!y) { baoLoi("y", C.loi.nam); return null; }
    const sai = loiNgay(lich, +y, +m, +d, lich === "am" && nhuan);
    if (sai) { baoLoi("d", sai); return null; }
    if (!kbg && h === "") { baoLoi("h", C.loi.gio); return null; }
    if (!gt) { baoLoi("gt", C.loi.gioiTinh); return null; }
    if (hoiMien && !mien) { baoLoi("mien", C.loi.mien); return null; }
    if (nuocNgoai && !vung) { baoLoi("vung", C.loi.muiGio); return null; }
    setLoi(null);
    const ngayMoi = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const khopNguoiCu = Boolean(maSua && hoSoDien) && hoSoDien!.d === ngayMoi && hoSoDien!.lich === lich && hoSoDien!.gt === gt;
    const ma = ((dangSua && maSua) || khopNguoiCu) ? maSua! : taoMa();
    return {
      ma,
      lich,
      d: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
      nhuan: lich === "am" && nhuan,
      gt,
      gio: kbg ? null : `${String(h).padStart(2, "0")}:${String(mi).padStart(2, "0")}`,
      chi: kbg ? 0 : null,
      ten: ten.trim() || undefined,
      noi: noi.trim() || undefined,
      mien: hoiMien && mien ? mien : undefined,
      tz: lnn != null ? lnn : doiVe7 ? 7 : undefined,
      mg: nuocNgoai && vung ? vung : undefined,
      nx: nxChon ? +nxChon : undefined,
    };
  };

  const datTrang = () => {
    setMaSua(null);
    setDaDien(khoaDien);
    setLich("duong");
    setMoPhu(false);
    setTen("");
    setNoi("");
    setGt("");
    setD("");
    setM("");
    setY("");
    setH("");
    setMi("0");
    setKbg(false);
    setNhuan(false);
    setMien("");
    setNuocNgoai(false);
    setVung("");
    setDoiVe7(null);
    setNxChon("");
    setLoi(null);
  };

  const loiO = (o: O) => (loi?.o === o ? { "aria-invalid": true, "aria-describedby": "loi-nhap" } : {});

  return {
    lich, setLich,
    gt, setGt,
    y, setY,
    m, setM,
    d, setD,
    h, setH,
    mi, setMi,
    kbg, setKbg,
    nhuan, setNhuan,
    nxChon, setNxChon,
    mien, setMien,
    nuocNgoai, setNuocNgoai,
    vung, setVung,
    doiVe7, setDoiVe7,
    ten, setTen,
    noi, setNoi,
    maSua,
    moPhu, setMoPhu,
    loi,
    yrs, yrsXem, ci,
    hoiMien, lvn, lnn, dsVung, utc, doiGio,
    taoHoSoHopLe, datTrang, loiO,
  };
}

function KhoiMuiGioLichSu({ f }: { f: ReturnType<typeof useFormSinh> }) {
  return (
    <>
      {f.hoiMien ? (
        <div className="mg fc-field">
          <span className="l" id="mienL">{C.hoiMien}</span>
          <div className="sx alt-seg" role="group" aria-labelledby="mienL" {...(f.loi?.o === "mien" ? { "aria-describedby": "loi-nhap" } : {})}>
            <button type="button" data-o="mien" aria-pressed={f.mien === "bac"} onClick={() => f.setMien("bac")}>{C.mienBac}</button>
            <button type="button" aria-pressed={f.mien === "nam"} onClick={() => f.setMien("nam")}>{C.mienNam}</button>
          </div>
          <p className="mg-r">{C.mienGhiChu}</p>
        </div>
      ) : null}
      {f.lvn && f.lvn.lech !== 7 && f.h !== "" && !f.kbg ? (
        <p className="mg-canh" role="status">
          {C.canhGio(f.lvn.ghiChu, f.utc(f.lvn.lech))}{" "}
          {f.lich === "duong" ? (
            <>
              {C.doiGioHoi} <button type="button" onClick={f.doiGio}>{C.doiGioNut}</button>
            </>
          ) : (
            C.doiGioAm
          )}{" "}
          {C.khongDoi}
        </p>
      ) : null}
      {f.doiVe7 ? (
        <p className="mg-canh" role="status">
          {C.daDoi(`${f.doiVe7.h.padStart(2, "0")}:${f.doiVe7.mi.padStart(2, "0")}`, `${f.doiVe7.d}/${f.doiVe7.m}/${f.doiVe7.y}`)}{" "}
          <button
            type="button"
            onClick={() => {
              if (!f.doiVe7) return;
              f.setY(f.doiVe7.y);
              f.setM(f.doiVe7.m);
              f.setD(f.doiVe7.d);
              f.setH(f.doiVe7.h);
              f.setMi(f.doiVe7.mi);
              f.setDoiVe7(null);
            }}
          >
            {C.hoanLai}
          </button>
        </p>
      ) : null}
    </>
  );
}

/** 1. Phiếu nhập riêng trang Tử Vi (/tu-vi): bo mềm 24px, viền lồng kép, 3 hàng ngang có dấu tròn 壹 貳 參. */
export function PhieuNhapTuVi({
  hoSoDien,
  dangSua,
  ngayGoiY,
  focusGioKey,
  onLap,
  onXemMau,
}: {
  hoSoDien?: HoSo | null;
  dangSua?: boolean;
  ngayGoiY?: string;
  focusGioKey?: number;
  onLap: (hs: HoSo) => void;
  onXemMau: () => void;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const f = useFormSinh(formRef, { hoSoDien, dangSua, ngayGoiY, focusGioKey });

  const gui = (e: React.FormEvent) => {
    e.preventDefault();
    const hs = f.taoHoSoHopLe();
    if (!hs) return;
    DS.them(hs);
    onLap(hs);
  };

  return (
    <form id="nhap-lieu" className="alt-fc tv-phieu" onSubmit={gui} noValidate ref={formRef}>
      <div className="tv-phieu-row" role="group" aria-labelledby="tv-b1">
        <div className="tv-phieu-side" id="tv-b1">
          <span className="tv-seal-num" aria-hidden="true">01</span>
          <div>
            <b>{C.buoc1}</b>
            <small>Tên gợi nhớ, giới tính và năm xem hạn</small>
          </div>
        </div>
        <div className="tv-phieu-main tv-col3">
          <div className="fc-field">
            <label className="l" htmlFor="ten">{C.ten}</label>
            <input type="text" id="ten" placeholder={C.tenVd} autoComplete="off" value={f.ten} onChange={(e) => f.setTen(e.target.value)} />
          </div>
          <div className="fc-field">
            <span className="l" id="gtL">{C.gioiTinh}</span>
            <div className="sx alt-seg" role="group" aria-labelledby="gtL" {...(f.loi?.o === "gt" ? { "aria-describedby": "loi-nhap" } : {})}>
              <button type="button" data-o="gt" aria-pressed={f.gt === "nam"} onClick={() => f.setGt("nam")}>{C.nam_}</button>
              <button type="button" aria-pressed={f.gt === "nu"} onClick={() => f.setGt("nu")}>{C.nu}</button>
            </div>
          </div>
          <div className="fc-field">
            <label className="l" htmlFor="nxChon">{C.namXemHan}</label>
            <select id="nxChon" value={f.nxChon} onChange={(e) => f.setNxChon(e.target.value)}>
              <option value="">{C.namXemTuDong}</option>
              {f.yrsXem.map((k) => <option key={k} value={k}>{C.namXemSo(k)}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="tv-phieu-row" role="group" aria-labelledby="tv-b2">
        <div className="tv-phieu-side" id="tv-b2">
          <span className="tv-seal-num" aria-hidden="true">02</span>
          <div>
            <b>Ngày sinh</b>
            <small>Tự đổi âm dương theo lịch Việt Nam</small>
          </div>
        </div>
        <div className="tv-phieu-main">
          <div className="fc-field">
            <div className="fc-field-top">
              <span className="l" id="lichL">{C.ngaySinh(f.lich === "am")}</span>
              <div className="tg alt-seg" role="group" aria-labelledby="lichL">
                <button type="button" aria-pressed={f.lich === "duong"} onClick={() => f.setLich("duong")}>{C.duongLich}</button>
                <button type="button" aria-pressed={f.lich === "am"} onClick={() => f.setLich("am")}>{C.amLich}</button>
              </div>
            </div>
            <div className="g3">
              <select aria-label={C.ngaySinhO} data-o="d" {...f.loiO("d")} value={f.d} onChange={(e) => f.setD(e.target.value)}>
                <option value="">{C.ngay}</option>
                {Array.from({ length: 31 }, (_, k) => <option key={k} value={k + 1}>{C.ngaySo(k + 1)}</option>)}
              </select>
              <select aria-label={C.thangSinh} data-o="m" {...f.loiO("m")} value={f.m} onChange={(e) => f.setM(e.target.value)}>
                <option value="">{C.thang}</option>
                {Array.from({ length: 12 }, (_, k) => <option key={k} value={k + 1}>{C.thangSo(k + 1)}</option>)}
              </select>
              <select aria-label={C.namSinh} data-o="y" {...f.loiO("y")} value={f.y} onChange={(e) => f.setY(e.target.value)}>
                <option value="">{C.nam}</option>
                {f.yrs.map((k) => <option key={k} value={k}>{k}</option>)}
              </select>
            </div>
            {f.lich === "am" ? (
              <label className="ck"><input type="checkbox" checked={f.nhuan} onChange={(e) => f.setNhuan(e.target.checked)} /> {C.thangNhuan}</label>
            ) : null}
          </div>
        </div>
      </div>

      <div className="tv-phieu-row" role="group" aria-labelledby="tv-b3">
        <div className="tv-phieu-side" id="tv-b3">
          <span className="tv-seal-num" aria-hidden="true">03</span>
          <div>
            <b>Canh giờ Tử Vi</b>
            <small>Chọn theo 12 canh giờ hoặc giờ đồng hồ</small>
          </div>
        </div>
        <div className="tv-phieu-main">
          <div className="fc-field">
            <div className={`tbox${f.kbg ? " is-kbg" : ""}`}>
              <div className="alt-canh-grid" role="group" aria-label={C.chonCanhGio}>
                {CHI.map((tenChi, i) => {
                  const active = !f.kbg && f.h !== "" && f.ci === i;
                  return (
                    <button
                      key={tenChi}
                      type="button"
                      aria-pressed={active}
                      onClick={() => { f.setKbg(false); f.setH(String(GIO_DAU_CANH[i])); f.setMi("0"); }}
                    >
                      <b>{tenChi}</b>
                      <small>{GIO[i]}</small>
                    </button>
                  );
                })}
              </div>
              <div className="g2">
                <select aria-label={C.gioSinhO} data-o="h" {...f.loiO("h")} value={f.h} disabled={f.kbg} onChange={(e) => f.setH(e.target.value)}>
                  <option value="">{C.gio}</option>
                  {Array.from({ length: 24 }, (_, k) => <option key={k} value={k}>{C.gioSo(k)}</option>)}
                </select>
                <select aria-label={C.phut} value={f.mi} disabled={f.kbg} onChange={(e) => f.setMi(e.target.value)}>
                  {Array.from({ length: 60 }, (_, k) => <option key={k} value={k}>{C.phutSo(k)}</option>)}
                </select>
              </div>
              <p className="gio-r" aria-live="polite">
                {f.kbg ? (
                  <>{C.lapTheo} <b>giờ {CHI[f.ci]}</b> ({GIO[f.ci]})</>
                ) : f.h === "" ? (
                  <>{C.chonGio}</>
                ) : (
                  <>{String(f.h).padStart(2, "0")}:{String(f.mi).padStart(2, "0")} {C.thuoc} <b>giờ {CHI[f.ci]}</b> ({GIO[f.ci]})</>
                )}
              </p>
            </div>

            <div className="tv-phieu-checks">
              <label className="ck"><input type="checkbox" checked={f.kbg} onChange={(e) => f.setKbg(e.target.checked)} /> {C.khongBietGio}</label>
              <label className="ck"><input type="checkbox" checked={f.nuocNgoai} onChange={(e) => { f.setNuocNgoai(e.target.checked); f.setDoiVe7(null); if (e.target.checked) f.setMoPhu(true); }} /> {C.nuocNgoai}</label>
              <button type="button" className="phieu-more-btn" aria-expanded={f.moPhu} onClick={() => f.setMoPhu(!f.moPhu)}>
                {f.moPhu ? C.anNoiSinh : C.themNoiSinh}
              </button>
            </div>

            {f.nuocNgoai ? (
              <div className="mg fc-field">
                <label className="l" htmlFor="vung">{C.muiGio}</label>
                <select id="vung" data-o="vung" {...f.loiO("vung")} value={f.vung} onChange={(e) => f.setVung(e.target.value)}>
                  <option value="">{C.chonMuiGio}</option>
                  {f.dsVung.map((v) => <option key={v} value={v}>{v.replace(/_/g, " ")}</option>)}
                </select>
                {f.lnn != null ? <p className="mg-r" aria-live="polite">{C.muiGioLucDo(f.vung.split("/").pop()?.replace(/_/g, " ") || f.vung, f.utc(f.lnn))}</p> : null}
              </div>
            ) : null}

            {f.moPhu ? (
              <div className="fc-field">
                <label className="l" htmlFor="noi">{C.noiSinh}</label>
                <input type="text" id="noi" placeholder={C.noiSinhVd} autoComplete="off" value={f.noi} onChange={(e) => f.setNoi(e.target.value)} />
              </div>
            ) : null}

            <KhoiMuiGioLichSu f={f} />
            <p className="gio-chu">{C.gioTy}</p>
          </div>
        </div>
      </div>

      <div className="tv-phieu-foot">
        <div className="tv-phieu-cta-row">
      {f.maSua || f.d || f.ten ? <button type="button" className="alt-btn-sec lap-nguoi-moi" onClick={f.datTrang}>{C.lapNguoiMoi}</button> : null}
          <button className="go alt-btn-pri" type="submit">Lập lá số Tử Vi ↓</button>
          <button type="button" className="alt-btn-sec" onClick={onXemMau}>
            Xem thử lá số mẫu ({ngayHien(GIA_TU_VI)}, {GIA_TU_VI.gio})
          </button>
        </div>
        <p className="err" id="loi-nhap" role="alert" hidden={!f.loi}>{f.loi?.t}</p>
      </div>
    </form>
  );
}

/** 2. Khung nhập riêng trang Bát Tự (/bat-tu): Khung cổ điển góc vuông đính ke chữ L vàng đồng, lưới 3 cột × 2 hàng. */
export function PhieuNhapBatTu({
  hoSoDien,
  dangSua,
  ngayGoiY,
  focusGioKey,
  onLap,
  onXemMau,
}: {
  hoSoDien?: HoSo | null;
  dangSua?: boolean;
  ngayGoiY?: string;
  focusGioKey?: number;
  onLap: (hs: HoSo) => void;
  onXemMau: () => void;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const f = useFormSinh(formRef, { hoSoDien, dangSua, ngayGoiY, focusGioKey });

  const gui = (e: React.FormEvent) => {
    e.preventDefault();
    const hs = f.taoHoSoHopLe();
    if (!hs) return;
    DS.them(hs);
    onLap(hs);
  };

  return (
    <form id="nhap-lieu" className="alt-fc bt-phieu" onSubmit={gui} noValidate ref={formRef}>
      <span className="bt-ke bt-ke-tl" aria-hidden="true" />
      <span className="bt-ke bt-ke-br" aria-hidden="true" />

      <div className="bt-phieu-grid">
        {/* Cột 1 Hàng 1: Họ tên */}
        <div className="fc-field">
          <label className="l" htmlFor="ten">{C.ten}</label>
          <input type="text" id="ten" placeholder={C.tenVd} autoComplete="off" value={f.ten} onChange={(e) => f.setTen(e.target.value)} />
        </div>

        {/* Cột 2 Hàng 1: Giới tính */}
        <div className="fc-field">
          <span className="l" id="gtL">{C.gioiTinh}</span>
          <div className="sx alt-seg" role="group" aria-labelledby="gtL" {...(f.loi?.o === "gt" ? { "aria-describedby": "loi-nhap" } : {})}>
            <button type="button" data-o="gt" aria-pressed={f.gt === "nam"} onClick={() => f.setGt("nam")}>{C.nam_}</button>
            <button type="button" aria-pressed={f.gt === "nu"} onClick={() => f.setGt("nu")}>{C.nu}</button>
          </div>
        </div>

        {/* Cột 3 Hàng 1: Ngày tháng năm sinh */}
        <div className="fc-field">
          <div className="fc-field-top">
            <span className="l" id="lichL">{C.ngaySinh(f.lich === "am")}</span>
            <div className="bt-lich-sw" role="group" aria-labelledby="lichL">
              <button type="button" aria-pressed={f.lich === "duong"} onClick={() => f.setLich("duong")}>Dương</button>
              <button type="button" aria-pressed={f.lich === "am"} onClick={() => f.setLich("am")}>Âm</button>
            </div>
          </div>
          <div className="g3">
            <select aria-label={C.ngaySinhO} data-o="d" {...f.loiO("d")} value={f.d} onChange={(e) => f.setD(e.target.value)}>
              <option value="">{C.ngay}</option>
              {Array.from({ length: 31 }, (_, k) => <option key={k} value={k + 1}>{k + 1}</option>)}
            </select>
            <select aria-label={C.thangSinh} data-o="m" {...f.loiO("m")} value={f.m} onChange={(e) => f.setM(e.target.value)}>
              <option value="">{C.thang}</option>
              {Array.from({ length: 12 }, (_, k) => <option key={k} value={k + 1}>{C.thangSo(k + 1)}</option>)}
            </select>
            <select aria-label={C.namSinh} data-o="y" {...f.loiO("y")} value={f.y} onChange={(e) => f.setY(e.target.value)}>
              <option value="">{C.nam}</option>
              {f.yrs.map((k) => <option key={k} value={k}>{k}</option>)}
            </select>
          </div>
          {f.lich === "am" ? (
            <label className="ck"><input type="checkbox" checked={f.nhuan} onChange={(e) => f.setNhuan(e.target.checked)} /> {C.thangNhuan}</label>
          ) : null}
        </div>

        {/* Cột 1 Hàng 2: Giờ & Phút sinh đồng hồ 24h */}
        <div className="fc-field">
          <div className="fc-field-top">
            <span className="l">Giờ sinh (giờ : phút, 24h)</span>
            <small className="bt-hint-lbl">{!f.kbg && f.h !== "" ? `Giờ ${CHI[f.ci]}` : "00–23h"}</small>
          </div>
          <div className="g2">
            <select aria-label={C.gioSinhO} data-o="h" {...f.loiO("h")} value={f.h} disabled={f.kbg} onChange={(e) => f.setH(e.target.value)}>
              <option value="">{C.gio}</option>
              {Array.from({ length: 24 }, (_, k) => <option key={k} value={k}>{C.gioSo(k)}</option>)}
            </select>
            <select aria-label={C.phut} value={f.mi} disabled={f.kbg} onChange={(e) => f.setMi(e.target.value)}>
              {Array.from({ length: 60 }, (_, k) => <option key={k} value={k}>{C.phutSo(k)}</option>)}
            </select>
          </div>
          <label className="ck"><input type="checkbox" checked={f.kbg} onChange={(e) => f.setKbg(e.target.checked)} /> {C.khongBietGio}</label>
        </div>

        {/* Cột 2 Hàng 2: Năm xem vận & Múi giờ */}
        <div className="fc-field">
          <div className="fc-field-top">
            <label className="l" htmlFor="nxChon">Năm xem vận</label>
            <button type="button" className="phieu-more-btn" aria-expanded={f.moPhu} onClick={() => f.setMoPhu(!f.moPhu)}>
              {f.moPhu ? C.anNoiSinh : C.themNoiSinh}
            </button>
          </div>
          <select id="nxChon" value={f.nxChon} onChange={(e) => f.setNxChon(e.target.value)}>
            <option value="">{C.namXemTuDong}</option>
            {f.yrsXem.map((k) => <option key={k} value={k}>{C.namXemSo(k)}</option>)}
          </select>
          <label className="ck"><input type="checkbox" checked={f.nuocNgoai} onChange={(e) => { f.setNuocNgoai(e.target.checked); f.setDoiVe7(null); }} /> {C.nuocNgoai}</label>
        </div>

        {/* Cột 3 Hàng 2: Nút Lập tứ trụ */}
        <div className="fc-field bt-submit-col">
          <span className="l bt-submit-spacer" aria-hidden="true">&nbsp;</span>
      {f.maSua || f.d || f.ten ? <button type="button" className="alt-btn-sec lap-nguoi-moi" onClick={f.datTrang}>{C.lapNguoiMoi}</button> : null}
          <button className="go alt-btn-pri bt-go-btn" type="submit">Lập tứ trụ Bát Tự ↓</button>
          <button type="button" className="bt-mau-inline" onClick={onXemMau}>
            Xem thử tứ trụ mẫu ({ngayHien(GIA_BAT_TU)}, {GIA_BAT_TU.gio})
          </button>
        </div>
      </div>

      {f.nuocNgoai || f.moPhu || f.hoiMien || (f.lvn && f.lvn.lech !== 7 && f.h !== "" && !f.kbg) || f.doiVe7 ? (
        <div className="bt-phieu-extra">
          {f.nuocNgoai ? (
            <div className="mg fc-field">
              <label className="l" htmlFor="vung">{C.muiGio}</label>
              <select id="vung" data-o="vung" {...f.loiO("vung")} value={f.vung} onChange={(e) => f.setVung(e.target.value)}>
                <option value="">{C.chonMuiGio}</option>
                {f.dsVung.map((v) => <option key={v} value={v}>{v.replace(/_/g, " ")}</option>)}
              </select>
              {f.lnn != null ? <p className="mg-r" aria-live="polite">{C.muiGioLucDo(f.vung.split("/").pop()?.replace(/_/g, " ") || f.vung, f.utc(f.lnn))}</p> : null}
            </div>
          ) : null}
          {f.moPhu ? (
            <div className="fc-field">
              <label className="l" htmlFor="noi">{C.noiSinh}</label>
              <input type="text" id="noi" placeholder={C.noiSinhVd} autoComplete="off" value={f.noi} onChange={(e) => f.setNoi(e.target.value)} />
            </div>
          ) : null}
          <KhoiMuiGioLichSu f={f} />
        </div>
      ) : null}

      <p className="err" id="loi-nhap" role="alert" hidden={!f.loi}>{f.loi?.t}</p>
      <p className="bt-phieu-note">Quy tắc Tử Bình: năm đổi ở tiết Lập Xuân, tháng tính theo 12 tiết khí; sinh từ 23:00 đến 23:59 tính vào giờ Tý.</p>
    </form>
  );
}

/** 3. Khung tạo & cập nhật Hồ sơ nhanh trên trang /ho-so (1240px). */
export function PhieuTaoHoSo({
  hoSoSua,
  onDaLuu,
  onHuySua,
}: {
  hoSoSua?: HoSo | null;
  onDaLuu: (hs: HoSo, moMon?: "tu-vi" | "bat-tu") => void;
  onHuySua?: () => void;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const f = useFormSinh(formRef, { hoSoDien: hoSoSua, dangSua: Boolean(hoSoSua) });

  const luu = (moMon?: "tu-vi" | "bat-tu") => {
    const hs = f.taoHoSoHopLe();
    if (!hs) return;
    DS.them(hs);
    onDaLuu(hs, moMon);
    if (!moMon) f.datTrang();
  };

  return (
    <form
      id="tao-ho-so"
      className="alt-fc bt-phieu hs-phieu"
      onSubmit={(e) => {
        e.preventDefault();
        luu();
      }}
      noValidate
      ref={formRef}
    >
      <span className="bt-ke bt-ke-tl" aria-hidden="true" />
      <span className="bt-ke bt-ke-br" aria-hidden="true" />

      <div className="hs-phieu-head">
        <div>
          <h3>{hoSoSua ? `Cập nhật hồ sơ: ${hoSoSua.ten || ngayHien(hoSoSua)}` : "Tạo hồ sơ lưu trên trình duyệt"}</h3>
          <p>Một hồ sơ dùng chung để tự điền nhanh khi lập lá số Tử Vi và Bát Tự.</p>
        </div>
        {hoSoSua && onHuySua ? (
          <button type="button" className="alt-btn-sec hs-cancel-btn" onClick={() => { f.datTrang(); onHuySua(); }}>
            Hủy sửa · Tạo mới
          </button>
        ) : null}
      </div>

      <div className="bt-phieu-grid">
        <div className="fc-field">
          <label className="l" htmlFor="ten">Tên gợi nhớ (khuyên nhập)</label>
          <input type="text" id="ten" placeholder="Ví dụ: Bản thân, Vợ, Con trai…" autoComplete="off" value={f.ten} onChange={(e) => f.setTen(e.target.value)} />
        </div>

        <div className="fc-field">
          <span className="l" id="gtL">{C.gioiTinh}</span>
          <div className="sx alt-seg" role="group" aria-labelledby="gtL" {...(f.loi?.o === "gt" ? { "aria-describedby": "loi-nhap" } : {})}>
            <button type="button" data-o="gt" aria-pressed={f.gt === "nam"} onClick={() => f.setGt("nam")}>{C.nam_}</button>
            <button type="button" aria-pressed={f.gt === "nu"} onClick={() => f.setGt("nu")}>{C.nu}</button>
          </div>
        </div>

        <div className="fc-field">
          <div className="fc-field-top">
            <span className="l" id="lichL">{C.ngaySinh(f.lich === "am")}</span>
            <div className="bt-lich-sw" role="group" aria-labelledby="lichL">
              <button type="button" aria-pressed={f.lich === "duong"} onClick={() => f.setLich("duong")}>Dương</button>
              <button type="button" aria-pressed={f.lich === "am"} onClick={() => f.setLich("am")}>Âm</button>
            </div>
          </div>
          <div className="g3">
            <select aria-label={C.ngaySinhO} data-o="d" {...f.loiO("d")} value={f.d} onChange={(e) => f.setD(e.target.value)}>
              <option value="">{C.ngay}</option>
              {Array.from({ length: 31 }, (_, k) => <option key={k} value={k + 1}>{k + 1}</option>)}
            </select>
            <select aria-label={C.thangSinh} data-o="m" {...f.loiO("m")} value={f.m} onChange={(e) => f.setM(e.target.value)}>
              <option value="">{C.thang}</option>
              {Array.from({ length: 12 }, (_, k) => <option key={k} value={k + 1}>{C.thangSo(k + 1)}</option>)}
            </select>
            <select aria-label={C.namSinh} data-o="y" {...f.loiO("y")} value={f.y} onChange={(e) => f.setY(e.target.value)}>
              <option value="">{C.nam}</option>
              {f.yrs.map((k) => <option key={k} value={k}>{k}</option>)}
            </select>
          </div>
          {f.lich === "am" ? (
            <label className="ck"><input type="checkbox" checked={f.nhuan} onChange={(e) => f.setNhuan(e.target.checked)} /> {C.thangNhuan}</label>
          ) : null}
        </div>

        <div className="fc-field">
          <span className="l">{C.gioSinh}</span>
          <div className="g2">
            <select aria-label={C.gioSinhO} data-o="h" {...f.loiO("h")} value={f.h} disabled={f.kbg} onChange={(e) => f.setH(e.target.value)}>
              <option value="">{C.gio}</option>
              {Array.from({ length: 24 }, (_, k) => <option key={k} value={k}>{C.gioSo(k)}</option>)}
            </select>
            <select aria-label={C.phut} value={f.mi} disabled={f.kbg} onChange={(e) => f.setMi(e.target.value)}>
              {Array.from({ length: 60 }, (_, k) => <option key={k} value={k}>{C.phutSo(k)}</option>)}
            </select>
          </div>
          <label className="ck"><input type="checkbox" checked={f.kbg} onChange={(e) => f.setKbg(e.target.checked)} /> {C.khongBietGio}</label>
        </div>

        <div className="fc-field">
          <label className="l" htmlFor="noi">{C.noiSinh}</label>
          <input type="text" id="noi" placeholder={C.noiSinhVd} autoComplete="off" value={f.noi} onChange={(e) => f.setNoi(e.target.value)} />
          <label className="ck"><input type="checkbox" checked={f.nuocNgoai} onChange={(e) => { f.setNuocNgoai(e.target.checked); f.setDoiVe7(null); }} /> {C.nuocNgoai}</label>
        </div>

        <div className="fc-field hs-save-actions">
          <span className="l bt-submit-spacer" aria-hidden="true">&nbsp;</span>
          <button className="go alt-btn-pri bt-go-btn" type="submit">
            {hoSoSua ? "Lưu cập nhật hồ sơ" : "Lưu vào Hồ sơ của tôi"}
          </button>
          <div className="hs-save-sub">
            <button type="button" onClick={() => luu("tu-vi")}>Lưu &amp; mở Tử Vi →</button>
            <button type="button" onClick={() => luu("bat-tu")}>Lưu &amp; mở Bát Tự →</button>
          </div>
        </div>
      </div>

      {f.nuocNgoai || f.hoiMien || (f.lvn && f.lvn.lech !== 7 && f.h !== "" && !f.kbg) || f.doiVe7 ? (
        <div className="bt-phieu-extra">
          {f.nuocNgoai ? (
            <div className="mg fc-field">
              <label className="l" htmlFor="vung">{C.muiGio}</label>
              <select id="vung" data-o="vung" {...f.loiO("vung")} value={f.vung} onChange={(e) => f.setVung(e.target.value)}>
                <option value="">{C.chonMuiGio}</option>
                {f.dsVung.map((v) => <option key={v} value={v}>{v.replace(/_/g, " ")}</option>)}
              </select>
            </div>
          ) : null}
          <KhoiMuiGioLichSu f={f} />
        </div>
      ) : null}

      <p className="err" id="loi-nhap" role="alert" hidden={!f.loi}>{f.loi?.t}</p>
    </form>
  );
}
