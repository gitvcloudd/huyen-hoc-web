"use client";
/* Popover giải nghĩa nhanh 37 sao cốt lõi Tử Vi (14 chính tinh + 19 phụ/cát/sát tinh + 4 Tứ Hóa).
   Dữ liệu đọc trực tiếp từ CHINH, PHU, HOA_Y trong lib/tuvi/core.ts; render qua portal để không bị cắt bởi overflow ô cung. */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BR, CHINH, HOA_CLS, HOA_Y, PHU, hanh, type Hoa } from "@/lib/tuvi/core";

export type ThongTinSaoMo = {
  ten: string;
  br?: string;
  hoa?: Hoa;
  cung?: string;
  rect: { top: number; left: number; bottom: number; right: number };
  el?: HTMLElement | null;
};

const HANH_SLUG: Record<string, string> = {
  Mộc: "moc",
  Hỏa: "hoa",
  Thổ: "tho",
  Kim: "kim",
  Thủy: "thuy",
};

const DO_SANG_DAY_DU: Record<string, string> = {
  Miếu: "Miếu địa (M)",
  Vượng: "Vượng địa (V)",
  Đắc: "Đắc địa (Đ)",
  Bình: "Bình hòa (B)",
  Hãm: "Hãm địa (H)",
};

const TU_HOA_MO_TA: Record<Hoa, { nhom: string; vaiTro: string }> = {
  "Hóa Lộc": {
    nhom: "Tứ Hóa · Cát hóa",
    vaiTro: "Mang thêm tài lộc, cơ hội và sự hanh thông cho sao đi kèm.",
  },
  "Hóa Quyền": {
    nhom: "Tứ Hóa · Cát hóa",
    vaiTro: "Tăng tính chủ động, quyền quyết đoán và sức nặng lời nói.",
  },
  "Hóa Khoa": {
    nhom: "Tứ Hóa · Cát hóa",
    vaiTro: "Tăng danh tiếng tốt, học vấn, sự tinh tế và khả năng hóa giải trở ngại.",
  },
  "Hóa Kỵ": {
    nhom: "Tứ Hóa · Lưu ý",
    vaiTro: "Dễ tạo băn khoăn, thị phi hoặc chỗ phải làm kỹ mới thông.",
  },
} as unknown as Record<Hoa, { nhom: string; vaiTro: string }>;

const TU_HOA_Y: Record<string, { nhom: string; h: string; y: string; hoa: Hoa }> = {
  "Hóa Lộc": { nhom: "Tứ Hóa · Lộc", h: "Mộc", y: HOA_Y["Lộc"], hoa: "Lộc" },
  "Hóa Quyền": { nhom: "Tứ Hóa · Quyền", h: "Mộc", y: HOA_Y["Quyền"], hoa: "Quyền" },
  "Hóa Khoa": { nhom: "Tứ Hóa · Khoa", h: "Thủy", y: HOA_Y["Khoa"], hoa: "Khoa" },
  "Hóa Kỵ": { nhom: "Tứ Hóa · Kỵ", h: "Thủy", y: HOA_Y["Kỵ"], hoa: "Kỵ" },
};
void TU_HOA_MO_TA;

function chuanTenSao(ten: string): { goc: string; laLuu: boolean } {
  const clean = ten.trim();
  if (/^(L\.|Lưu)\s+/i.test(clean)) {
    return { goc: clean.replace(/^(L\.|Lưu)\s+/i, "").trim(), laLuu: true };
  }
  return { goc: clean, laLuu: false };
}

export function coNghiaSao(ten: string): boolean {
  const { goc } = chuanTenSao(ten);
  return !!(CHINH[goc] || PHU[goc] || TU_HOA_Y[goc]);
}

function moTaSao(ten: string) {
  const { goc, laLuu } = chuanTenSao(ten);
  const chinh = CHINH[goc];
  if (chinh) {
    return {
      goc,
      laLuu,
      nhom: "Chính tinh",
      hanhTen: chinh.h,
      hanhSlug: HANH_SLUG[chinh.h] || "kim",
      chinh,
    };
  }
  const hoa = TU_HOA_Y[goc];
  if (hoa) {
    return {
      goc,
      laLuu,
      nhom: hoa.nhom,
      hanhTen: hoa.h,
      hanhSlug: HANH_SLUG[hoa.h] || "moc",
      tuHoa: hoa,
    };
  }
  const phu = PHU[goc];
  if (phu) {
    return {
      goc,
      laLuu,
      nhom: phu.cat ? "Cát tinh" : phu.sat ? "Sát tinh" : "Phụ tinh",
      hanhTen: phu.h || hanh(goc) || "Thổ",
      hanhSlug: HANH_SLUG[phu.h || hanh(goc)] || "tho",
      phu,
    };
  }
  return null;
}

export default function PopoverSao({
  info,
  onDong,
}: {
  info: ThongTinSaoMo | null;
  onDong: () => void;
}) {
  const popRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);

  useLayoutEffect(() => {
    if (!info) return;
    const tinhViTri = () => {
      if (window.innerWidth <= 767) {
        setPos(null);
        return;
      }
      const r = info.el && info.el.isConnected ? info.el.getBoundingClientRect() : info.rect;
      if (info.el && info.el.isConnected && (r.bottom < 72 || r.top > window.innerHeight - 24)) {
        onDong();
        return;
      }
      const w = Math.min(344, window.innerWidth - 24);
      const h = popRef.current?.offsetHeight || 240;
      const center = (r.left + r.right) / 2;
      const left = Math.max(12, Math.min(window.innerWidth - w - 12, Math.round(center - w / 2)));
      const conDuoi = window.innerHeight - r.bottom - 12;
      const ganSao = conDuoi >= h + 8 ? r.bottom + 8 : r.top - h - 8;
      const top = Math.max(12, Math.min(window.innerHeight - h - 12, Math.round(ganSao)));
      setPos({ top, left });
    };
    tinhViTri();
    window.addEventListener("resize", tinhViTri);
    window.addEventListener("scroll", tinhViTri, { passive: true, capture: true });
    return () => {
      window.removeEventListener("resize", tinhViTri);
      window.removeEventListener("scroll", tinhViTri, true);
    };
  }, [info, onDong]);

  useEffect(() => {
    if (!info) return;
    const onDoc = (e: MouseEvent) => {
      const el = e.target as Element | null;
      if (!el || el.closest("#tv-sao-pop, .tv-sao-btn, [data-co-nghia='1']")) return;
      onDong();
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, [info, onDong]);

  if (!info || typeof document === "undefined") return null;
  const dt = moTaSao(info.ten) || (info.hoa ? { chinh: undefined, phu: undefined, goc: info.ten, laLuu: false, nhom: "Tứ Hóa", hanhTen: hanh(info.ten) || "Thổ", hanhSlug: HANH_SLUG[hanh(info.ten)] || "tho", tuHoa: { y: HOA_Y[info.hoa], hoa: info.hoa } } : null);
  if (!dt) return null;

  const brDayDu = info.br ? DO_SANG_DAY_DU[info.br] || `${info.br} (${BR[info.br] || info.br})` : "";
  const isSang = info.br === "Miếu" || info.br === "Vượng" || info.br === "Đắc";
  const isHam = info.br === "Hãm";

  return createPortal(
    <>
      <div className="tv-sao-bg" aria-hidden="true" onClick={onDong} />
      <div
        id="tv-sao-pop"
        ref={popRef}
        className="tv-sao-pop khung-kep"
        role="dialog"
        aria-modal="false"
        aria-label={`Giải nghĩa sao ${info.ten}`}
        style={pos ? { top: `${pos.top}px`, left: `${pos.left}px` } : undefined}
      >
      <div className="tv-sao-head">
        <div>
          <span className="tv-sao-nhom">{dt.laLuu ? "Sao lưu · " : ""}{dt.nhom}</span>
          <h3>{info.ten}</h3>
        </div>
        <span className="tv-sao-hanh" data-h={dt.hanhSlug}>
          {dt.hanhTen}
        </span>
        <button
          type="button"
          className="tv-sao-x"
          aria-label="Đóng giải nghĩa sao"
          onClick={onDong}
        >
          ×
        </button>
      </div>

      {info.cung || brDayDu ? (
        <p className="tv-sao-loc">
          {info.cung ? <>Tại cung <b>{info.cung}</b></> : null}
          {info.cung && brDayDu ? " · " : null}
          {brDayDu ? <span className={isHam ? "is-ham" : isSang ? "is-sang" : undefined}>{brDayDu}</span> : null}
        </p>
      ) : null}

      {dt.chinh ? (
        <dl className="tv-sao-dl">
          <div>
            <dt>Tính chất</dt>
            <dd>{dt.chinh.tinh}</dd>
          </div>
          <div className={isSang ? "is-now" : undefined}>
            <dt>Khi sáng (Miếu / Vượng / Đắc)</dt>
            <dd>{dt.chinh.tot}</dd>
          </div>
          <div className={isHam ? "is-now" : undefined}>
            <dt>Khi hãm hoặc gặp sát tinh</dt>
            <dd>{dt.chinh.xau}</dd>
          </div>
        </dl>
      ) : null}

      {dt.phu?.y ? (
        <p className="tv-sao-y">
          <b>Ý nghĩa chính:</b> {dt.phu.y}.
        </p>
      ) : null}

      {dt.tuHoa ? (
        <p className="tv-sao-y">
          <b>Khi hóa {dt.tuHoa.hoa}:</b> {dt.tuHoa.y}.
        </p>
      ) : null}

      {info.hoa && !dt.tuHoa ? (
        <div className={`tv-sao-hoa is-${HOA_CLS[info.hoa]}`}>
          <span className={`hoa hoa-${HOA_CLS[info.hoa]}`}>Hóa {info.hoa}</span>
          <span>{HOA_Y[info.hoa]}</span>
        </div>
      ) : null}
      </div>
    </>,
    document.body,
  );
}
