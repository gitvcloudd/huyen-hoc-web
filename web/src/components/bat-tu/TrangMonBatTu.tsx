"use client";
/* Trang riêng /bat-tu trọn vẹn (1240px):
   1. Hero lớn 2 cột (Lá số Tứ Trụ + Thẻ Lá mẫu Bốn trụ).
   2. Dải mỏng tự điền từ Hồ sơ của tôi + Khung nhập Bát Tự 3 cột × 2 hàng chuyên biệt (không chọn môn gộp).
   3. Các section kết quả hiển thị ngay bên dưới theo nhịp 1240px, khoảng cách thoáng 60–90px + thanh công cụ neo lề phải. */
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import DauTrang from "@/components/khung/DauTrang";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import DaiTuDienHoSo from "@/components/nhap/DaiTuDienHoSo";
import { PhieuNhapBatTu } from "@/components/nhap/FormMonRieng";
import TrangBatTu from "./TrangBatTu";
import { DS, docHoSoTrangMon, duongDan, duongDanSua, GIA_BAT_TU, thamSo, type HoSo } from "@/lib/ho-so";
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

export default function TrangMonBatTu() {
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

  useEffect(() => {
    if (!doc.cu || !hs) return;
    DS.them(hs);
    const gia = new URLSearchParams(search).get("gia");
    const base = duongDan(hs, "bat-tu");
    const target = gia ? `/bat-tu?gia=${encodeURIComponent(gia)}${base.slice("/bat-tu".length)}` : base;
    history.replaceState(history.state, "", target);
    dispatchEvent(new Event("hashchange"));
  }, [doc.cu, hs, search]);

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
    const url = duongDan(h, "bat-tu");
    daCuonDau.current = `${h.ma}|${h.d}|${h.gio || ""}|`;
    history.pushState(null, "", url);
    dispatchEvent(new Event("hashchange"));
    requestAnimationFrame(() => {
      requestAnimationFrame(() => cuonMem("ket-qua"));
    });
  }, [cuonMem]);

  const suaNgayTrenTrang = useCallback((focusGio = false) => {
    if (hs) {
      history.replaceState(history.state, "", duongDanSua(hs, "bat-tu"));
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
          loai="bat-tu"
          nhan="TỬ BÌNH TỨ TRỤ · ĐIỀU HẬU"
          tieuDe="Lá số"
          tieuDeNghieng="Tứ Trụ"
          cauDe="Luận khí chất theo tiết khí, đối chứng từng chữ trên bàn."
          moTa="Lập bốn trụ Năm, Tháng, Ngày, Giờ theo ranh hai mươi tư tiết khí chuẩn phút. Chạm từng chữ xem giải nghĩa bình dân, cân lực Ngũ hành, thước Đại vận và 11 chương luận giải."
          chiSo={[
            ["24", "tiết khí chuẩn phút"],
            ["11", "chương luận & đại vận"],
            ["150", "thẻ căn cứ đối chiếu"],
          ]}
          cuonDan="Cuộn xuống để lập tứ trụ ↓"
        >
          <div className="alt-hero-cta">
            <button type="button" className="alt-btn-pri" onClick={() => cuonMem("nhap-lieu")}>
              Lập tứ trụ ↓
            </button>
            <button type="button" className="alt-btn-sec" onClick={() => moHoSo(GIA_BAT_TU)}>
              Xem ngay tứ trụ mẫu
            </button>
          </div>
        </DauTrang>

        <section className="alt-dem-band">
          <div className="alt-in">
            <DaiTuDienHoSo maDangMo={hs?.ma} onChon={moHoSo} />
            <PhieuNhapBatTu
              hoSoDien={hs}
              dangSua={!!doc.suaMa}
              ngayGoiY={doc.ngayGoiY}
              focusGioKey={focusGioKey}
              onLap={moHoSo}
              onXemMau={() => moHoSo(GIA_BAT_TU)}
            />
          </div>
        </section>

        {hs && !doc.cu ? (
          <TrangBatTu key={khoaKetQua} hs={hs} onSuaNgay={suaNgayTrenTrang} />
        ) : null}
      </main>
      <ChanTrang />
    </div>
  );
}
