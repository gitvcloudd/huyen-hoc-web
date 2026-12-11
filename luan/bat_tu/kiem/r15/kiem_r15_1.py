"""Bảy cổng R15.1, 50 ca giả và ca biên; chạy lại được từ gốc kho."""
from pathlib import Path
from collections import Counter
from copy import deepcopy
import hashlib
import json
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[4]
sys.path[:0] = [str(ROOT / "luan/bat_tu/ghep"), str(ROOT / "luan/chung"), str(Path(__file__).parent)]
import bo_luan
import khop
import viet
from lint_chu import word_tokens
from kiem_va_thong_ke import read_cases, tables

OUT = ROOT / "luan/bat_tu/kiem/r15_1"


def strings(obj):
    if isinstance(obj, str):
        yield obj
    elif isinstance(obj, dict):
        for v in obj.values():
            yield from strings(v)
    elif isinstance(obj, list):
        for v in obj:
            yield from strings(v)


def main():
    OUT.mkdir(exist_ok=True)
    cases = read_cases()
    assert len(cases) == 50
    bo = bo_luan.BoLuanBatTu()
    matched = {d["ma"]: khop.khop_la_so(d, bo.dl) for d in cases}
    results = {d["ma"]: bo.luan_mot_la_so(d) for d in cases}
    output = subprocess.run(["node", "scripts/kiem/kiem_du_lieu_r15_1.mjs"], cwd=ROOT / "web", capture_output=True, text=True, encoding="utf-8")
    assert output.returncode == 0, output.stderr
    ts = json.loads(output.stdout)
    (OUT / "kiem_typescript.json").write_text(json.dumps(ts, ensure_ascii=False, indent=2), encoding="utf-8")
    gates = []

    def passed(no, name, detail):
        gates.append({"cong": no, "ten": name, "dat": True, "so_do": detail})
        print(f"ĐẠT {no}/7 · {name}: {detail}")

    assert ts["nac_5_muc"] == list(range(5))
    assert all(x["nac"] == x["mong_doi"] for x in ts["bat_tu_50"])
    passed(1, "Thanh đo thực tế TypeScript", "5/5 nấc; 50/50 ca đúng nhãn ngắn")

    banned = ["thuộc tiết", "phân công ranh giới", "bàn giao", "kiểm tra chéo", "thời gian đệm", "thủ tục hành chính", "thỏa thuận bằng văn bản", "trục khí", "cấp trên", "người duyệt"]
    texts = []
    environments = Counter()
    for d in cases:
        r = results[d["ma"]]
        k = matched[d["ma"]]
        texts.extend(strings(r["bai"]))
        texts.extend(strings(k["d3"]))
        texts.extend(x["doiThuong"] for x in k["co_che"])
        texts.extend(x["viecNenLam"] for x in r["phieu_luan"]["nam"])
        assert all("hai trụ" not in x["doiThuong"].lower() for x in k["co_che"])
        axis = k["d3"]["trục"]
        assert f"Trụ tháng {d['tu_tru'][1]['can']} {d['nguyet_lenh']['chi']}" in axis
        assert f"can tháng {d['thap_than_lo']['thang']}" in axis and d["nguyet_lenh"]["ban_khi"] in axis
        environments[k["d3"]["môi trường hợp"]] += 1
    blob = " ".join(texts).lower()
    assert not any(s in blob for s in banned), [s for s in banned if s in blob]
    dictionary = (ROOT / "web/src/lib/bat-tu/tu-dien.ts").read_text(encoding="utf-8")
    assert "Thổ ấm" not in dictionary and "tuổi thọ" not in dictionary
    assert "Thổ ẩm chứa Mộc Thủy" in dictionary
    assert len(environments) >= 3
    assert all(len(word_tokens(s)) <= 24 for group in viet.NHAC_QUAN_HE_NAM.values() for s in group)
    passed(2, "Câu đọc và trục nghề", f"0 chuỗi cấm; trục đúng 50/50; {len(environments)} hướng môi trường")

    phan_ngam = {"BT_GIA_01", "BT_GIA_07", "BT_GIA_13", "BT_GIA_15", "BT_GIA_16", "BT_GIA_18", "BT_GIA_27", "BT_GIA_32", "BT_GIA_49"}
    activated = {ma for ma, k in matched.items() if any(u["id"] == "BT.QH.PHAN_NGAM" for u in k["ung_vien"])}
    assert activated == phan_ngam, (activated, phan_ngam)
    for d in cases:
        ids = {x["id"] for x in matched[d["ma"]]["ung_vien"]}
        chi = {t["chi"] for t in d["tu_tru"]}
        du_hinh = any(group <= chi for group in [{"Tý", "Mão"}, {"Dần", "Tỵ", "Thân"}, {"Sửu", "Tuất", "Mùi"}])
        assert ("BT.QH.TAM_HINH" in ids) == du_hinh, (d["ma"], chi)
        if d["ngu_hanh"]["luc"].get("Thổ", 0) <= .07:
            assert "BT.SK.THO_LECH" not in ids
    # Ca âm tính hai chi, ca dương tính đủ ba chi, và vô lễ hình Tý–Mão.
    base = deepcopy(cases[0])
    base["quan_he_nguyen_cuc"] = [{"giua": "Năm - Tháng", "chi_tiet": ["Dần Tỵ tương hình (thuộc tam hình)"]}]
    base["to_hop_ba_chu"] = []
    def ids_of(d):
        return {u["id"] for u in khop.khop_la_so(d, bo.dl)["ung_vien"]}
    assert "BT.QH.TAM_HINH" not in ids_of(base)
    assert "BT.QH.CHI.HHP.NAM_THANG" in ids_of(base)
    base["to_hop_ba_chu"] = ["Đủ tam hình Dần Tỵ Thân"]
    assert "BT.QH.TAM_HINH" in ids_of(base)
    base["to_hop_ba_chu"] = []
    base["quan_he_nguyen_cuc"][0]["chi_tiet"] = ["Tý Mão tương hình"]
    assert "BT.QH.TAM_HINH" in ids_of(base)
    passed(3, "Phản Ngâm, Tam Hình và Thổ lệch", "9/9 Phản Ngâm; đủ ca dương/âm Tam Hình; không gắn Thổ dày cho Thổ mỏng")

    winters = 0
    for d in cases:
        if d["nguyet_lenh"]["chi"] in {"Hợi", "Tý", "Sửu"}:
            winters += 1
            assert "BT.TS.MT.NONG" not in ids_of(d)
    # Ranh giới điều hòa từng mùa; không chỉ thử phân bố vô tình có trong 50 ca.
    for chi, hoa, thuy, expected in [("Sửu", .28, .1, "CAN"), ("Sửu", .279, .1, "LANH"), ("Ngọ", .5, .28, "CAN"), ("Ngọ", .5, .279, "NONG"), ("Mão", .34, .149, "NONG"), ("Mão", .34, .15, "CAN"), ("Dậu", .149, .34, "LANH"), ("Dậu", .15, .34, "CAN")]:
        d = deepcopy(cases[0]); d["nguyet_lenh"]["chi"] = chi
        d["ngu_hanh"]["luc"].update({"Hỏa": hoa, "Thủy": thuy})
        assert {x for x in ids_of(d) if x.startswith("BT.TS.MT.")} == {f"BT.TS.MT.{expected}"}
    passed(4, "Mùa sinh và hành điều hòa", f"{winters} ca mùa đông đúng; 8 ca biên .28/.34/.15 đúng")

    meta = ["không dựa vào số lượng một hành", "tự suy ra bệnh từ sự phân bố", "không tự giải thích bằng tiết khí", "không dùng để đánh giá tình trạng tim mạch", "không xác định chức năng thận", "bù đủ lượng nước", "uống nước", "uống đủ nước"]
    health = [x for mid, x in bo.dl.kho.items() if mid.startswith("BT.SK.")]
    assert len(health) == 13
    for x in health:
        body = " ".join(x["loi"] + [x["ly"], x["viec_nen_lam"]]).lower()
        assert not any(s in body for s in meta), x["id"]
    assert "giấc ngủ" in bo.dl.kho["BT.SK.YEU.THUY"]["ly"] and "lưng chân" in " ".join(bo.dl.kho["BT.SK.YEU.THUY"]["loi"])
    passed(5, "Chương 7 đồng bộ", "13/13 mục; 0 rào đón lặp, 0 bù Thủy bằng nước")

    edges = [("4–14", ".TRE"), ("10-20", ".TRE"), ("16–26", ""), ("17–27", ""), ("56-66", ".CAO"), ("60–70", ".CAO"), ("17", ".TRE"), ("18", ""), ("60", ".CAO")]
    for age, suffix in edges:
        for slug in khop.TT_SLUG.values():
            assert viet._id_dai_van(slug, age, bo.dl) == f"BT.VAN.DV.{slug}{suffix}"
    groups = Counter()
    for d in cases:
        rows = next(tables(results[d["ma"]]["bai"]["chuong"][-1]["muc"]))["hang"]
        for dv, row in zip(d["ds_dai_van"], rows):
            age = viet._tuoi_giua_chang(dv["tuoi"])
            group = "tre" if age < 18 else "cao" if age >= 60 else "truong_thanh"
            groups[group] += 1
            if age < 18:
                assert not any(s.lower() in row[-1].lower() for s in ["xây dựng nếp sống chung", "bạn đồng hành", "Mối gắn bó lâu năm", "Khác biệt về cách sống"])
    passed(6, "Tuổi giữa chặng và câu nối trẻ", dict(groups))

    for r in results.values():
        pl = r["phieu_luan"]
        assert pl["chanDung"][0]["net"] != pl["dinhGiong"]
        assert all(x["khongPhai"].endswith(".") and ".." not in x["khongPhai"] for x in pl["chanDung"])
    # Ép nhánh dự phòng: cả đoạn lõi nhiều câu và chỉ một câu đều giữ tiêu đề khác nét riêng.
    d = deepcopy(cases[0]); d["ngu_hanh"]["the_tinh_cach_may"] = []
    fallback = khop.DuLieuBatTu()
    k = khop.khop_la_so(d, fallback)
    assert k["chan_dung"][0]["net"] != fallback.kho[k["core_id"]]["loi"][0].split(". ")[0] + "."
    core = fallback.kho[k["core_id"]]
    core["loi"] = ["Bạn giữ chữ tín."]
    assert khop.khop_la_so(d, fallback)["chan_dung"][0]["net"] != "Bạn giữ chữ tín."
    assert len(ts["than_chu_12_tuoi"]) == 12
    protected = json.loads((OUT / "tep_bao_ve.json").read_text(encoding="utf-8"))
    allowed = {"web\\src\\lib\\tuvi\\core.ts", "web\\src\\components\\tuvi\\LaSo.tsx"}
    assert all(hashlib.sha256((ROOT / p).read_bytes()).hexdigest() == sha for p, sha in protected.items() if p not in allowed)
    old = (OUT / "core.ts").read_text(encoding="utf-8")
    assert old.replace('const THAN_CHU = ["Hỏa Tinh",', 'const THAN_CHU = ["Linh Tinh",', 1) == (ROOT / "web/src/lib/tuvi/core.ts").read_text(encoding="utf-8")
    old = (OUT / "LaSo.tsx").read_text(encoding="utf-8")
    assert old.replace('{m.thanChu} ({m.palaces[m.body].chi})', '{m.thanChu} (tuổi {m.namCC.split(" ")[1]})', 1) == (ROOT / "web/src/components/tuvi/LaSo.tsx").read_text(encoding="utf-8")
    passed(7, "Chân dung, Thân chủ Nam phái và vùng bảo vệ", f"50/50; 12 tuổi đúng; {len(protected)-2} tệp nguyên vẹn; đúng hai ngoại lệ Tử Vi")
    report = {"goi": "R15.1", "dat": len(gates), "tong": 7, "cong": gates, "moi_truong_50_ca": dict(environments), "phan_ngam": sorted(activated), "tuoi_giua_chang": dict(groups)}
    (OUT / "ket_qua_r15_1.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print("R15.1: 7/7 nhóm kiểm đạt.")


if __name__ == "__main__":
    main()
