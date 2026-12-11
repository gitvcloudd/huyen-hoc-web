"use client";
/* Thước vận ba tầng (YEU_CAU_VIEC2.md mục 5, 8, 10): đại vận, lưu niên, lưu nguyệt.
   Tên can chi tô màu đậm theo hành từng chữ; dải hai màu mảnh ở đáy (hành can, hành chi).
   Chấm ở tháng là cửa sổ của phiếu luận; vạch khoảng năm tình cảm (T5) dưới hàng lưu niên.
   Không tô đại vận tốt xấu theo điểm máy. */
import { BAT_TU as C } from "@/chu/vi";
import { MA_HANH, hanhCua, type Phieu } from "@/lib/bat-tu/phieu";
import type { PhieuLuan } from "@/lib/bat-tu/doi";
import { cuaSoTrongThang, dvHienTai, khoangNam, namDV, ngayGon } from "@/lib/bat-tu/van";

const mh = (c: string) => MA_HANH[hanhCua(c)] || "";
function CanChi({ cc }: { cc: string }) {
  const [a, b] = cc.split(" ");
  return <b className="bt-cc"><span data-h={mh(a)}>{a}</span> <span data-h={mh(b)}>{b}</span></b>;
}
const Dai = ({ cc }: { cc: string }) => { const [a, b] = cc.split(" "); return <em className="bt-dai2" aria-hidden="true"><i data-h={mh(a)} /><i data-h={mh(b)} /></em>; };

export type ChonVan = { dv: number | null; nam: number | null; thang: number | null };
type Props = { p: Phieu; pl: PhieuLuan | null; chon: ChonVan; onDV: (i: number) => void; onNam: (y: number) => void; onThang: (y: number, t: number) => void };

export default function ThuocVan({ p, pl, chon, onDV, onNam, onThang }: Props) {
  const namXem = p.luu_nien[0]?.nam ?? 0;
  const hienTai = dvHienTai(p, namXem);
  const nam = chon.nam ?? namXem;
  const ln = p.luu_nien.find((x) => x.nam === nam);
  const t5 = khoangNam(pl?.chuong[4]?.t5?.["khoảng năm"]);
  const dsNam = p.luu_nien.map((x) => x.nam);
  const t5a = t5 ? Math.max(t5[0], dsNam[0]) : 0, t5b = t5 ? Math.min(t5[1], dsNam[dsNam.length - 1]) : 0;
  return (
    <section className="bt-thuoc" aria-label={C.thuocVan}>
      <h3>{C.thuocVan}</h3>
      <div className="bt-tv bt-tv-dai">
        <p className="bt-tv-h"><b>{C.daiVan}</b>{C.daiVanGhi(p.khoi_van.ngay_khoi_van, p.khoi_van.chieu)}</p>
        <div className="bt-tv-r" role="group" aria-label={C.daiVan}>
          {p.dai_van.map((d, i) => {
            const [a, b] = namDV(d);
            return (
              <button key={i} type="button" className={`bt-v${i === hienTai ? " now" : ""}`} aria-pressed={chon.dv === i} data-dv={i}
                aria-label={C.nutDaiVan(d.can_chi, d.tuoi.replace("-", " đến "), a, b, i === hienTai)} onClick={() => onDV(i)}>
                <span className="bt-dv-thoi" aria-hidden="true" />
                <i>{d.tuoi.replace("-", "–")}</i><CanChi cc={d.can_chi} /><small>{a}–{b}</small><Dai cc={d.can_chi} />
              </button>
            );
          })}
        </div>
      </div>
      <div className="bt-tv bt-tv-nien">
        <p className="bt-tv-h"><b>{C.luuNienTen}</b>{C.luuNienGhi}</p>
        <div className="bt-tv-r" role="group" aria-label={C.luuNienTen} style={{ ["--n" as string]: dsNam.length }}>
          {p.luu_nien.map((y) => (
            <button key={y.nam} type="button" className={`bt-v${y.nam === namXem ? " now" : ""}`} aria-pressed={chon.nam === y.nam} data-nam={y.nam}
              aria-label={C.nutNam(y.nam, y.can_chi, y.tuoi_duong_lich)} onClick={() => onNam(y.nam)}>
              <i>{y.tuoi_duong_lich} tuổi</i><CanChi cc={y.can_chi} /><small>{y.nam}</small><Dai cc={y.can_chi} />
            </button>
          ))}
          {t5 && t5b >= t5a ? (
            <p className="bt-t5" style={{ gridColumn: `${dsNam.indexOf(t5a) + 1} / ${dsNam.indexOf(t5b) + 2}` }}>
              <span>{C.tinhCam(t5[0], t5[1])}</span>
            </p>
          ) : null}
        </div>
      </div>
      {ln ? (
        <div className="bt-tv bt-tv-ng">
          <p className="bt-tv-h"><b>{C.luuNguyetTen}</b>{C.luuNguyetGhi(nam)}</p>
          <div className="bt-tv-r" role="group" aria-label={C.luuNguyetNam(nam)}>
            {ln.luu_nguyet.map((t) => {
              const cs = cuaSoTrongThang(pl, p, nam, t);
              return (
                <button key={t.thang} type="button" className={`bt-v${cs.length ? " co-cs" : ""}`} aria-pressed={chon.nam === nam && chon.thang === t.thang} data-thang={t.thang}
                  aria-label={C.nutThang(t.tiet, t.can_chi, ngayGon(t.tu), ngayGon(t.den), cs.length > 0)} onClick={() => onThang(nam, t.thang)}>
                  <i>{t.tiet}</i><CanChi cc={t.can_chi} /><small>{ngayGon(t.tu)}</small>{cs.length ? <span className="bt-dot" aria-hidden="true" /> : null}<Dai cc={t.can_chi} />
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </section>
  );
}
