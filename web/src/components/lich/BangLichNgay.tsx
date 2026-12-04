"use client";
/* Khối Lịch ngày & 12 canh giờ + Cung Mặt Trời SVG, dùng chung cho Trang chủ và /lich-van-nien. */
import Link from "next/link";
import { LICH_UI } from "@/chu/vi";
import { dinhDangNgayDuong, hanCanChi, type ThongTinNgay } from "@/lib/lich/lich";

function CungMatTroi({ canhGio }: { canhGio: number }) {
  // 12 canh giờ xếp trên nửa cung tròn từ Tý (trái, 180°) qua Ngọ (đỉnh, 90°) tới Hợi (phải, 0°).
  // Góc 0h (Tý) ở dưới trái, 12h (Ngọ) ở đỉnh: ánh xạ chi 0..11 sang góc từ 200° tới -20°.
  const W = 440;
  const H = 132;
  const cx = 220;
  const cy = 114;
  const R = 92;
  const gocCua = (i: number) => ((180 - (i / 11) * 180) * Math.PI) / 180;
  const pActive = gocCua(canhGio);
  const sx = (cx + R * Math.cos(pActive)).toFixed(2);
  const sy = (cy - R * Math.sin(pActive)).toFixed(2);

  return (
    <div className="alt-sun">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={LICH_UI.cungMatTroi}>
        <line x1="24" y1={cy} x2={W - 24} y2={cy} stroke="var(--rule)" strokeWidth="1" strokeDasharray="3 4" />
        <path
          d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`}
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1.5"
          opacity="0.7"
        />
        {Array.from({ length: 12 }, (_, i) => {
          const a = gocCua(i);
          const x = (cx + R * Math.cos(a)).toFixed(2);
          const y = (cy - R * Math.sin(a)).toFixed(2);
          const active = i === canhGio;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={active ? "4" : "2.4"}
              fill={active ? "var(--son)" : "var(--gold)"}
              opacity={active ? "1" : "0.65"}
            />
          );
        })}
        <circle cx={sx} cy={sy} r="10" fill="var(--son-s)" stroke="var(--son)" strokeWidth="1.6" />
        <circle cx={sx} cy={sy} r="4.5" fill="var(--son)" />
        <text x={cx - R - 8} y={cy + 14} textAnchor="middle" className="alt-sun-lb">Tý 23h</text>
        <text x={cx} y={cy - R - 10} textAnchor="middle" className="alt-sun-lb">Ngọ 12h</text>
        <text x={cx + R + 8} y={cy + 14} textAnchor="middle" className="alt-sun-lb">Hợi 22h</text>
      </svg>
    </div>
  );
}

export default function BangLichNgay({
  ngay,
  canhGioHienTai,
  hienNutLap = false,
}: {
  ngay: ThongTinNgay;
  canhGioHienTai?: number;
  hienNutLap?: boolean;
}) {
  const { duong, am, canChiNam, canChiThang, canChiNgay, truc, mocTietHienTai, sao, napAmNgay, tuoiXung, canhGio } = ngay;
  const ddStr = `${duong.year}-${String(duong.month).padStart(2, "0")}-${String(duong.day).padStart(2, "0")}`;

  return (
    <div className="alt-lich-card khung-kep">
      <div className="alt-lich-top">
        <div className="alt-lich-am">
          <span className="alt-lich-thu">{ngay.thuTen} · {dinhDangNgayDuong(duong)}</span>
          <div className="alt-lich-so-wrap">
            <strong className="alt-lich-so">{am.day}</strong>
            <div className="alt-lich-am-phu">
              <span>Tháng {am.month}{am.leap ? " nhuận" : ""} ({ngay.soNgayThangAm} ngày)</span>
              <span>Năm {canChiNam.label}</span>
              <span>Tháng {canChiThang.label}</span>
            </div>
          </div>
          <div className="alt-lich-badges">
            <span className={`alt-badge ${ngay.hoangDao ? "is-tot" : "is-thuong"}`}>
              {ngay.hoangDao ? LICH_UI.hoangDao : LICH_UI.hacDao} · {ngay.thanNgay.ten}
            </span>
            {ngay.tamNuong ? <span className="alt-badge is-luu-y">{LICH_UI.tamNuong}</span> : null}
            {ngay.nguyetKy ? <span className="alt-badge is-luu-y">{LICH_UI.nguyetKy}</span> : null}
          </div>
        </div>

        <div className="alt-lich-meta">
          <dl className="alt-meta-grid">
            <div>
              <dt>{LICH_UI.thongSo.canChi}</dt>
              <dd>
                <b>{canChiNgay.label}</b>{" "}
                <span className="han" lang="zh" aria-hidden="true">{hanCanChi(canChiNgay)}</span>
              </dd>
            </div>
            <div>
              <dt>{LICH_UI.thongSo.truc}</dt>
              <dd><b>Trực {truc.ten}</b> <small>({truc.nhom === "tot" ? "thuận" : truc.nhom === "xau" ? "nên tránh việc lớn" : "bình hòa"})</small></dd>
            </div>
            <div>
              <dt>{LICH_UI.thongSo.tietKhi}</dt>
              <dd>
                <b>{ngay.tietKhi.ten}</b>{" "}
                <small>(từ {String(mocTietHienTai.ngay.day).padStart(2, "0")}/{String(mocTietHienTai.ngay.month).padStart(2, "0")})</small>
              </dd>
            </div>
            <div>
              <dt>{LICH_UI.thongSo.sao}</dt>
              <dd><b>Sao {sao.ten}</b> <small>({sao.dieu})</small></dd>
            </div>
            <div>
              <dt>{LICH_UI.thongSo.napAm}</dt>
              <dd><b>{napAmNgay.ten}</b> <small>({napAmNgay.hanh})</small></dd>
            </div>
            <div>
              <dt>{LICH_UI.thongSo.tuoiXung}</dt>
              <dd><b>{tuoiXung.join(", ")}</b></dd>
            </div>
          </dl>
          <p className="alt-lich-truc-note">{truc.moTa}</p>
        </div>
      </div>

      {canhGioHienTai != null ? <CungMatTroi canhGio={canhGioHienTai} /> : null}

      <div className="alt-gio-sec">
        <div className="alt-gio-head">
          <h3>{LICH_UI.mucCanhGio}</h3>
          <div className="alt-gio-cg">
            <span className="alt-dot-hd" aria-hidden="true" /> {LICH_UI.hoangDao} (6 giờ tốt)
            {canhGioHienTai != null ? <><span className="alt-dot-now" aria-hidden="true" /> {LICH_UI.gioHienTai}</> : null}
          </div>
        </div>
        <div className="alt-gio-grid">
          {canhGio.map((g, i) => {
            const isNow = canhGioHienTai === i;
            return (
              <div
                key={g.branch}
                className={`alt-gio-o${g.hoangDao ? " is-hd" : ""}${isNow ? " is-now" : ""}`}
              >
                <div className="alt-gio-top">
                  <b>{g.canChi.label}</b>
                  <span className="han" lang="zh" aria-hidden="true">{g.han}</span>
                </div>
                <span className="alt-gio-range">{g.range.replace("-", "–")}</span>
                <span className="alt-gio-than">
                  {g.hoangDao ? LICH_UI.hoangDao : g.spirit}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {hienNutLap ? (
        <div className="alt-lich-foot">
          <Link className="alt-link-line" href={`/lap-la-so?mon=tu-vi#ngay=${ddStr}`}>
            {LICH_UI.lapLaSoNgayNay}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
