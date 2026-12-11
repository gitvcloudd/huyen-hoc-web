"use client";
/* Khung phân tích Tử Vi Vòng 2: hiển thị bài luận nền 13 chương WP7 + Căn cứ sách gốc tải lười.
   Đã gỡ bỏ hoàn toàn biểu đồ lục giác Radar kiểu Ouranic; giữ chuẩn trang in PDF & Tam phương tứ chính. */
import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { TU_VI as C } from "@/chu/vi";
import type { BaiLuanNen, CanCuMap, CanCuRule, ChuongLuan, MucLuan } from "@/lib/luan/tu-vi";
import { TEN_CUNG_TO_SLUG, docCanCuDaCo, taiCanCuCung } from "@/lib/luan/tu-vi/tai-goi";
import { CUNG, giaiThich, type LaSo } from "@/lib/tuvi/core";
import { TABS, cungCuaThe, tabOf, tuHoaCau, va } from "@/lib/tuvi/luan";

export type TrangThaiLuan = "dang" | "xong" | "loi";

const TERM: Record<string, string> = {
  "tam phương tứ chính": "Bốn cung đọc cùng nhau: cung đang xem, cung đối diện và hai cung tam hợp.",
  "vô chính diệu": "Cung không có chính tinh nào trong 14 chính tinh.",
  "hóa Kỵ": "Một trong Tứ Hóa, chỉ chỗ vướng mắc, lo nghĩ.",
  "miếu địa": "Sao ở vị trí thuận lợi nhất, thể hiện rõ mặt mạnh.",
  "hãm địa": "Sao ở vị trí kém thuận, dễ bộc lộ mặt trái.",
};

export function term(s: string): ReactNode {
  let parts: (string | { k: string })[] = [s];
  for (const k of Object.keys(TERM)) parts = parts.flatMap((x) => (typeof x === "string" ? x.split(k).flatMap((y, i) => (i ? [{ k }, y] : [y])) : [x]));
  return parts.map((x, i) => (typeof x === "string" ? <Fragment key={i}>{x}</Fragment> : <ChuGiaiTu key={i} ten={x.k} />));
}

function ChuGiaiTu({ten}: {ten:string}) {
 const [mo,setMo] = useState(false); const wrap=useRef<HTMLSpanElement>(null), nut=useRef<HTMLButtonElement>(null);
 useEffect(()=>{if(!mo)return; const ngoai=(e:PointerEvent)=>{if(!wrap.current?.contains(e.target as Node))setMo(false)};const phim=(e:KeyboardEvent)=>{if(e.key==="Escape"){setMo(false);nut.current?.focus()}};document.addEventListener("pointerdown",ngoai);document.addEventListener("keydown",phim);return()=>{document.removeEventListener("pointerdown",ngoai);document.removeEventListener("keydown",phim)}},[mo]);
 return <span className="term-wrap" ref={wrap}><button className="term-btn" type="button" aria-expanded={mo} ref={nut} onClick={()=>setMo(!mo)}>{ten}</button>{mo?<span className="term-pop" role="note">{TERM[ten]}</span>:null}</span>;
}
function tabDichChoCung(tenCung: string): string {
  if (tenCung === "Mệnh") return "tc";
  return tabOf(tenCung);
}

function slugsChoChuong(chuong: ChuongLuan | null): string[] {
  if (!chuong) return [];
  if (chuong.cung === "Tổng quan") {
    const out = new Set<string>();
    for (const m of chuong.cac_muc) {
      if (m.cung_dich && TEN_CUNG_TO_SLUG[m.cung_dich]) out.add(TEN_CUNG_TO_SLUG[m.cung_dich]);
    }
    return [...out];
  }
  const slug = TEN_CUNG_TO_SLUG[chuong.cung];
  return slug ? [slug] : [];
}

function CanCuMucView({
  muc,
  chuongCung,
  canCuMap,
  moHet,
}: {
  muc: MucLuan;
  chuongCung: string;
  canCuMap: Record<string, CanCuMap>;
  moHet: boolean;
}) {
  const tenCung = chuongCung === "Tổng quan" ? (muc.cung_dich || "Mệnh") : chuongCung;
  const slug = TEN_CUNG_TO_SLUG[tenCung];
  const mapCung = slug ? (canCuMap[slug] || docCanCuDaCo(slug)) : null;
  const rids = muc.can_cu_ids || [];
  if (moHet && !mapCung) {
    return (
      <div className="tv-cc-muc">
        <p className="tv-cc-note">{C.ghiChuInCanCu(rids.length)}</p>
      </div>
    );
  }
  const rules: CanCuRule[] = [];
  if (mapCung) {
    for (const rid of rids) {
      const r = mapCung[String(rid)];
      if (r) rules.push(r);
    }
  }
  const shown = moHet ? rules.slice(0, 2) : rules;
  return (
    <div className="tv-cc-muc">
      <p className="tv-cc-head">
        <span>{muc.text}</span>{" "}
        <span className="tv-do-chac">{muc.nhan_do_chac}</span>
      </p>
      {shown.length > 0 ? (
        <ul className="tv-cc-list">
          {shown.map((r) => (
            <li key={r.rule_id} className="tv-cc-item">
              <div className="tv-cc-src">
                <b>{C.nguonSach(r.sach, r.trang)}</b>
                {r.sao.length > 0 ? <span> · {r.sao.join(", ")}</span> : null}
                {r.chi ? <span> · {r.chi}</span> : null}
              </div>
              {r.exact_quote ? <blockquote className="tv-cc-quote">“{r.exact_quote}”</blockquote> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function DoanDamDau({ text }: { text: string }) {
  const t = text.trim();
  if (!t) return null;
  const m = t.match(/^(.+?[.!?])(?:\s+([\s\S]+))?$/);
  if (!m) return <p><strong>{term(t)}</strong></p>;
  return (
    <p>
      <strong>{term(m[1])}</strong>
      {m[2] ? <> {term(m[2])}</> : null}
    </p>
  );
}

const BAT_DAU_LIEN_TU_RX = /^(?:Bên cạnh đó|Ngoài ra|Thêm vào đó|Cùng với đó|Tuy vậy|Tuy nhiên|Có điều|Dù vậy|Mặt khác|Nhờ vậy|Vì thế|Nhờ đó|Song)\b/i;

function noiCauMuot(ds: string[], lienTuMacDinh = ""): string {
  const sach = ds.map((s) => s.trim()).filter(Boolean);
  if (sach.length === 0) return "";
  let kq = sach[0];
  for (let i = 1; i < sach.length; i++) {
    const tiep = sach[i];
    if (i === 1 && lienTuMacDinh && !BAT_DAU_LIEN_TU_RX.test(tiep)) {
      const haChu = tiep.length > 1 && tiep[1] === tiep[1].toLowerCase()
        ? tiep.charAt(0).toLowerCase() + tiep.slice(1)
        : tiep;
      kq += ` ${lienTuMacDinh} ${haChu}`;
    } else {
      kq += ` ${tiep}`;
    }
  }
  return kq;
}

function gomDoanCung(cacMuc: MucLuan[]): string[] {
  if (!cacMuc.length) return [];
  const loiChinh = cacMuc[0].text.trim();
  const phu = cacMuc.slice(1);
  if (!phu.length) return [loiChinh];

  const thuan = phu.filter((x) => x.cuc === "tot" || x.cuc === "trung").map((x) => x.text.trim());
  const luuY = phu.filter((x) => x.cuc !== "tot" && x.cuc !== "trung").map((x) => x.text.trim());

  if (!luuY.length) {
    if (thuan.length >= 3) {
      const d1 = noiCauMuot([loiChinh, thuan[0]]);
      const d2 = noiCauMuot(thuan.slice(1));
      return d2.length >= 165 ? [d1, d2] : [noiCauMuot([d1, d2])];
    }
    return [noiCauMuot([loiChinh, ...thuan])];
  }

  const doan1 = noiCauMuot([loiChinh, ...thuan]);
  const doan2 = noiCauMuot(luuY);
  if (doan2.length < 165) {
    return [noiCauMuot([doan1, doan2], "Tuy vậy,")];
  }
  return [doan1, doan2];
}

export function BaiLuan({
  m,
  tab,
  sel,
  moHet = false,
  baiNen = null,
  trangThaiLuan = "dang",
  onThuLai,
  onChonTab,
}: {
  m: LaSo;
  tab: string;
  sel: number | null;
  moHet?: boolean;
  hep?: boolean;
  baiNen?: BaiLuanNen | null;
  trangThaiLuan?: TrangThaiLuan;
  onThuLai?: () => void;
  onChonTab?: (tab: string) => void;
}) {
  const p = cungCuaThe(m, tab);
  const g = giaiThich(m, p.i);
  const tong = tab === "tong";
  const sao = p.major.length ? p.major : g.muon;
  const tabMeta = TABS.find((x) => x[0] === tab);
  const nhanTab = tabMeta ? tabMeta[1] : p.name;

  const chuong: ChuongLuan | null = !baiNen
    ? null
    : tong
      ? baiNen.chuong.find((c) => c.cung === "Tổng quan") || null
      : tab === "tc"
        ? baiNen.chuong.find((c) => c.cung === "Mệnh") || null
        : baiNen.chuong.find((c) => c.cung === p.name) || null;

  const tenThan = m.palaces[m.body].name;
  const chuongThan: ChuongLuan | null = !baiNen
    ? null
    : baiNen.chuong.find((c) => c.cung === tenThan) || null;

  const [canCuMap, setCanCuMap] = useState<Record<string, CanCuMap>>({});
  const [canCuTrangThai, setCanCuTrangThai] = useState<"chua" | "dang" | "xong" | "loi">("chua");

  const napCanCu = useCallback((target: ChuongLuan | null) => {
    const slugs = slugsChoChuong(target);
    if (slugs.length === 0) return;

    const seeded: Record<string, CanCuMap> = {};
    const thieu: string[] = [];
    for (const sl of slugs) {
      const cached = docCanCuDaCo(sl);
      if (cached) seeded[sl] = cached;
      else thieu.push(sl);
    }
    if (Object.keys(seeded).length > 0) setCanCuMap((prev) => ({ ...prev, ...seeded }));
    if (thieu.length === 0) { setCanCuTrangThai("xong"); return; }

    setCanCuTrangThai("dang");
    Promise.all(thieu.map(async (sl) => [sl, await taiCanCuCung(sl)] as const))
      .then((pairs) => {
        setCanCuMap((prev) => {
          const next = { ...prev };
          for (const [sl, data] of pairs) next[sl] = data;
          return next;
        });
        setCanCuTrangThai("xong");
      })
      .catch(() => setCanCuTrangThai("loi"));
  }, []);

  const dh = m.decades[Math.max(0, m.curDecade)];
  const chMenh = baiNen?.chuong.find((c) => c.cung === "Mệnh") || null;
  const chPhuc = baiNen?.chuong.find((c) => c.cung === "Phúc Đức") || null;
  const tomTatTongQuan = `Mệnh an ở ${m.palaces[m.life].chi}${p.major.length ? ` có ${va(p.major.map((s) => s.name))}` : ", thuộc thế vô chính diệu"}, Thân cư ${m.palaces[m.body].name} (${m.amDuong}, ${m.cuc}, ${m.menhCuc ? m.menhCuc.charAt(0).toLowerCase() + m.menhCuc.slice(1) : ""}, ${m.thuanLy.toLowerCase()}). Hiện bạn đang ở đại hạn ${dh.fromAge}–${dh.toAge} tuổi tại cung ${dh.palace}.`;
  const doanTong1 = chMenh?.cac_muc[0]?.text ? `${chMenh.cac_muc[0].text.trim()} ${tomTatTongQuan}` : tomTatTongQuan;
  const dsMucTq = (chuong?.cac_muc || []).filter((x) => x.cung_dich !== "Mệnh").map((x) => x.text.trim());
  const doanTong2 = dsMucTq.length > 0 ? noiCauMuot(dsMucTq) : (chPhuc?.cac_muc[0]?.text || "");
  const cauMotCauTong = chMenh?.cau_mo
    ? `${chMenh.cau_mo} Trọng tâm giai đoạn ${dh.fromAge}–${dh.toAge} tuổi hướng nhiều về chuyện ${CUNG[dh.palace] || dh.palace.toLowerCase()}.`
    : tomTatTongQuan;

  const doanCung = !tong && chuong ? gomDoanCung(chuong.cac_muc) : [];
  const tenSaoCung = p.major.length
    ? va(p.major.map((s) => `${s.name}${s.br ? ` (${s.br.toLowerCase()})` : ""}`))
    : g.muon.length
      ? `thế vô chính diệu mượn sức của ${va(g.muon.map((s) => s.name))} từ cung đối diện`
      : "thế vô chính diệu";
  const canBangHoi = g.cat.length > g.sat.length
    ? "có nhiều điều kiện thuận lợi; bạn nên chủ động nắm cơ hội và làm việc có kế hoạch"
    : g.sat.length > g.cat.length ? "có những điểm cần kiên nhẫn; chuẩn bị kỹ sẽ giúp bạn ứng phó vững vàng hơn" : "có cả thuận lợi lẫn điều cần lưu ý; kết quả còn tùy cách bạn lựa chọn và hành động";
  const cauCotLoiCung = `Ở cung ${p.name}, ${tenSaoCung} cho thấy bạn ${canBangHoi}.`;

  const allCanCuSet = new Set<number>();
  if (chuong) {
    for (const muc of chuong.cac_muc) {
      for (const rid of muc.can_cu_ids || []) allCanCuSet.add(rid);
    }
  }
  const allCanCuCount = allCanCuSet.size;
  const cacCungNhay = tong && chuong
    ? [...new Set(["Mệnh", ...chuong.cac_muc.map((x) => x.cung_dich || "Mệnh")])]
    : [];

  return (
    <div className="tv-bai-wrap">
      <div className="chips2">
        <span className="k">
          Chính tinh ở {p.name} · {sao.length ? sao.map((s) => s.name).join(" · ") : "vô chính diệu"}
          {p.major.length ? "" : " (mượn)"}
        </span>
        <span className="c">{C.baiNenNhan}</span>
        {g.patterns.slice(0, 2).map((x) => <span key={x.name} className="c">{x.name}</span>)}
      </div>

      <h2 className="ttl">{tong ? C.tongQuanTieuDe : `${nhanTab} · Cung ${p.name}`}</h2>
      {!tong ? <p className="sum">Cung {p.name} nói về {CUNG[p.name]}.</p> : null}

      <section className="blk tv-blk-dau">
        {tong ? <h3>{C.diemNoiBat}</h3> : null}
        {!chuong ? (
          trangThaiLuan === "loi" ? (
            <div className="tv-luan-loi">
              <p>{C.loiTaiLuan}</p>
              {onThuLai ? <button type="button" className="tv-tq-go" onClick={onThuLai}>{C.thuLai}</button> : null}
            </div>
          ) : (
            <p>{C.dangTaiLuan}</p>
          )
        ) : tong ? (
          <>
            <DoanDamDau text={doanTong1} />
            {doanTong2 ? <DoanDamDau text={doanTong2} /> : null}
            {!moHet && onChonTab && cacCungNhay.length > 0 ? (
              <div className="tv-nhay-cung">
                <span>Xem chi tiết từng cung:</span>
                {cacCungNhay.map((cungDich) => (
                  <button key={cungDich} type="button" className="tv-tq-go" onClick={() => onChonTab(tabDichChoCung(cungDich))}>
                    {cungDich === "Mệnh" ? C.docMenh : C.docCung(cungDich)}
                  </button>
                ))}
              </div>
            ) : null}
          </>
        ) : (
          doanCung.map((d, k) => <DoanDamDau key={k} text={d} />)
        )}
      </section>

      {chuong ? (
        <section className="blk">
          <h3>{tong ? "Tóm tắt một câu" : "Điểm cốt lõi"}</h3>
          <p className="one">{term(tong ? cauMotCauTong : cauCotLoiCung)}</p>
        </section>
      ) : null}

      <div className="tv-folds">
        <details className="fold" open={sel != null || moHet}>
          <summary>Tam phương tứ chính</summary>
          <div className="in">
            {g.rel.map((r) => (
              <p key={r.loai}>
                <strong>{r.ten}.</strong> {term(r.y)}
                {r.sao.length ? ` Sao mang tới gồm ${va(r.sao.map((s) => s.name + (s.hoa ? ` hóa ${s.hoa}` : "")))}.` : ""}
              </p>
            ))}
            <p>
              Tính trên bốn cung, {p.name} có {g.cat.length} sao tốt{g.cat.length ? ` (${va(g.cat)})` : ""} và {g.sat.length} sao xấu{g.sat.length ? ` (${va(g.sat)})` : ""}.
            </p>
          </div>
        </details>

        {tong ? (
          <details className="fold" open={moHet}>
            <summary>Cung Thân</summary>
            <div className="in">
              <p>
                Thân cư {m.palaces[m.body].name} ({m.palaces[m.body].cc}), nghĩa là về sau cuộc sống nghiêng nhiều về chuyện {CUNG[m.palaces[m.body].name]}.{" "}
                {chuongThan?.cau_mo || ""}
              </p>
            </div>
          </details>
        ) : null}

        <details
          className="fold"
          open={moHet}
          onToggle={(e) => {
            if (!moHet && e.currentTarget.open) napCanCu(chuong);
          }}
        >
          <summary>{C.canCuTieuDe(allCanCuCount)}</summary>
          <div className="in">
            {!chuong || chuong.cac_muc.length === 0 ? (
              <p>{C.chuaCoCanCu}</p>
            ) : moHet ? (
              <p className="tv-cc-note">{C.ghiChuInCanCu(allCanCuCount)}</p>
            ) : canCuTrangThai === "dang" && Object.keys(canCuMap).length === 0 ? (
              <p>{C.dangTaiCanCu}</p>
            ) : canCuTrangThai === "loi" ? (
              <div>
                <p>{C.loiTaiCanCu}</p>
                <button type="button" className="tv-tq-go" onClick={() => napCanCu(chuong)}>{C.thuLai}</button>
              </div>
            ) : (
              chuong.cac_muc.map((muc, k) => (
                <CanCuMucView key={muc.y_luan_id || k} muc={muc} chuongCung={chuong.cung} canCuMap={canCuMap} moHet={false} />
              ))
            )}
          </div>
        </details>

        <details className="fold" open={moHet}>
          <summary>Trích dẫn sách cổ</summary>
          <div className="in">
            {(tong ? m.patterns : g.patterns).length ? (tong ? m.patterns : g.patterns).map((x) => {
              const o = x as unknown as { name: string; nameHan?: string; description: string; quote?: string };
              return <p key={o.name}><strong>{o.name}</strong> <span className="han">{o.nameHan || ""}</span>. {o.description}{o.quote ? <> Sách viết: <span className="han">{o.quote}</span></> : null}</p>;
            }) : <p>Cung này chưa có cách cục đặc biệt nào khớp.</p>}
          </div>
        </details>

        {!moHet || tong ? (
          <details className={`fold${tong ? " tv-fold-tuhoa" : ""}`} open={moHet}>
            <summary>Đường đi của Tứ Hóa</summary>
            <div className="in"><p>{tuHoaCau(m)}</p></div>
          </details>
        ) : null}

        {!moHet || tong ? (
          <details className="fold" open={moHet}>
            <summary>Lưu ý</summary>
            <div className="in"><p>{C.luuYBaiNen}</p></div>
          </details>
        ) : null}
      </div>
    </div>
  );
}
