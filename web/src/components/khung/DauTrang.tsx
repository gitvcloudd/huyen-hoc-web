import type { ReactNode } from "react";

export type LoaiDauTrang =
  | "tu-vi"
  | "bat-tu"
  | "ca-hai"
  | "lich"
  | "chon-ngay"
  | "xem-tuoi"
  | "ho-so"
  | "phuong-phap";

function BieuMauDauTrang({ loai }: { loai: LoaiDauTrang }) {
  if (loai === "tu-vi") {
    return (
      <aside className="alt-hb-card khung-kep" aria-hidden="true">
        <div className="alt-hb-cap">
          <span className="han" lang="zh">紫微</span>
          <b>MƯỜI HAI CUNG · NAM PHÁI</b>
        </div>
        <div className="alt-hb-tv">
          <svg className="alt-hb-tv-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1="16" y1="84" x2="84" y2="16" />
            <line x1="16" y1="84" x2="16" y2="16" />
            <line x1="16" y1="84" x2="84" y2="84" />
          </svg>
          <span className="c is-chi">Quan Lộc</span>
          <span className="c">Nô Bộc</span>
          <span className="c is-chi">Thiên Di</span>
          <span className="c">Tật Ách</span>
          <span className="c">Điền Trạch</span>
          <span className="c mid">
            <b>TAM PHƯƠNG</b>
            <small>TỨ CHÍNH</small>
          </span>
          <span className="c is-chi">Tài Bạch</span>
          <span className="c">Phúc Đức</span>
          <span className="c">Tử Tức</span>
          <span className="c is-menh">Mệnh</span>
          <span className="c">Phụ Mẫu</span>
          <span className="c">Huynh Đệ</span>
          <span className="c">Phu Thê</span>
        </div>
      </aside>
    );
  }

  if (loai === "bat-tu") {
    const tru = [
      { ten: "Năm", can: "Giáp", chi: "Tuất", han: "甲戌", h: "m" },
      { ten: "Tháng", can: "Nhâm", chi: "Thân", han: "壬申", h: "t" },
      { ten: "Ngày", can: "Canh", chi: "Ngọ", han: "庚午", h: "k", chu: true },
      { ten: "Giờ", can: "Canh", chi: "Thìn", han: "庚辰", h: "k" },
    ];
    return (
      <aside className="alt-hb-card khung-kep" aria-hidden="true">
        <div className="alt-hb-cap">
          <span className="han" lang="zh">八字</span>
          <b>BỐN TRỤ · TỨ TRỤ</b>
        </div>
        <div className="alt-hb-bt">
          {tru.map((t) => (
            <div className={`alt-hb-tru${t.chu ? " is-chu" : ""}`} key={t.ten}>
              <small>{t.ten}</small>
              <b>{t.can}</b>
              <b>{t.chi}</b>
              <span className="han" lang="zh">{t.han}</span>
            </div>
          ))}
        </div>
        <div className="alt-hb-ngu">
          <i className="is-m" style={{ width: "16%" }} />
          <i className="is-h" style={{ width: "14%" }} />
          <i className="is-o" style={{ width: "20%" }} />
          <i className="is-k" style={{ width: "32%" }} />
          <i className="is-t" style={{ width: "18%" }} />
        </div>
      </aside>
    );
  }

  if (loai === "ca-hai") {
    return (
      <aside className="alt-hb-card khung-kep" aria-hidden="true">
        <div className="alt-hb-cap">
          <span className="han" lang="zh">命</span>
          <b>HAI MÔN MỆNH LÝ</b>
        </div>
        <div className="alt-hb-dual">
          <div>
            <span className="han" lang="zh">紫微</span>
            <b>Tử Vi Nam phái</b>
            <small>12 cung · 13 chương luận</small>
          </div>
          <div>
            <span className="han" lang="zh">八字</span>
            <b>Bát Tự Tứ Trụ</b>
            <small>4 trụ · Dụng hỉ · Đại vận</small>
          </div>
        </div>
      </aside>
    );
  }

  const THE: Record<Exclude<LoaiDauTrang, "tu-vi" | "bat-tu" | "ca-hai">, { han: string; nhan: string; muc: [string, string][] }> = {
    lich: {
      han: "曆",
      nhan: "LỊCH PHÁP VIỆT NAM",
      muc: [["Chuẩn giờ", "UTC+7"], ["Tiết khí", "24 mốc"], ["Canh giờ", "12 giờ"]],
    },
    "chon-ngay": {
      han: "吉",
      nhan: "KIẾN TRỪ · THẦN TRỰC",
      muc: [["Nhóm việc", "6 việc chính"], ["Cơ sở", "Trực · Hoàng đạo"], ["Lọc tuổi", "Can Chi xung"]],
    },
    "xem-tuoi": {
      han: "歲",
      nhan: "TRA CỨU ĐẦU NĂM",
      muc: [["Bản mệnh", "Nạp âm 60 năm"], ["Sao hạn", "Cửu diệu · Thái Tuế"], ["Làm nhà", "Tam tai · Kim lâu"]],
    },
    "ho-so": {
      han: "冊",
      nhan: "LƯU TRÊN TRÌNH DUYỆT",
      muc: [["Quyền riêng tư", "Không gửi máy chủ"], ["Dung lượng", "Tối đa 500 hồ sơ"], ["Sao lưu", "Xuất · Nhập JSON"]],
    },
    "phuong-phap": {
      han: "理",
      nhan: "CĂN CỨ THƯ TỊCH",
      muc: [["Tử Vi", "Đẩu Số Toàn Thư"], ["Tứ Trụ", "Tử Bình Chân Thuyên"], ["Lịch pháp", "Hồ Ngọc Đức · VN"]],
    },
  };
  const d = THE[loai];
  return (
    <aside className="alt-hb-card khung-kep" aria-hidden="true">
      <div className="alt-hb-cap">
        <span className="han" lang="zh">{d.han}</span>
        <b>{d.nhan}</b>
      </div>
      <dl className="alt-hb-list">
        {d.muc.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

export default function DauTrang({
  loai,
  nhan,
  tieuDe,
  tieuDeNghieng,
  moTa,
  children,
}: {
  loai: LoaiDauTrang;
  nhan: string;
  tieuDe: string;
  tieuDeNghieng?: string;
  moTa: string;
  children?: ReactNode;
}) {
  return (
    <header className="alt-hero-band" data-loai={loai}>
      <div className="alt-in">
        <div className="alt-hb-grid">
          <div className="alt-hb-l">
            <p className="alt-eyebrow">{nhan}</p>
            <h1>
              {tieuDe}
              {tieuDeNghieng ? <> <em>{tieuDeNghieng}</em></> : null}
            </h1>
            <p className="alt-pg-sub">{moTa}</p>
            {children ? <div className="alt-hb-extra">{children}</div> : null}
          </div>
          <BieuMauDauTrang loai={loai} />
        </div>
      </div>
    </header>
  );
}
