"use client";
/* Tương thích ngược cho các đường dẫn chia sẻ cũ /ho-so/[ma]/tu-vi#... và /ho-so/[ma]/bat-tu#...:
   - Đọc hồ sơ từ phần # (hoặc ? cũ, hoặc danh sách cục bộ DS), lưu tên nếu có,
   - Tự động chuyển thẳng sang phần kết quả của trang /tu-vi hoặc /bat-tu mà không lộ tên/nơi sinh lên URL. */
import { KHUNG } from "@/chu/vi";
import Link from "next/link";
import { useParams } from "next/navigation";
import { use, useEffect, useMemo, useSyncExternalStore } from "react";
import { browser } from "react-dom";
import ThanhDau, { ChanTrang } from "@/components/khung/ThanhDau";
import { DS, docDuongDan, thamSo, type HoSo, type Mon } from "@/lib/ho-so";

const KHOA_DOC_THEM = ["c", "cung", "tg", "dh", "dv", "ln", "lt", "t"] as const;
const nghe = (f: () => void) => {
  addEventListener("hashchange", f);
  addEventListener("popstate", f);
  return () => {
    removeEventListener("hashchange", f);
    removeEventListener("popstate", f);
  };
};
const viTri = () => `${location.search}\u0000${location.hash}`;

export default function KetQua({ mon }: { mon: Mon }) {
  use(browser("Đọc thông tin sinh sau dấu # và chuyển sang trang chuyên môn tương ứng."));
  const { ma } = useParams<{ ma: string }>();
  const vt = useSyncExternalStore(nghe, viTri, () => "\u0000");
  const [search, hash] = vt.split("\u0000");
  const doc = useMemo(() => docDuongDan(ma, search, hash), [ma, search, hash]);
  const khoaHs = doc.hs ? `${doc.cu ? 1 : 0}|${thamSo(doc.hs, { ten: true })}` : "";
  const hs = useMemo<HoSo | null>(() => {
    const d = docDuongDan(ma, search, hash).hs;
    const luu = DS.lay().find((x) => x.ma === ma);
    if (!d) return luu || null;
    return { ...d, ten: d.ten || luu?.ten, noi: d.noi || luu?.noi };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [khoaHs, ma]);

  // Chỉ để kiểm trang lỗi (kiem_hau_truong.mjs, A4): ?gia=nem làm trang kết quả ném lỗi.
  const gia = new URLSearchParams(search).get("gia");
  if (gia === "nem") throw new Error("lỗi giả để kiểm trang lỗi");

  useEffect(() => {
    if (!hs) return;
    DS.them(hs);
    const qOld = new URLSearchParams(hash.replace(/^#/, ""));
    const p = new URLSearchParams();
    p.set("ma", hs.ma);
    const base = thamSo(hs, { ten: !doc.cu && qOld.has("ten") });
    for (const [k, v] of base.entries()) p.set(k, v);
    for (const k of KHOA_DOC_THEM) {
      const v = qOld.get(k);
      if (v) p.set(k, v);
    }
    const qs = gia ? `?gia=${encodeURIComponent(gia)}` : "";
    window.location.replace(`/${mon}${qs}#${p.toString()}`);
  }, [hs, doc.cu, hash, gia, mon]);

  if (!hs) {
    return (
      <div className="alt-page alt-page-he-thong">
        <ThanhDau />
        <main className="alt-main alt-main-he-thong" id="noi-dung">
          <div className="loi-hs khung-kep">
            <h1>{KHUNG.khongMo}</h1>
            <p>{KHUNG.khongMoCau}</p>
            <div className="loi-lo">
              <Link className="go" href={`/${mon}`}>{mon === "bat-tu" ? "Về trang Bát Tự" : "Về trang Tử Vi"}</Link>
              <Link href="/ho-so">{KHUNG.hoSoNut}</Link>
            </div>
          </div>
        </main>
        <ChanTrang />
      </div>
    );
  }

  return (
    <div className="alt-page alt-page-he-thong">
      <main className="alt-main alt-main-he-thong" id="noi-dung">
        <p className="dang-tai khung-kep" role="status">Đang mở lá số…</p>
      </main>
    </div>
  );
}
