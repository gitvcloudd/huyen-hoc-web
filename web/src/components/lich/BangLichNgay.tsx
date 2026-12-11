"use client";
/* Khối Lịch ngày & 12 canh giờ + Cung Mặt Trời Bézier bậc 2 theo giờ thực UTC+7. */
import Link from "next/link";
import { MA_HANH } from "@/lib/bat-tu/phieu";
import { LICH_UI } from "@/chu/vi";
import { dinhDangNgayDuong, hanCanChi, type ThongTinNgay } from "@/lib/lich/lich";

function CungMatTroi({ phutTrongNgay }: { phutTrongNgay: number }) {
  // Điểm P(t) trên đường Bézier bậc 2: M 10 115 Q 500 -60 990 115 (hộp viewBox 0..1000 x 0..120).
  const clamped = Math.max(0, Math.min(1440, phutTrongNgay));
  const t = clamped / 1440;
  const u = 1 - t;
  const x = u * u * 10 + 2 * u * t * 500 + t * t * 990;
  const y = u * u * 115 + 2 * u * t * -60 + t * t * 115;
  const leftPct = (x / 10).toFixed(2) + "%";
  const topPct = (y / 1.2).toFixed(2) + "%";

  return (
    <div className="alt-sun" aria-label={LICH_UI.cungMatTroi}>
      <div className="alt-sun-stage">
        <svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
          <line x1="10" y1="115" x2="990" y2="115" stroke="var(--rule)" strokeWidth="1" />
          <path
            d="M10 115 Q 500 -60 990 115"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="1.6"
            strokeDasharray="4 6"
            opacity="0.72"
          />
        </svg>
        <div className="alt-sun-orb" style={{ left: leftPct, top: topPct }} aria-hidden="true" />
      </div>
      <div className="alt-sun-labels" aria-hidden="true">
        <span>Tý · 00:00</span>
        <span>Mão · 06:00</span>
        <span>Ngọ · 12:00</span>
        <span>Dậu · 18:00</span>
        <span>Hợi · 23:59</span>
      </div>
    </div>
  );
}

export default function BangLichNgay({
  ngay,
  canhGioHienTai,
  phutTrongNgay,
  hienNutLap = false,
}: {
  ngay: ThongTinNgay;
  canhGioHienTai?: number;
  phutTrongNgay?: number;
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
              <dd><i className="alt-hanh-dot" data-h={MA_HANH[sao.dieu as keyof typeof MA_HANH]} aria-hidden="true" /><b>Sao {sao.ten}</b> <small>({sao.dieu})</small></dd>
            </div>
            <div>
              <dt>{LICH_UI.thongSo.napAm}</dt>
              <dd><i className="alt-hanh-dot" data-h={MA_HANH[napAmNgay.hanh as keyof typeof MA_HANH]} aria-hidden="true" /><b>{napAmNgay.ten}</b> <small>({napAmNgay.hanh})</small></dd>
            </div>
            <div>
              <dt>{LICH_UI.thongSo.tuoiXung}</dt>
              <dd><b>{tuoiXung.join(", ")}</b></dd>
            </div>
          </dl>
          <p className="alt-lich-truc-note">{truc.moTa}</p>
        </div>
      </div>

      {canhGioHienTai != null ? (
        <CungMatTroi phutTrongNgay={phutTrongNgay ?? canhGioHienTai * 120} />
      ) : null}

      <div className="alt-gio-sec">
        <div className="alt-gio-head">
          <h3>{LICH_UI.mucCanhGio}</h3>
          <div className="alt-gio-cg">
            <span className="alt-gio-leg"><span className="alt-dot-hd" aria-hidden="true" /> {LICH_UI.hoangDao} (6 giờ tốt)</span>
            {canhGioHienTai != null ? <span className="alt-gio-leg"><span className="alt-dot-now" aria-hidden="true" /> {LICH_UI.gioHienTai}</span> : null}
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
                {g.hoangDao ? (
                  <i className="alt-gio-hd-dot" aria-hidden="true" title={LICH_UI.hoangDao} />
                ) : null}
                <div className="alt-gio-top">
                  <b>{g.branch}</b>
                  <span className="han" lang="zh" aria-hidden="true">{g.han}</span>
                </div>
                <span className="alt-gio-cc">{g.canChi.label}</span>
                <span className="alt-gio-range">{g.range.replace("-", "–")}</span>
                <span className="alt-gio-than">{g.spirit}</span>
              </div>
            );
          })}
        </div>
      </div>

      {hienNutLap ? (
        <div className="alt-lich-foot">
          <Link className="alt-link-line" href={`/tu-vi#ngay=${ddStr}`}>
            {LICH_UI.lapLaSoNgayNay}
          </Link>
          <Link className="alt-link-line" href={`/bat-tu#ngay=${ddStr}`}>Lập Bát Tự cho ngày này →</Link>
        </div>
      ) : null}
    </div>
  );
}
