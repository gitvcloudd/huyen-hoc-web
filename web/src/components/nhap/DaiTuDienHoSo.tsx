"use client";
/* Dải mỏng tự điền từ Hồ sơ của tôi (rộng đủ 1240px, nằm ngay trên biểu mẫu nhập của /tu-vi và /bat-tu). */
import Link from "next/link";
import NetKhac from "@/components/khung/NetKhac";
import { useDanhSach } from "@/lib/use-ho-so";
import { ngayHien, type HoSo } from "@/lib/ho-so";

export default function DaiTuDienHoSo({
  maDangMo,
  onChon,
}: {
  maDangMo?: string | null;
  onChon: (hs: HoSo) => void;
}) {
  const { ds } = useDanhSach();

  return (
    <div className="hs-dai" role="region" aria-label="Tự điền từ Hồ sơ của tôi">
      <div className="hs-dai-l">
        <span className="hs-dai-an" aria-hidden="true"><NetKhac loai="sao" size={20} /></span>
        {ds.length ? (
          <div className="hs-dai-list-wrap">
            <span className="hs-dai-lbl">Điền nhanh từ Hồ sơ:</span>
            <div className="hs-dai-chips">
              {ds.slice(0, 4).map((h) => {
                const active = maDangMo === h.ma;
                return (
                  <button
                    key={h.ma}
                    type="button"
                    className={`hs-dai-chip${active ? " is-on" : ""}`}
                    aria-pressed={active}
                    onClick={() => onChon(h)}
                  >
                    <b>{h.ten || ngayHien(h)}</b>
                    <small>{ngayHien(h)} · {h.gt === "nu" ? "Nữ" : "Nam"}</small>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="hs-dai-txt">
            <b>Lưu ngày sinh một lần, các công cụ tự điền sẵn</b>
            <span>Chỉ lưu trên trình duyệt này, không gửi dữ liệu cá nhân đi đâu.</span>
          </div>
        )}
      </div>

      <div className="hs-dai-r">
        <Link className="hs-dai-link" href="/ho-so">
          {ds.length ? `Quản lý hồ sơ (${ds.length}) →` : "+ Tạo hồ sơ"}
        </Link>
      </div>
    </div>
  );
}
