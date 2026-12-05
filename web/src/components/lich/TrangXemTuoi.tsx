"use client";
/* Trang Xem tuổi nhanh (Mức 3): Mệnh nạp âm, Cửu diệu, 8 niên hạn, Thái Tuế, Kim lâu, Hoang ốc, Tam tai, Xông đất.
   Có hộp chú thích học thuật nêu rõ đây là phép tra dân gian rút gọn theo năm sinh. */
import { useMemo, useState } from "react";
import Link from "next/link";
import { XEM_TUOI_UI as C } from "@/chu/vi";
import { yearCanChi } from "@/lib/lich/lich";
import { useHomNay } from "@/lib/lich/use-hom-nay";
import { xemTuoiNhanh } from "@/lib/lich/xem-tuoi";

export default function TrangXemTuoi({ namDau }: { namDau?: number }) {
  const { ngay: homNay } = useHomNay();
  const [namSinh, setNamSinh] = useState(namDau && namDau >= 1930 && namDau <= 2025 ? namDau : 1990);
  const [gt, setGt] = useState<"nam" | "nu">("nam");
  const [namXemChon, setNamXemChon] = useState<number | null>(null);

  const namXem = namXemChon ?? homNay.am.year;

  const dsNamSinh = useMemo(() => {
    const out: number[] = [];
    for (let y = 2025; y >= 1930; y--) out.push(y);
    return out;
  }, []);

  const dsNamXem = useMemo(() => {
    const out: number[] = [];
    for (let y = 2040; y >= 2020; y--) out.push(y);
    return out;
  }, []);

  const kq = useMemo(() => xemTuoiNhanh(namSinh, gt, namXem), [namSinh, gt, namXem]);

  return (
    <main id="noi-dung" className="alt-page-in">
      <div className="alt-in">
        <header className="alt-pg-head">
          <p className="alt-eyebrow">{C.nhan}</p>
          <h1>{C.tieuDe}</h1>
          <p className="alt-pg-sub">{C.moTa}</p>
        </header>

        <section className="alt-filter-box khung-kep" aria-label="Thông số xem tuổi">
          <div className="alt-filter-row">
            <label>
              <span>{C.namSinh}</span>
              <select value={namSinh} onChange={(e) => setNamSinh(+e.target.value)}>
                {dsNamSinh.map((y) => (
                  <option key={y} value={y}>{y} ({yearCanChi(y).label})</option>
                ))}
              </select>
            </label>
            <div className="alt-gt-group">
              <span className="alt-lbl" id="xt-gt">{C.gioiTinh}</span>
              <div className="sx alt-seg" role="group" aria-labelledby="xt-gt">
                <button type="button" aria-pressed={gt === "nam"} onClick={() => setGt("nam")}>Nam</button>
                <button type="button" aria-pressed={gt === "nu"} onClick={() => setGt("nu")}>Nữ</button>
              </div>
            </div>
            <label>
              <span>{C.namXem}</span>
              <select value={namXem} onChange={(e) => setNamXemChon(+e.target.value)}>
                {dsNamXem.map((y) => (
                  <option key={y} value={y}>{y} ({yearCanChi(y).label})</option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <aside className="alt-note-box" role="note">
          <p>{C.luuYHocThuat}</p>
          <div className="alt-note-links">
            <Link className="alt-btn-pri" href="/lap-la-so?mon=tu-vi">{C.moTuVi}</Link>
            <Link className="alt-btn-sec" href="/lap-la-so?mon=bat-tu">{C.moBatTu}</Link>
          </div>
        </aside>

        <div className="alt-xt-grid">
          {/* 1. Bản mệnh nạp âm */}
          <article className="alt-xt-card khung-kep">
            <span className="alt-eyebrow">01 · LỤC THẬP HOA GIÁP</span>
            <h2>{C.khoiMenh}</h2>
            <div className="alt-xt-hero">
              <div>
                <strong>{kq.canChiSinh}</strong>
                <span className="alt-xt-sub">Tuổi {kq.conGiap} · {kq.tuoiMu > 0 ? `${kq.tuoiMu} tuổi mụ năm ${kq.namXem}` : "Năm xem trước năm sinh"}</span>
              </div>
              <span className="han alt-xt-han" lang="zh" aria-hidden="true">{kq.hanSinh}</span>
            </div>
            <dl className="alt-kv">
              <div><dt>Nạp âm</dt><dd>{kq.napAmSinh.ten} (Hành {kq.napAmSinh.hanh})</dd></div>
              <div><dt>Sinh trợ</dt><dd>{kq.napAmSinh.ten} sinh {kq.napAmSinh.sinh}</dd></div>
              <div><dt>Tương khắc</dt><dd>{kq.napAmSinh.hanh} khắc {kq.napAmSinh.khac}</dd></div>
              <div><dt>Năm {kq.namXem}</dt><dd>{kq.canChiNamXem} · {kq.napAmNamXem.ten} ({kq.napAmNamXem.hanh})</dd></div>
            </dl>
          </article>

          {/* 2. Sao hạn & Thái Tuế */}
          <article className="alt-xt-card khung-kep">
            <span className="alt-eyebrow">02 · VẬN NIÊN DÂN GIAN</span>
            <h2>{C.khoiSaoHan}</h2>
            {kq.saoChieu ? (
              <div className="alt-xt-list">
                <div className="alt-xt-row">
                  <div className="alt-xt-rh">
                    <b>Sao {kq.saoChieu.ten}</b>
                    <span className={`alt-badge is-${kq.saoChieu.muc === "tot" ? "tot" : kq.saoChieu.muc === "luu-y" ? "luu-y" : "thuong"}`}>
                      {kq.saoChieu.nhanMuc} · {kq.saoChieu.hanh}
                    </span>
                  </div>
                  <p>{kq.saoChieu.moTa}</p>
                </div>
                {kq.nienHan ? (
                  <div className="alt-xt-row">
                    <div className="alt-xt-rh">
                      <b>Hạn {kq.nienHan.ten}</b>
                      <span className={`alt-badge is-${kq.nienHan.muc === "luu-y" ? "luu-y" : "thuong"}`}>
                        {kq.nienHan.muc === "luu-y" ? "Nên giữ gìn" : "Bình hòa"}
                      </span>
                    </div>
                    <p>{kq.nienHan.moTa}</p>
                  </div>
                ) : null}
              </div>
            ) : (
              <p className="alt-xt-empty">Cửu diệu và tám niên hạn dân gian thường tính từ 10 tuổi mụ trở lên.</p>
            )}

            <div className="alt-xt-row alt-xt-sep">
              <div className="alt-xt-rh">
                <b>{kq.thaiTue.loai}</b>
                <span className={`alt-badge is-${kq.thaiTue.pham ? "luu-y" : "tot"}`}>
                  {kq.thaiTue.pham ? "Có lưu ý" : "Bình an"}
                </span>
              </div>
              <p>{kq.thaiTue.moTa}</p>
            </div>
          </article>

          {/* 3. Tuổi làm nhà */}
          <article className="alt-xt-card khung-kep">
            <span className="alt-eyebrow">03 · KHỞI TẠO & CƯ TRÚ</span>
            <h2>{C.khoiLamNha}</h2>
            <div className="alt-xt-list">
              <div className="alt-xt-row">
                <div className="alt-xt-rh">
                  <b>Tam Tai: {kq.tamTai.pham ? `Phạm năm thứ ${kq.tamTai.namThu}` : "Không phạm"}</b>
                  <span className={`alt-badge is-${kq.tamTai.pham ? "luu-y" : "tot"}`}>
                    {kq.tamTai.pham ? "Cần cân nhắc" : "Thuận"}
                  </span>
                </div>
                <p>{kq.tamTai.moTa}</p>
              </div>
              <div className="alt-xt-row">
                <div className="alt-xt-rh">
                  <b>Kim Lâu: {kq.kimLau.loai}</b>
                  <span className={`alt-badge is-${kq.kimLau.pham ? "luu-y" : "tot"}`}>
                    {kq.kimLau.pham ? "Kiêng dân gian" : "Không phạm"}
                  </span>
                </div>
                <p>{kq.kimLau.moTa}</p>
              </div>
              {kq.hoangOc ? (
                <div className="alt-xt-row">
                  <div className="alt-xt-rh">
                    <b>Hoang Ốc: {kq.hoangOc.cung}</b>
                    <span className={`alt-badge is-${kq.hoangOc.tot ? "tot" : "luu-y"}`}>
                      {kq.hoangOc.tot ? "Cung tốt" : "Nên tránh"}
                    </span>
                  </div>
                  <p>{kq.hoangOc.moTa}</p>
                </div>
              ) : null}
            </div>
          </article>

          {/* 4. Gợi ý tuổi xông đất */}
          <article className="alt-xt-card khung-kep">
            <span className="alt-eyebrow">04 · ĐẦU XUÂN NĂM {kq.namXem}</span>
            <h2>{C.khoiXongDat}</h2>
            <div className="alt-xd-list">
              {kq.xongDat.map((x) => (
                <div key={x.namSinh} className="alt-xd-item">
                  <div className="alt-xd-top">
                    <b>{x.canChi} ({x.namSinh})</b>
                    <span className="han" lang="zh" aria-hidden="true">{x.han}</span>
                    <small>{x.napAm}</small>
                  </div>
                  <p>{x.lyDo}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
