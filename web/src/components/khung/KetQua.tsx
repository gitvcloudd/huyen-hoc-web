"use client";
/* Trang kết quả của một hồ sơ: đọc mã trên đường dẫn và thông tin sinh ở phần # (YEU_CAU_HAU_TRUONG.md A2), rồi dựng trang của môn.
   Đường dẫn cũ dạng ?… vẫn mở được: đọc xong thì đổi sang # bằng history.replaceState (bỏ tên, nơi sinh khỏi đường dẫn).
   Tên lấy từ "Lá số đã lập" trong trình duyệt này nếu có. Chỉ dựng trong trình duyệt. */
import Link from "next/link";
import { useParams } from "next/navigation";
import { use, useEffect, useMemo, useSyncExternalStore } from "react";
import { browser } from "react-dom";
import TrangTuVi from "@/components/tuvi/TrangTuVi";
import TrangBatTu from "@/components/bat-tu/TrangBatTu";
import { DS, docDuongDan, thamSo, type HoSo, type Mon } from "@/lib/ho-so";

const nghe = (f: () => void) => { addEventListener("hashchange", f); addEventListener("popstate", f); return () => { removeEventListener("hashchange", f); removeEventListener("popstate", f); }; };
const viTri = () => `${location.search}\u0000${location.hash}`;

export default function KetQua({ mon }: { mon: Mon }) {
  use(browser("Lá số dựng theo kích thước thật của màn hình và đọc danh sách hồ sơ trong trình duyệt."));
  const { ma } = useParams<{ ma: string }>();
  const vt = useSyncExternalStore(nghe, viTri, () => "\u0000");
  const [search, hash] = vt.split("\u0000");
  const doc = useMemo(() => docDuongDan(ma, search, hash), [ma, search, hash]);
  // Hồ sơ chỉ đổi khi thông tin sinh hoặc năm xem đổi; trạng thái đang đọc ở phần # (chương, cung, tầng…) không làm tính lại lá số.
  const khoaHs = doc.hs ? `${doc.cu ? 1 : 0}|${thamSo(doc.hs, { ten: true })}` : "";
  const hs = useMemo<HoSo | null>(() => {
    const d = docDuongDan(ma, search, hash).hs;
    const luu = DS.lay().find((x) => x.ma === ma);
    if (!d) return luu || null;
    return { ...d, ten: d.ten || luu?.ten, noi: d.noi || luu?.noi };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chỉ theo khoaHs (xem trên)
  }, [khoaHs, ma]);
  // Đường dẫn cũ: giữ hồ sơ (kể cả tên) trong danh sách, rồi đổi đường dẫn sang dạng # không có tên.
  useEffect(() => {
    if (!doc.cu || !doc.hs) return;
    DS.them(doc.hs);
    const gia = new URLSearchParams(search).get("gia"); // tham số giả lập trạng thái (không phải dữ liệu người) giữ lại
    history.replaceState(history.state, "", `${location.pathname}${gia ? `?gia=${gia}` : ""}#${thamSo(doc.hs)}`);
    dispatchEvent(new Event("hashchange"));
  }, [doc, search]);
  // Chỉ để kiểm trang lỗi (kiem_hau_truong.mjs, A4): ?gia=nem làm trang kết quả ném lỗi.
  if (new URLSearchParams(search).get("gia") === "nem") throw new Error("lỗi giả để kiểm trang lỗi");
  if (!hs) return (
    <main className="loi-hs"><h1>Không mở được lá số</h1><p>Đường dẫn thiếu ngày giờ sinh hoặc mã hồ sơ không đúng. Lập lại lá số hoặc chọn trong danh sách đã lập.</p><Link href="/lap-la-so">Lập lá số</Link></main>
  );
  // Khóa dựng lại: chỉ thông tin sinh (không gồm trạng thái đang đọc ở phần #).
  const khoa = `${hs.ma}|${thamSo({ ...hs, nx: undefined })}`;
  return mon === "tu-vi" ? <TrangTuVi key={khoa} hs={hs} /> : <TrangBatTu key={khoa} hs={hs} />;
}
