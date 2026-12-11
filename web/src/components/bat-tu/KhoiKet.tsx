"use client";

import type { BaiLuan, PhieuLuan } from "@/lib/bat-tu/doi";
import type { Phieu } from "@/lib/bat-tu/phieu";
import type { HoSo } from "@/lib/ho-so";
import { ngayHien } from "@/lib/ho-so";
import type { Nen } from "./KhoiNguHanh";

const vietHoaDau = (s: string) => {
  const t = s.trim();
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : t;
};

export function KhoiDucKet({
  bai,
  pl,
  nen,
  namXem,
}: {
  bai: BaiLuan;
  pl: PhieuLuan | null;
  nen: Nen;
  namXem: number | null;
}) {
  const c3 = pl?.chuong.find((x) => x.so === 3);
  const c9Bai = bai.chuong.find((x) => x.so === 9);
  const namHien = namXem ? pl?.nam.find((x) => x.nam === namXem) : pl?.nam[0];

  const nenLam: string[] = [];
  if (pl?.dinhGiong) nenLam.push(pl.dinhGiong);
  if (c3?.d3) {
    const hopDs = [c3.d3["vai trò"], c3.d3["cách làm"], c3.d3["ngành"]]
      .filter(Boolean)
      .slice(0, 2);
    if (hopDs.length) nenLam.push(`Việc vừa sức: ${hopDs.join(" · ")}.`);
  }
  if (namHien?.viecNenLam) nenLam.push(`Riêng năm ${namHien.nam}: ${namHien.viecNenLam}`);
  if (nen?.dung.length || nen?.hi.length) {
    const h = [...(nen?.dung || []), ...(nen?.hi || [])];
    nenLam.push(`Ngũ hành thuận với bài: ${[...new Set(h)].join(", ")} (ưu tiên ngành việc, nhịp sống tương ứng).`);
  }
  if (nenLam.length === 0 && c9Bai) {
    const d9 = c9Bai.khoi.find((k) => k.kieu === "doan");
    if (d9 && d9.kieu === "doan") nenLam.push(d9.text.slice(0, 180));
  }

  const canTranh: string[] = [];
  for (const c of (pl?.chanDung || []).slice(0, 2)) {
    if (c.khongPhai) {
      const doiChung = c.khongPhai.trim().replace(/[.。]+$/, "");
      canTranh.push(`Tránh hiểu nhầm thành ${doiChung.charAt(0).toLowerCase()}${doiChung.slice(1)}.`);
    }
  }
  if (c3?.d3?.["môi trường khó"]) {
    canTranh.push(`Môi trường nên dè chừng: ${c3.d3["môi trường khó"]}.`);
  }
  if (nen?.ky.length) {
    canTranh.push(`Hành dễ làm bài mất cân bằng: ${nen.ky.join(", ")}.`);
  }

  if (!nenLam.length && !canTranh.length && !namHien) return null;

  return (
    <section className="bt-duc-ket khung-kep" aria-label="Đúc kết thực tế">
      <div className="bt-dk-head">
        <span className="alt-eyebrow">ĐÚC KẾT SAU KHI ĐỌC BÀI</span>
        <h3>Tóm tắt để áp dụng</h3>
      </div>

      <div className="bt-dk-grid">
        <article className="bt-dk-col is-nen">
          <h4>Nên làm &amp; Giữ thế mạnh</h4>
          {nenLam.length ? (
            <ul>
              {nenLam.map((s, i) => <li key={i}>{vietHoaDau(s)}</li>)}
            </ul>
          ) : (
            <p className="bt-dk-empty">Xem phần Thế mạnh và Nguyên tắc ứng xử ở trên để chọn hướng vừa sức.</p>
          )}
        </article>

        <article className="bt-dk-col is-tranh">
          <h4>Cần lưu ý tránh</h4>
          {canTranh.length ? (
            <ul>
              {canTranh.map((s, i) => <li key={i}>{vietHoaDau(s)}</li>)}
            </ul>
          ) : (
            <p className="bt-dk-empty">Giữ chừng mực trong các quyết định lớn ở năm nhiều xung động.</p>
          )}
        </article>
      </div>

      {namHien ? (
        <div className="bt-dk-nam">
          <b>Trọng tâm năm {namHien.nam}:</b> {namHien.chuDe}
          {namHien.viecNenLam ? ` — ${namHien.viecNenLam}` : ""}
        </div>
      ) : null}
    </section>
  );
}

export function PhuLucLapTru({ p, hs }: { p: Phieu; hs: HoSo }) {
  const [namP, thangP, ngayP, gioP] = p.tu_tru;
  const ngayChuoi = ngayHien(hs, true);
  const tietTruoc = p.tiet?.tiet_truoc
    ? `${p.tiet.tiet_truoc}${p.tiet.luc_tiet_truoc ? ` (${p.tiet.luc_tiet_truoc})` : ""}`
    : "tiết khí liền trước";
  const tietSau = p.tiet?.tiet_sau
    ? `${p.tiet.tiet_sau}${p.tiet.luc_tiet_sau ? ` (${p.tiet.luc_tiet_sau})` : ""}`
    : "tiết khí kế tiếp";

  return (
    <section className="bt-lap-tru" aria-label="Bốn trụ được lập thế nào">
      <div className="bt-lt-head">
        <span className="alt-eyebrow">MINH BẠCH LỊCH PHÁP · TỬ BÌNH</span>
        <h3>Bốn trụ được lập thế nào</h3>
      </div>

      <ol className="bt-lt-grid">
        <li>
          <span className="bt-lt-so" aria-hidden="true">1</span>
          <div>
            <h4>Trụ Năm · {namP?.can_chi}</h4>
            <p>
              Năm Bát Tự đổi vào tiết Lập Xuân chứ không đổi ở mùng 1 Tết âm lịch. Với ngày sinh{" "}
              {ngayChuoi}, lá số thuộc năm <b>{namP?.can_chi}</b>.
            </p>
          </div>
        </li>

        <li>
          <span className="bt-lt-so" aria-hidden="true">2</span>
          <div>
            <h4>Trụ Tháng · {thangP?.can_chi}</h4>
            <p>
              Tháng tính theo 12 tiết khí. Thời điểm sinh nằm giữa {tietTruoc} và {tietSau}, nên là tháng{" "}
              <b>{p.nguyet_lenh.chi}</b> ({p.nguyet_lenh.mua}).
            </p>
          </div>
        </li>

        <li>
          <span className="bt-lt-so" aria-hidden="true">3</span>
          <div>
            <h4>Trụ Ngày · {ngayP?.can_chi}</h4>
            <p>
              Ngày đi liên tục theo vòng 60 Hoa Giáp, không phụ thuộc tháng âm hay tiết khí. Bản mệnh lấy can{" "}
              <b>{p.nhat_chu.can}</b> làm gốc ({ngayP?.can_chi}).
            </p>
          </div>
        </li>

        <li>
          <span className="bt-lt-so" aria-hidden="true">4</span>
          <div>
            <h4>Trụ Giờ · {gioP?.can_chi} &amp; Khởi vận</h4>
            <p>
              {hs.gio ? `Giờ ${hs.gio}` : "Chưa rõ giờ sinh, lấy giờ Tý (23:00–00:59)"} ứng canh{" "}
              <b>{gioP?.chi}</b>. Đại vận đi <b>{p.khoi_van.chieu}</b> ({p.khoi_van.quy_doi}), khởi vận{" "}
              <b>{p.khoi_van.ngay_khoi_van}</b>.
            </p>
          </div>
        </li>
      </ol>
    </section>
  );
}
