import type { BaiLuan, PhieuLuan } from "../../bat-tu/doi.ts";

export type MucYBatTu = {
  id: string;
  loai: string;
  chuong: number;
  muc_ten: string;
  chu_de: string;
  cuc: string;
  muc: number;
  do_chac: string;
  xung_ho: string;
  ma_the?: string;
  nguon_can_cu: string[];
  ly?: string;
  net_rieng?: string;
  khong_phai?: string;
  viec_nen_lam?: string;
  soat: { trung_thanh?: string; tu_nhien?: number; nguoi_soat?: string; ngay?: string };
};

export type HangSoBatTu = {
  NHAN_THAN_NGAN: Record<string, string>;
  NET_HANH_DU_PHONG: Record<string, string>;
  CACH_LAM_THAP_THAN: Record<string, string>;
  MOI_TRUONG_THEO_NHOM: Record<string, string>;
  NHAC_QUAN_HE_DAI_VAN_TRE: Record<"xung" | "hop" | "khac", string[]>;
  GIONG_QUAN_HE: Record<string, string>;
  KHUYEN_CAO_7: string;
  TEN_CHUONG_BT: Record<string, string>;
  KHONG_DU_MAC_DINH: Record<string, string[]>;
  CANH_THEO_CHUONG: Record<string, string>;
  TEN_HANH_CO_QUAN: Record<string, string>;
  TEN_HANH_THOI_QUEN: Record<string, string>;
  CONG_NOI_DOI_LAP: string[];
  NHAC_QUAN_HE_NAM: Record<"xung" | "hop" | "khac", string[]>;
  NHAC_QUAN_HE_DAI_VAN: Record<"xung" | "hop" | "khac", string[]>;
  GIONG_DO_MANH: Record<string, string>;
  GIONG_THAP_THAN: Record<string, string>;
  GIONG_CACH: Record<string, string>;
  SAN_PHAM_THAP_THAN: Record<string, string>;
  KHONG_PHAI_DU_PHONG: Record<string, string>;
};

export type GoiBatTu = {
  moTa: Record<string, unknown>;
  yLuan: Record<string, MucYBatTu>;
  loi: Record<string, string[]>;
  hangSo: HangSoBatTu;
  canCu?: Record<string, unknown>;
};

export type TruDacTrung = {
  vi_tri: string;
  ten: string;
  can_chi: string;
  can: string;
  chi: string;
  hanh_can: string;
  hanh_chi: string;
  thap_than_can: string;
  tang_can: { can: string; thap_than: string; vi_tri: string }[];
};

export type DacTrungBatTu = {
  ma: string;
  bam_id: string;
  hop_dong: string;
  gioi_tinh: "nam" | "nu";
  nam_xem: number;
  nhat_chu: { can: string; hanh: string; am_duong: string };
  nguyet_lenh: { chi: string; mua: string; ban_khi: string; hanh_ban_khi: string };
  ma_nhom_loi: string;
  o_dieu_hau: string | null;
  tu_tru: TruDacTrung[];
  ngu_hanh: {
    luc: Record<string, number>;
    hanh_troi: string;
    hanh_yeu_khuyet: string[];
    nhan_than_may: string;
    nac_than: number;
    nhan_nac_than: string;
    f14: number | null;
    the_tinh_cach_may: string[];
  };
  cach_may_ung_vien: { cach: string; chu: string; cach_lay: string };
  thap_than_lo: { nam: string; thang: string; gio: string };
  thong_can: { can: string; so_goc: number }[];
  quan_he_nguyen_cuc: { giua: string; chi_tiet: string[] }[];
  to_hop_ba_chu: string[];
  luc_than: {
    sao_phoi_ngau: string[];
    cung_phoi_ngau: string | null;
    cung_thap_than: string | null;
    sao_vi_tri: [string, string, string][];
    goi_y_ma: string[];
  };
  dich_ma: { tu_binh: string[]; manh_phai: string[] };
  khong_vong: {
    theo_ngay: [string | null, string[], string[]];
    theo_nam: [string | null, string[], string[]];
  };
  dai_van_hien_tai: { can_chi: string; tuoi: string; tu: string; den: string; thap_than_can: string } | null;
  luu_nien_hien_tai: { nam: number; can_chi: string; thap_than_can: string } | null;
  ds_dai_van: {
    thu_tu: number;
    can_chi: string;
    tuoi: string;
    tu: string;
    den: string;
    thap_than_can: string;
    tang_can_chi: string[];
    quan_he_voi_nguyen_cuc: string[];
  }[];
  ds_luu_nien: {
    nam: number;
    can_chi: string;
    tuoi_duong_lich: number;
    tuoi_mu: number;
    thap_than_can: string;
    tang_can_chi: string[];
    giao_van_trong_nam: string[];
    theo_dai_van: { dai_van: string; quan_he: string[] }[];
    ghi_chu: string[];
    luu_nguyet: {
      thang: number;
      tiet: string;
      can_chi: string;
      tu: string;
      den: string;
      thap_than_can: string;
      dai_van: string;
      quan_he: string[];
      ghi_chu: string[];
    }[];
  }[];
  du_kien_khoa: {
    gio_dia_phuong: string;
    mui_gio: string;
    quy_uoc_doi_ngay: string;
    am_lich_chuoi: string;
    tiet_truoc: string;
    luc_tiet_truoc: string;
    tiet_sau: string;
    luc_tiet_sau: string;
    canh_gio: string;
    khoi_van_chieu: string;
    khoi_van_quy_doi: string;
    ngay_khoi_van: string;
  };
};

export type UngVienBatTu = {
  id: string;
  y: MucYBatTu;
  chuong: number;
  muc_ten: string;
  chu_de: string;
  cuc: string;
  muc: number;
  xung_ho: string;
  do_chac: string;
  can_cu: string;
  dieu_kien: string;
  canh: string;
  diem: number;
  ma_the: string | null;
  bat_buoc: boolean;
  doi_lap_kem: UngVienBatTu | null;
  da_xu_ly_mau_thuan: boolean;
};

export type KetQuaKhopBatTu = {
  core_id: string;
  ung_vien: UngVienBatTu[];
  bo_may: { nen: { loi: string; canCu: string }; can: { loi: string; canCu: string }; chi: { loi: string; canCu: string } };
  co_che: { ma: string; kyThuat: string; doiThuong: string; chuongChu: number | null; bieuHien: string }[];
  chan_dung: { ma: string; net: string; khongPhai: string; tu: string }[];
  so_y: string[];
  d3: Record<string, string>;
  h7: Record<string, string>;
  qh_noi_bat: [string, string, string][];
};

export type KetQuaBatTuNen = {
  phieu_luan: PhieuLuan;
  bai: BaiLuan;
  nguon: "nen";
};
