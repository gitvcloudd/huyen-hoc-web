"use client";
/* Trang riêng /tu-vi trọn vẹn (1240px):
   1. Hero lớn 2 cột (Lá số Tử Vi + Thẻ Lá mẫu 12 cung).
   2. Dải mỏng tự điền từ Hồ sơ của tôi + Phiếu nhập Tử Vi chuyên biệt (không chọn môn gộp).
   3. Các section kết quả hiển thị ngay bên dưới theo nhịp 1240px, khoảng cách thoáng 60–90px + thanh công cụ neo lề phải. */
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import DauTrang from "@/components/khung/DauTrang";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import DaiTuDienHoSo from "@/components/nhap/DaiTuDienHoSo";
import { PhieuNhapTuVi } from "@/components/nhap/FormMonRieng";
import TrangTuVi from "./TrangTuVi";
import { DS, docHoSoTrangMon, duongDan, duongDanSua, GIA_TU_VI, thamSo, type HoSo } from "@/lib/ho-so";
import { useReveal } from "@/lib/use-reveal";

const nghe = (f: () => void) => {
  addEventListener("hashchange", f);
  addEventListener("popstate", f);
  return () => {
    removeEventListener("hashchange", f);
    removeEventListener("popstate", f);
  };
};
const viTri = () => `${location.search}\u0000${location.hash}`;

export default function TrangMonTuVi() {
  const vt = useSyncExternalStore(nghe, viTri, () => "\u0000");
  const [search, hash] = vt.split("\u0000");
  const doc = useMemo(() => docHoSoTrangMon(search, hash), [search, hash]);
  const khoaHs = doc.hs ? `${doc.cu ? 1 : 0}|${doc.hs.ma}|${thamSo(doc.hs, { ten: true })}` : "";

  const hs = useMemo<HoSo | null>(() => {
    if (!doc.hs) return null;
    const luu = DS.lay().find((x) => x.ma === doc.hs!.ma);
    return { ...doc.hs, ten: doc.hs.ten || luu?.ten, noi: doc.hs.noi || luu?.noi };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [khoaHs]);

  const [focusGioKey, setFocusGioKey] = useState(0);
  const daCuonDau = useRef("");

  useReveal(khoaHs);

  // Chuyển đường dẫn ?l=... cũ sang #ma=... sạch sẽ
  useEffect(() => {
    if (!doc.cu || !hs) return;
    DS.them(hs);
    history.replaceState(history.state, "", duongDan(hs, "tu-vi"));
    dispatchEvent(new Event("hashchange"));
  }, [doc.cu, hs]);

  // Tự cuộn tới phần kết quả (hoặc khung nhập nếu mở link #sua=) khi nạp đường dẫn có hồ sơ
  useEffect(() => {
    if (!hs) return;
    const sig = `${hs.ma}|${hs.d}|${hs.gio || ""}|${doc.suaMa || ""}`;
    if (daCuonDau.current === sig) return;
    daCuonDau.current = sig;
    const dich = doc.suaMa ? "nhap-lieu" : "ket-qua";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(dich);
        if (el) window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 84), behavior: "auto" });
      });
    });
  }, [hs, doc.suaMa]);

  const cuonMem = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  const moHoSo = useCallback((h: HoSo) => {
    DS.them(h);
    const url = duongDan(h, "tu-vi");
    daCuonDau.current = `${h.ma}|${h.d}|${h.gio || ""}|`;
    history.pushState(null, "", url);
    dispatchEvent(new Event("hashchange"));
    requestAnimationFrame(() => {
      requestAnimationFrame(() => cuonMem("ket-qua"));
    });
  }, [cuonMem]);

  const suaNgayTrenTrang = useCallback((focusGio = false) => {
    if (hs) {
      history.replaceState(history.state, "", duongDanSua(hs, "tu-vi"));
      dispatchEvent(new Event("hashchange"));
    }
    if (focusGio) setFocusGioKey((n) => n + 1);
    cuonMem("nhap-lieu");
  }, [cuonMem, hs]);

  const khoaKetQua = hs ? `${hs.ma}|${thamSo({ ...hs, nx: undefined })}` : "";

  return (
    <div className="alt-page">
      <ThanhDau boQuaKetQua={!!hs} />
      <main id="noi-dung" className="alt-main">
        <DauTrang
          loai="tu-vi"
          nhan="TỬ VI ĐẨU SỐ · NAM PHÁI"
          tieuDe="Lá số"
          tieuDeNghieng="Tử Vi"
          cauDe="An sao Nam phái theo sách cổ, đối chiếu từng cung."
          moTa="An đủ mười hai cung, 108 sao Nam phái, Tứ Hóa và vận hạn theo lịch Việt Nam (UTC+7). Đọc liền mạch mười ba chương luận giải đối chiếu 4.128 luật trích dẫn sách cổ."
          chiSo={[
            ["12", "cung & 108 sao Nam phái"],
            ["13", "chương luận liền mạch"],
            ["4.128", "luật trích dẫn sách cổ"],
          ]}
          cuonDan="Cuộn xuống để lập lá số ↓"
        >
          <div className="alt-hero-cta">
            <button type="button" className="alt-btn-pri" onClick={() => cuonMem("nhap-lieu")}>
              Lập lá số ↓
            </button>
            <button type="button" className="alt-btn-sec" onClick={() => moHoSo(GIA_TU_VI)}>
              Xem ngay lá số mẫu
            </button>
          </div>
        </DauTrang>

        <section className="alt-dem-band">
          <div className="alt-in">
            <DaiTuDienHoSo maDangMo={hs?.ma} onChon={moHoSo} />
            <PhieuNhapTuVi
              hoSoDien={hs}
              dangSua={!!doc.suaMa}
              ngayGoiY={doc.ngayGoiY}
              focusGioKey={focusGioKey}
              onLap={moHoSo}
              onXemMau={() => moHoSo(GIA_TU_VI)}
            />
          </div>
        </section>

        {hs && !doc.cu ? (
          <TrangTuVi key={khoaKetQua} hs={hs} onSuaNgay={suaNgayTrenTrang} />
        ) : null}
      </main>
      <ChanTrang />
    </div>
  );
}
