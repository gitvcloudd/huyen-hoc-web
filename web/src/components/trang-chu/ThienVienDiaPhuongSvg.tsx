"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { ThongTinNgay } from "@/lib/lich/lich";
import { ChuTrienDiaChi, LinhThuCoDai, THAP_NHI_GIAP } from "./linh-thu-trien";

const TEN_DO_HINH = "Thiên Viên Địa Phương";
const BAC_DAU = [[204, 127], [233, 112], [263, 116], [291, 126], [316, 138], [354, 133], [373, 108]] as const;

function diemVong(i: number, banKinh: number, soDiem = 12) {
  const goc = i * 2 * Math.PI / soDiem;
  return [Number((300 + banKinh * Math.sin(goc)).toFixed(3)), Number((300 - banKinh * Math.cos(goc)).toFixed(3))] as const;
}

export default function ThienVienDiaPhuongSvg({ ngay, tiet }: { ngay: ThongTinNgay; tiet: string }) {
  const [dangRe, setDangRe] = useState<number | null>(null);
  const [daChon, setDaChon] = useState<number | null>(null);
  const hien = dangRe ?? daChon;
  const muc = hien === null ? null : THAP_NHI_GIAP[hien];
  const tamHop = hien === null ? [] : [(hien + 4) % 12, (hien + 8) % 12];
  const xung = hien === null ? null : (hien + 6) % 12;

  useEffect(() => {
    if (hien === null) return;
    const troVe = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) {
        setDangRe(null);
        setDaChon(null);
      }
    };
    document.addEventListener("keydown", troVe);
    return () => document.removeEventListener("keydown", troVe);
  }, [hien]);

  const gioTot = ngay.canhGio.filter((gio) => gio.hoangDao).map((gio) => gio.branch);
  return (
    <div className="tb-ban" role="region" aria-label={TEN_DO_HINH} onPointerLeave={() => setDangRe(null)}>
      <svg className="tb-svg" viewBox="0 0 600 600" aria-hidden="true">
        <circle className="tb-vanh" cx="300" cy="300" r="295" />
        <circle className="tb-vanh-kim" cx="300" cy="300" r="286" />
        <circle className="tb-vanh-trong" cx="300" cy="300" r="219" />
        {Array.from({ length: 72 }, (_, i) => {
          const [x, y] = diemVong(i, i % 6 === 0 ? 265 : i % 3 === 0 ? 273 : 279, 72);
          const [x2, y2] = diemVong(i, 286, 72);
          return <line key={i} className={i % 6 === 0 ? "tb-vach is-chinh" : "tb-vach"} x1={x} y1={y} x2={x2} y2={y2} />;
        })}
        <g className="tb-bac-dau">
          <polyline points={BAC_DAU.map(([x, y]) => x + "," + y).join(" ")} />
          {BAC_DAU.map(([x, y], i) => <circle key={x} cx={x} cy={y} r={i === 0 || i === 6 ? 4.8 : 3.5} />)}
        </g>
      </svg>

      <ul className="tb-cc" aria-label="Mười hai địa chi">
        {THAP_NHI_GIAP.map((g, i) => {
          const [x, y] = diemVong(i, 243);
          const tinhTrang = hien === i ? " is-active" : tamHop.includes(i) ? " is-tamhop" : xung === i ? " is-xung" : "";
          return (
            <li key={g.chi} style={{ left: x / 6 + "%", top: y / 6 + "%" }}>
              <button
                type="button"
                className={"tb-nut" + tinhTrang + (g.chi === ngay.canChiThang.chi ? " is-thang" : "")}
                aria-pressed={daChon === i}
                aria-label={`Tuổi ${g.chi} (${g.ten})`}
                aria-controls="tb-tam"
                onPointerEnter={(e) => { if (e.pointerType === "mouse") setDangRe(i); }}
                onClick={() => {
                  setDangRe(null);
                  setDaChon((cu) => cu === i ? null : i);
                }}
              >
                <span className="tb-nut-in">
                  <LinhThuCoDai idx={i} className="tb-nut-thu" />
                  <ChuTrienDiaChi idx={i} className="tb-trien-chi" aria-hidden="true" />
                  {g.chi}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="tb-tam" id="tb-tam" aria-live="polite">
        <span className="tb-goc" aria-hidden="true" />
        {muc && hien !== null && xung !== null ? (
          <div key={muc.chi} className="tb-tam-lop is-show">
            <LinhThuCoDai idx={hien} className="tb-tam-thu" />
            <span className="tb-tam-eb">Giờ {muc.chi} · {muc.gio}</span>
            <strong className="tb-tam-ten">Tuổi {muc.chi} · {muc.ten}</strong>
            <span className="tb-tam-sub">Hành {muc.hanh} · {muc.phuong}</span>
            <span className="tb-tam-quan-he">Tam hợp · {tamHop.map((i) => THAP_NHI_GIAP[i].chi).join(", ")}</span>
            <span className="tb-tam-quan-he">Xung chiếu · {THAP_NHI_GIAP[xung].chi}</span>
            <Link className="tb-tam-link" href={`/xem-tuoi?nam=${muc.namChinh}`}>Xem vận tuổi {muc.chi} <span aria-hidden="true">→</span></Link>
          </div>
        ) : (
          <div key="nhat-an" className="tb-tam-lop is-show">
            <span className="tb-tam-eb">Nhật ấn hôm nay</span>
            <strong className="tb-tam-ngay">{tiet}</strong>
            <span className="tb-tam-cc">Ngày {ngay.canChiNgay.label} · Tháng {ngay.canChiThang.label}</span>
            <span className="tb-tam-sub">{ngay.am.day}/{ngay.am.month}{ngay.am.leap ? " nhuận" : ""} âm · Năm {ngay.canChiNam.label}</span>
            <span className="tb-tam-gio">Giờ Hoàng đạo · {gioTot.join(", ")}</span>
            <span className="tb-dau-nhat han" lang="zh-Hant" aria-hidden="true">問天閣</span>
          </div>
        )}
      </div>
    </div>
  );
}
