"use client";
/* Trang Xem tuổi nhanh (Hướng 2 — Thanh chọn tuổi & 4 thẻ kết quả hiển thị trọn ngay trên màn hình 1). */
import { MA_HANH } from "@/lib/bat-tu/phieu";
import { useMemo, useState } from "react";
import Link from "next/link";
import { TieuDeCongCu } from "@/components/khung/DauTrang";
import { LinhThuCoDai } from "@/components/trang-chu/linh-thu-trien";
import { XEM_TUOI_UI as C } from "@/chu/vi";
import { yearCanChi } from "@/lib/lich/lich";
import { useHomNay } from "@/lib/lich/use-hom-nay";
import { xemTuoiNhanh } from "@/lib/lich/xem-tuoi";

export default function TrangXemTuoi({ namDau }: { namDau?: number }) {
  const { ngay: homNay } = useHomNay();
  const [namSinh, setNamSinh] = useState(namDau && namDau >= 1920 && namDau <= Math.max(2026, homNay.duong.year) ? namDau : 1990);
  const [gt, setGt] = useState<"nam" | "nu">("nam");
  const [namXemChon, setNamXemChon] = useState<number | null>(null);

  const namXem = namXemChon ?? homNay.am.year;

  const dsNamSinh = useMemo(() => {
    const out: number[] = [];
    for (let y = Math.max(2026, homNay.duong.year); y >= 1920; y--) out.push(y);
    return out;
  }, [homNay.duong.year]);

  const dsNamXem = useMemo(() => {
    const out: number[] = [];
    for (let y = 2040; y >= 2020; y--) out.push(y);
    return out;
  }, []);

  const kq = useMemo(() => xemTuoiNhanh(namSinh, gt, namXem), [namSinh, gt, namXem]);
  const chiIdx = ((namSinh - 4) % 12 + 12) % 12;

  const canhBaoNam = [kq.thaiTue.pham ? kq.thaiTue.loai : "", kq.tamTai.pham ? "Phạm Tam Tai" : ""].filter(Boolean).join(" · ") || "Không phạm Thái Tuế, Tam Tai";

  const huyHieuTuoi = (
    <div className="alt-tc-zodiac-pill">
      <div>
        <strong>NĂM XEM {namXem} ({kq.canChiNamXem})</strong>
        <small>{kq.tuoiMu} TUỔI MỤ · {canhBaoNam}</small>
      </div>
    </div>
  );

  return (
    <main id="noi-dung" className="alt-main alt-util-main">
      <TieuDeCongCu
        nhan={C.nhan}
        tieuDe="Xem tuổi"
        tieuDeNghieng="theo năm sinh"
        moTa={C.moTa}
        phuPhai={huyHieuTuoi}
      />

      <section className="alt-util-stage" id="khung-xem-tuoi">
        <div className="alt-in">
          <div className="alt-filter-box alt-so-panel" role="region" aria-label="Thông số xem tuổi">
            <span className="bt-ke bt-ke-tl" aria-hidden="true" />
            <span className="bt-ke bt-ke-br" aria-hidden="true" />
            <div className="alt-filter-row alt-xt-form-row">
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
          </div>

          <div className="alt-xt-grid alt-xt-grid-top">
            {/* 1. Bản mệnh nạp âm */}
            <article className="alt-xt-card khung-kep">
              <span className="alt-eyebrow">01 · LỤC THẬP HOA GIÁP</span>
              <h2>{C.khoiMenh}</h2>
              <div className="alt-xt-hero">
                <span className="alt-xt-zodiac" aria-hidden="true">
                  <LinhThuCoDai idx={chiIdx} />
                </span>
                <div className="alt-xt-hero-txt">
                  <strong>{kq.canChiSinh}</strong>
                  <span className="alt-xt-sub">Tuổi {kq.conGiap} · {kq.tuoiMu > 0 ? `${kq.tuoiMu} tuổi mụ năm ${kq.namXem}` : "Năm xem trước năm sinh"}</span>
                </div>
                <span className="han alt-xt-han" lang="zh" aria-hidden="true">{kq.hanSinh}</span>
              </div>
              <dl className="alt-kv">
                <div><dt>Nạp âm</dt><dd>{kq.napAmSinh.ten} (Hành {kq.napAmSinh.hanh})</dd></div>
                <div><dt>Sinh trợ</dt><dd>Hành {kq.napAmSinh.hanh} sinh {kq.napAmSinh.sinh}</dd></div>
                <div><dt>Tương khắc</dt><dd>{kq.napAmSinh.hanh} khắc {kq.napAmSinh.khac}</dd></div>
                <div><dt>Năm {kq.namXem}</dt><dd>{kq.canChiNamXem} · {kq.napAmNamXem.ten} ({kq.napAmNamXem.hanh})</dd></div>
              </dl>
              <p className="alt-xt-lead">Bản mệnh hành {kq.napAmSinh.hanh}; năm xem hành {kq.napAmNamXem.hanh}. {kq.napAmSinh.hanh === kq.napAmNamXem.hanh ? "Hai hành đồng hành." : kq.napAmSinh.sinh === kq.napAmNamXem.hanh ? "Bản mệnh sinh hành năm xem." : kq.napAmSinh.khac === kq.napAmNamXem.hanh ? "Bản mệnh khắc hành năm xem." : "Xét thêm quan hệ sinh khắc cùng toàn lá số."}</p>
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
                          {kq.nienHan.muc === "luu-y" ? "Nên giữ gìn" : "Ổn định"}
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
              <span className="alt-eyebrow">03 · LÀM NHÀ &amp; AN CƯ</span>
              <h2>Tuổi làm nhà</h2><p className="alt-xt-lead">Tam Tai · Kim Lâu · Hoang Ốc</p>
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
                    <b>Kim Lâu: {kq.kimLau.pham ? `Phạm ${kq.kimLau.loai}` : "Không phạm"}</b>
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
                  <div key={x.namSinh} className="alt-xd-item" data-h={MA_HANH[x.hanh as keyof typeof MA_HANH]}>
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

          <aside className="alt-note-box" role="note">
            <p>{C.luuYHocThuat}</p>
            <div className="alt-note-links">
              <Link className="alt-btn-sec" href="/tu-vi">{C.moTuVi} →</Link>
              <Link className="alt-btn-sec" href="/bat-tu">{C.moBatTu} →</Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
