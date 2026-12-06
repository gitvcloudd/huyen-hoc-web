"use client";
/* Trang kết quả Bát tự (YEU_CAU_VIEC2.md mục 5–10).
   Khay trái: bàn tứ trụ kèm đường nối, công tắc tàng can, khối Ngũ hành, thước vận. Khung phải: luận hai chế độ Đọc bài / Xem căn cứ.
   Dữ liệu: POST /api/bat-tu (phieu.json, phieu_may.json từ bộ tính thật) và GET /api/bat-tu/bai (bài luận, phiếu luận; hợp đồng trong VIEC2_BAO_CAO.md).
   Thử trạng thái: ?gia=dang (đang luận, dữ liệu giả lập) hoặc ?gia=loi (lỗi). */
import { BAT_TU as C, DOC_SANG, KET_QUA as Q } from "@/chu/vi";
import GhiChuUngDung from "@/components/khung/GhiChuUngDung";
import { TEN_TRANG } from "@/chu/vi";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "next/navigation";
import HoiAI from "@/components/khung/HoiAI";
import ThanhKetQua, { type MTab } from "@/components/khung/ThanhKetQua";
import { DS, datHash, docHash, duongDanSua, soTrongKhoang, tieuDeHoSo, type HoSo } from "@/lib/ho-so";
const MON_TRANG = "bat-tu";
import { homNayChuoi } from "@/lib/nam-xem";
import { BO_TINH, DONG_PHIEN_BAN } from "@/lib/phien-ban";
import { chuanBiIn, docAnTen, ghiAnTen, giuIn, sinhIn, tenIn } from "@/lib/in";
import { CHUONG_TAB, type BaiLuan, type PhieuLuan } from "@/lib/bat-tu/doi";
import { TEN_TRU, TRU, quanHeNguyenCuc, type Phieu, type PhieuMay, type QuanHe, type Tru } from "@/lib/bat-tu/phieu";
import { dvHienTai, namDV } from "@/lib/bat-tu/van";
import BanTuTru, { ChuGiai, XuongBan, type Chon } from "./BanTuTru";
import KhoiNguHanh, { docNen } from "./KhoiNguHanh";
import ThuocVan, { type ChonVan } from "./ThuocVan";
import KhungLuan, { DangLuan, LoiLuan, type Che, type TienDo, type TrangThaiBai } from "./KhungLuan";
import { luanBatTuNen, taiGoiBatTu, type GoiBatTu } from "@/lib/luan/bat-tu";

const ICO = {
  mo: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2.5h4v4M13.5 2.5L9 7M6.5 13.5h-4v-4M2.5 13.5L7 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>,
  thu: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 6.5h-4v-4M9.5 6.5L14 2M2.5 9.5h4v4M6.5 9.5L2 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>,
  tai: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.5 7.5L8 11l3.5-3.5M3 13.5h10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>,
};
const laMobile = () => typeof window !== "undefined" && matchMedia("(max-width:760px)").matches;
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
type LaSoBT = { p: Phieu; may: PhieuMay; qh: QuanHe[] };
type Tang = "goc" | "dai" | "nien" | "nguyet";
/** Tên chương trên đường dẫn (B3), ví dụ #…&c=tai-chinh&t=can-cu. */
const SLUG: Record<string, string> = { tong: "tong-quan", c1: "tinh-cach", c2: "gia-dinh", c3: "su-nghiep", c4: "tai-chinh", c5: "tinh-cam", c6: "con-cai", c7: "suc-khoe", c8: "noi-o", c9: "nguyen-tac", van: "van-trinh" };

export default function TrangBatTu({ hs }: { hs: HoSo }) {
  const gia0 = useSearchParams().get("gia");
  const [gia, setGia] = useState(gia0);
  const [ls, setLs] = useState<LaSoBT | { loi: string } | null>(null);
  const [bai, setBai] = useState<TrangThaiBai>({ trang_thai: "tai" });
  const [lanTai, setLanTai] = useState(0);
  const [dangBatAi, setDangBatAi] = useState(false);
  const [loiBatAi, setLoiBatAi] = useState<string | null>(null);
  const [tienDoTam, setTienDoTam] = useState<TienDo | null>(null);
  const [goiBatTu, setGoiBatTu] = useState<GoiBatTu | null>(null);
  const [ttGoi, setTtGoi] = useState<"dang" | "xong" | "loi">("dang");
  const [lanTaiGoi, setLanTaiGoi] = useState(0);
  const [nguonDoc, setNguonDoc] = useState<"sau" | "nen">("sau");
  const [mtab, setMtab] = useState<MTab>("luan");
  const [ai, setAi] = useState(false);
  // Trạng thái đang đọc lấy từ phần # (B3): c = chương, t = can-cu, tg/dv/ln/lt = tầng thời gian.
  const [che, setChe] = useState<Che>(() => (docHash().get("t") === "can-cu" ? "cancu" : "doc"));
  const [chuong, setChuong] = useState(() => { const c = docHash().get("c"); return Object.entries(SLUG).find(([, v]) => v === c)?.[0] || "tong"; });
  const [chon, setChon] = useState<Chon | null>(null);
  const [ro, setRo] = useState<{ o: string[]; qh: string | null } | null>(null);
  const [ghim, setGhim] = useState<{ o: string[]; qh: string | null } | null>(null);
  const [hienTang, setHienTang] = useState(true);
  const [van, setVan] = useState<ChonVan>(() => { const q = docHash(); return { dv: soTrongKhoang(q.get("dv"), 0, 20), nam: soTrongKhoang(q.get("ln"), 1900, 2200), thang: soTrongKhoang(q.get("lt"), 1, 12) }; });
  const [tang, setTang] = useState<Tang>(() => { const t = docHash().get("tg"); return t === "dai" || t === "nien" || t === "nguyet" ? t : "goc"; });
  const [moRong, setMoRong] = useState(false);
  const [taiMo, setTaiMo] = useState(false);
  const [xuat, setXuat] = useState<null | "png" | "in">(null);
  const [anTen, setAnTen] = useState(docAnTen);
  const [hep, setHep] = useState(false);
  const [dangMo, setDangMo] = useState<number | null>(null);
  const rc = useRef<HTMLElement>(null), taiB = useRef<HTMLButtonElement>(null), moB = useRef<HTMLButtonElement>(null);

  useEffect(() => { DS.them(hs); }, [hs]);
  // Ghi chỗ đang đọc vào phần # (không tạo mục lịch sử mới) (B3).
  useEffect(() => {
    datHash({ c: chuong === "tong" ? null : SLUG[chuong], t: che === "cancu" ? "can-cu" : null, tg: tang === "goc" ? null : tang, dv: tang === "goc" ? null : van.dv, ln: tang === "nien" || tang === "nguyet" ? van.nam : null, lt: tang === "nguyet" ? van.thang : null });
  }, [chuong, che, tang, van]);
  useEffect(() => {
    document.title = `${tieuDeHoSo(hs)} · ${C.tieuDeTab}`;
    const mq = matchMedia("(max-width:760px)"); const f = () => setHep(mq.matches); f();
    mq.addEventListener("change", f); return () => mq.removeEventListener("change", f);
  }, [hs]);

  // Lá số từ bộ tính thật. Lưu trong phiên (sessionStorage) theo khóa băm của hồ sơ, năm xem và phiên bản bộ tính (B4):
  // mở lại trong cùng phiên thì không gọi lại. Chỉ chạy lại khi thông tin sinh hoặc năm xem đổi, không theo tên hay trạng thái đang đọc.
  const khoaSinh = `${hs.lich}|${hs.d}|${hs.gio || ""}|${hs.chi ?? ""}|${hs.gt}|${hs.nhuan ? 1 : 0}|${hs.mien || ""}|${hs.tz ?? ""}`;
  const nxDau = hs.nx;
  useEffect(() => {
    let huy = false;
    const [lich, d, gio, , gt, nh, mien, tz] = khoaSinh.split("|");
    const dung = (j: { phieu: string; phieu_may: string }) => { const p = JSON.parse(j.phieu) as Phieu; setLs({ p, may: JSON.parse(j.phieu_may), qh: quanHeNguyenCuc(p) }); };
    // Chưa có năm xem trên đường dẫn: dùng năm bộ tính đã chọn hôm nay cho hồ sơ này (nếu đã tính trong phiên).
    const homNay = homNayChuoi().slice(0, 10);
    const namDaChon = nxDau || Number(docPhienChu(khoaPhien(khoaSinh, 0, homNay))) || 0;
    const daLuu = namDaChon ? docPhien(khoaPhien(khoaSinh, namDaChon)) : null;
    if (daLuu) { dung(daLuu); return; }
    fetch("/api/bat-tu", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lich, d, gio: gio || null, gt, nhuan: nh === "1", ...(mien ? { mien } : {}), ...(tz ? { tz: +tz } : {}), ...(nxDau ? { nam_xem: nxDau } : { hom_nay: homNayChuoi() }) }) })
      .then((r) => r.json())
      .then((j) => {
        if (huy) return;
        if (j.loi || !j.phieu) { setLs({ loi: j.loi || C.khongTraKetQua }); return; }
        dung(j);
        if (j.nam_xem) { ghiPhien(khoaPhien(khoaSinh, j.nam_xem), { phieu: j.phieu, phieu_may: j.phieu_may }); if (!nxDau) ghiPhienChu(khoaPhien(khoaSinh, 0, homNay), String(j.nam_xem)); }
        if (!nxDau && j.nam_xem) datHash({ nx: j.nam_xem }); // năm xem lên đường dẫn để mở lại đúng như lúc xem (A1)
      })
      .catch(() => { if (!huy) setLs({ loi: C.khongGoi }); });
    return () => { huy = true; };
  }, [khoaSinh, nxDau]);
  // Bài luận; lúc đang luận (tiến trình máy nhà) thì hỏi lại mỗi 6 giây; ở chế độ Step-Tick ("buoc") do useEffect bên dưới điều phối.
  const khoaAi = useMemo(() => khoaPhien(khoaSinh, 0, "ai-r12-5"), [khoaSinh]);
  useEffect(() => {
    let huy = false, hen: ReturnType<typeof setTimeout> | undefined;
    const tai = () => fetch(`/api/bat-tu/bai?ma=${hs.ma}${gia ? `&gia=${gia}` : ""}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((j: TrangThaiBai) => {
        if (huy) return;
        if (!gia && j.trang_thai === "nen") {
          if (j.loi_ai) setLoiBatAi(j.loi_ai);
          const luu = docAiCucBo(hs.ma, khoaAi);
          if (luu?.trang_thai === "xong" && luu.phieu_luan && luu.bai) {
            setTienDoTam(null);
            setBai({ trang_thai: "xong", nguon: "ai", phieu_luan: luu.phieu_luan, bai: luu.bai });
            return;
          }
          const coTep = !!(luu?.tep_da_co && Object.keys(luu.tep_da_co).length > 0);
          if (luu?.trang_thai === "dang") {
            if (coTep) ghiAiCucBo(hs.ma, { ...luu, trang_thai: "tam_dung" });
            else xoaAiCucBo(hs.ma);
          }
          setTienDoTam(coTep && luu?.tien_do ? luu.tien_do : null);
        }
        setBai(j.trang_thai ? j : { trang_thai: "loi", loi: C.duLieuLa });
        if (j.trang_thai === "dang" && j.che_do !== "buoc") hen = setTimeout(tai, 6000);
      })
      .catch(() => { if (!huy) setBai({ trang_thai: "loi", loi: C.khongKetNoi }); });
    tai();
    return () => { huy = true; clearTimeout(hen); };
  }, [hs.ma, gia, lanTai, khoaAi]);

  // Điều phối Step-Tick Serverless (/api/bat-tu/buoc) từng bước (< 60s/bước) cho Vercel Hobby, lưu tiến độ ở trình duyệt.
  const dangChayBuoc = bai.trang_thai === "dang" && bai.che_do === "buoc";
  const [nhipBuoc, setNhipBuoc] = useState(0);
  useEffect(() => {
    if (!dangChayBuoc || !ls || "loi" in ls) return;
    let huy = false;
    const nx = ls.p.luu_nien[0]?.nam ?? hs.nx;
    const luuCu = docAiCucBo(hs.ma, khoaAi);
    const body = {
      ma: hs.ma,
      hs: {
        lich: hs.lich,
        d: hs.d,
        gio: hs.gio || null,
        gt: hs.gt,
        nhuan: !!hs.nhuan,
        ...(hs.mien ? { mien: hs.mien } : {}),
        ...(hs.tz !== undefined ? { tz: hs.tz } : {}),
        ...(nx ? { nam_xem: nx } : {}),
      },
      tep_da_co: luuCu?.tep_da_co || {},
    };
    fetch("/api/bat-tu/buoc", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
      .then((r) => r.json())
      .then((j: TrangThaiBai & { tep_da_co?: Record<string, string> }) => {
        if (huy) return;
        if (j?.trang_thai === "xong") {
          ghiAiCucBo(hs.ma, { khoa_sinh: khoaAi, trang_thai: "xong", phieu_luan: j.phieu_luan, bai: j.bai });
          setTienDoTam(null);
          setNguonDoc("sau");
          setBai(j);
          return;
        }
        if (j?.trang_thai === "dang") {
          ghiAiCucBo(hs.ma, {
            khoa_sinh: khoaAi,
            trang_thai: "dang",
            tien_do: j.tien_do,
            phieu_luan: j.phieu_luan,
            bai: j.bai,
            tep_da_co: j.tep_da_co || luuCu?.tep_da_co || {},
          });
          setBai({ trang_thai: "dang", che_do: "buoc", tien_do: j.tien_do, phieu_luan: j.phieu_luan, bai: j.bai });
          setNhipBuoc((n) => n + 1);
          return;
        }
        const coTep = !!(luuCu?.tep_da_co && Object.keys(luuCu.tep_da_co).length > 0);
        if (coTep && luuCu) {
          ghiAiCucBo(hs.ma, { ...luuCu, trang_thai: "tam_dung" });
          setTienDoTam(luuCu.tien_do || null);
        } else {
          xoaAiCucBo(hs.ma);
          setTienDoTam(null);
        }
        setLoiBatAi((j && "loi" in j && j.loi) || C.loiKichHoatAi);
        setNguonDoc("nen");
        setBai({ trang_thai: "nen", co_ai: true });
      })
      .catch(() => {
        if (huy) return;
        const coTep = !!(luuCu?.tep_da_co && Object.keys(luuCu.tep_da_co).length > 0);
        if (coTep && luuCu) {
          ghiAiCucBo(hs.ma, { ...luuCu, trang_thai: "tam_dung" });
          setTienDoTam(luuCu.tien_do || null);
        } else {
          xoaAiCucBo(hs.ma);
          setTienDoTam(null);
        }
        setLoiBatAi(C.khongKetNoi);
        setNguonDoc("nen");
        setBai({ trang_thai: "nen", co_ai: true });
      });
    return () => { huy = true; };
  }, [dangChayBuoc, nhipBuoc, ls, hs, khoaAi]);

  // Nạp gói luận nền Bát Tự (trình duyệt) một lần, hỗ trợ thử lại nếu mất mạng.
  useEffect(() => {
    let huy = false;
    taiGoiBatTu()
      .then((g) => {
        if (huy) return;
        setGoiBatTu(g);
        setTtGoi("xong");
      })
      .catch(() => {
        if (!huy) setTtGoi("loi");
      });
    return () => { huy = true; };
  }, [lanTaiGoi]);

  const thuLaiGoi = useCallback(() => {
    setTtGoi("dang");
    setLanTaiGoi((n) => n + 1);
  }, []);

  const la = ls && "p" in ls ? ls : null;
  /** năm xem (năm lưu niên đầu tiên bộ tính trả về) */
  const namXem = la?.p.luu_nien[0]?.nam ?? hs.nx ?? null;
  const kqNen = useMemo(() => {
    if (!la || !goiBatTu) return null;
    return luanBatTuNen(la.p, la.may, goiBatTu, { ma: hs.ma, namXem: namXem ?? undefined });
  }, [la, goiBatTu, hs.ma, namXem]);

  const coBaiSau = bai.trang_thai === "xong";
  const dangLuanThat = bai.trang_thai === "dang" && !gia && !!kqNen;
  const dangXemNen = (bai.trang_thai === "nen") || ((coBaiSau || dangLuanThat) && nguonDoc === "nen");
  const pl: PhieuLuan | null = dangXemNen
    ? (kqNen?.phieu_luan || null)
    : (bai.trang_thai === "xong" || bai.trang_thai === "dang" ? bai.phieu_luan || null : null);
  const baiL: BaiLuan | null = dangXemNen
    ? (kqNen?.bai || null)
    : (bai.trang_thai === "xong" ? bai.bai : bai.trang_thai === "dang" ? bai.bai || null : null);
  const nguonHien = dangXemNen ? "nen" : (bai.trang_thai === "xong" ? bai.nguon : undefined);
  const nen = useMemo(() => docNen(pl?.nen), [pl]);

  const nguCanhAi = useMemo(() => {
    if (!la) return "";
    const p = la.p;
    const rows = [
      `Giới tính: ${hs.gt === "nu" ? "Nữ" : "Nam"} | Năm xem: ${namXem ?? p.luu_nien[0]?.nam ?? ""}`,
      `Nhật chủ: ${p.nhat_chu.can} (${p.nhat_chu.am_duong} ${p.nhat_chu.hanh}) | Nguyệt lệnh: ${p.nguyet_lenh.chi} (${p.nguyet_lenh.mua})`,
      `Tứ trụ: ${p.tu_tru.map((t) => `${t.tru} ${t.can_chi} (${t.thap_than_can})`).join(" · ")}`,
      `Ngũ hành điểm: ${Object.entries(la.may.luc_ngu_hanh || {}).map(([k, v]) => `${k} ${v}`).join(", ")}`,
      `Thân/Cách máy: ${la.may.cach_may?.than || ""} · ${la.may.cach_may?.cach || ""}`,
      `Đại vận: ${p.dai_van.map((d) => `${d.can_chi} (${d.tuoi.replace("-", "–")})`).join(", ")}`,
      `Lưu niên: ${p.luu_nien.map((y) => `${y.nam} ${y.can_chi}`).join(", ")}`,
    ];
    if (pl?.nen) rows.push(`Nền: cách ${pl.nen["cách"] || ""}, dụng ${pl.nen["dụng"] || ""}, hỉ ${pl.nen["hỉ"] || ""}, kỵ ${pl.nen["kỵ"] || ""}`);
    if (pl?.dinhGiong) rows.push(`Định giọng: ${pl.dinhGiong}`);
    if (pl?.coChe.length) rows.push("Cơ chế:\n" + pl.coChe.slice(0, 6).map((c) => `- ${c.ma}: ${c.doiThuong}`).join("\n"));
    const tom = baiL?.mo.find((m) => /Tóm tắt/i.test(m.ten));
    if (tom) {
      const txt = tom.khoi.filter((k): k is Extract<typeof k, { kieu: "doan" }> => k.kieu === "doan").map((k) => k.text).join(" ");
      if (txt) rows.push(`Tóm tắt: ${txt.slice(0, 1200)}`);
    }
    return rows.join("\n");
  }, [la, hs.gt, namXem, pl, baiL]);

  const chayAiSau = useCallback(() => {
    if (dangBatAi || !la) return;
    setDangBatAi(true);
    setLoiBatAi(null);
    const body: Record<string, unknown> = {
      ma: hs.ma,
      lich: hs.lich,
      d: hs.d,
      gio: hs.gio || null,
      gt: hs.gt,
      nhuan: !!hs.nhuan,
      ...(hs.mien ? { mien: hs.mien } : {}),
      ...(hs.tz !== undefined ? { tz: hs.tz } : {}),
      ...(namXem ? { nam_xem: namXem } : {}),
    };
    fetch("/api/bat-tu/bai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
      .then((r) => r.json())
      .then((j: TrangThaiBai) => {
        if (j?.trang_thai === "dang") {
          setNguonDoc("sau");
          if (j.che_do === "buoc") {
            const luuCu = docAiCucBo(hs.ma, khoaAi);
            const coTep = !!(luuCu?.tep_da_co && Object.keys(luuCu.tep_da_co).length > 0);
            const td = coTep && luuCu?.tien_do ? luuCu.tien_do : j.tien_do;
            ghiAiCucBo(hs.ma, {
              khoa_sinh: khoaAi,
              trang_thai: "dang",
              tien_do: td,
              phieu_luan: luuCu?.phieu_luan,
              bai: luuCu?.bai,
              tep_da_co: luuCu?.tep_da_co || {},
            });
            setBai({ ...j, tien_do: td });
            setNhipBuoc((n) => n + 1);
          } else {
            setBai(j);
            setLanTai((n) => n + 1);
          }
        } else if (j?.trang_thai === "xong") {
          setTienDoTam(null);
          setNguonDoc("sau");
          setBai(j);
        } else {
          setLoiBatAi((j && "loi" in j && j.loi) || C.loiKichHoatAi);
        }
      })
      .catch(() => setLoiBatAi(C.loiKichHoatAi))
      .finally(() => setDangBatAi(false));
  }, [dangBatAi, la, hs, namXem, khoaAi]);

  const dungAiSau = useCallback(() => {
    const luuCu = docAiCucBo(hs.ma, khoaAi);
    const coTep = !!(luuCu?.tep_da_co && Object.keys(luuCu.tep_da_co).length > 0);
    if (coTep && luuCu) {
      ghiAiCucBo(hs.ma, { ...luuCu, trang_thai: "tam_dung" });
      setTienDoTam(luuCu.tien_do || (bai.trang_thai === "dang" ? bai.tien_do : null));
    } else {
      xoaAiCucBo(hs.ma);
      setTienDoTam(null);
    }
    setNguonDoc("nen");
    setBai({ trang_thai: "nen", co_ai: true });
  }, [hs.ma, khoaAi, bai]);

  const datMTab = useCallback((t: MTab) => { setMtab(t); setAi(t === "ai"); window.scrollTo(0, 0); }, []);
  const veLuan = useCallback(() => {
    if (laMobile()) { datMTab("luan"); requestAnimationFrame(() => requestAnimationFrame(() => (document.querySelector(".bt-chon") as HTMLElement | null)?.focus({ preventScroll: true }))); }
    else if (matchMedia("(max-width:1100px)").matches) document.getElementById("rc")?.scrollIntoView({ behavior: reduce() ? "auto" : "smooth" });
  }, [datMTab]);
  const onChon = useCallback((c: Chon | null) => { setChon(c); setGhim(null); setRo(null); if (c) { setAi(false); veLuan(); } }, [veLuan]);
  const onSang = useCallback((o: string[] | null, qh: string | null, g: boolean) => {
    if (che !== "cancu") return;
    if (g) { setGhim(o && o.length || qh ? { o: o || [], qh } : null); setRo(null); if (laMobile()) { setMtab("laso"); requestAnimationFrame(() => { const el = document.getElementById("ban"); el?.scrollIntoView({ block: "start" }); el?.querySelector<HTMLElement>(".sang")?.focus({ preventScroll: true }); }); } return; }
    setRo(o && (o.length || qh) ? { o, qh } : null);
  }, [che]);
  const moVan = useCallback((v: ChonVan, t: Tang, id: string) => { setVan(v); setTang(t); setChuong("van"); setAi(false); veLuan(); cuonToi(id); }, [veLuan]);
  const onChuong = useCallback((k: string) => { setChuong(k); setAi(false); cuonToi("rc"); }, []);

  // Esc gỡ từng lớp: menu tải, chữ đang sáng (đã ghim), ⤢ mở rộng, chữ hoặc đường đang chọn.
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || (e.target as Element).closest("input,textarea,select,.thm-m")) return;
      if (taiMo) { e.preventDefault(); setTaiMo(false); taiB.current?.focus(); return; }
      if (ghim) { e.preventDefault(); setGhim(null); return; }
      if (moRong) { e.preventDefault(); setMoRong(false); requestAnimationFrame(() => moB.current?.focus()); return; }
      if (chon) { e.preventDefault(); setChon(null); }
    };
    document.addEventListener("keydown", f); return () => document.removeEventListener("keydown", f);
  }, [taiMo, ghim, moRong, chon]);
  useEffect(() => {
    if (!taiMo) return;
    (document.querySelector(".tai-m [data-tai]") as HTMLElement | null)?.focus();
    const f = (e: MouseEvent) => { if (!(e.target as Element).closest(".tai")) setTaiMo(false); };
    document.addEventListener("click", f); return () => document.removeEventListener("click", f);
  }, [taiMo]);
  const datChe = (c: Che) => { setChe(c); if (c === "doc") { setGhim(null); setRo(null); } };

  /* tầng thời gian trên thanh đầu */
  const dvNow = la && namXem ? dvHienTai(la.p, namXem) : -1;
  const chonTang = (t: Tang) => {
    if (!la) return;
    if (t === "goc") { setTang("goc"); setVan({ dv: null, nam: null, thang: null }); return; }
    const dv = van.dv ?? dvNow, nam = van.nam ?? namXem ?? la.p.luu_nien[0].nam;
    if (t === "dai") moVan({ dv, nam: null, thang: null }, "dai", `dv-${dv}`);
    if (t === "nien") moVan({ dv, nam, thang: null }, "nien", `nam-${nam}`);
    if (t === "nguyet") {
      const ln = la.p.luu_nien.find((x) => x.nam === nam) || la.p.luu_nien[0];
      const th = ln ? thangHomNay(ln.luu_nguyet) : 1;
      moVan({ dv, nam: ln?.nam ?? nam, thang: th }, "nguyet", `nam-${ln?.nam ?? nam}`);
    }
  };
  const dvTen = la && (van.dv ?? dvNow) >= 0 ? la.p.dai_van[van.dv ?? dvNow] : null;
  const T: [Tang, string][] = [["goc", Q.banMenh], ["dai", dvTen ? C.daiVanTen(dvTen.can_chi) : C.daiVan], ["nien", C.luuNien(van.nam ?? namXem ?? "")], ["nguyet", C.luuNguyet(tang === "nguyet" && van.thang && la ? la.p.luu_nien.find((x) => x.nam === van.nam)?.luu_nguyet.find((m) => m.thang === van.thang)?.tiet : undefined)]];
  const tangUI = (cls: string, id: string) => (
    <div className={cls} id={id} role="group" aria-label={Q.tangThoiGian}>
      {T.map(([k, t]) => <button key={k} type="button" aria-pressed={tang === k} disabled={!la} onClick={() => chonTang(k)}>{t}</button>)}
    </div>
  );

  const sangHien = ro || ghim;
  // Đọc tên các chữ đang sáng khi bấm chip căn cứ (ghim), cho trình đọc màn hình.
  const docSang = !la || !ghim ? "" : DOC_SANG.sang(ghim.o.map((id) => {
    const [tr, vi, k] = id.split("-") as [Tru, string, string?]; const x = la.p.tu_tru[TRU.indexOf(tr)];
    return vi === "tang" ? DOC_SANG.tang(x.tang_can[+(k || 0)]?.can || "", TEN_TRU[tr]) : DOC_SANG.chu(vi === "can" ? x.can : x.chi, TEN_TRU[tr]);
  }));
  const tenFile = `bat-tu-${hs.d.split("-").reverse().join("-")}`;
  const coTab = (bai.trang_thai === "xong" || dangXemNen) && !!baiL;
  const choIn = !la || bai.trang_thai === "tai" || (dangXemNen && !baiL && ttGoi === "dang");
  const tabPhim = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const it = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("[data-chuong]")], k = it.indexOf(document.activeElement as HTMLButtonElement);
    if (k < 0 || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    e.preventDefault(); const n = it[(k + (e.key === "ArrowRight" ? 1 : it.length - 1)) % it.length]; n.focus(); onChuong(n.dataset.chuong!);
  };
  const nc = la ? { p: la.p, may: la.may, qh: la.qh, pl, che, ma: hs.ma, hep, onSang, onChuong, onChon } : null;

  return (
    <>
      <ThanhKetQua hs={hs} mon="bat-tu" mtab={mtab} onMTab={datMTab} tang={tangUI("tl", "tl")} />
      <div className={`sp bt${moRong ? " is-mo" : ""}`} data-mtab={mtab}>
        <aside className="lcol bt-khay" id="lcol" aria-label={C.laSoBatTu}>
          <h1 className="sr">{C.laSoBatTu} {hs.d.split("-").reverse().map(Number).join("/")}</h1>
          {tangUI("tl tl2", "tl2")}
          <div className="mact"><button type="button" id="taiM" disabled={!la} onClick={() => setXuat("png")}>{ICO.tai}Tải lá số</button></div>
          <GhiChuUngDung />
          {!ls ? <XuongBan /> : "loi" in ls ? (
            <div className="bt-loi" role="alert"><h2>{C.khongLap}</h2><p>{ls.loi}</p><a className="bt-thu" href={duongDanSua(hs, MON_TRANG)}>{Q.suaNgay}</a></div>
          ) : (
            <>
              <BanTuTru id="ban" p={ls.p} qh={ls.qh} hienTang={hienTang} chon={chon} sang={sangHien?.o || null} sangQh={sangHien?.qh || null} onChon={onChon} />
              <ChuGiai />
              <p className="sr" role="status" aria-live="polite">{docSang}</p>
              <label className="bt-sw"><input type="checkbox" checked={hienTang} onChange={(e) => setHienTang(e.target.checked)} /><span>{C.hienTang}</span></label>
              <KhoiNguHanh may={ls.may} nhatChu={ls.p.nhat_chu.can} nen={nen} thanBai={pl?.nc?.["thân"]} />
              <ThuocVan p={ls.p} pl={pl} chon={van}
                onDV={(i) => moVan({ dv: i, nam: null, thang: null }, "dai", `dv-${i}`)}
                onNam={(y) => moVan({ dv: dvCuaNam(ls.p, y), nam: y, thang: null }, "nien", `nam-${y}`)}
                onThang={(y, t) => moVan({ dv: dvCuaNam(ls.p, y), nam: y, thang: t }, "nguyet", `cs-${y}-${t}`)} />
              {ls.p.canh_bao.length ? <p className="bt-cb">{ls.p.canh_bao.join(" ")}</p> : null}
              <div className="acts"><a href={duongDanSua(hs, MON_TRANG)}>{Q.suaNgay}</a><a href="/lap-la-so">{Q.lapMoi}</a></div>
            </>
          )}
        </aside>
        <main className="rcol bt-luan" id="rc" ref={rc}>
          <div className="rhead">
            <div className="big" role="group" aria-label={Q.khungPhai}>
              <button type="button" aria-pressed={!ai} onClick={() => setAi(false)}>{Q.phanTich}</button>
              <button type="button" aria-pressed={ai} onClick={() => { setAi(true); if (!laMobile() && matchMedia("(max-width:1100px)").matches) requestAnimationFrame(() => rc.current?.scrollIntoView({ behavior: reduce() ? "auto" : "smooth" })); }}>{Q.hoiAI}</button>
            </div>
            {!ai && (coBaiSau || dangLuanThat) ? (
              <div className="bt-nguon" role="group" aria-label={C.nguonLuan}>
                <button type="button" data-nguon="sau" aria-pressed={nguonDoc === "sau"} onClick={() => setNguonDoc("sau")}>{coBaiSau ? C.baiSau : C.tienDoAi}</button>
                <button type="button" data-nguon="nen" aria-pressed={nguonDoc === "nen"} onClick={() => setNguonDoc("nen")}>{C.baiNen}</button>
              </div>
            ) : null}
            {!ai ? (
              <div className="bt-che" role="group" aria-label={C.cachDoc}>
                <button type="button" data-che="doc" aria-pressed={che === "doc"} onClick={() => datChe("doc")}>{C.docBai}</button>
                <button type="button" data-che="cancu" aria-pressed={che === "cancu"} onClick={() => datChe("cancu")}>{C.xemCanCu}</button>
              </div>
            ) : null}
            <div className="ic">
              <button ref={moB} type="button" id="moB" aria-pressed={moRong} title={moRong ? Q.thuVeEsc : Q.moRong} aria-label={moRong ? Q.thuVe : Q.moRong} onClick={() => setMoRong(!moRong)}>{moRong ? ICO.thu : ICO.mo}</button>
              <div className="tai">
                <button ref={taiB} type="button" id="taiB" aria-haspopup="menu" aria-expanded={taiMo} title={Q.taiVe} aria-label={Q.taiVe} onClick={(e) => { e.stopPropagation(); setTaiMo(!taiMo); }}>{ICO.tai}</button>
                <div className="tai-m" role="menu" aria-label={Q.taiVe} hidden={!taiMo} onKeyDown={(e) => {
                  const it = [...e.currentTarget.querySelectorAll<HTMLElement>("[data-tai]")], k = it.indexOf(document.activeElement as HTMLElement);
                  if (e.key === "ArrowDown") { e.preventDefault(); it[(k + 1) % it.length].focus(); } if (e.key === "ArrowUp") { e.preventDefault(); it[(k + it.length - 1) % it.length].focus(); }
                }}>
                  <button type="button" role="menuitem" data-tai="png" disabled={!la} onClick={() => { setTaiMo(false); setXuat("png"); }}>{C.anhKhay}</button>
                  <button type="button" role="menuitem" data-tai="in" disabled={choIn} onClick={() => { setTaiMo(false); setXuat("in"); }}>{baiL ? Q.inBai : Q.inLaSo}</button>
                  {tenIn(hs, false) ? <button type="button" role="menuitemcheckbox" aria-checked={anTen} data-tai="an" className="tai-an" onClick={() => { ghiAnTen(!anTen); setAnTen(!anTen); }}><span aria-hidden="true">{anTen ? "✓" : ""}</span>{Q.anTen}</button> : null}
                <GhiChuUngDung /></div>
              </div>
            </div>
          </div>
          {ai ? <HoiAI khoa={`${hs.ma}:bat-tu`} goiY={C.goiY(namXem ?? "nay")} mon="bat-tu" nguCanh={nguCanhAi} /> : (
            <>
              {coTab ? (
                <div className="tabs" role="tablist" aria-label={C.chuong} onKeyDown={tabPhim}>
                  {CHUONG_TAB.map(([k, t]) => <button key={k} type="button" role="tab" id={`tab-${k}`} aria-controls="bt-panel" data-chuong={k} aria-selected={chuong === k} tabIndex={chuong === k ? 0 : -1} onClick={() => onChuong(k)}>{t}</button>)}
                </div>
              ) : null}
              {!nc ? <p className="dang-tai">{C.dangLap}</p>
                : bai.trang_thai === "tai" ? <p className="dang-tai">{C.dangTaiBai}</p>
                : bai.trang_thai === "loi" ? <LoiLuan loi={bai.loi} onThuLai={() => { setGia(null); setBai({ trang_thai: "tai" }); setLanTai((n) => n + 1); }} />
                : bai.trang_thai === "nen" && !baiL ? (
                  ttGoi === "loi"
                    ? <LoiLuan loi={C.khongTaiGoi} onThuLai={thuLaiGoi} />
                    : <p className="dang-tai">{C.dangTaiBai}</p>
                )
                : !dangXemNen && bai.trang_thai === "dang" ? (
                  dangMo != null && baiL ? (
                    <>
                      <button type="button" className="bt-lui" onClick={() => setDangMo(null)}>{C.tienDo}</button>
                      <KhungLuan {...nc} chuong={CHUONG_TAB.find((x) => x[2] === dangMo)?.[0] || "tong"} bai={baiL} van={van} chon={chon} nguon={nguonHien} onBoChon={() => setChon(null)} />
                    </>
                  ) : <DangLuan td={bai.tien_do} mo={dangMo} onMo={setDangMo} onDocNen={dangLuanThat ? () => setNguonDoc("nen") : undefined} onDung={dangLuanThat ? dungAiSau : undefined} />
                )
                : baiL ? (
                  <div role="tabpanel" id="bt-panel" aria-labelledby={`tab-${chuong}`}>
                    <KhungLuan
                      {...nc}
                      chuong={chuong}
                      bai={baiL}
                      van={van}
                      chon={chon}
                      nguon={nguonHien}
                      onChayAi={dangLuanThat ? () => setNguonDoc("sau") : (!coBaiSau && bai.trang_thai === "nen" && bai.co_ai ? chayAiSau : undefined)}
                      nhanNutAi={dangLuanThat && bai.trang_thai === "dang" ? C.dangChayAiNen(bai.tien_do.xong, bai.tien_do.tong) : (tienDoTam ? C.tiepTucAi(tienDoTam.xong, tienDoTam.tong) : undefined)}
                      dangBatAi={dangBatAi}
                      loiBatAi={loiBatAi}
                      onBoChon={() => setChon(null)}
                    />
                  </div>
                )
                : ttGoi === "loi" ? <LoiLuan loi={C.khongTaiGoi} onThuLai={thuLaiGoi} />
                : <p className="dang-tai">{C.dangTaiBai}</p>}
            </>
          )}
        </main>
      </div>
      {xuat && la ? <Xuat kieu={xuat} la={la} bai={baiL} nen={nen} pl={pl} hs={hs} anTen={anTen} tenFile={tenFile} nguon={nguonHien} onXong={() => setXuat(null)} /> : null}
    </>
  );
}

/** Cuộn tới một phần của khung luận sau khi React vẽ xong ("rc": đầu khung luận, chỉ khi đã cuộn quá). */
function cuonToi(id: string) {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const el = document.getElementById(id); if (!el) return;
    if (id === "rc") { if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" }); }
    else el.scrollIntoView({ block: "center", behavior: reduce() ? "auto" : "smooth" });
  }));
}
/** Tháng theo tiết đang chứa hôm nay (không có thì tháng đầu). */
function thangHomNay(ds: { thang: number; tu: string; den: string }[]) {
  const bay = Date.now(), d = (s: string) => { const [dd, mm, yy] = s.slice(0, 10).split("/").map(Number); return Date.UTC(yy, mm - 1, dd); };
  return (ds.find((m) => d(m.tu) <= bay && bay < d(m.den)) || ds[0])?.thang ?? 1;
}
/* ---------- lưu kết quả bộ tính trong phiên (B4) ---------- */
/** Khóa băm (FNV-1a) để sessionStorage không giữ ngày sinh dạng chữ trong tên khóa. */
function khoaPhien(sinh: string, nam: number, them = "") {
  let h = 0x811c9dc5; const s = `${sinh}|${nam}|${BO_TINH}|${them}`;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return `hh-bt:${(h >>> 0).toString(16)}`;
}
function docPhien(k: string): { phieu: string; phieu_may: string } | null {
  try { const v = sessionStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; }
}
const docPhienChu = (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } };
const ghiPhienChu = (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch { /* bỏ qua */ } };
function ghiPhien(k: string, v: { phieu: string; phieu_may: string }) {
  try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* đầy hoặc bị chặn: lần sau tính lại */ }
}
type LuuAiBT = {
  khoa_sinh: string;
  trang_thai: "dang" | "tam_dung" | "xong";
  tien_do?: TienDo;
  phieu_luan?: PhieuLuan;
  bai?: BaiLuan;
  tep_da_co?: Record<string, string>;
};
function docAiCucBo(ma: string, khoaSinhBam: string): LuuAiBT | null {
  try {
    const v = localStorage.getItem(`hh-ai-bt:${ma}`);
    if (!v) return null;
    const j = JSON.parse(v) as LuuAiBT;
    return j?.khoa_sinh === khoaSinhBam ? j : null;
  } catch { return null; }
}
function ghiAiCucBo(ma: string, v: LuuAiBT) {
  try { localStorage.setItem(`hh-ai-bt:${ma}`, JSON.stringify(v)); } catch { /* đầy bộ nhớ: bỏ qua */ }
}
function xoaAiCucBo(ma: string) {
  try { localStorage.removeItem(`hh-ai-bt:${ma}`); } catch { /* bỏ qua */ }
}
const dvCuaNam = (p: Phieu, y: number) => { const i = p.dai_van.findIndex((d) => { const [a, b] = namDV(d); return a <= y && y < b; }); return i >= 0 ? i : null; };

/** Ảnh khay (bàn tứ trụ và ngũ hành, bề ngang 720, ảnh gấp đôi) hoặc trang in bài luận (Đọc bài, mọi chương). */
function Xuat({ kieu, la, bai, nen, pl, hs, anTen, tenFile, nguon, onXong }: { kieu: "png" | "in"; la: LaSoBT; bai: BaiLuan | null; nen: ReturnType<typeof docNen>; pl: PhieuLuan | null; hs: HoSo; anTen: boolean; tenFile: string; nguon?: string; onXong: () => void }) {
  const goc = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let huy = false;
    (async () => {
      await document.fonts.ready;
      await new Promise((r) => setTimeout(r, 180));
      if (huy || !goc.current) return;
      if (kieu === "png") {
        try {
          const { toPng } = await import("html-to-image");
          const el = goc.current.querySelector(".bt-xk") as HTMLElement;
          const url = await toPng(el, { pixelRatio: 2, backgroundColor: getComputedStyle(document.body).backgroundColor });
          (window as unknown as { __hhPNG?: number }).__hhPNG = url.length;
          const a = document.createElement("a"); a.href = url; a.download = tenFile + ".png"; document.body.appendChild(a); a.click(); a.remove();
        } finally { onXong(); }
      } else {
        const don = chuanBiIn({ mon: "Bát Tự", sinh: sinhIn(hs, hs.gio ?? undefined), namXem: la.p.luu_nien[0]?.nam ?? "", phienBan: DONG_PHIEN_BAN });
        if (giuIn()) return; // bộ kiểm xuất PDF: giữ trang in, không mở hộp thoại
        let daDon = false;
        const xong = () => { if (daDon) return; daDon = true; removeEventListener("afterprint", xong); don(); onXong(); };
        addEventListener("afterprint", xong);
        window.print();
        setTimeout(xong, 800); // trình duyệt không báo afterprint thì vẫn dọn trang in
      }
    })();
    return () => { huy = true; };
  }, [kieu, onXong, tenFile, hs, la]);
  const [y, mo, d] = hs.d.split("-");
  const dau = <div className="in-h"><b>{C.laSoBatTu}<small>{TEN_TRANG}</small></b><span>{tenIn(hs, anTen) ? tenIn(hs, anTen) + ", " : ""}{+d}/{+mo}/{y}{hs.gio ? `, ${hs.gio}` : ""}, {hs.gt === "nu" ? "nữ" : "nam"} · {la.p.tu_tru.map((t) => t.can_chi).join(" · ")} · {C.namXem(la.p.luu_nien[0]?.nam ?? "")}</span></div>;
  const khay = (
    <div className="bt-xk bt-khay">
      {dau}
      <BanTuTru p={la.p} qh={la.qh} hienTang chon={null} sang={null} sangQh={null} />
      <ChuGiai />
      <KhoiNguHanh may={la.may} nhatChu={la.p.nhat_chu.can} nen={nen} thanBai={pl?.nc?.["thân"]} />
      <p className="pb">{DONG_PHIEN_BAN}</p>
    </div>
  );
  if (kieu === "png") return createPortal(<div className="xuat" aria-hidden="true" ref={goc}><div style={{ width: 720 }}>{khay}</div></div>, document.body);
  const nc = { p: la.p, may: la.may, qh: la.qh, pl, che: "doc" as Che, ma: hs.ma, hep: false, onSang: () => {}, onChuong: () => {}, onChon: () => {} };
  return createPortal(
    <div id="in" ref={goc}>
      <div className="in-ls">{khay}</div>
      {bai ? <div className="in-luan bt-luan">{CHUONG_TAB.map(([k]) => <div key={k} className="bt-in-ch"><KhungLuan {...nc} chuong={k} bai={bai} van={{ dv: null, nam: null, thang: null }} chon={null} nguon={nguon} onBoChon={() => {}} /></div>)}</div> : null}
    </div>, document.body);
}
