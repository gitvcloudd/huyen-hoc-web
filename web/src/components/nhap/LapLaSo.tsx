"use client";
/* Trang nhập chung cho mọi môn (YEU_CAU_VIEC2.md mục 4), dựng từ biểu mẫu PA4.
   Một biểu mẫu gồm các trường của hồ sơ; dòng giờ một dòng, một điểm nhấn; chọn môn xem trước; dùng hồ sơ đã có. */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useDanhSach } from "@/components/khung/DaLap";
import { CHI, GIO, lap } from "@/lib/tuvi/core";
import { DS, duongDan, ngayHien, taoMa, GIA_TU_VI, type HoSo, type Mon } from "@/lib/ho-so";

export type MonChon = Mon | "ca-hai";
const MON_CHON: [MonChon, string][] = [["tu-vi", "Tử Vi"], ["bat-tu", "Bát tự"], ["ca-hai", "Cả hai"]];

export default function LapLaSo({ monDau = "tu-vi" }: { monDau?: MonChon }) {
  const router = useRouter();
  const ds = useDanhSach();
  const [mon, setMon] = useState<MonChon>(monDau);
  const [lich, setLich] = useState<"duong" | "am">("duong");
  const [gt, setGt] = useState<"nam" | "nu">("nam");
  const [y, setY] = useState("1990"), [m, setM] = useState("9"), [d, setD] = useState("19");
  const [h, setH] = useState("20"), [mi, setMi] = useState("0");
  const [kbg, setKbg] = useState(false), [nhuan, setNhuan] = useState(false);
  const [ten, setTen] = useState(""), [noi, setNoi] = useState("");
  const [loi, setLoi] = useState("");
  const [moDs, setMoDs] = useState(false);
  const yrs = useMemo(() => { const a: number[] = []; for (let k = 2026; k >= 1920; k--) a.push(k); return a; }, []);
  const ci = kbg ? 0 : Math.floor(((+h + 1) % 24) / 2);
  const monMo: Mon = mon === "bat-tu" ? "bat-tu" : "tu-vi";

  const gui = (e: React.FormEvent) => {
    e.preventDefault();
    if (!y || !m || !d) { setLoi("Chọn đủ năm, tháng và ngày sinh."); return; }
    const hs: HoSo = {
      ma: taoMa(), lich, d: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`, nhuan: lich === "am" && nhuan, gt,
      gio: kbg ? null : `${String(h).padStart(2, "0")}:${String(mi).padStart(2, "0")}`, chi: kbg ? 0 : null,
      ten: ten.trim() || undefined, noi: noi.trim() || undefined,
    };
    try { lap({ lich: hs.lich, d: hs.d, gio: hs.gio, chi: hs.chi, gt: hs.gt, nhuan: hs.nhuan, nam: 2026 }); }
    catch { setLoi("Ngày này không có trong lịch. Kiểm tra lại ngày, nhất là ngày 30 của tháng âm lịch thiếu."); return; }
    DS.them(hs);
    router.push(duongDan(hs, monMo));
  };

  return (
    <section className="n">
      <div className="n-l">
        <p className="n-eb">01 / LẬP LÁ SỐ</p>
        <h1>Lập lá số</h1>
        <p className="sub">Một hồ sơ dùng cho cả Tử Vi và Bát tự. Nhập ngày, tháng, năm và giờ sinh.</p>
        <hr />
        <div className="rc-h">Lá số đã lập <span>Lưu trong trình duyệt này</span></div>
        {ds.length ? (
          <>
            <ul className="rc">{ds.map((x) => (
              <li key={x.ma}><Link href={duongDan(x, monMo)}><span><b>{x.ten || ngayHien(x)}</b><small>{ngayHien(x, true)} · {x.gt === "nu" ? "nữ" : "nam"}{x.gio ? ` · ${x.gio}` : ""}</small></span><span aria-hidden="true" style={{ color: "var(--ink2)" }}>›</span></Link></li>
            ))}</ul>
            <button className="rc-x" type="button" onClick={() => DS.xoa()}>Xóa danh sách</button>
          </>
        ) : (
          <p className="sub">Chưa có lá số nào. Thử lá số mẫu: <Link href={duongDan(GIA_TU_VI, monMo)} style={{ color: "var(--blue)", textDecoration: "underline" }}>19/9/1990, 20:00, nam</Link></p>
        )}
      </div>
      <form className="fc" onSubmit={gui} noValidate>
        <div className="fc-t">Nhập ngày giờ sinh</div>
        <div className="fc-bar" aria-hidden="true"><i /><i /><i /><i /></div>
        <span className="l" id="monL">Xem trước</span>
        <div className="mon-chon" role="group" aria-labelledby="monL">
          {MON_CHON.map(([k, t]) => <button key={k} type="button" aria-pressed={mon === k} onClick={() => setMon(k)}>{t}</button>)}
        </div>
        {ds.length ? (
          <>
            <div className="fc-co"><button type="button" aria-expanded={moDs} onClick={() => setMoDs(!moDs)}>Dùng hồ sơ đã có</button></div>
            {moDs ? (
              <div className="fc-ds"><ul>{ds.map((x) => (
                <li key={x.ma}><button type="button" onClick={() => router.push(duongDan(x, monMo))}><span>{x.ten || ngayHien(x)}</span><small>{ngayHien(x, true)} · {x.gt === "nu" ? "nữ" : "nam"}</small></button></li>
              ))}</ul></div>
            ) : null}
          </>
        ) : null}
        <label className="l" htmlFor="ten">Họ tên (không bắt buộc)</label>
        <input type="text" id="ten" placeholder="Ví dụ: Minh" autoComplete="off" value={ten} onChange={(e) => setTen(e.target.value)} />
        <div className="row"><span className="l" id="lichL">Ngày sinh ({lich === "am" ? "âm lịch" : "dương lịch"})</span>
          <div className="tg" role="group" aria-labelledby="lichL">
            <button type="button" aria-pressed={lich === "duong"} onClick={() => setLich("duong")}>Dương lịch</button>
            <button type="button" aria-pressed={lich === "am"} onClick={() => setLich("am")}>Âm lịch</button>
          </div></div>
        <div className="g3">
          <select aria-label="Năm sinh" value={y} onChange={(e) => setY(e.target.value)}><option value="">Năm</option>{yrs.map((k) => <option key={k} value={k}>{k}</option>)}</select>
          <select aria-label="Tháng sinh" value={m} onChange={(e) => setM(e.target.value)}><option value="">Tháng</option>{Array.from({ length: 12 }, (_, k) => <option key={k} value={k + 1}>Tháng {k + 1}</option>)}</select>
          <select aria-label="Ngày sinh" value={d} onChange={(e) => setD(e.target.value)}><option value="">Ngày</option>{Array.from({ length: 31 }, (_, k) => <option key={k} value={k + 1}>Ngày {k + 1}</option>)}</select>
        </div>
        {lich === "am" ? <label className="ck"><input type="checkbox" checked={nhuan} onChange={(e) => setNhuan(e.target.checked)} /> Tháng nhuận</label> : null}
        <span className="l">Giờ sinh (giờ Việt Nam)</span>
        <div className="tbox"><div className="g2">
          <select aria-label="Giờ sinh" value={h} disabled={kbg} onChange={(e) => setH(e.target.value)}>{Array.from({ length: 24 }, (_, k) => <option key={k} value={k}>{String(k).padStart(2, "0")} giờ</option>)}</select>
          <select aria-label="Phút" value={mi} disabled={kbg} onChange={(e) => setMi(e.target.value)}>{Array.from({ length: 12 }, (_, k) => <option key={k} value={k * 5}>{String(k * 5).padStart(2, "0")} phút</option>)}</select>
        </div>
          <p className="gio-r" aria-live="polite">{kbg ? <>Lập theo <b>giờ {CHI[ci]}</b> ({GIO[ci]})</> : <>{String(h).padStart(2, "0")}:{String(mi).padStart(2, "0")} thuộc <b>giờ {CHI[ci]}</b> ({GIO[ci]})</>}</p>
        </div>
        <label className="ck"><input type="checkbox" checked={kbg} onChange={(e) => setKbg(e.target.checked)} /> Không biết giờ sinh, lập theo giờ Tý (23:00–00:59)</label>
        <label className="l" htmlFor="noi">Nơi sinh (không bắt buộc)</label>
        <input type="text" id="noi" placeholder="Ví dụ: Hà Nội" autoComplete="off" value={noi} onChange={(e) => setNoi(e.target.value)} />
        <span className="l" id="gtL">Giới tính</span>
        <div className="sx" role="group" aria-labelledby="gtL">
          <button type="button" aria-pressed={gt === "nam"} onClick={() => setGt("nam")}>Nam</button>
          <button type="button" aria-pressed={gt === "nu"} onClick={() => setGt("nu")}>Nữ</button>
        </div>
        <button className="go" type="submit">Lập lá số và xem luận giải</button>
        <p className="err" role="alert" hidden={!loi}>{loi}</p>
      </form>
    </section>
  );
}
