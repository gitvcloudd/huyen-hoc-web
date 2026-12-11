"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AnTrien from "@/components/khung/AnTrien";
import type { ThongTinNgay } from "@/lib/lich/lich";
import { xemTuoiNhanh } from "@/lib/lich/xem-tuoi";
import { ChuTrienDiaChi, LinhThuCoDai, THAP_NHI_GIAP } from "./linh-thu-trien";

const TEN_DO_HINH = "Thiên Viên Địa Phương";

function diemVong(i: number, banKinh: number, soDiem = 12) {
  const goc = i * 2 * Math.PI / soDiem;
  return [Number((300 + banKinh * Math.sin(goc)).toFixed(3)), Number((300 - banKinh * Math.cos(goc)).toFixed(3))] as const;
}

export default function ThienVienDiaPhuongSvg({ ngay, tiet, canhGioHienTai }: { ngay: ThongTinNgay; tiet: string; canhGioHienTai: number }) {
  const [dangRe, setDangRe] = useState<number | null>(null);
  const [dangFocus, setDangFocus] = useState<number | null>(null);
  const [daChon, setDaChon] = useState<number | null>(null);
  const [matTam, setMatTam] = useState(0);
  const hien = dangRe ?? dangFocus ?? daChon;
  const muc = hien === null ? null : THAP_NHI_GIAP[hien];
  const tamHop = hien === null ? [] : [(hien + 4) % 12, (hien + 8) % 12];
  const xung = hien === null ? null : (hien + 6) % 12;
  const van = muc ? xemTuoiNhanh(muc.namChinh, "nam", ngay.am.year) : null;

  useEffect(() => {
    if (hien === null) return;
    const troVe = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) {
        setDangRe(null);
        setDangFocus(null);
        setDaChon(null);
      }
    };
    document.addEventListener("keydown", troVe);
    return () => document.removeEventListener("keydown", troVe);
  }, [hien]);

  const gioTot = ngay.canhGio.filter((gio) => gio.hoangDao).map((gio) => gio.branch);
  const chonPos = hien !== null ? diemVong(hien, 248) : null;
  const gioNay = ngay.canhGio[canhGioHienTai];
  return (
    <div className={"tb-ban" + (hien !== null ? " is-dung" : "")} role="region" aria-label={TEN_DO_HINH} onPointerLeave={() => setDangRe(null)}>
      <svg className="tb-svg" viewBox="0 0 600 600" aria-hidden="true">
        <defs>
          <radialGradient id="tb-lambang-ngoai-sang" cx="50%" cy="46%" r="52%"><stop offset="42%" stopColor="#23648E" stopOpacity="0.42" /><stop offset="72%" stopColor="#1C567D" stopOpacity="0.5" /><stop offset="92%" stopColor="#154668" stopOpacity="0.58" /><stop offset="100%" stopColor="#286D99" stopOpacity="0.46" /></radialGradient>
          <radialGradient id="tb-lambang-ngoai-toi" cx="50%" cy="46%" r="52%"><stop offset="42%" stopColor="#1A3D5C" stopOpacity="0.58" /><stop offset="76%" stopColor="#132F48" stopOpacity="0.7" /><stop offset="100%" stopColor="#214A6E" stopOpacity="0.62" /></radialGradient>
          <radialGradient id="tb-lambang-trong-sang" cx="50%" cy="48%" r="50%"><stop offset="46%" stopColor="#0E3654" stopOpacity="0.84" /><stop offset="75%" stopColor="#14466B" stopOpacity="0.88" /><stop offset="100%" stopColor="#0B2C46" stopOpacity="0.86" /></radialGradient>
          <radialGradient id="tb-lambang-trong-toi" cx="50%" cy="48%" r="50%"><stop offset="46%" stopColor="#0B1D2E" stopOpacity="0.9" /><stop offset="76%" stopColor="#112A42" stopOpacity="0.92" /><stop offset="100%" stopColor="#091726" stopOpacity="0.9" /></radialGradient>
          <filter id="tb-trien-glow" x="-35%" y="-35%" width="170%" height="170%"><feDropShadow dx="0" dy="0.7" stdDeviation="1.15" floodColor="#051824" floodOpacity="0.58"/><feDropShadow dx="0" dy="0" stdDeviation="3.1" floodColor="#F8DC8E" floodOpacity="0.62"/></filter>
          <radialGradient id="tb-quang-chon"><stop stopColor="#FFE9A8" stopOpacity=".9"/><stop offset=".55" stopColor="#F2C564" stopOpacity=".42"/><stop offset="1" stopColor="#F2C564" stopOpacity="0"/></radialGradient>
          <radialGradient id="tb-tia-vang" gradientUnits="userSpaceOnUse" cx={chonPos?.[0] ?? 300} cy={chonPos?.[1] ?? 300} r="72"><stop offset="0%" stopColor="#FFD982" stopOpacity="0.95"/><stop offset="48%" stopColor="#FFE8A6" stopOpacity="0.85"/><stop offset="100%" stopColor="#FFF2C2" stopOpacity="0.65"/></radialGradient>
        </defs>
        <path className="tb-men-ngoai" fillRule="evenodd" d="M300 6a294 294 0 1 1 0 588 294 294 0 1 1 0-588ZM300 86a214 214 0 1 0 0 428 214 214 0 1 0 0-428Z"/>
        <path className="tb-men-trong" fillRule="evenodd" d="M300 86a214 214 0 1 1 0 428 214 214 0 1 1 0-428ZM300 152a148 148 0 1 0 0 296 148 148 0 1 0 0-296Z"/>
        {[294,282,214,152,141].map(r=><circle key={r} className="tb-khung-r13" cx="300" cy="300" r={r}/>)}
        <circle cx="300" cy="300" r="292.5" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity=".22"/><circle cx="300" cy="300" r="215.5" fill="none" stroke="#FFFFFF" strokeWidth=".8" opacity=".18"/>
        <g className="tb-q3">
          {Array.from({ length: 96 }, (_, i) => {
            const chinh = i % 4 === 0;
            const [x, y] = diemVong(i, 282, 96);
            const [x2, y2] = diemVong(i, 293.5, 96);
            return <line key={i} className={chinh ? "tb-vach is-chinh" : "tb-vach"} x1={x} y1={y} x2={x2} y2={y2} />;
          })}
        </g>
        <g className="tb-dong-bo tb-q2">{Array.from({length:12},(_,i)=>{const a=diemVong(i+.5,152),b=diemVong(i+.5,282);return <line key={i} className="tb-kinh" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}/>;})}
          {THAP_NHI_GIAP.map(({ chi }, i) => {
            const [x, y] = diemVong(i, 183);
            return (
              <g key={chi} className={"tb-trien-chi" + (hien === i ? " is-active" : "")} transform={`translate(${x} ${y}) rotate(${i * 30})`}>
                <svg x="-12" y="-12" width="24" height="24" viewBox="0 0 48 48">
                  <ChuTrienDiaChi idx={i} khungAn={false} />
                </svg>
              </g>
            );
          })}
        </g>
        <g className="tb-tia tb-dong-bo">
          {hien !== null && xung !== null && (
            <>
              <circle cx={diemVong(hien,248)[0]} cy={diemVong(hien,248)[1]} r="54" fill="url(#tb-quang-chon)"/>
              {[294,214].map(r=>{const a=diemVong(hien-(r===294?21:16)/30,r),b=diemVong(hien+(r===294?21:16)/30,r);return <path key={r} className="tb-cung-chon" d={`M${a[0]} ${a[1]} A${r} ${r} 0 0 1 ${b[0]} ${b[1]}`} strokeWidth={r===294?3:2.4}/>;})}
              {[[hien-.7,294],[hien+.7,294],[hien,294],[hien-16/30,214],[hien+16/30,214]].map(([i,r],k)=><line key={k} className="tb-hoi-tu" x1={diemVong(i,r)[0]} y1={diemVong(i,r)[1]} x2={diemVong(hien,248)[0]} y2={diemVong(hien,248)[1]}/>)}
              <polygon className="tb-tia-tamhop" points={[hien, ...tamHop].map((i) => diemVong(i, 214).join(",")).join(" ")} />
              <line className="tb-tia-xung" x1={diemVong(hien, 214)[0]} y1={diemVong(hien, 214)[1]} x2={diemVong(xung, 214)[0]} y2={diemVong(xung, 214)[1]} />
              <line className="tb-tia-kim" x1={diemVong(hien, 148)[0]} y1={diemVong(hien, 148)[1]} x2={diemVong(hien, 214)[0]} y2={diemVong(hien, 214)[1]} />
            </>
          )}
        </g>
      </svg>

      <ul className="tb-cc" aria-label="Mười hai địa chi">
        {THAP_NHI_GIAP.map((g, i) => {
          const [x, y] = diemVong(i, 248);
          const tinhTrang = hien === i ? " is-active" : tamHop.includes(i) ? " is-tamhop" : xung === i ? " is-xung" : "";
          return (
            <li key={g.chi} style={{ left: x / 6 + "%", top: y / 6 + "%" }}>
              <button
                type="button"
                className={"tb-nut" + tinhTrang + (i === canhGioHienTai ? " is-gio-nay" : "") + (g.chi === ngay.canChiNam.chi ? " is-namnay" : "")}
                aria-pressed={daChon === i}
                aria-label={`Tuổi ${g.chi} (${g.ten})`}
                aria-controls="tb-tam"
                onPointerEnter={(e) => { if (e.pointerType === "mouse") setDangRe(i); }}
                onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setDangFocus(i); }}
                onBlur={() => setDangFocus(null)}
                onClick={() => {
                  setDangRe(null);
                  setDangFocus(null);
                  setDaChon((cu) => cu === i ? null : i);
                }}
              >
                <span className="tb-nut-in">
                  <LinhThuCoDai idx={i} className="tb-nut-thu" />

                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="tb-tam" id="tb-tam" aria-live="polite">

        {muc && van && hien !== null && xung !== null ? (
          <div key={muc.chi} className="tb-tam-lop is-show">
            <LinhThuCoDai idx={hien} className="tb-tam-thu" />
            <span className="tb-tam-eb">Giờ {muc.chi} · {muc.gio}</span>
            <strong className="tb-tam-ten">Tuổi {muc.chi} · {muc.ten}</strong>
            <span className="tb-tam-sub">Hành {muc.hanh} · {muc.phuong}</span>
            <span className="tb-tam-quan-he">Tam hợp · {tamHop.map((i) => THAP_NHI_GIAP[i].chi).join(", ")}</span>
            <span className="tb-tam-quan-he">Xung chiếu · {THAP_NHI_GIAP[xung].chi}</span>
            <span className="tb-tam-sub">{van.napAmSinh.ten} · {van.nienHan?.ten ?? van.canChiNamXem}</span>
            <Link className="tb-tam-link" href={`/xem-tuoi?nam=${muc.namChinh}`}>
              <span className="tb-tam-link-txt">Xem vận tuổi {muc.chi}</span>
              <span className="tb-tam-link-arr" aria-hidden="true">→</span>
            </Link>
          </div>
        ) : (
          <button type="button" className="tb-tam-btn" aria-label="Đổi mặt thông tin Lịch hôm nay" onClick={()=>setMatTam(m=>(m+1)%3)}>
            <span className="tb-tam-lop is-show" key={matTam}>
              <span className="tb-tam-eb">{["Lịch hôm nay","Trực · Tú · Thần sát","Canh giờ hiện tại"][matTam]}</span>
              <strong className={"tb-tam-ngay" + (matTam === 1 ? " is-mat2" : "")}>
                {matTam===0 ? tiet : matTam===1 ? <><span>Trực {ngay.truc.ten}</span><span>Sao {ngay.sao.ten}</span></> : `Giờ ${gioNay.branch}`}
              </strong>
              <span className={matTam===0?"tb-tam-cc":"tb-tam-sub"}>
                {matTam===0 ? <><span className="tb-nhan-ngay">Ngày </span>{ngay.canChiNgay.label} · Tháng {ngay.canChiThang.label}</> : matTam===1 ? `${ngay.thanNgay.ten} (${ngay.hoangDao?"Ngày Hoàng đạo":"Ngày Hắc đạo"})` : `${gioNay.range.replace("-", "–")} · ${gioNay.canChi.label}`}
              </span>
              <span className="tb-tam-sub">
                {matTam===0 ? `${ngay.am.day}/${ngay.am.month}${ngay.am.leap ? " nhuận" : ""} âm · Năm ${ngay.canChiNam.label}` : matTam===1 ? `Nạp âm · ${ngay.napAmNgay.ten}` : `Thần ${gioNay.spirit} · ${gioNay.hoangDao?"Giờ Hoàng đạo":"Giờ Hắc đạo"}`}
              </span>
              <span className="tb-tam-gio">
                {matTam===0 ? <>Hoàng đạo · {gioTot.slice(0, 3).join(", ")}<br />{gioTot.slice(3).join(", ")}</> : matTam===1 ? `Hợp: ${ngay.truc.viecHop.slice(0,3).join(", ")}` : "Chạm để quay về Lịch hôm nay ↻"}
              </span>
              {matTam===0 ? <span className="tb-tam-an"><AnTrien size={20}/></span> : null}
              <span className="tb-tam-dots" aria-hidden="true">{[0,1,2].map(i=><i key={i} className={i===matTam?"is-on":""}/>)}</span>
            </span>
          </button>
        )}
      </div>

    </div>
  );
}
