#!/usr/bin/env python3
"""Tầng khớp (1 & 2) cho cung Mệnh: nạp thư viện lời, xác định đoạn lõi 132 thế sao và khớp ý bổ sung."""
from __future__ import annotations

import importlib.util
import json
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[3]
LINT_PATH = REPO_ROOT / "luan" / "chung" / "lint_chu.py"
CHUYEN_DOI_PATH = REPO_ROOT / "luan" / "tu_vi" / "dac_trung" / "chuyen_doi.py"
MENH_JSONL = REPO_ROOT / "luan" / "tu_vi" / "y_luan" / "menh.jsonl"
THE_SAO_144_PATH = REPO_ROOT / "luan" / "tu_vi" / "loi" / "144_the_sao.json"
THE_SAO_132_PATH = REPO_ROOT / "luan" / "tu_vi" / "loi" / "132_the_sao.json"
DOAN_LOI_YAML = REPO_ROOT / "luan" / "tu_vi" / "loi" / "doan_loi" / "menh.yaml"
CAU_BS_YAML = REPO_ROOT / "luan" / "tu_vi" / "loi" / "cau_bo_sung" / "menh.yaml"

CHINH_ORDER = [
    "Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh",
    "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương",
    "Thất Sát", "Phá Quân",
]
SLUG_MAP = {
    "Tử Vi": "TU_VI", "Thiên Cơ": "THIEN_CO", "Thái Dương": "THAI_DUONG", "Vũ Khúc": "VU_KHUC",
    "Thiên Đồng": "THIEN_DONG", "Liêm Trinh": "LIEM_TRINH", "Thiên Phủ": "THIEN_PHU", "Thái Âm": "THAI_AM",
    "Tham Lang": "THAM_LANG", "Cự Môn": "CU_MON", "Thiên Tướng": "THIEN_TUONG", "Thiên Lương": "THIEN_LUONG",
    "Thất Sát": "THAT_SAT", "Phá Quân": "PHA_QUAN",
}
CHI_SLUG = {
    "Tý": "TY", "Sửu": "SUU", "Dần": "DAN", "Mão": "MAO", "Thìn": "THIN", "Tỵ": "TY_RAN",
    "Ngọ": "NGO", "Mùi": "MUI", "Thân": "THAN", "Dậu": "DAU", "Tuất": "TUAT", "Hợi": "HOI",
}


def _load_mod(name: str, path: Path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class DuLieuMenh:
    def __init__(self):
        self.lint_mod = _load_mod("lint_chu", LINT_PATH)
        self.cd_mod = _load_mod("chuyen_doi", CHUYEN_DOI_PATH)
        self.tvdsl = self.cd_mod.load_tvdsl()
        self.y_luan = {
            obj["id"]: obj
            for obj in (json.loads(ln) for ln in MENH_JSONL.read_text(encoding="utf-8").splitlines() if ln.strip())
        }
        self.doan_loi = {}
        if DOAN_LOI_YAML.exists():
            parsed = self.lint_mod.parse_simple_yaml(DOAN_LOI_YAML.read_text(encoding="utf-8"))
            for m in parsed.get("muc_loi") or []:
                self.doan_loi[m["id"]] = m
        self.cau_bo_sung = {}
        if CAU_BS_YAML.exists():
            parsed = self.lint_mod.parse_simple_yaml(CAU_BS_YAML.read_text(encoding="utf-8"))
            for m in parsed.get("muc_loi") or []:
                self.cau_bo_sung[m["id"]] = m
        the_sao_path = THE_SAO_144_PATH if THE_SAO_144_PATH.exists() else THE_SAO_132_PATH
        self.the_sao = {
            t["id"]: t for t in json.loads(the_sao_path.read_text(encoding="utf-8"))["the_sao"]
        }


def xac_dinh_ma_loi_menh(dac_trung: dict) -> str:
    menh_idx = dac_trung["thong_tin"]["cung_menh"]
    cung = dac_trung["cung"][menh_idx]
    chi = cung["chi"]
    majors = [s["ten"] for s in cung["sao"] if s.get("loai") == "chinh" or s["ten"] in CHINH_ORDER]
    majors = sorted(majors, key=lambda n: CHINH_ORDER.index(n))
    if majors:
        s_slug = "_".join(SLUG_MAP[n] for n in majors)
        return f"TV.MENH.LOI.{s_slug}.{CHI_SLUG[chi]}"
    doi_idx = (menh_idx + 6) % 12
    doi_cung = dac_trung["cung"][doi_idx]
    doi_majors = [s["ten"] for s in doi_cung["sao"] if s.get("loai") == "chinh" or s["ten"] in CHINH_ORDER]
    doi_majors = sorted(doi_majors, key=lambda n: CHINH_ORDER.index(n))
    doi_slug = "_".join(SLUG_MAP[n] for n in doi_majors)
    return f"TV.MENH.LOI.VO_CHINH_DIEU.{CHI_SLUG[chi]}.MUON_{doi_slug}"


def khop_menh(dac_trung: dict, dl: DuLieuMenh) -> dict:
    chart = dl.cd_mod.tao_chart(dac_trung, dl.tvdsl)
    menh_idx = chart.palace_index("Mệnh")
    core_id = xac_dinh_ma_loi_menh(dac_trung)
    core_loi = dl.doan_loi.get(core_id)
    core_ts = dl.the_sao.get(core_id)

    matched_sup = []
    for yid, loi_item in dl.cau_bo_sung.items():
        y = dl.y_luan.get(yid)
        if not y:
            continue
        res = dl.tvdsl.match(y["dieu_kien"], chart)
        if res and menh_idx in res:
            matched_sup.append({"y_luan": y, "loi": loi_item})

    return {
        "core_id": core_id,
        "core_ts": core_ts,
        "core_loi": core_loi,
        "sup_matched": matched_sup,
    }


Y_LUAN_DIR = REPO_ROOT / "luan" / "tu_vi" / "y_luan"
DOAN_LOI_DIR = REPO_ROOT / "luan" / "tu_vi" / "loi" / "doan_loi"
CAU_BS_DIR = REPO_ROOT / "luan" / "tu_vi" / "loi" / "cau_bo_sung"


class DuLieuCung:
    def __init__(self, meta: dict, *, lint_mod=None, cd_mod=None, tvdsl=None, the_sao_list: list[dict] | None = None):
        self.meta = meta
        self.slug = meta["slug"]
        self.ten = meta["ten"]
        self.id_slug = meta["id_slug"]
        self.lint_mod = lint_mod or _load_mod("lint_chu", LINT_PATH)
        self.cd_mod = cd_mod or _load_mod("chuyen_doi", CHUYEN_DOI_PATH)
        self.tvdsl = tvdsl or self.cd_mod.load_tvdsl()

        yl_path = Y_LUAN_DIR / f"{self.slug}.jsonl"
        self.y_luan = {}
        if yl_path.exists():
            self.y_luan = {
                obj["id"]: obj
                for obj in (json.loads(ln) for ln in yl_path.read_text(encoding="utf-8").splitlines() if ln.strip())
            }
        self.doan_loi = {}
        dl_path = DOAN_LOI_DIR / f"{self.slug}.yaml"
        if dl_path.exists():
            parsed = self.lint_mod.parse_simple_yaml(dl_path.read_text(encoding="utf-8"))
            for m in parsed.get("muc_loi") or []:
                self.doan_loi[m["id"]] = m
        self.cau_bo_sung = {}
        bs_path = CAU_BS_DIR / f"{self.slug}.yaml"
        if bs_path.exists():
            parsed = self.lint_mod.parse_simple_yaml(bs_path.read_text(encoding="utf-8"))
            for m in parsed.get("muc_loi") or []:
                self.cau_bo_sung[m["id"]] = m
        if the_sao_list is None:
            the_sao_path = THE_SAO_144_PATH if THE_SAO_144_PATH.exists() else THE_SAO_132_PATH
            the_sao_list = json.loads(the_sao_path.read_text(encoding="utf-8"))["the_sao"]
        self.the_sao = {
            t["id"].replace("TV.MENH.LOI.", f"TV.{self.id_slug}.LOI.", 1): t
            for t in the_sao_list
        }


def xac_dinh_ma_loi_cung(dac_trung: dict, cung_ten: str, id_slug: str) -> str:
    cung_obj = None
    idx = -1
    for i, c in enumerate(dac_trung["cung"]):
        if c["ten"] == cung_ten:
            idx = i
            cung_obj = c
            break
    if cung_obj is None:
        raise ValueError(f"Không tìm thấy cung '{cung_ten}' trong dac_trung")
    chi = cung_obj["chi"]
    majors = [s["ten"] for s in cung_obj["sao"] if s.get("loai") == "chinh" or s["ten"] in CHINH_ORDER]
    majors = sorted(majors, key=lambda n: CHINH_ORDER.index(n))
    if majors:
        s_slug = "_".join(SLUG_MAP[n] for n in majors)
        return f"TV.{id_slug}.LOI.{s_slug}.{CHI_SLUG[chi]}"
    doi_idx = (idx + 6) % 12
    doi_cung = dac_trung["cung"][doi_idx]
    doi_majors = [s["ten"] for s in doi_cung["sao"] if s.get("loai") == "chinh" or s["ten"] in CHINH_ORDER]
    doi_majors = sorted(doi_majors, key=lambda n: CHINH_ORDER.index(n))
    doi_slug = "_".join(SLUG_MAP[n] for n in doi_majors)
    return f"TV.{id_slug}.LOI.VO_CHINH_DIEU.{CHI_SLUG[chi]}.MUON_{doi_slug}"


def khop_cung(dac_trung: dict, dl: DuLieuCung, *, chart=None) -> dict:
    if chart is None:
        chart = dl.cd_mod.tao_chart(dac_trung, dl.tvdsl)
    p_idx = chart.palace_index(dl.ten)
    core_id = xac_dinh_ma_loi_cung(dac_trung, dl.ten, dl.id_slug)
    core_loi = dl.doan_loi.get(core_id)
    core_ts = dl.the_sao.get(core_id)

    matched_sup = []
    for yid, loi_item in dl.cau_bo_sung.items():
        y = dl.y_luan.get(yid)
        if not y:
            continue
        res = dl.tvdsl.match(y["dieu_kien"], chart)
        if res and p_idx in res:
            matched_sup.append({"y_luan": y, "loi": loi_item})

    return {
        "core_id": core_id,
        "core_ts": core_ts,
        "core_loi": core_loi,
        "sup_matched": matched_sup,
    }
