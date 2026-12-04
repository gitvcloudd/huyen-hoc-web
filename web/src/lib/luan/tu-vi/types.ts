export type DacTrungSao = {
  ten: string;
  loai: "chinh" | "trang_sinh" | "bac_sy" | "thai_tue" | "phu";
  nhom: string | null;
  trang_thai: string | null;
  tu_hoa: string | null;
};

export type DacTrungCung = {
  vi_tri: number;
  chi: string;
  can_chi: string;
  ten: string;
  la_menh: boolean;
  la_than: boolean;
  tuan: boolean;
  triet: boolean;
  sao: DacTrungSao[];
};

export type DacTrungThongTin = {
  cung_menh: number;
  cung_menh_chi: string;
  cung_than: number;
  cung_than_ten: string;
  gioi_tinh: "Nam" | "Nữ";
  can_chi_nam: string;
  am_duong_menh: string;
  ban_menh_nap_am: string;
  ten_cuc: string;
  gio_sinh: string;
  am_lich: {
    nam: number;
    thang: number;
    ngay: number;
    nhuan: boolean;
  };
  tu_vi_vi_tri: number;
  tu_vi_chi: string;
};

export type DacTrungDauVao = {
  lich: "duong" | "am";
  d: string;
  gio?: string | null;
  chi?: number | null;
  gt: "nam" | "nu";
  nam_xem: number;
};

export type DacTrungTuVi = {
  ma: string;
  dau_vao: DacTrungDauVao;
  thong_tin: DacTrungThongTin;
  cung: DacTrungCung[];
};

export type DieuKienAtom = {
  op: string;
  stars?: string[];
  star?: string | null;
  in?: string[];
  kind?: string;
  group?: string;
  min_count?: number;
  type?: string;
  is?: string | boolean | string[];
  atom?: DieuKienAtom;
};

export type DieuKien = {
  palace: string | null;
  all: DieuKienAtom[];
  con_lai: string[];
};

export type YLuan = {
  id: string;
  mon?: string;
  cung: string;
  chu_de: string;
  dieu_kien: DieuKien;
  cuc: "tot" | "xau" | "trung" | "hai_mat";
  muc?: number;
  loai: "BASE" | "EXCEPTION" | "CAVEAT";
  tom_y: string;
  luat: number[];
  so_sach: number;
  do_chac?: string;
};

export type CungMeta = {
  slug: string;
  ten: string;
  id_slug: string;
  chu_de_chinh: string;
  max_cau: number;
  max_words: number;
  max_moi_chu_de: number;
};

export type GoiYLuan = {
  phien_ban: string;
  phai: string;
  cung_meta: CungMeta[];
  theo_cung: Record<string, YLuan[]>;
};

export type DoanLoiMuc = {
  id: string;
  chu_de: string;
  cuc: "tot" | "xau" | "trung" | "hai_mat";
  vo_chinh_dieu: boolean;
  loi: string[];
  y_luan_ids: string[];
  rule_ids: number[];
  soat_trung_thanh: string;
};

export type CauBoSungMuc = {
  id: string;
  loi: string[];
  soat_trung_thanh: string;
};

export type CauNoiMap = {
  bo_sung: string[];
  doi_lap: string[];
  he_qua: string[];
  dieu_kien: string[];
};

export type GoiLoi = {
  phien_ban: string;
  phai: string;
  doan_loi: Record<string, DoanLoiMuc>;
  cau_bo_sung: Record<string, CauBoSungMuc>;
  cau_noi: CauNoiMap;
};

export type CanCuRule = {
  rule_id: number;
  sach: string;
  trang: string;
  cung: string;
  sao: string[];
  chi: string | null;
  dieu_kien_phu: string[];
  exact_quote: string;
};

export type CanCuMap = Record<string, CanCuRule>;

export type MoTaGoi = {
  phien_ban: string;
  thu_muc: string;
  phai: string;
  ngay: string;
  nguon_dac_trung: string;
  so_cung: number;
  so_y_luan: number;
  so_doan_loi: number;
  so_cau_bo_sung: number;
  so_can_cu_duy_nhat: number;
  so_vector: number;
  sha256: Record<string, string>;
};

export type MucLuan = {
  loai_muc: "doan_loi" | "cau_bo_sung" | "tong_quan";
  cung_dich?: string;
  text: string;
  chu_de: string;
  cuc: string;
  loai: string;
  quan_he_noi?: string | null;
  da_xu_ly_mau_thuan: boolean;
  y_luan_id: string | null;
  y_luan_ids: string[];
  rule_ids: number[];
  soat_trung_thanh: string;
  nhan_do_chac: "Rõ nét" | "Tùy điều kiện" | "Xu hướng";
  can_cu_ids: number[];
};

export type ChuongLuan = {
  cung: string;
  the_sao_id: string | null;
  vo_chinh_dieu: boolean;
  cau_mo: string;
  van_ban: string;
  cac_muc: MucLuan[];
};

export type BaiLuanNen = {
  ma: string;
  phai: "nam_phai";
  phien_ban: "0.2-12cung";
  chuong: ChuongLuan[];
};
