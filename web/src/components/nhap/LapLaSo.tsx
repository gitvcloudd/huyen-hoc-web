"use client";
/* Trang nhập chung cho mọi môn (YEU_CAU_VIEC2.md mục 4), dựng từ biểu mẫu PA4.
   Một biểu mẫu gồm các trường của hồ sơ; dòng giờ một dòng, một điểm nhấn; chọn môn xem trước; dùng hồ sơ đã có.
   Năm, tháng, ngày, giờ, giới tính để trống và bắt buộc chọn (YEU_CAU_HAU_TRUONG.md A6); lá số mẫu là một lối riêng.
   Sửa hồ sơ (lối "Nhập giờ sinh" ở trang kết quả): /lap-la-so#sua=<mã>&l=…&d=… điền sẵn và giữ mã cũ. */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { DanhSachDaLap, useDanhSach } from "@/components/khung/DaLap";
import { CHI, GIO } from "@/lib/tuvi/core";
import { DS, docThamSo, duongDan, maHopLe, ngayHien, taoMa, GIA_BAT_TU, GIA_TU_VI, type HoSo, type Mon } from "@/lib/ho-so";
import { loiNgay } from "@/lib/kiem-ngay";
import { useNamHienTai } from "@/lib/nam-xem";

type O = "y" | "m" | "d" | "h" | "gt";
const ngheHash = (f: () => void) => { addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); };

export type MonChon = Mon | "ca-hai";
const MON_CHON: [MonChon, string][] = [["tu-vi", "Tử Vi"], ["bat-tu", "Bát tự"], ["ca-hai", "Cả hai"]];

export default function LapLaSo({ monDau = "tu-vi" }: { monDau?: MonChon }) {
  const router = useRouter();
  const { ds } = useDanhSach();
  const [mon, setMon] = useState<MonChon>(monDau);
  const [lich, setLich] = useState<"duong" | "am">("duong");
  const [gt, setGt] = useState<"nam" | "nu" | "">("");
  const [y, setY] = useState(""), [m, setM] = useState(""), [d, setD] = useState("");
  const [h, setH] = useState(""), [mi, setMi] = useState("0");
  const [kbg, setKbg] = useState(false), [nhuan, setNhuan] = useState(false);
  const [ten, setTen] = useState(""), [noi, setNoi] = useState("");
  const [loi, setLoi] = useState<{ o: O | null; t: string } | null>(null);
  const [moDs, setMoDs] = useState(false);
  const [maSua, setMaSua] = useState<string | null>(null);
  const form = useRef<HTMLFormElement>(null);
  // Điền sẵn khi mở để sửa (phần #, không gửi lên máy chủ); đặt state ngay trong lúc vẽ khi phần # đổi.
  const hash = useSyncExternalStore(ngheHash, () => location.hash, () => "");
  const [hashDaDoc, setHashDaDoc] = useState("");
  if (hash !== hashDaDoc) {
    setHashDaDoc(hash);
    const q = new URLSearchParams(hash.replace(/^#/, "")), sua = q.get("sua") || "";
    const hs = maHopLe(sua) ? docThamSo(sua, q) : null;
    if (hs) {
      const [yy, mm, dd] = hs.d.split("-").map(Number), luu = DS.lay().find((x) => x.ma === sua);
      setMaSua(sua); setLich(hs.lich); setGt(hs.gt); setY(String(yy)); setM(String(mm)); setD(String(dd)); setNhuan(!!hs.nhuan);
      if (hs.gio) { const [hh, mn] = hs.gio.split(":").map(Number); setH(String(hh)); setMi(String(mn - (mn % 5))); } else setH("");
      setKbg(false); setTen(luu?.ten || ""); setNoi(luu?.noi || "");
      const mo = q.get("mon"); if (mo === "tu-vi" || mo === "bat-tu") setMon(mo);
    }
  }
  const namNay = useNamHienTai();
  const yrs = useMemo(() => { const a: number[] = []; for (let k = namNay; k >= 1920; k--) a.push(k); return a; }, [namNay]);
  const ci = kbg || h === "" ? 0 : Math.floor(((+h + 1) % 24) / 2);
  const monMo: Mon = mon === "bat-tu" ? "bat-tu" : "tu-vi";
  const mau = monMo === "bat-tu" ? GIA_BAT_TU : GIA_TU_VI;

  const baoLoi = (o: O | null, t: string) => {
    setLoi({ o, t });
    if (o) requestAnimationFrame(() => (form.current?.querySelector(`[data-o="${o}"]`) as HTMLElement | null)?.focus());
  };
  const gui = (e: React.FormEvent) => {
    e.preventDefault();
    if (!y) return baoLoi("y", "Chọn năm sinh.");
    if (!m) return baoLoi("m", "Chọn tháng sinh.");
    if (!d) return baoLoi("d", "Chọn ngày sinh.");
    const sai = loiNgay(lich, +y, +m, +d, lich === "am" && nhuan);
    if (sai) return baoLoi("d", sai);
    if (!kbg && h === "") return baoLoi("h", "Chọn giờ sinh, hoặc đánh dấu Không biết giờ sinh.");
    if (!gt) return baoLoi("gt", "Chọn giới tính.");
    setLoi(null);
    const hs: HoSo = {
      ma: maSua || taoMa(), lich, d: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`, nhuan: lich === "am" && nhuan, gt,
      gio: kbg ? null : `${String(h).padStart(2, "0")}:${String(mi).padStart(2, "0")}`, chi: kbg ? 0 : null,
      ten: ten.trim() || undefined, noi: noi.trim() || undefined,
    };
    DS.them(hs);
    router.push(duongDan(hs, monMo));
  };
  const loiO = (o: O) => (loi?.o === o ? { "aria-invalid": true, "aria-describedby": "loi-nhap" } : {});

  return (
    <section className="n">
      <div className="n-l">
        <p className="n-eb">01 / LẬP LÁ SỐ</p>
        <h1>Lập lá số</h1>
        <p className="sub">Một hồ sơ dùng cho cả Tử Vi và Bát tự. Nhập ngày, tháng, năm và giờ sinh.</p>
        <hr />
        <div className="rc-h">Lá số đã lập <span>Lưu trong trình duyệt này</span></div>
        <DanhSachDaLap mon={monMo} />
      </div>
      <form className="fc" onSubmit={gui} noValidate ref={form}>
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
          <select aria-label="Năm sinh" data-o="y" {...loiO("y")} value={y} onChange={(e) => setY(e.target.value)}><option value="">Năm</option>{yrs.map((k) => <option key={k} value={k}>{k}</option>)}</select>
          <select aria-label="Tháng sinh" data-o="m" {...loiO("m")} value={m} onChange={(e) => setM(e.target.value)}><option value="">Tháng</option>{Array.from({ length: 12 }, (_, k) => <option key={k} value={k + 1}>Tháng {k + 1}</option>)}</select>
          <select aria-label="Ngày sinh" data-o="d" {...loiO("d")} value={d} onChange={(e) => setD(e.target.value)}><option value="">Ngày</option>{Array.from({ length: 31 }, (_, k) => <option key={k} value={k + 1}>Ngày {k + 1}</option>)}</select>
        </div>
        {lich === "am" ? <label className="ck"><input type="checkbox" checked={nhuan} onChange={(e) => setNhuan(e.target.checked)} /> Tháng nhuận</label> : null}
        <span className="l">Giờ sinh (giờ Việt Nam)</span>
        <div className="tbox"><div className="g2">
          <select aria-label="Giờ sinh" data-o="h" {...loiO("h")} value={h} disabled={kbg} onChange={(e) => setH(e.target.value)}><option value="">Giờ</option>{Array.from({ length: 24 }, (_, k) => <option key={k} value={k}>{String(k).padStart(2, "0")} giờ</option>)}</select>
          <select aria-label="Phút" value={mi} disabled={kbg} onChange={(e) => setMi(e.target.value)}>{Array.from({ length: 12 }, (_, k) => <option key={k} value={k * 5}>{String(k * 5).padStart(2, "0")} phút</option>)}</select>
        </div>
          <p className="gio-r" aria-live="polite">{kbg ? <>Lập theo <b>giờ {CHI[ci]}</b> ({GIO[ci]})</> : h === "" ? <>Chọn giờ sinh, hoặc đánh dấu Không biết giờ sinh.</> : <>{String(h).padStart(2, "0")}:{String(mi).padStart(2, "0")} thuộc <b>giờ {CHI[ci]}</b> ({GIO[ci]})</>}</p>
        </div>
        <label className="ck"><input type="checkbox" checked={kbg} onChange={(e) => setKbg(e.target.checked)} /> Không biết giờ sinh, lập theo giờ Tý (23:00–00:59)</label>
        <label className="l" htmlFor="noi">Nơi sinh (không bắt buộc)</label>
        <input type="text" id="noi" placeholder="Ví dụ: Hà Nội" autoComplete="off" value={noi} onChange={(e) => setNoi(e.target.value)} />
        <span className="l" id="gtL">Giới tính</span>
        <div className="sx" role="group" aria-labelledby="gtL" {...(loi?.o === "gt" ? { "aria-describedby": "loi-nhap" } : {})}>
          <button type="button" data-o="gt" aria-pressed={gt === "nam"} onClick={() => setGt("nam")}>Nam</button>
          <button type="button" aria-pressed={gt === "nu"} onClick={() => setGt("nu")}>Nữ</button>
        </div>
        <button className="go" type="submit">{maSua ? "Lập lại lá số" : "Lập lá số và xem luận giải"}</button>
        <p className="err" id="loi-nhap" role="alert" hidden={!loi}>{loi?.t}</p>
        <p className="fc-mau">Chỉ muốn xem thử? <Link href={duongDan(mau, monMo)}>Xem lá số mẫu</Link> ({ngayHien(mau)}, {mau.gio}, {mau.gt === "nu" ? "nữ" : "nam"}; không phải lá số của bạn).</p>
      </form>
    </section>
  );
}
