"use client";
/* Trang kết quả Bát Tự Vòng 2: Bố cục cuộn dọc rộng 1240px kiểu thư tịch (thoát hoàn toàn PA4 / Ouranic):
   - Tầng 1: 4 Trụ lớn dàn ngang + đường nối Hợp/Xung (BanTuTru).
   - Tầng 2: Ấn tròn Nhật Chủ (vòng nét đứt xoay 60s + quầng thở 5s) + tóm tắt Cách cục / Dụng Hỷ Kỵ.
   - Tầng 3: Khối Ngũ hành (vòng tương sinh chạy vòng + 5 thanh lực + thanh vượng/nhược).
   - Tầng 4: Trục Đại vận thoi 45° + 10 Lưu niên + Lưu nguyệt.
   - Tầng 5: Khung luận 6+5 chương (Đọc bài / Xem căn cứ + chip sáng chữ trên bàn) + ngăn Hỏi AI cuối khối. */
import { BAT_TU as C, DOC_SANG, KET_QUA as Q, KHUNG, TEN_TRANG } from "@/chu/vi";
import Link from "next/link";
import ChiaSe from "@/components/khung/ChiaSe";
import GhiChuUngDung from "@/components/khung/GhiChuUngDung";
import ThanhCongCuNoi from "@/components/khung/ThanhCongCuNoi";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "next/navigation";
import HoiAI from "@/components/khung/HoiAI";
import { DS, datHash, docHash, duongDan, duongDanSua, ngayHien, soTrongKhoang, tieuDeHoSo, type HoSo } from "@/lib/ho-so";
import { homNayChuoi } from "@/lib/nam-xem";
import { BO_TINH, DONG_PHIEN_BAN } from "@/lib/phien-ban";
import { useScrollSpy } from "@/lib/use-scroll-spy";
import { chuanBiIn, docAnTen, ghiAnTen, giuIn, inAnToan, sinhIn, tenIn } from "@/lib/in";
import { CHUONG_TAB, type BaiLuan, type PhieuLuan } from "@/lib/bat-tu/doi";
import { MA_HANH, TEN_TRU, TRU, amDuong, hanChu, hanhCua, quanHeNguyenCuc, type Phieu, type PhieuMay, type QuanHe, type Tru } from "@/lib/bat-tu/phieu";
import { MO_TA_NHAT_CHU } from "@/lib/bat-tu/tu-dien";
import { dvHienTai, namDV } from "@/lib/bat-tu/van";
import BanTuTru, { ChuGiai, XuongBan, type Chon } from "./BanTuTru";
import KhoiNguHanh, { docNen } from "./KhoiNguHanh";
import { KhoiDucKet, PhuLucLapTru } from "./KhoiKet";
import ThuocVan, { type ChonVan } from "./ThuocVan";
import KhungLuan, { DangLuan, LoiLuan, NCProvider, TheChon, type Che, type TienDo, type TrangThaiBai } from "./KhungLuan";
import { luanBatTuNen, taiGoiBatTu, type GoiBatTu } from "@/lib/luan/bat-tu";
import { chepVanBan, taoVanBanAIBatTu } from "@/lib/xuat-ai";

const MON_TRANG = "bat-tu";
const ICO = {
  tai: <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M8 2.5v8M4.5 7.5L8 11l3.5-3.5M3 13.5h10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>,
};
const laMobile = () => typeof window !== "undefined" && matchMedia("(max-width:767px)").matches;
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
type LaSoBT = { p: Phieu; may: PhieuMay; qh: QuanHe[] };
type Tang = "goc" | "dai" | "nien" | "nguyet";
const SLUG: Record<string, string> = { tong: "tong-quan", c1: "tinh-cach", c2: "gia-dinh", c3: "su-nghiep", c4: "tai-chinh", c5: "tinh-cam", c6: "con-cai", c7: "suc-khoe", c8: "noi-o", c9: "nguyen-tac", van: "van-trinh" };

export default function TrangBatTu({
  hs,
  onSuaNgay,
}: {
  hs: HoSo;
  onSuaNgay?: (focusGio?: boolean) => void;
}) {
  const gia0 = useSearchParams().get("gia");
  if (gia0 === "nem") throw new Error("lỗi giả để kiểm trang lỗi");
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
  const [daChepAI, setDaChepAI] = useState(false);
  const chepTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [aiMo, setAiMo] = useState(false);
  const [che, setChe] = useState<Che>(() => (docHash().get("t") === "can-cu" ? "cancu" : "doc"));
  const [kieuDoc, setKieuDoc] = useState<"lien" | "mot">("lien");
  const [chuong, setChuong] = useState(() => { const c = docHash().get("c"); return Object.entries(SLUG).find(([, v]) => v === c)?.[0] || "tong"; });
  const [chon, setChon] = useState<Chon | null>(null);
  const [ro, setRo] = useState<{ o: string[]; qh: string | null } | null>(null);
  const [ghim, setGhim] = useState<{ o: string[]; qh: string | null } | null>(null);
  const [hienTang, setHienTang] = useState(true);
  const [van, setVan] = useState<ChonVan>(() => { const q = docHash(); return { dv: soTrongKhoang(q.get("dv"), 0, 20), nam: soTrongKhoang(q.get("ln"), 1900, 2200), thang: soTrongKhoang(q.get("lt"), 1, 12) }; });
  const [tang, setTang] = useState<Tang>(() => { const t = docHash().get("tg"); return t === "dai" || t === "nien" || t === "nguyet" ? t : "goc"; });
  const [taiMo, setTaiMo] = useState(false);
  const [baoXuat, setBaoXuat] = useState("");
  const [xuat, setXuat] = useState<null | "png" | "in">(null);
  const [anTen, setAnTen] = useState(docAnTen);
  const [hep, setHep] = useState(false);
  const [dangMo, setDangMo] = useState<number | null>(null);
  const taiB = useRef<HTMLButtonElement>(null);

  useEffect(() => { DS.them(hs); }, [hs]);
  useEffect(() => {
    datHash({ c: chuong === "tong" ? null : SLUG[chuong], t: che === "cancu" ? "can-cu" : null, tg: tang === "goc" ? null : tang, dv: tang === "goc" ? null : van.dv, ln: tang === "nien" || tang === "nguyet" ? van.nam : null, lt: tang === "nguyet" ? van.thang : null });
  }, [chuong, che, tang, van]);
  useEffect(() => {
    document.title = `${tieuDeHoSo(hs)} · ${C.tieuDeTab}`;
    const mq = matchMedia("(max-width:767px)");
    const f = () => setHep(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, [hs]);

  const khoaSinh = `${hs.lich}|${hs.d}|${hs.gio || ""}|${hs.chi ?? ""}|${hs.gt}|${hs.nhuan ? 1 : 0}|${hs.mien || ""}|${hs.tz ?? ""}`;
  const nxDau = hs.nx;
  useEffect(() => {
    let huy = false;
    const [lich, d, gio, , gt, nh, mien, tz] = khoaSinh.split("|");
    const dung = (j: { phieu: string; phieu_may: string }) => { const p = JSON.parse(j.phieu) as Phieu; setLs({ p, may: JSON.parse(j.phieu_may), qh: quanHeNguyenCuc(p) }); };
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
        if (!nxDau && j.nam_xem) datHash({ nx: j.nam_xem });
      })
      .catch(() => { if (!huy) setLs({ loi: C.khongGoi }); });
    return () => { huy = true; };
  }, [khoaSinh, nxDau]);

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

  useEffect(() => () => clearTimeout(chepTimer.current), []);

  const la = ls && "p" in ls ? ls : null;
  const namXem = la?.p.luu_nien[0]?.nam ?? hs.nx ?? null;
  const kqNen = useMemo(() => {
    if (!la || !goiBatTu) return null;
    return luanBatTuNen(la.p, la.may, goiBatTu, { ma: hs.ma, namXem: namXem ?? undefined });
  }, [la, goiBatTu, hs.ma, namXem]);

  const coBaiSau = bai.trang_thai === "xong";
  const dangLuanThat = bai.trang_thai === "dang" && !gia && !!kqNen;
  const dangXemNen = bai.trang_thai === "nen" || ((coBaiSau || dangLuanThat) && nguonDoc === "nen");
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

  const cuonId = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduce() ? "auto" : "smooth", block: "start" });
  }, []);

  const veLuan = useCallback(() => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const el = document.querySelector(".bt-chon") as HTMLElement | null;
      if (laMobile()) el?.scrollIntoView({ behavior: reduce() ? "auto" : "smooth", block: "nearest" });
      el?.focus({ preventScroll: true });
    }));
  }, []);

  const onChon = useCallback((c: Chon | null) => {
    setChon(c);
    setGhim(null);
    setRo(null);
    if (c) veLuan();
  }, [veLuan]);

  const onSang = useCallback((o: string[] | null, qh: string | null, g: boolean) => {
    if (che !== "cancu") return;
    if (g) {
      setGhim(o && o.length || qh ? { o: o || [], qh } : null);
      setRo(null);
      if (laMobile()) {
        requestAnimationFrame(() => {
          const el = document.getElementById("ban");
          el?.scrollIntoView({ block: "start" });
          el?.querySelector<HTMLElement>(".sang")?.focus({ preventScroll: true });
        });
      }
      return;
    }
    setRo(o && (o.length || qh) ? { o, qh } : null);
  }, [che]);

  const moVan = useCallback((v: ChonVan, t: Tang, id: string) => {
    setVan(v);
    setTang(t);
    setChuong("van");
    cuonToi(id);
  }, []);

  const onChuong = useCallback((k: string) => {
    setChuong(k);
    if (kieuDoc === "lien") cuonToi(`bt-sec-${k}`);
    else cuonToi("rc");
  }, [kieuDoc]);

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || (e.target as Element).closest("input,textarea,select,.thm-m")) return;
      if (taiMo) { e.preventDefault(); setTaiMo(false); taiB.current?.focus(); return; }
      if (ghim) { e.preventDefault(); setGhim(null); return; }
      if (chon) { e.preventDefault(); setChon(null); }
    };
    document.addEventListener("keydown", f);
    return () => document.removeEventListener("keydown", f);
  }, [taiMo, ghim, chon]);

  useEffect(() => {
    if (!taiMo) return;
    (document.querySelector(".tai-m [data-tai]") as HTMLElement | null)?.focus();
    const f = (e: MouseEvent) => { if (!(e.target as Element).closest(".tai")) setTaiMo(false); };
    document.addEventListener("click", f);
    return () => document.removeEventListener("click", f);
  }, [taiMo]);

  const datChe = (c: Che) => { setChe(c); if (c === "doc") { setGhim(null); setRo(null); } };

  const dvNow = la && namXem ? dvHienTai(la.p, namXem) : -1;
  const chonTang = (t: Tang) => {
    if (!la) return;
    if (t === "goc") { setTang("goc"); setVan({ dv: null, nam: null, thang: null }); return; }
    const dv = van.dv ?? Math.max(0, dvNow), nam = van.nam ?? namXem ?? la.p.luu_nien[0].nam;
    if (t === "dai") moVan({ dv, nam: null, thang: null }, "dai", `dv-${dv}`);
    if (t === "nien") moVan({ dv, nam, thang: null }, "nien", `nam-${nam}`);
    if (t === "nguyet") {
      const ln = la.p.luu_nien.find((x) => x.nam === nam) || la.p.luu_nien[0];
      const th = ln ? thangHomNay(ln.luu_nguyet) : 1;
      moVan({ dv, nam: ln?.nam ?? nam, thang: th }, "nguyet", `nam-${ln?.nam ?? nam}`);
    }
  };

  const dvTen = la && (van.dv ?? dvNow) >= 0 ? la.p.dai_van[van.dv ?? dvNow] : null;
  const T: [Tang, string][] = [
    ["goc", Q.banMenh],
    ["dai", dvTen ? C.daiVanTen(dvTen.can_chi) : C.daiVan],
    ["nien", C.luuNien(van.nam ?? namXem ?? "")],
    ["nguyet", C.luuNguyet(tang === "nguyet" && van.thang && la ? la.p.luu_nien.find((x) => x.nam === van.nam)?.luu_nguyet.find((m) => m.thang === van.thang)?.tiet : undefined)],
  ];
  const tangUI = (cls: string, id: string) => (
    <div className={cls} id={id} role="group" aria-label={Q.tangThoiGian}>
      {T.map(([k, t]) => <button key={k} type="button" aria-pressed={tang === k} disabled={!la} onClick={() => chonTang(k)}>{t}</button>)}
    </div>
  );

  const sangHien = ro || ghim;
  const docSang = !la || !ghim ? "" : DOC_SANG.sang(ghim.o.map((id) => {
    const [tr, vi, k] = id.split("-") as [Tru, string, string?];
    const x = la.p.tu_tru[TRU.indexOf(tr)];
    return vi === "tang" ? DOC_SANG.tang(x.tang_can[+(k || 0)]?.can || "", TEN_TRU[tr]) : DOC_SANG.chu(vi === "can" ? x.can : x.chi, TEN_TRU[tr]);
  }));
  const tenFile = `bat-tu-${hs.d.split("-").reverse().join("-")}`;
  const coTab = (bai.trang_thai === "xong" || dangXemNen) && !!baiL;
  const choIn = !la || bai.trang_thai === "tai" || (dangXemNen && !baiL && ttGoi === "dang");
  const xuLyChepAI = useCallback(async () => {
    if (!la) return;
    const text = taoVanBanAIBatTu({ hs, p: la.p, may: la.may, qh: la.qh, bai: baiL, pl, nguon: nguonHien, anTen });
    await chepVanBan(text);
    setDaChepAI(true);
    clearTimeout(chepTimer.current);
    chepTimer.current = setTimeout(() => setDaChepAI(false), 2200);
  }, [la, hs, baiL, pl, nguonHien, anTen]);

  const tabPhim = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const it = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("[data-chuong]")], k = it.indexOf(document.activeElement as HTMLButtonElement);
    const tien = e.key === "ArrowRight" || e.key === "ArrowDown";
    const lui = e.key === "ArrowLeft" || e.key === "ArrowUp";
    if (k < 0 || (!tien && !lui)) return;
    e.preventDefault();
    const n = it[(k + (tien ? 1 : it.length - 1)) % it.length];
    n.focus();
    onChuong(n.dataset.chuong!);
  };
  useScrollSpy(kieuDoc === "lien", ".bt-sec-ch", setChuong, baiL);
  const nc = la ? { p: la.p, may: la.may, qh: la.qh, pl, che, ma: hs.ma, hep, onSang, onChuong, onChon } : null;
  const coNetRiengT1 = Boolean(pl?.chanDung.length);

  const hanhDongTai = (
    <div className="tai">
      <button
        ref={taiB}
        type="button"
        id="taiB"
        className="tai-b"
        aria-haspopup="menu"
        aria-expanded={taiMo}
        title={Q.taiVe}
        aria-label={Q.taiVe}
        onClick={(e) => { e.stopPropagation(); setTaiMo(!taiMo); }}
      >
        {ICO.tai}
        <span>{Q.taiVe}</span>
      </button>
      <div
        className="tai-m"
        role="menu"
        aria-label={Q.taiVe}
        hidden={!taiMo}
        onKeyDown={(e) => {
          const it = [...e.currentTarget.querySelectorAll<HTMLElement>("[data-tai]")], k = it.indexOf(document.activeElement as HTMLElement);
          if (e.key === "ArrowDown") { e.preventDefault(); it[(k + 1) % it.length].focus(); }
          if (e.key === "ArrowUp") { e.preventDefault(); it[(k + it.length - 1) % it.length].focus(); }
        }}
      >
        <button type="button" role="menuitem" data-tai="png" disabled={!la || xuat !== null} onClick={() => { setTaiMo(false); setXuat("png"); }}>{C.anhKhay}</button>
        <button type="button" role="menuitem" data-tai="in" disabled={choIn} onClick={() => { setTaiMo(false); setXuat("in"); }}>{baiL ? Q.inBai : Q.inLaSo}</button>
        <button type="button" role="menuitem" data-tai="ai" disabled={!la} onClick={() => { setTaiMo(false); void xuLyChepAI(); }}>{daChepAI ? Q.daChepAI : Q.chepAIMenu}</button>
        {tenIn(hs, false) ? (
          <button type="button" role="menuitemcheckbox" aria-checked={anTen} data-tai="an" className="tai-an" onClick={() => { ghiAnTen(!anTen); setAnTen(!anTen); }}>
            <span aria-hidden="true">{anTen ? "✓" : ""}</span>{Q.anTen}
          </button>
        ) : null}
        <GhiChuUngDung />
      </div>
    </div>
  );

  const canNC = la?.p.nhat_chu.can || "";
  const hanhNC = canNC ? hanhCua(canNC) : "";
  const slugNC = hanhNC ? MA_HANH[hanhNC] : "moc";
  const ncInfoT1 = MO_TA_NHAT_CHU[canNC];

  return (
    <div id="ket-qua" className="kq-mon kq-bat-tu">
      {!hs.gio ? (
        <p className="gio-ty" id="gio-ty">
          <span className="alt-in kq-gioty-in">
            <span>{KHUNG.gioTy}</span>
            <a
              href={duongDanSua(hs, MON_TRANG)}
              onClick={(e) => {
                if (onSuaNgay) {
                  e.preventDefault();
                  onSuaNgay(true);
                }
              }}
            >
              {KHUNG.nhapGio}
            </a>
          </span>
        </p>
      ) : null}

      {/* SECTION 1 (1240px · Chuyển vùng kem ấm): TIÊU ĐỀ BẢN MỆNH & CHÂN DUNG NHẬT CHỦ MỞ ĐẦU */}
      <section className="kq-sec kq-sec-alt vtc-reveal" id="bt-chan-dung" aria-label="Chân dung Nhật chủ và nét riêng">
        <div className="alt-in bt-sec-in">
          <div className="kq-head-bar">
            <div>
              <span className="alt-eyebrow">TỨ TRỤ NGUYÊN CỤC · BÁT TỰ</span>
              <h2 className="bt-h1">
                {C.laSoBatTu}{" "}
                <em>{hs.ten && hs.ten !== "Lá số giả" ? hs.ten : ngayHien(hs)}</em>
              </h2>
            </div>
            <div className="kq-head-tools">
              {tangUI("tl", "tl")}
              <Link className="tv-pill-btn" href={duongDan(hs, "tu-vi")}>
                Xem Tử Vi →
              </Link>
              <ChiaSe hs={hs} />
              {hanhDongTai}
            </div>
          </div>
          <GhiChuUngDung />

          {!ls ? (
            <div className="bt-khay"><XuongBan /></div>
          ) : "loi" in ls ? (
            <div className="bt-loi" role="alert">
              <h2>{C.khongLap}</h2>
              <p>{ls.loi}</p>
              <a
                className="bt-thu"
                href={duongDanSua(hs, MON_TRANG)}
                onClick={(e) => {
                  if (onSuaNgay) {
                    e.preventDefault();
                    onSuaNgay(false);
                  }
                }}
              >
                {Q.suaNgay}
              </a>
            </div>
          ) : (
            <div className="bt-nc-card khung-kep" data-h={slugNC} aria-label="Ấn Nhật chủ">
              <div className="bt-nc-an">
                <span className="bt-nc-ring" aria-hidden="true" />
                <span className="bt-nc-glow" aria-hidden="true" />
                <span className="bt-nc-han han" lang="zh">{hanChu(canNC)}</span>
              </div>
              <div className="bt-nc-info">
                <span className="alt-eyebrow">NHẬT CHỦ · TRỤ NGÀY</span>
                <h3>{canNC} ({amDuong(canNC)} {hanhNC})</h3>
                {ncInfoT1 ? (
                  <p className="bt-nc-mota">
                    <b>{ncInfoT1.hinhAnh}.</b> {ncInfoT1.netChinh}
                  </p>
                ) : null}
                {pl?.dinhGiong ? <p className="bt-nc-dinhgiong">“{pl.dinhGiong}”</p> : null}
                <p>
                  Sinh trụ Ngày <b>{ls.p.tu_tru[2].can_chi}</b> · Lệnh tháng <b>{ls.p.tu_tru[1].chi}</b> ({ls.p.tu_tru[1].thap_than_can}).{" "}
                  {ls.may.cach_may?.cach ? `Cách cục sơ bộ: ${ls.may.cach_may.cach}.` : ""}
                </p>
                {nen ? (
                  <div className="bt-nc-chips">
                    {nen.dung.length ? <span className="is-dung"><b>Dụng:</b> {nen.dung.join(", ")}</span> : null}
                    {nen.hi.length ? <span className="is-hy"><b>Hỷ:</b> {nen.hi.join(", ")}</span> : null}
                    {nen.ky.length ? <span className="is-ky"><b>Kỵ:</b> {nen.ky.join(", ")}</span> : null}
                  </div>
                ) : null}
              </div>
                {pl?.chanDung.length ? (
                  <div className="bt-nc-net" aria-label="Nét riêng của lá số">
                    {pl.chanDung.map((c) => (
                      <article key={c.ma} className="bt-nc-net-item">
                        <p>{c.net}</p>
                        {c.khongPhai ? <small><b>Không phải:</b> {c.khongPhai}</small> : null}
                      </article>
                    ))}
                  </div>
                ) : null}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2 (1240px · Nền đá ngà phẳng làm nổi 4 thẻ sớ cổ điển): BÀN BỐN TRỤ + TỪ ĐIỂN CHẠM + NGŨ HÀNH */}
      {la ? (
        <section className="kq-sec vtc-reveal" id="lcol" aria-label={C.laSoBatTu}>
          <div className="alt-in bt-sec-in lcol bt-khay">
            <div className="bt-head-row">
              <div>
                <span className="alt-eyebrow">LÁ SỐ TỨ TRỤ</span>
                <h2 className="kq-h2">Bốn trụ <em>năm, tháng, ngày, giờ</em></h2>
              </div>
              <div className="bt-head-act">
                <span className="bt-sinh-tom">
                  {ngayHien(hs)}{hs.gio ? ` · ${hs.gio}` : ""} · {amDuong(la.p.tu_tru[0].can)} {hs.gt === "nu" ? "nữ" : "nam"}
                </span>
                <button type="button" id="taiM" disabled={xuat !== null} className="tv-pill-btn" onClick={() => setXuat("png")}>
                  {ICO.tai}
                  {C.anhKhay}
                </button>
                <button type="button" id="chepAiB" className="tv-pill-btn" onClick={() => { void xuLyChepAI(); }}>
                  {daChepAI ? Q.daChepAI : Q.chepAI}
                </button>
              </div>
            </div>
            <GhiChuUngDung />

            <BanTuTru id="ban" p={la.p} qh={la.qh} hienTang={hienTang} chon={chon} sang={sangHien?.o || null} sangQh={sangHien?.qh || null} onChon={onChon} />
            <div className="bt-ban-foot">
              <p className="bt-ban-dan">
                Mỗi trụ gồm Thiên can ở trên và Địa chi ở dưới; dòng nhỏ trên cùng là Thập thần so với Nhật chủ, các ô dưới chi là Tàng can (can ẩn trong địa chi). Chạm vào từng chữ hoặc đường nối để xem giải nghĩa.
              </p>
              <div className="bt-ban-tools">
                <ChuGiai />
                <label className="bt-sw"><input type="checkbox" checked={hienTang} onChange={(e) => setHienTang(e.target.checked)} /><span>{C.hienTang}</span></label>
              </div>
            </div>
            {chon && nc ? (
              <NCProvider value={nc}>
                <TheChon chon={chon} onDong={() => setChon(null)} />
              </NCProvider>
            ) : null}
            <p className="xuat-bao" role="alert">{baoXuat}</p>
      <p className="sr" role="status" aria-live="polite">{docSang}</p>

            <KhoiNguHanh may={la.may} nhatChu={la.p.nhat_chu.can} nen={nen} thanBai={pl?.nc?.["thân"]} />

            {la.p.canh_bao.length ? <p className="bt-cb">{la.p.canh_bao.join(" ")}</p> : null}
          </div>
        </section>
      ) : null}

      {/* SECTION 3 (1240px · Chuyển vùng kem ấm tôn tờ sách #FBFAF8): SÁCH LUẬN LIỀN MẠCH 11 CHƯƠNG + THƯỚC VẬN + 2 KHỐI KẾT */}
      <section className="kq-sec kq-sec-alt rcol bt-luan vtc-reveal" id="rc" aria-label="Bài luận Bát Tự">
        <div className="alt-in bt-sec-in">
          <div className="kq-luan-sheet">
          <div className="bt-luan-top">
            <div>
              <span className="alt-eyebrow">LUẬN GIẢI TỬ BÌNH · ĐIỀU HẬU</span>
              <h2 className="bt-luan-head">Bài luận <em>Bát Tự</em></h2>
            </div>
            <div className="bt-luan-top-r">
              {coBaiSau || dangLuanThat ? (
                <div className="bt-nguon" role="group" aria-label={C.nguonLuan}>
                  <button type="button" data-nguon="sau" aria-pressed={nguonDoc === "sau"} onClick={() => setNguonDoc("sau")}>{coBaiSau ? C.baiSau : C.tienDoAi}</button>
                  <button type="button" data-nguon="nen" aria-pressed={nguonDoc === "nen"} onClick={() => setNguonDoc("nen")}>{C.baiNen}</button>
                </div>
              ) : null}
              <div className="bt-che" role="group" aria-label={C.cachDoc}>
                <button type="button" data-che="doc" aria-pressed={che === "doc"} onClick={() => datChe("doc")}>{C.docBai}</button>
                <button type="button" data-che="cancu" aria-pressed={che === "cancu"} onClick={() => datChe("cancu")}>{C.xemCanCu}</button>
              </div>
              {coTab ? (
                <div className="bt-kieu" role="group" aria-label="Kiểu hiển thị bài luận">
                  <button type="button" data-kieu="lien" aria-pressed={kieuDoc === "lien"} onClick={() => setKieuDoc("lien")}>Đọc liền mạch</button>
                  <button type="button" data-kieu="mot" aria-pressed={kieuDoc === "mot"} onClick={() => setKieuDoc("mot")}>Từng chương</button>
                </div>
              ) : null}
              <button type="button" className="tv-ve-laso" onClick={() => cuonId("lcol")}>
                ↑ Về lá số
              </button>
            </div>
          </div>

          <div className={`bt-sach-grid${coTab && kieuDoc === "lien" ? " co-lien" : ""}`}>
            {coTab ? (
              <div className="tabs tabs-2h tabs-bt" role="tablist" aria-label={C.chuong} onKeyDown={tabPhim}>
                {CHUONG_TAB.map(([k, t]) => (
                  <button key={k} type="button" role="tab" id={`tab-${k}`} aria-controls="bt-panel" data-chuong={k} aria-selected={chuong === k} tabIndex={chuong === k ? 0 : -1} onClick={() => onChuong(k)}>
                    {t}
                  </button>
                ))}
              </div>
            ) : null}

            <div className="bt-luan-than">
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
                      <KhungLuan {...nc} chuong={CHUONG_TAB.find((x) => x[2] === dangMo)?.[0] || "tong"} bai={baiL} van={van} chon={null} nguon={nguonHien} onBoChon={() => setChon(null)} />
                    </>
                  ) : <DangLuan td={bai.tien_do} mo={dangMo} onMo={setDangMo} onDocNen={dangLuanThat ? () => setNguonDoc("nen") : undefined} onDung={dangLuanThat ? dungAiSau : undefined} />
                )
                : baiL && la ? (() => {
                  const thuocVanEl = (
                    <ThuocVan
                      p={la.p}
                      pl={pl}
                      chon={van}
                      onDV={(i) => moVan({ dv: i, nam: null, thang: null }, "dai", `dv-${i}`)}
                      onNam={(y) => moVan({ dv: dvCuaNam(la.p, y), nam: y, thang: null }, "nien", `nam-${y}`)}
                      onThang={(y, t) => moVan({ dv: dvCuaNam(la.p, y), nam: y, thang: t }, "nguyet", `cs-${y}-${t}`)}
                    />
                  );
                  const chayAiFn = dangLuanThat ? () => setNguonDoc("sau") : (!coBaiSau && bai.trang_thai === "nen" && bai.co_ai ? chayAiSau : undefined);
                  const nhanAiStr = dangLuanThat && bai.trang_thai === "dang" ? C.dangChayAiNen(bai.tien_do.xong, bai.tien_do.tong) : (tienDoTam ? C.tiepTucAi(tienDoTam.xong, tienDoTam.tong) : undefined);
                  return (
                    <div role="tabpanel" id="bt-panel" aria-labelledby={`tab-${chuong}`}>
                      {kieuDoc === "lien" ? (
                        <>
                          {CHUONG_TAB.map(([k]) => (
                            <section key={k} id={`bt-sec-${k}`} className="bt-sec-ch" data-sec={k}>
                              <KhungLuan
                                {...nc}
                                chuong={k}
                                bai={baiL}
                                van={van}
                                chon={null}
                                nguon={nguonHien}
                                anNetRieng={coNetRiengT1}
                                thuocVan={k === "van" ? thuocVanEl : undefined}
                                onChayAi={k === "tong" ? chayAiFn : undefined}
                                nhanNutAi={k === "tong" ? nhanAiStr : undefined}
                                dangBatAi={k === "tong" ? dangBatAi : false}
                                loiBatAi={k === "tong" ? loiBatAi : null}
                                onBoChon={() => setChon(null)}
                              />
                            </section>
                          ))}
                          <KhoiDucKet bai={baiL} pl={pl} nen={nen} namXem={namXem} />
                          <PhuLucLapTru p={la.p} hs={hs} />
                        </>
                      ) : (
                        <>
                          <KhungLuan
                            {...nc}
                            chuong={chuong}
                            bai={baiL}
                            van={van}
                            chon={null}
                            nguon={nguonHien}
                            anNetRieng={coNetRiengT1}
                            thuocVan={chuong === "van" ? thuocVanEl : undefined}
                            onChayAi={chayAiFn}
                            nhanNutAi={nhanAiStr}
                            dangBatAi={dangBatAi}
                            loiBatAi={loiBatAi}
                            onBoChon={() => setChon(null)}
                          />
                          {chuong === "van" ? (
                            <>
                              <KhoiDucKet bai={baiL} pl={pl} nen={nen} namXem={namXem} />
                              <PhuLucLapTru p={la.p} hs={hs} />
                            </>
                          ) : null}
                        </>
                      )}
                    </div>
                  );
                })()
                : ttGoi === "loi" ? <LoiLuan loi={C.khongTaiGoi} onThuLai={thuLaiGoi} />
                : <p className="dang-tai">{C.dangTaiBai}</p>}
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 (1240px): HỎI THÊM AI */}
      <section className="kq-sec vtc-reveal" aria-label="Hỏi thêm về bản Bát Tự">
        <div className="alt-in bt-sec-in">
          <details className="tv-ai-drawer" id="hoi-ai" open={aiMo} onToggle={(e) => setAiMo(e.currentTarget.open)}>
            <summary id="hoiAiB">
              <b>Hỏi thêm về lá số này</b>
              <span>{aiMo ? "Thu gọn" : "Mở ngăn hỏi đáp"}</span>
            </summary>
            <div className="tv-ai-in">
              <HoiAI khoa={`${hs.ma}:bat-tu`} goiY={C.goiY(namXem ?? "nay")} mon="bat-tu" nguCanh={nguCanhAi} onChepAI={la ? () => { void xuLyChepAI(); } : undefined} daChepAI={daChepAI} />
            </div>
          </details>

          <p className="pb pb-khay">{DONG_PHIEN_BAN}</p>
        </div>
      </section>

      <ThanhCongCuNoi
        hs={hs}
        mon="bat-tu"
        tangUI={tangUI("tl cc-tl", "tl-noi")}
        onNhay={(id) => { if(id === "bt-sec-van") setChuong("van"); }}
        mucNhay={[
          { id: "nhap-lieu", nhan: "↑ Khung nhập ngày giờ sinh" },
          { id: "bt-chan-dung", nhan: "Chân dung Nhật chủ" },
          { id: "lcol", nhan: "Bàn Bốn Trụ & Ngũ hành" },
          { id: "rc", nhan: "Bài luận 11 chương" },
          { id: "bt-sec-van", nhan: "Đại vận & lưu niên" },
          { id: "hoi-ai", nhan: "Hỏi thêm AI" },
        ]}
        onSuaNgay={() => onSuaNgay?.(false)}
        onTaiAnh={() => setXuat("png")}
        onInBai={() => setXuat("in")}
        onChepAI={() => { void xuLyChepAI(); }}
        daChepAI={daChepAI}
        coAnTen={!!tenIn(hs, false)}
        anTen={anTen}
        onDoiAnTen={() => { ghiAnTen(!anTen); setAnTen(!anTen); }}
        choAnh={!la || xuat !== null}
        choIn={choIn || xuat !== null}
      />
      <p className="sr" role="status" aria-live="polite">{daChepAI ? Q.chepAIBao : ""}</p>
      {xuat && la ? <Xuat onLoi={setBaoXuat} kieu={xuat} la={la} bai={baiL} nen={nen} pl={pl} hs={hs} anTen={anTen} tenFile={tenFile} nguon={nguonHien} onXong={() => setXuat(null)} /> : null}
    </div>
  );
}

function cuonToi(id: string) {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (!el) return;
    if (id === "rc" || id.startsWith("bt-sec-")) {
      el.scrollIntoView({ block: "start", behavior: reduce() ? "auto" : "smooth" });
    } else el.scrollIntoView({ block: "center", behavior: reduce() ? "auto" : "smooth" });
  }));
}

function thangHomNay(ds: { thang: number; tu: string; den: string }[]) {
  const bay = Date.now(), d = (s: string) => { const [dd, mm, yy] = s.slice(0, 10).split("/").map(Number); return Date.UTC(yy, mm - 1, dd); };
  return (ds.find((m) => d(m.tu) <= bay && bay < d(m.den)) || ds[0])?.thang ?? 1;
}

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
  try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* đầy hoặc bị chặn */ }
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

function Xuat({ kieu, la, bai, nen, pl, hs, anTen, tenFile, nguon, onLoi, onXong }: { kieu: "png" | "in"; la: LaSoBT; bai: BaiLuan | null; nen: ReturnType<typeof docNen>; pl: PhieuLuan | null; hs: HoSo; anTen: boolean; tenFile: string; nguon?: string; onLoi: (s: string) => void; onXong: () => void }) {
  const goc = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let huyIn: (() => void) | undefined;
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
          const a = document.createElement("a");
          a.href = url;
          a.download = tenFile + ".png";
          document.body.appendChild(a);
          a.click();
          a.remove();
        } catch { onLoi("Chưa tải được ảnh. Bạn thử lại nhé."); } finally { onXong(); }
      } else {
        const don = chuanBiIn({ mon: "Bát Tự", sinh: sinhIn(hs, hs.gio ?? undefined), namXem: la.p.luu_nien[0]?.nam ?? "", phienBan: DONG_PHIEN_BAN });
        if (giuIn()) return;
        huyIn = inAnToan(don, onXong);
      }
    })();
    return () => { huy = true; huyIn?.(); };
  }, [kieu, onLoi, onXong, tenFile, hs, la]);

  const [y, mo, d] = hs.d.split("-");
  const dau = (
    <div className="in-h">
      <b>{C.laSoBatTu}<small>{TEN_TRANG}</small></b>
      <span>{tenIn(hs, anTen) ? tenIn(hs, anTen) + ", " : ""}{+d}/{+mo}/{y}{hs.gio ? `, ${hs.gio}` : ""}, {hs.gt === "nu" ? "nữ" : "nam"} · {la.p.tu_tru.map((t) => t.can_chi).join(" · ")} · {C.namXem(la.p.luu_nien[0]?.nam ?? "")}</span>
    </div>
  );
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
      {bai ? <><KhoiDucKet bai={bai} pl={pl} nen={nen} namXem={la.p.luu_nien[0]?.nam} /><PhuLucLapTru p={la.p} hs={hs} /></> : null}
    </div>,
    document.body
  );
}
