"""Kiểm R15 bằng 50 ca giả; xuất số đo và dẫn chứng cho người duyệt độc lập."""
from pathlib import Path
from collections import Counter
import hashlib
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[4]
sys.path[:0] = [str(ROOT / "luan/chung"), str(ROOT / "luan/bat_tu/ghep")]
from lint_chu import parse_simple_yaml, split_sentences, word_tokens
import bo_luan
import khop
import viet

HERE = Path(__file__).parent
before = json.loads((HERE / "nguon_truoc.json").read_text(encoding="utf-8"))
after = {p.name: parse_simple_yaml(p.read_text(encoding="utf-8")) for p in (ROOT / "luan/bat_tu/loi").glob("*.yaml")}
OFFICE = ["bấm nút chốt việc", "có độ giữ lại", "nghiệm thu", "tính thanh khoản", "tích sản", "bản mô tả công việc", "tín hiệu tình cảm", "giữ ranh giới"]
WEATHER = ["lò lửa đầu hè", "đất ẩm cuối xuân", "nước đầu xuân tưới", "sinh vào giữa xuân ấm áp", "hơi thở đầu xuân", "nắng rực giữa mùa hạ", "khí mát trong trẻo"]
WORK = re.compile(r"cấp trên|cơ quan|tiến độ|nghề nghiệp|nâng bằng cấp|chức danh|khách hàng|dự án|doanh thu|tiền lương|đối tác|hợp đồng|công việc chính", re.I)


def measures(data):
    items = data["muc_loi"]
    texts = [s for x in items for s in x["loi"]]
    sents = [s for t in texts for s in split_sentences(t)]
    flat = " ".join(texts).lower()
    return {"so_muc": len(items), "so_phuong_an": len(texts),
            "phan_bo_so_cau": dict(sorted(Counter(len(split_sentences(t)) for t in texts).items())),
            "mo_ban_phan_tram": round(100 * sum(t.startswith("Bạn ") for t in texts) / len(texts), 2),
            "ket_giup_phan_tram": round(100 * sum(bool(re.search(r"\bgiúp\b", split_sentences(t)[-1], re.I)) for t in texts) / len(texts), 2),
            "cau_tren_30_tu": sum(len(word_tokens(s)) > 30 for s in sents),
            "tu_cong_so": {t: flat.count(t) for t in OFFICE},
            "an_du_thoi_tiet": {t: flat.count(t) for t in WEATHER}}


def read_cases():
    raw = json.loads((ROOT / "luan/bat_tu/dac_trung/dac_trung_50.json").read_text(encoding="utf-8"))
    return raw["dac_trung"] if isinstance(raw, dict) else raw


def tables(mucs):
    for m in mucs:
        for k in m.get("khoi", []):
            if k["kieu"] == "bang":
                yield k
        yield from tables(m.get("con", []))


def main():
    report = {"goi": "R15.1", "ngay_bien_tap": "2026-12-11", "nguon": "Chỉ dùng kho lời và 50 lá số giả; không dùng ba ca người thật.",
              "truoc": {k: measures(v) for k, v in before.items()},
              "sau": {k: measures(v) for k, v in after.items()}}
    assert sum(x["so_muc"] for x in report["sau"].values()) == 334
    core = report["sau"]["nhat_chu_nguyet_lenh.yaml"]
    assert core["mo_ban_phan_tram"] <= 55 and core["ket_giup_phan_tram"] <= 35
    assert set(core["phan_bo_so_cau"]).issubset({2, 3, 4}) and len(core["phan_bo_so_cau"]) > 1
    assert len(report["sau"]["thap_than.yaml"]["phan_bo_so_cau"]) > 1
    for name in ["quan_he.yaml", "luc_than.yaml", "than_sat.yaml"]:
        assert all(len(word_tokens(s)) <= 35 for x in after[name]["muc_loi"] for t in x["loi"] for s in split_sentences(t)), name
    assert all(not any(m["tu_cong_so"].values()) and not any(m["an_du_thoi_tiet"].values()) for m in report["sau"].values())
    for name, data in after.items():
        old = {x["id"]: x for x in before[name]["muc_loi"]}
        for x in data["muc_loi"]:
            assert x["soat"]["trung_thanh"] == "dat" and x["soat"]["tu_nhien"] in (4, 5)
            assert x["soat"]["nguoi_soat"] in {"codex-r15", "codex-r15.1"} and x["soat"]["ngay"] == "2026-12-11"
            if x["id"] in old:
                for field in old[x["id"]]:
                    if field == "do_chac" and old[x["id"]][field] != x[field]:
                        from bien_tap_r15_1 import CO_DIEU_KIEN
                        assert x["id"] in CO_DIEU_KIEN and x[field] == "nói kèm điều kiện"
                    elif field not in {"loi", "soat", "ly", "viec_nen_lam"}:
                        assert old[x["id"]][field] == x[field], (x["id"], field)
    dl = bo_luan.BoLuanBatTu()
    trait = [x for x in after["thap_than.yaml"]["muc_loi"] if x["id"].startswith("BT.TT.THE.")]
    assert len(trait) == 12
    assert all(14 <= len(word_tokens(x["net_rieng"])) <= 24 and x["khong_phai"] for x in trait)
    # Kiểm đúng ranh giới 18/60, không chỉ dựa vào các tuổi vô tình có trong bộ ca.
    for age, suffix in [("0-10", ".TRE"), ("4–14", ".TRE"), ("17", ".TRE"), ("17–27", ""), ("18-28", ""), ("56–66", ".CAO"), ("60-70", ".CAO")]:
        for slug in khop.TT_SLUG.values():
            assert viet._id_dai_van(slug, age, dl.dl) == f"BT.VAN.DV.{slug}{suffix}"
    counts = Counter()
    errors = []
    max_repeat = 0
    examples = {}
    for dt in read_cases():
        res = dl.luan_mot_la_so(dt)
        chapter = res["bai"]["chuong"][-1]
        rows = next(tables(chapter["muc"]))["hang"]
        assert len(rows) == len(dt["ds_dai_van"])
        for dv, row in zip(dt["ds_dai_van"], rows):
            ages = re.findall(r"\d+", str(dv["tuoi"]))
            age = sum(map(int, ages[:2])) / min(2, len(ages))
            group = "tre" if age < 18 else "cao" if age >= 60 else "truong_thanh"
            counts[group] += 1
            mid = viet._id_dai_van(khop.TT_SLUG.get(dv["thap_than_can"], "TY_KIEN"), str(dv["tuoi"]), dl.dl)
            assert any(t in row[-1] for t in dl.dl.kho[mid]["loi"])
            if group != "truong_thanh" and WORK.search(row[-1]):
                errors.append({"ma": dt["ma"], "tuoi": dv["tuoi"], "loi": row[-1]})
            assert "hơn năm trước" not in row[-1] and "Trong năm" not in row[-1]
            examples.setdefault(group, {"ma": dt["ma"], "tuoi": dv["tuoi"], "loi": row[-1]})
        mo_id = res["phieu_luan"]["chuong"][-1]["k"][0]["truong"]["y_luan_id"]
        dv = dt["dai_van_hien_tai"]
        assert mo_id == viet._id_dai_van(khop.TT_SLUG.get(dv["thap_than_can"], "TY_KIEN"), str(dv["tuoi"]), dl.dl)
        texts = [k["loi"] for k in res["phieu_luan"]["chuong"][-1]["k"]] + [r[-1] for r in rows]
        grams = Counter(viet._trich_4gram(" ".join(texts)))
        max_repeat = max(max_repeat, max(grams.values(), default=0))
    assert not errors, errors
    assert max_repeat <= 2, max_repeat
    report["dai_van_50_ca"] = {"so_ca": 50, "so_hang_theo_tuoi": dict(counts), "loi_khuyen_di_lam_o_tre_va_cao": errors, "max_lap_4gram_toan_chuong_10_ke_ca_bang": max_repeat, "mau": examples}
    protected = json.loads((HERE / "tep_bao_ve.json").read_text(encoding="utf-8"))
    assert all(hashlib.sha256((ROOT / p).read_bytes()).hexdigest() == sha for p, sha in protected.items())
    report["tep_bao_ve_khong_doi"] = len(protected)
    pairs = []
    chosen = {"nhat_chu_nguyet_lenh.yaml": ["BT.LOI.CANH.TI", "BT.LOI.KY.THIN"], "do_manh.yaml": ["BT.MANH.KHUYET.HOA", "BT.MANH.THAN.0"],
              "thap_than.yaml": ["BT.TT.LO.THANG.THUC_THAN", "BT.TT.THE.TT-02"], "quan_he.yaml": ["BT.QH.CHI.HOP.THANG_GIO", "BT.QH.CHI.HHP.THANG_GIO"],
              "luc_than.yaml": ["BT.LT.SAO.AN", "BT.LT.CC.QUAN_SAT"], "than_sat.yaml": ["BT.TS.KV.KHONG", "BT.TS.KV.NGAY"], "van_trinh.yaml": ["BT.VAN.LN.THIEN_TAI"]}
    for name, ids in chosen.items():
        old = {x["id"]: x for x in before[name]["muc_loi"]}
        new = {x["id"]: x for x in after[name]["muc_loi"]}
        for mid in ids:
            pairs.append({"noi": name, "id": mid, "truoc": old[mid]["loi"][0], "sau": new[mid]["loi"][0]})
    for mid in ["BT.TT.THE.TT-01", "BT.TT.THE.TT-08"]:
        old = next(x for x in before["thap_than.yaml"]["muc_loi"] if x["id"] == mid)
        new = dl.dl.kho[mid]
        pairs.append({"noi": "chanDung.net", "id": mid, "truoc": old["ly"], "sau": new["net_rieng"]})
    for suffix in ["TRE", "CAO"]:
        old = next(x for x in before["van_trinh.yaml"]["muc_loi"] if x["id"] == "BT.VAN.DV.CHINH_AN")
        pairs.append({"noi": "Đại vận theo tuổi", "id": suffix, "truoc": old["loi"][0], "sau": dl.dl.kho[f"BT.VAN.DV.CHINH_AN.{suffix}"]["loi"][0]})
    pairs += [{"noi": "so_y", "nguon_truoc": "Ví dụ lỗi trong đặc tả R15, mục 15A-2", "truoc": "sức mạnh bản mệnh ở mức thân nhược", "sau": khop.GIONG_DO_MANH["1"]},
              {"noi": "so_y", "nguon_truoc": "Ví dụ lỗi trong đặc tả R15, mục 15A-2", "truoc": "còn Thủy khá mỏng nên cần chú ý bồi đắp thêm qua sinh hoạt hằng ngày", "sau": dl.luan_mot_la_so(read_cases()[0])["bai"]["mo"][0]["khoi"][0]["text"]},
              {"noi": "tu-dien.ts:pha", "truoc": "Làm gián đoạn hoặc xô lệch phần nào sự trọn vẹn của một mối quan hệ hay kế hoạch đang yên ổn.", "sau": "Làm sứt mẻ hoặc trục trặc một việc hay mối quan hệ vốn đang yên ổn."}]
    assert len(pairs) == 20
    report["doi_chieu_20_cap"] = pairs
    r15 = json.loads((ROOT / "luan/bat_tu/kiem/r15_1/nguon_truoc.json").read_text(encoding="utf-8"))
    report["truoc_r15_1"] = {k: measures(v) for k, v in r15.items()}
    report["doi_chieu_suc_khoe_r15_1"] = [{"id": old["id"], "truoc": {k: old[k] for k in ["loi", "ly", "viec_nen_lam"]},
        "sau": {k: next(x for x in after["do_manh.yaml"]["muc_loi"] if x["id"] == old["id"])[k] for k in ["loi", "ly", "viec_nen_lam"]}}
        for old in r15["do_manh.yaml"]["muc_loi"] if old["id"].startswith("BT.SK.")]
    report["cham_truoc"] = json.loads((HERE / "cham_truoc.json").read_text(encoding="utf-8"))
    report["cham_sau"] = json.loads((ROOT / "luan/bat_tu/kiem/ket_qua_cham_50.json").read_text(encoding="utf-8"))
    out = ROOT / "luan/bat_tu/kiem/bao_cao_thong_ke_r15.json"
    out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print("R15.1 ĐẠT kỹ thuật: 334 mục; 12 chân dung; tuổi giữa chặng; 50 ca, toàn bảng Đại vận; 20 cặp + 13 mục sức khỏe; tệp bảo vệ không đổi.")
    print(json.dumps(report["dai_van_50_ca"], ensure_ascii=False)[:600])


if __name__ == "__main__":
    main()
