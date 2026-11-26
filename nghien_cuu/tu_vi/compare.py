"""So bộ tham chiếu Tân Biên với Nhật Nguyệt (mặc định) và iztro trên nhiều lá số ngẫu nhiên."""
import json, random, subprocess, sys, collections, datetime
sys.path.insert(0, "nn/python")
import nhatnguyet.tu_vi_lap_so as NN
import ref_tanbien as R

N = int(sys.argv[1]) if len(sys.argv) > 1 else 3000
rng = random.Random(2026)
start, end = datetime.date(1930, 1, 1), datetime.date(2030, 12, 31)
cases = []
for _ in range(N):
    dt = start + datetime.timedelta(days=rng.randrange((end - start).days))
    cases.append({"d": dt.day, "m": dt.month, "y": dt.year, "h": rng.randrange(12), "g": rng.choice(["Nam", "Nữ"])})
# thêm các ngày biết là lịch Việt khác lịch Trung (đầu năm)
for s in ["1985-01-21", "1985-02-20", "2007-02-17", "1968-01-29", "2027-02-06", "2030-02-02", "1943-02-04"]:
    y, m, d = map(int, s.split("-"))
    for h in (0, 6):
        cases.append({"d": d, "m": m, "y": y, "h": h, "g": "Nam"})

NN_ALIAS = {"Bác Sỹ": "Bác Sĩ", "Tràng Sinh": "Trường Sinh", "Thiên Diêu": "Thiên Riêu"}
IZ_ALIAS = {"Phụng Các": "Phượng Các", "Thiên Diêu": "Thiên Riêu", "Đài Phụ": "Thai Phụ", "Hàm Trì": "Đào Hoa",
            "Niên Giải": "Giải Thần", "Bác Sỹ": "Bác Sĩ", "Lực Sỹ": "Lực Sĩ"}
IZ_SKIP = {"Giải Thần"}  # iztro 'Giải Thần' (解神, theo tháng) không phải Giải Thần của Tân Biên; dùng 'Niên Giải'
CHI = R.CHI

json.dump(cases, open("cases.json", "w"))
subprocess.run(["node", "iz.mjs", "cases.json", "iz_out.json"], check=True)
iz = json.load(open("iz_out.json"))

stat = {"NN": collections.defaultdict(lambda: [0, 0]), "IZ": collections.defaultdict(lambda: [0, 0])}
ex = {"NN": collections.defaultdict(list), "IZ": collections.defaultdict(list)}
lunar_diff = {"NN": 0, "IZ": 0}
lunar_ex = []
missing = {"NN": collections.Counter(), "IZ": collections.Counter()}


def rec(lib, key, ok, info):
    stat[lib][key][1] += 1
    if ok:
        stat[lib][key][0] += 1
    elif len(ex[lib][key]) < 3:
        ex[lib][key].append(info)


for c, izc in zip(cases, iz):
    ref = R.chart(c["d"], c["m"], c["y"], c["h"], c["g"])
    tag = f"{c['y']}-{c['m']:02d}-{c['d']:02d} h{c['h']} {c['g']}"
    # ---------------- Nhật Nguyệt
    n = NN.lap_la_so_tu_vi("", c["g"], c["d"], c["m"], c["y"], c["h"])
    la = n["ngaySinhAm"]
    if (la["year"], la["month"], la["day"], la["leap"]) != ref["lunar"]:
        lunar_diff["NN"] += 1
    pos = {}
    bright = {}
    hoa = {}
    tuan, triet = [], []
    for cu in n["cung"]:
        if cu["tuanTrung"]:
            tuan.append(cu["viTri"])
        if cu["trietLo"]:
            triet.append(cu["viTri"])
        for s in cu["sao"]:
            name = NN_ALIAS.get(s["ten"], s["ten"])
            if s["loai"] == "thai-tue" and name == "Phúc Đức":
                name = "Phúc Đức (Thái Tuế)"
            pos.setdefault(name, cu["viTri"])
            if s.get("mieuVuong"):
                bright[name] = s["mieuVuong"]
            if s.get("tuHoa"):
                hoa[s["tuHoa"]] = name
    rs = dict(ref["stars"])
    rs["Phúc Đức (Thái Tuế)"] = rs.pop("Phúc Đức")
    rec("NN", "Mệnh/Thân", (n["cungMenh"], n["cungThan"]) == (ref["menh"], ref["than"]), tag)
    rec("NN", "Cục", n["cuc"] == ref["cuc"], tag)
    for s, p in rs.items():
        if s not in pos:
            missing["NN"][s] += 1
            continue
        rec("NN", s, pos[s] == p, f"{tag}: ref {CHI[p]} lib {CHI[pos[s]]}")
    for s, b in ref["bright"].items():
        rec("NN", "miếu hãm chính tinh", bright.get(s, "").startswith(b[:3]), f"{tag}: {s} ref {b} lib {bright.get(s)}")
    for k, s in ref["tu_hoa"].items():
        rec("NN", "Tứ Hóa " + ("can Canh" if ref["year"][0] == "Canh" else "can khác"), hoa.get(k) == s, f"{tag} {ref['year']}: {k} ref {s} lib {hoa.get(k)}")
    rec("NN", "Tuần", sorted(tuan) == sorted(ref["tuan"]), tag)
    rec("NN", "Triệt", sorted(triet) == sorted(ref["triet"]), tag)

    # ---------------- iztro
    lun = izc["lunar"]
    ipos, ibright, ihoa = {}, {}, {}
    for p in izc["pal"]:
        b = CHI.index(p["branch"])
        for s in p["stars"]:
            if s["n"] in IZ_SKIP:
                continue
            name = IZ_ALIAS.get(s["n"], s["n"])
            ipos.setdefault(name, b)
            if s.get("b"):
                ibright[name] = s["b"]
            if s.get("mu"):
                ihoa["Hóa " + s["mu"]] = name
        ipos.setdefault("ring_cs_" + p["cs"], b)
        ipos.setdefault("ring_bs_" + IZ_ALIAS.get(p["bs"], p["bs"]), b)
    rec("IZ", "Mệnh/Thân", (CHI.index(izc["soul"]), CHI.index(izc["body"])) == (ref["menh"], ref["than"]), tag + " " + lun)
    cucname = {2: "Thủy", 3: "Mộc", 4: "Kim", 5: "Thổ", 6: "Hỏa"}[ref["cuc"]]
    rec("IZ", "Cục", izc["five"].startswith(cucname), tag)
    for s, p in rs.items():
        key = s
        if s in R.TRANG_SINH_RING:
            key = "ring_cs_" + s
        elif s in R.BAC_SI_RING:
            key = "ring_bs_" + s
        if key not in ipos:
            missing["IZ"][s] += 1
            continue
        rec("IZ", s, ipos[key] == p, f"{tag}: ref {CHI[p]} lib {CHI[ipos[key]]}")
    for s, b in ref["bright"].items():
        rec("IZ", "miếu hãm chính tinh", ibright.get(s, "").startswith(b[:3]), f"{tag}: {s} ref {b} lib {ibright.get(s)}")
    for k, s in ref["tu_hoa"].items():
        rec("IZ", "Tứ Hóa " + ("can Canh" if ref["year"][0] == "Canh" else "can khác"), ihoa.get(k) == s, f"{tag}: {k} ref {s} lib {ihoa.get(k)}")

out = {"N": len(cases), "lunar_diff_NN": lunar_diff["NN"], "stat": {}, "examples": {}, "missing": {}}
for lib in ("NN", "IZ"):
    out["stat"][lib] = {k: v for k, v in stat[lib].items()}
    out["examples"][lib] = {k: v for k, v in ex[lib].items()}
    out["missing"][lib] = dict(missing[lib])
json.dump(out, open("compare_result.json", "w"), ensure_ascii=False, indent=1)
for lib in ("NN", "IZ"):
    print(f"\n===== {lib} =====")
    bad = [(k, v) for k, v in stat[lib].items() if v[0] != v[1]]
    good = [k for k, v in stat[lib].items() if v[0] == v[1]]
    print(f"Khớp 100%: {len(good)} mục")
    for k, (a, t) in sorted(bad, key=lambda x: x[1][0] / x[1][1]):
        print(f"  {k:28s} {a}/{t} ({100*a/t:.1f}%)  vd: {ex[lib][k][:2]}")
    print("Không có trong thư viện:", sorted(missing[lib]))
print("\nLịch âm NN khác HND:", lunar_diff["NN"])
