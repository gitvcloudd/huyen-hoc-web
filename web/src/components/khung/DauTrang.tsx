import type { ReactNode } from "react";
import NetKhac from "@/components/khung/NetKhac";
import { LinhThuCoDai } from "@/components/trang-chu/linh-thu-trien";

export type LoaiDauTrang = "tu-vi" | "bat-tu";

function HaloNenHero({ loai }: { loai: LoaiDauTrang }) {
  if (loai === "bat-tu") {
    const vachTiet = Array.from({ length: 24 }, (_, i) => {
      const rad = ((i * 15 - 90) * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      return {
        i,
        x1: +(340 + 286 * cos).toFixed(1),
        y1: +(340 + 286 * sin).toFixed(1),
        x2: +(340 + 326 * cos).toFixed(1),
        y2: +(340 + 326 * sin).toFixed(1),
        cx: +(340 + 306 * Math.cos(((i * 15 + 7.5 - 90) * Math.PI) / 180)).toFixed(1),
        cy: +(340 + 306 * Math.sin(((i * 15 + 7.5 - 90) * Math.PI) / 180)).toFixed(1),
      };
    });
    const tiaPhuong = Array.from({ length: 8 }, (_, i) => {
      const rad = ((i * 45 - 90) * Math.PI) / 180;
      return {
        i,
        x1: +(340 + 236 * Math.cos(rad)).toFixed(1),
        y1: +(340 + 236 * Math.sin(rad)).toFixed(1),
        x2: +(340 + 286 * Math.cos(rad)).toFixed(1),
        y2: +(340 + 286 * Math.sin(rad)).toFixed(1),
      };
    });
    return (
      <svg className="alt-hb-halo" viewBox="0 0 680 680" aria-hidden="true">
        <g className="alt-hb-halo-spin" fill="none" stroke="currentColor">
          <circle cx="340" cy="340" r="326" strokeWidth="1" />
          <circle cx="340" cy="340" r="286" strokeWidth="0.9" opacity="0.82" />
          <circle cx="340" cy="340" r="236" strokeWidth="0.8" strokeDasharray="3 5" opacity="0.72" />
          {vachTiet.map((v) => (
            <g key={v.i}>
              <line x1={v.x1} y1={v.y1} x2={v.x2} y2={v.y2} strokeWidth={v.i % 3 === 0 ? "1.3" : "0.75"} opacity={v.i % 3 === 0 ? "0.85" : "0.52"} />
              <circle cx={v.cx} cy={v.cy} r="1.5" fill="currentColor" stroke="none" opacity="0.6" />
            </g>
          ))}
          {tiaPhuong.map((t) => (
            <line key={t.i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} strokeWidth="0.85" opacity="0.55" />
          ))}
        </g>
      </svg>
    );
  }

  const vachCung = Array.from({ length: 12 }, (_, i) => {
    const rad = ((i * 30 - 90) * Math.PI) / 180;
    const radSao = ((i * 30 + 15 - 90) * Math.PI) / 180;
    return {
      i,
      x1: +(340 + 224 * Math.cos(rad)).toFixed(1),
      y1: +(340 + 224 * Math.sin(rad)).toFixed(1),
      x2: +(340 + 326 * Math.cos(rad)).toFixed(1),
      y2: +(340 + 326 * Math.sin(rad)).toFixed(1),
      cx: +(340 + 302 * Math.cos(radSao)).toFixed(1),
      cy: +(340 + 302 * Math.sin(radSao)).toFixed(1),
    };
  });
  return (
    <svg className="alt-hb-halo" viewBox="0 0 680 680" aria-hidden="true">
      <g className="alt-hb-halo-spin" fill="none" stroke="currentColor">
        <circle cx="340" cy="340" r="326" strokeWidth="1" />
        <circle cx="340" cy="340" r="302" strokeWidth="0.9" strokeDasharray="3 5" opacity="0.72" />
        <circle cx="340" cy="340" r="278" strokeWidth="0.85" opacity="0.78" />
        <circle cx="340" cy="340" r="224" strokeWidth="0.75" opacity="0.65" />
        {vachCung.map((v) => (
          <g key={v.i}>
            <line x1={v.x1} y1={v.y1} x2={v.x2} y2={v.y2} strokeWidth="0.9" opacity="0.62" />
            <circle cx={v.cx} cy={v.cy} r="2.1" fill="currentColor" stroke="none" opacity="0.68" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function BieuMauDauTrang({ loai }: { loai: LoaiDauTrang }) {
  if (loai === "tu-vi") {
    // Chuẩn cách Tử Phủ đồng cung tại Dần (Nam phái): đủ 12 cung có chính tinh chuẩn xác
    const cungChuan = [
      { chi: "巳", ten: "Điền Trạch", sao: "Cự Môn", h: "thuy", r: 1, c: 1 },
      { chi: "午", ten: "Quan Lộc", sao: "Liêm · Tướng", h: "hoa", r: 1, c: 2, th: true },
      { chi: "未", ten: "Nô Bộc", sao: "Thiên Lương", h: "moc", r: 1, c: 3 },
      { chi: "申", ten: "Thiên Di", sao: "Thất Sát", h: "kim", r: 1, c: 4, xc: true },
      { chi: "辰", ten: "Phúc Đức", sao: "Tham Lang", h: "moc", r: 2, c: 1 },
      { chi: "酉", ten: "Tật Ách", sao: "Thiên Đồng", h: "thuy", r: 2, c: 4 },
      { chi: "卯", ten: "Phụ Mẫu", sao: "Thái Âm", h: "thuy", r: 3, c: 1 },
      { chi: "戌", ten: "Tài Bạch", sao: "Vũ Khúc", h: "kim", r: 3, c: 4, th: true },
      { chi: "寅", ten: "Mệnh", sao: "Tử Vi · Phủ", h: "tho", r: 4, c: 1, menh: true },
      { chi: "丑", ten: "Huynh Đệ", sao: "Thiên Cơ", h: "moc", r: 4, c: 2 },
      { chi: "子", ten: "Phu Thê", sao: "Phá Quân", h: "thuy", r: 4, c: 3 },
      { chi: "亥", ten: "Tử Tức", sao: "Thái Dương", h: "hoa", r: 4, c: 4 },
    ];
    const tuHoa = [
      ["Lộc", "Thái Dương", "is-loc"],
      ["Quyền", "Vũ Khúc", "is-quyen"],
      ["Khoa", "Thái Âm", "is-khoa"],
      ["Kỵ", "Thiên Đồng", "is-ky"],
    ] as const;
    return (
      <div className="alt-hb-stage">
        <HaloNenHero loai={loai} />
        <aside className="alt-hb-card" aria-hidden="true">
          <div className="alt-hb-cap">
            <span className="han"><NetKhac loai="sao" size={20} /></span>
            <b>LÁ MẪU · MƯỜI HAI CUNG</b>
          </div>
          <div className="alt-hb-tv">
            {cungChuan.map((o) => (
              <span
                key={o.chi}
                style={{ gridRow: o.r, gridColumn: o.c }}
                className={`c${o.menh ? " is-menh" : o.th ? " is-chi" : o.xc ? " is-xc" : ""}`}
              >
                <span className="c-top">
                  <i className="alt-chi-viet">{({"子":"Tý","丑":"Sửu","寅":"Dần","卯":"Mão","辰":"Thìn","巳":"Tỵ","午":"Ngọ","未":"Mùi","申":"Thân","酉":"Dậu","戌":"Tuất","亥":"Hợi"} as Record<string,string>)[o.chi]}</i>
                  <b>{o.ten}</b>
                </span>
                <em className="c-sao" data-h={o.h}>{o.sao}</em>
              </span>
            ))}
            <div className="c mid">
              <svg className="alt-hb-tv-lines" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="64" className="is-vong" vectorEffect="non-scaling-stroke" />
                <polygon points="6,194 50,6 194,150" className="is-mien" />
                <line x1="6" y1="194" x2="50" y2="6" className="is-th" vectorEffect="non-scaling-stroke" />
                <line x1="6" y1="194" x2="194" y2="150" className="is-th" vectorEffect="non-scaling-stroke" />
                <line x1="50" y1="6" x2="194" y2="150" className="is-th is-phu" vectorEffect="non-scaling-stroke" />
                <line x1="6" y1="194" x2="194" y2="6" className="is-xc" vectorEffect="non-scaling-stroke" />
                <circle cx="6" cy="194" r="3" className="dot-goc" />
                <circle cx="50" cy="6" r="2.4" className="dot-th" />
                <circle cx="194" cy="150" r="2.4" className="dot-th" />
                <circle cx="194" cy="6" r="2.4" className="dot-xc" />
              </svg>
              <div className="alt-hb-tv-tam">
                <span className="alt-hb-tv-eb">THIÊN BÀN · NAM PHÁI</span>
                <b>Tử Phủ triều viên</b>
                <small>Mệnh · Quan · Tài · Di</small>
              </div>
            </div>
          </div>
          <div className="alt-hb-tuhoa">
            {tuHoa.map(([hoa, sao, cls]) => (
              <span key={hoa} className={cls}>
                <b>{hoa}</b> {sao}
              </span>
            ))}
          </div>
          <p className="alt-hb-foot">Tia tơ mảnh nối Tam hợp và Xung chiếu của cung Mệnh trên Thiên Bàn.</p>
        </aside>
      </div>
    );
  }

  const tru = [
    { ten: "Trụ năm", tt: "Thiên Tài", canH: "甲", canV: "Giáp", hCan: "moc", chiH: "戌", chiV: "Tuất", hChi: "tho", chiIdx: 10, tang: ["Mậu", "Tân", "Đinh"], na: "Sơn Đầu Hỏa" },
    { ten: "Trụ tháng", tt: "Thực Thần", canH: "壬", canV: "Nhâm", hCan: "thuy", chiH: "申", chiV: "Thân", hChi: "kim", chiIdx: 8, tang: ["Canh", "Nhâm", "Mậu"], na: "Kiếm Phong Kim" },
    { ten: "Trụ ngày", tt: "Nhật chủ", canH: "庚", canV: "Canh", hCan: "kim", chiH: "午", chiV: "Ngọ", hChi: "hoa", chiIdx: 6, tang: ["Đinh", "Kỷ"], na: "Lộ Bàng Thổ", chu: true },
    { ten: "Trụ giờ", tt: "Tỷ Kiên", canH: "庚", canV: "Canh", hCan: "kim", chiH: "辰", chiV: "Thìn", hChi: "tho", chiIdx: 4, tang: ["Mậu", "Ất", "Quý"], na: "Bạch Lạp Kim" },
  ];
  return (
    <div className="alt-hb-stage">
      <HaloNenHero loai={loai} />
      <aside className="alt-hb-card" aria-hidden="true">
        <div className="alt-hb-cap">
          <span className="han"><NetKhac loai="sao" size={20} /></span>
          <b>LÁ MẪU · BỐN TRỤ</b>
        </div>
        <div className="alt-hb-bt">
          {tru.map((t) => (
            <div className={`alt-hb-tru${t.chu ? " is-chu" : ""}`} key={t.ten}>
              <small className="alt-hb-tru-ten">{t.ten}</small>
              <span className="alt-hb-tru-tt">{t.tt}</span>
              <div className="alt-hb-o" data-h={t.hCan}>
                <b>{t.canV}</b>
                <span className="han" lang="zh">{t.canH}</span>
              </div>
              <div className="alt-hb-o" data-h={t.hChi}>
                <b>{t.chiV}</b>
                <span className="han" lang="zh">{t.chiH}</span>
              </div>
              <span className="alt-hb-thu">
                <LinhThuCoDai idx={t.chiIdx} />
              </span>
              <div className="alt-hb-tang">
                {t.tang.join(" · ")}
              </div>
              <em className="alt-hb-na">{t.na}</em>
            </div>
          ))}
        </div>
        <div className="alt-hb-ngoac">
          <svg className="alt-hb-ngoac-svg" viewBox="0 0 400 26" preserveAspectRatio="none">
            <path d="M 50 0 L 50 15 Q 50 22 57 22 L 243 22 Q 250 22 250 15 L 250 0" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="alt-hb-ngoac-lbl">Tuất Ngọ hợp Hỏa</span>
        </div>
        <div className="alt-hb-ngu">
          <i className="is-m" style={{ width: "16%" }} />
          <i className="is-h" style={{ width: "15%" }} />
          <i className="is-o" style={{ width: "21%" }} />
          <i className="is-k" style={{ width: "31%" }} />
          <i className="is-t" style={{ width: "17%" }} />
        </div>
        <div className="alt-hb-ngu-leg">
          <span>Mộc 16%</span>
          <span>Hỏa 15%</span>
          <span>Thổ 21%</span>
          <span>Kim 31%</span>
          <span>Thủy 17%</span>
        </div>
        <p className="alt-hb-foot">Trụ ngày viền đỏ son là Nhật chủ, đại diện cho chính bạn.</p>
      </aside>
    </div>
  );
}

/** Hero trọn khung nhìn màn hình 1 dành riêng cho hai môn lớn (/tu-vi, /bat-tu). */
export default function DauTrang({
  loai,
  nhan,
  tieuDe,
  tieuDeNghieng,
  cauDe,
  moTa,
  buocDan,
  chiSo,
  cuonDan,
  children,
}: {
  loai: LoaiDauTrang;
  nhan: string;
  tieuDe: string;
  tieuDeNghieng?: string;
  cauDe?: string;
  moTa: string;
  buocDan?: [string, string][];
  chiSo?: readonly [string, string][];
  cuonDan?: string;
  children?: ReactNode;
}) {
  return (
    <header className="alt-hero-band is-full" data-loai={loai}>
      <div className="alt-in">
        <div className="alt-hb-grid">
          <div className="alt-hb-l">
            <p className="alt-eyebrow">{nhan}</p>
            <h1>
              {tieuDe}
              {tieuDeNghieng ? <> <em>{tieuDeNghieng}</em></> : null}
            </h1>
            {cauDe ? <p className="alt-hb-lead">{cauDe}</p> : null}
            <p className="alt-pg-sub">{moTa}</p>
            {children ? <div className="alt-hb-extra">{children}</div> : null}
            {chiSo?.length ? (
              <dl className="alt-stats alt-hb-stats">
                {chiSo.map(([so, chu]) => (
                  <div key={so + chu}>
                    <dt>{so}</dt>
                    <dd>{chu}</dd>
                  </div>
                ))}
              </dl>
            ) : buocDan?.length ? (
              <ol className="alt-hb-steps">
                {buocDan.map(([so, chu]) => (
                  <li key={so}>
                    <i>{so}</i>
                    <span>{chu}</span>
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
          <BieuMauDauTrang loai={loai} />
        </div>
      </div>
      {cuonDan ? (
        <a href="#nhap-lieu" className="alt-hb-cue">
          <span>{cuonDan}</span>
        </a>
      ) : null}
    </header>
  );
}

/** Đầu trang tinh gọn cho nhóm công cụ tra cứu nhanh (/lich-van-nien, /chon-ngay-tot, /xem-tuoi, /ho-so, /phuong-phap):
    đưa chính công cụ/kết quả lên làm nhân vật chính của khung màn hình 1, không tạo nút cuộn giả. */
export function TieuDeCongCu({
  nhan,
  tieuDe,
  tieuDeNghieng,
  moTa,
  phuPhai,
}: {
  nhan: string;
  tieuDe: string;
  tieuDeNghieng?: string;
  moTa: string;
  phuPhai?: ReactNode;
}) {
  return (
    <header className="alt-tc-head">
      <div className="alt-in">
        <div className="alt-tc-in">
          <div className="alt-tc-l">
            <p className="alt-eyebrow">{nhan}</p>
            <h1>
              {tieuDe}
              {tieuDeNghieng ? <> <em>{tieuDeNghieng}</em></> : null}
            </h1>
            <p className="alt-tc-sub">{moTa}</p>
          </div>
          {phuPhai ? <div className="alt-tc-r">{phuPhai}</div> : null}
        </div>
      </div>
    </header>
  );
}
