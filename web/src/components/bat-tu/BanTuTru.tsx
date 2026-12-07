"use client";
/* Bàn tứ trụ (YEU_CAU_VIEC2.md mục 6) kèm đường nối hợp xung kiểu dây ngoặc (mục 7).
   Bốn thẻ Năm, Tháng, Ngày, Giờ; mỗi chữ là một nút. Chỉ hiện dữ kiện có trong phieu.json.
   Kích thước theo bề ngang khay (container query trong styles/bat-tu.css); đường nối đo vị trí thẻ rồi vẽ SVG. */
import { BAT_TU as C } from "@/chu/vi";
import { chiSoCan, chiSoChi, nguHanhNapAm } from "@nhatnguyet/am-lich";
import { LinhThuCoDai } from "@/components/trang-chu/linh-thu-trien";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { CUNG_VI, MA_HANH, TEN_TRU, TRU, amDuong, hanChu, hanhCua, maO, type Phieu, type QuanHe, type Tru } from "@/lib/bat-tu/phieu";
import { giuTrongKhung, soLan, xepDuong, type DuongVe } from "@/lib/bat-tu/ve-duong";

const THAP_THAN_HAN: Record<string, string> = {
  "Nhật chủ": "日主",
  "Tỷ Kiên": "比肩",
  "Kiếp Tài": "劫財",
  "Thực Thần": "食神",
  "Thương Quan": "傷官",
  "Thiên Tài": "偏財",
  "Chính Tài": "正財",
  "Thất Sát": "七殺",
  "Thiên Quan": "七殺",
  "Chính Quan": "正官",
  "Thiên Ấn": "偏印",
  "Kiêu Thần": "偏印",
  "Chính Ấn": "正印",
};

const CUNG_VI_DAY: Record<Tru, string> = {
  nam: "tổ tiên, gốc gác, tuổi nhỏ",
  thang: "cha mẹ, anh em, tuổi trẻ",
  ngay: "bản thân và bạn đời",
  gio: "con cái, tuổi già",
};
void CUNG_VI;

export type Chon = { kieu: "o"; o: string } | { kieu: "qh"; id: string };
type Props = {
  p: Phieu; qh: QuanHe[]; hienTang: boolean;
  chon: Chon | null; sang: string[] | null; sangQh: string | null;
  onChon?: (c: Chon | null) => void; id?: string;
};
const mh = (chu: string) => MA_HANH[hanhCua(chu)] || "";
const kichThuoc = (w: number) => {
  const lan = Math.round(Math.max(28, Math.min(32, w * 0.044)));
  return { lan, lan0: Math.round(lan * 0.78), khe: Math.max(8, Math.min(12, w * 0.017)), r: 7 };
};

export default function BanTuTru({ p, qh, hienTang, chon, sang, sangQh, onChon, id }: Props) {
  const ban = useRef<HTMLDivElement>(null);
  const [kt, setKt] = useState<{ w: number; cot: number[]; tren: number; duoi: number } | null>(null);
  const [rongNhan, setRongNhan] = useState<Record<string, number>>({});
  const [ro, setRo] = useState<string | null>(null);
  const n = soLan(qh);
  const tham = kichThuoc(kt?.w || 600);
  const dem = { tren: n.can ? tham.lan0 + (n.can - 1) * tham.lan + tham.lan / 2 + 6 : 10, duoi: n.chi ? tham.lan0 + (n.chi - 1) * tham.lan + tham.lan / 2 + 6 : 10 };

  // Đo tâm các thẻ và mép trên, mép dưới của hàng thẻ, đo lại khi khay đổi cỡ.
  useLayoutEffect(() => {
    const el = ban.current; if (!el) return;
    const do_ = () => {
      const b = el.getBoundingClientRect(); if (!b.width) return;
      const the = [...el.querySelectorAll<HTMLElement>(".bt-tru")].map((x) => x.getBoundingClientRect());
      if (the.length !== 4) return;
      const moi = { w: b.width, cot: the.map((r) => r.left - b.left + r.width / 2), tren: Math.min(...the.map((r) => r.top - b.top)), duoi: Math.max(...the.map((r) => r.bottom - b.top)) };
      setKt((cu) => (cu && cu.w === moi.w && cu.tren === moi.tren && cu.duoi === moi.duoi && cu.cot.every((x, i) => Math.abs(x - moi.cot[i]) < 0.25) ? cu : moi));
    };
    do_();
    const ob = new ResizeObserver(do_); ob.observe(el); el.querySelectorAll(".bt-tru").forEach((x) => ob.observe(x));
    document.fonts?.addEventListener?.("loadingdone", do_);
    return () => { ob.disconnect(); document.fonts?.removeEventListener?.("loadingdone", do_); };
  }, [hienTang, p]);

  const duong = useMemo<DuongVe[]>(() => (kt ? xepDuong(qh, { ...kichThuoc(kt.w), cot: kt.cot, tren: kt.tren, duoi: kt.duoi, rong: kt.w }) : []), [kt, qh]);
  // Chỉ để kiểm thử tự động (kiem_duong_noi.mjs): vị trí các chân của bàn chính.
  useLayoutEffect(() => { if (id === "ban") (window as unknown as { __hhDuong?: DuongVe[] }).__hhDuong = duong; }, [duong, id]);
  // Đo bề ngang từng nhãn để giữ nhãn trong khung.
  useLayoutEffect(() => {
    const el = ban.current; if (!el) return;
    const m: Record<string, number> = {};
    el.querySelectorAll<HTMLElement>(".bt-nhan").forEach((x) => { m[x.dataset.qh!] = x.offsetWidth; });
    setRongNhan((cu) => (Object.keys(m).length === Object.keys(cu).length && Object.entries(m).every(([k, v]) => cu[k] === v) ? cu : m));
  }, [duong]);

  const qhChon = chon?.kieu === "qh" ? chon.id : null;
  const oChon = chon?.kieu === "o" ? chon.o : null;
  // Đường đang nổi: đường rê chuột, đường được chọn, đường sáng từ căn cứ, hoặc mọi đường có chữ đang chọn.
  const noi = new Set<string>();
  if (ro) noi.add(ro); else if (qhChon) noi.add(qhChon); else if (sangQh) noi.add(sangQh);
  else if (oChon) qh.forEach((q) => { if (q.chan.some((c) => maO(c.tru, c.vi) === oChon)) noi.add(q.id); });
  const sangO = new Set<string>(sang || []);
  const qNoi = qhChon || sangQh;
  if (qNoi) qh.find((q) => q.id === qNoi)?.chan.forEach((c) => sangO.add(maO(c.tru, c.vi)));
  const coSang = sangO.size > 0;

  const nut = (o: string, chu: string, nhan: string, noiDung: React.ReactNode, cls: string) => (
    <button type="button" className={`${cls}${sangO.has(o) ? " sang" : ""}`} data-o={o} data-h={mh(chu)} aria-pressed={oChon === o} aria-label={nhan}
      onClick={() => onChon?.(oChon === o ? null : { kieu: "o", o })}>{noiDung}</button>
  );
  const kv = (t: string) => [...(p.khong_vong.theo_tru_ngay?.chi_nguyen_cuc_roi_vao || []).includes(t) ? [C.khongVong] : [], ...(p.khong_vong.theo_tru_nam?.chi_nguyen_cuc_roi_vao || []).includes(t) ? [C.khongVongNam] : []];

  const soHang = hienTang ? 7 : 6;

  return (
    <div className={`bt-ban${coSang ? " is-sang" : ""}${noi.size ? " is-noi" : ""}`} ref={ban} id={id} data-tang={hienTang ? "1" : "0"}
      style={{ paddingTop: dem.tren, paddingBottom: dem.duoi, ["--lan" as string]: `${tham.lan}px` }}>
      <div className="bt-cot" style={{ gridTemplateRows: `repeat(${soHang},auto)` }}>
        {TRU.map((t: Tru, i) => {
          const x = p.tu_tru[i], ngay = t === "ngay";
          const ts = x.truong_sinh_nhat_chu;
          const chip = [...kv(TEN_TRU[t]), ...((p.dich_ma.co_trong_nguyen_cuc || []).includes(TEN_TRU[t]) ? [C.dichMa] : [])];
          const napAm = nguHanhNapAm(chiSoCan(x.can), chiSoChi(x.chi));
          const nhanTT = ngay ? C.nhatChu : x.thap_than_can;
          const hanTT = THAP_THAN_HAN[nhanTT] || "";
          return (
            <section key={t} className={`bt-tru${ngay ? " is-ngay" : ""}`} data-tru={t} data-h={mh(x.can)} aria-label={C.tru(TEN_TRU[t], x.can_chi)}
              style={{ gridRow: `span ${soHang}`, ["--stagger" as string]: `${i * 110}ms` }}>
              <header className="bt-th">
                {hanTT ? <span className="bt-th-han han" lang="zh" aria-hidden="true">{hanTT}</span> : null}
                <b><span className="bt-th-tien">Trụ </span><span className="bt-th-ten">{TEN_TRU[t].toLowerCase()}</span></b>
                <small>{CUNG_VI_DAY[t]}</small>
              </header>
              <div className="bt-tt-row">
                <span className="bt-tt">{nhanTT}</span>
              </div>
              <div className="bt-oc is-can">
                {nut(
                  maO(t, "can"),
                  x.can,
                  C.nutCan(x.can, TEN_TRU[t], amDuong(x.can), x.hanh_can, ngay ? C.nhatChu.toLowerCase() : x.thap_than_can),
                  <>
                    <span className="bt-o-chu">
                      <b className="bt-ten bt-o-ten">{x.can}</b>
                      <span className="bt-o-han han" lang="zh" aria-hidden="true">{hanChu(x.can)}</span>
                    </span>
                    <small className="bt-o-sub">{amDuong(x.can)} {x.hanh_can}</small>
                  </>,
                  "bt-o bt-o-so is-can"
                )}
              </div>
              <div className="bt-oc is-chi">
                {nut(
                  maO(t, "chi"),
                  x.chi,
                  C.nutChi(x.chi, TEN_TRU[t], amDuong(x.chi), x.hanh_chi),
                  <>
                    <span className="bt-o-chu">
                      <b className="bt-ten bt-o-ten">{x.chi}</b>
                      <span className="bt-o-han han" lang="zh" aria-hidden="true">{hanChu(x.chi)}</span>
                    </span>
                    <small className="bt-o-sub">{x.hanh_chi}</small>
                    <LinhThuCoDai idx={chiSoChi(x.chi)} className="bt-o-thu" />
                  </>,
                  "bt-o bt-o-so is-chi"
                )}
              </div>
              {hienTang ? (
                <ul className="bt-tc" aria-label={C.tangCanTrong(x.chi)}>
                  {x.tang_can.map((h, k) => (
                    <li key={k}>{nut(`${t}-tang-${k}`, h.can, C.nutTang(h.can, h.vi_tri, x.chi, TEN_TRU[t], hanhCua(h.can), h.thap_than), <><b>{h.can}</b><small>{h.thap_than}</small></>, "bt-tg")}</li>
                  ))}
                </ul>
              ) : null}
              <p className="bt-napam">{napAm.ten}</p>
              <div className="bt-phu">
                {hienTang ? (
                  <div className="bt-ts">
                    <small>{C.truongSinh}:</small> <b>{ts.he_duong_thuan_am_nghich}</b>
                    {ts.he_ngu_hanh_dong_hanh !== ts.he_duong_thuan_am_nghich ? <small> ({C.dongHanh(ts.he_ngu_hanh_dong_hanh)})</small> : null}
                  </div>
                ) : null}
                {chip.length ? <div className="bt-chip">{chip.map((c) => <span key={c}>{c}</span>)}</div> : null}
              </div>
            </section>
          );
        })}
      </div>
      <div className="bt-dn" role="group" aria-label={C.quanHe}>
        <svg aria-hidden="true" width={kt?.w || 0} height="100%">
          {duong.map((d) => {
            const q = qh.find((x) => x.id === d.id)!;
            const mau = q.loai === "hop" && q.hanh ? `var(--nh-${MA_HANH[q.hanh]}-v)` : "var(--ink2)";
            return (
              <g key={d.id} className={`bt-g${noi.has(d.id) ? " on" : ""}`} data-qh={d.id} data-loai={q.loai} style={{ ["--mau" as string]: mau }}
                onPointerEnter={() => setRo(d.id)} onPointerLeave={() => setRo(null)} onClick={() => onChon?.(qhChon === d.id ? null : { kieu: "qh", id: d.id })}>
                <path className="bt-nen" d={d.d} />
                <path className="bt-net" d={d.d} />
                <path className="bt-cham" d={d.d} />
              </g>
            );
          })}
        </svg>
        {duong.map((d) => {
          const q = qh.find((x) => x.id === d.id)!;
          const mau = q.loai === "hop" && q.hanh ? `var(--nh-${MA_HANH[q.hanh]}-v)` : "var(--ink2)";
          const x = kt ? giuTrongKhung(d.nhan.x, rongNhan[d.id] || 0, kt.w) : d.nhan.x;
          return (
            <button key={d.id} type="button" className={`bt-nhan${noi.has(d.id) ? " on" : ""}`} data-qh={d.id} data-loai={q.loai} aria-pressed={qhChon === d.id}
              style={{ left: x, top: d.y, ["--mau" as string]: mau }} title={q.goc.join("; ")}
              onPointerEnter={() => setRo(d.id)} onPointerLeave={() => setRo(null)} onFocus={() => setRo(d.id)} onBlur={() => setRo(null)}
              onClick={() => onChon?.(qhChon === d.id ? null : { kieu: "qh", id: d.id })}>{q.nhan}</button>
          );
        })}
      </div>
    </div>
  );
}

/** Khung xương khi chờ bộ tính (B4): bốn thẻ trụ rỗng đúng kích thước, để trang không nhảy khi lá số hiện. */
export function XuongBan() {
  return (
    <div className="bt-ban bt-xuong" role="status" aria-label={C.dangLapNhan}>
      <div className="bt-cot" style={{ gridTemplateRows: "repeat(7,auto)" }}>
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="bt-tru" style={{ gridRow: "span 7" }} aria-hidden="true">
            <i className="x-dong" /><i className="x-dong ngan" />
            <div className="bt-oc"><i className="x-o" /><i className="x-dong ngan" /></div>
            <div className="bt-oc"><i className="x-o" /><i className="x-dong ngan" /></div>
            <i className="x-khoi" /><i className="x-dong ngan" /><i className="x-dong ngan" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Dòng chú giải dưới bàn. */
export function ChuGiai() {
  return (
    <p className="bt-cg">
      <span><i className="l" aria-hidden="true" />{C.chuGiaiLien}</span>
      <span><i className="x" aria-hidden="true" />{C.chuGiaiDut}</span>
      <span><i className="c" aria-hidden="true" />{C.chuGiaiCham}</span>
    </p>
  );
}
