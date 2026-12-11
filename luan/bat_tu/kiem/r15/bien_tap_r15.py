"""Áp bản biên tập có mã mục, giữ cú pháp YAML phẳng của kho lời."""
from pathlib import Path
import json
import sys
from copy import deepcopy

ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "luan/chung"))
from lint_chu import parse_simple_yaml  # noqa: E402

CHAN_DUNG = {
    "01": ("Bạn cư xử chừng mực, biết dung hòa và khiến người khác yên tâm vì sự ổn định của mình.", "người chỉ biết chiều lòng người khác và thiếu chính kiến."),
    "02": ("Bạn rộng rãi khi vui nhưng dễ khắt khe từng chi tiết lúc cảm thấy bị tổn thương.", "lúc nào cũng hào phóng hoặc lúc nào cũng so đo."),
    "03": ("Bạn điềm tĩnh và nghiêm túc, nhưng bực bội tích tụ lâu vẫn có thể bất ngờ bộc phát.", "người không biết giận hay không cần được chia sẻ."),
    "04": ("Bạn nhiệt tình, thẳng thắn và thường phản ứng mạnh khi bị cản trở hoặc thách thức trực diện.", "lúc nào cũng muốn gây gổ, dù không bị cản trở hay thách thức."),
    "04Q": ("Bạn thường cởi mở, hăng hái; sự thiếu kiên nhẫn dễ lộ rõ khi việc dồn dập hoặc phải chờ lâu.", "lúc bình thường cũng nóng nảy và khó gần."),
    "05": ("Bạn nhanh ý và linh hoạt, bề ngoài mềm mỏng nhưng khá kiên định với điều đã suy xét kỹ.", "yếu đuối hoặc dễ đổi lập trường chỉ vì nói năng mềm mỏng."),
    "06": ("Bạn dễ phản ứng cứng và quyết vội khi bị dồn ép, rồi nhận ra có thể xử lý nhẹ hơn.", "cố tình muốn làm người khác tổn thương mỗi khi phản ứng quá mạnh."),
    "07": ("Bạn lịch thiệp, biết nhường nhịn mà vẫn giữ được điều mình tin là đúng trong những việc quan trọng.", "không có lập trường riêng chỉ vì biết nhường nhịn."),
    "08": ("Bạn cân nhắc nhiều mặt trước việc lớn, nhưng càng mệt mỏi càng dễ do dự hoặc đổi ý.", "thiếu năng lực hay muốn trốn trách nhiệm mỗi khi chưa dứt khoát."),
    "09": ("Bạn có nguyên tắc, biết sắp xếp và quyết đoán, đồng thời vẫn chu đáo với hoàn cảnh người khác.", "lạnh lùng hoặc không biết cảm thông chỉ vì giữ nguyên tắc rõ ràng."),
    "10": ("Bạn hiểu tâm lý và thích nghi nhanh, nhưng dễ đổi hướng nếu quá thuận theo hoàn cảnh bên ngoài.", "cố tình gian dối mỗi khi việc làm chưa khớp hết với lời nói."),
    "11": ("Bạn cởi mở, tiếp thu nhanh và thường muốn biến điều vừa hiểu thành việc làm cụ thể ngay.", "luôn hấp tấp hay bỏ qua suy xét chỉ vì bắt tay vào làm nhanh."),
}


def scalar(v):
    if isinstance(v, str):
        return json.dumps(v, ensure_ascii=False)
    return json.dumps(v, ensure_ascii=False)


def emit(v, level=0):
    lines = []
    pad = " " * level
    if isinstance(v, dict):
        for k, value in v.items():
            if isinstance(value, (dict, list)) and value:
                lines.append(f"{pad}{k}:")
                lines.extend(emit(value, level + 2))
            else:
                lines.append(f"{pad}{k}: {scalar(value)}")
    elif isinstance(v, list):
        for value in v:
            if isinstance(value, dict):
                child = emit(value, level + 2)
                lines.append(pad + "- " + child[0].lstrip())
                lines.extend(child[1:])
            else:
                lines.append(pad + "- " + scalar(value))
    return lines


def save(name, data):
    p = ROOT / "luan/bat_tu/loi" / name
    text = "# R15: lời đọc đã biên tập; căn cứ và điều kiện khớp giữ nguyên.\n" + "\n".join(emit(data)) + "\n"
    assert parse_simple_yaml(text) == data, name
    p.write_text(text, encoding="utf-8")


def main():
    edits = {}
    for line in (Path(__file__).parent / "loi_bien_tap.tsv").read_text(encoding="utf-8").splitlines():
        if line.strip():
            key, text = line.split("\t", 1)
            assert key not in edits, key
            edits[key] = text.split(" || ")
    for line in (Path(__file__).parent / "phuong_an_them.tsv").read_text(encoding="utf-8").splitlines():
        key, text = line.split("\t", 1)
        edits[key].append(text)
    for p in (ROOT / "luan/bat_tu/loi").glob("*.yaml"):
        data = parse_simple_yaml(p.read_text(encoding="utf-8"))
        if p.name == "van_trinh.yaml":
            known = {x["id"] for x in data["muc_loi"]}
            for item in list(data["muc_loi"]):
                if item["id"].startswith("BT.VAN.DV.") and item["id"].count(".") == 3:
                    for suffix, age in [("TRE", "Học hành, gia đình, bạn bè và tập tự lập trước tuổi trưởng thành."), ("CAO", "Sinh hoạt vừa sức, người thân, con cháu và truyền lại kinh nghiệm ở tuổi cao niên.")]:
                        key = item["id"] + "." + suffix
                        if key not in known:
                            new = deepcopy(item)
                            new.update(id=key, ly=age)
                            data["muc_loi"].append(new)
                            known.add(key)
        changed = 0
        for item in data["muc_loi"]:
            if item["id"] in edits:
                item["loi"] = edits[item["id"]]
                item["soat"].update(nguoi_soat="codex-r15", ngay="2026-12-11", tu_nhien=4)
                if item["id"].startswith("BT.TT.THE."):
                    item["net_rieng"], item["khong_phai"] = CHAN_DUNG[item["id"].split("TT-")[1]]
                if item["id"].startswith("BT.VAN.DV."):
                    item["ly"] = item["loi"][0].split(". ")[0] + "."
                changed += 1
            # Những lời khuyên phụ cũng hiển thị trong căn cứ; không để sót giọng công sở.
            if "viec_nen_lam" in item:
                item["viec_nen_lam"] = item["viec_nen_lam"].replace("chỉ chỉ thẳng", "chỉ ra").replace("tiền mặt thanh khoản", "tiền có thể dùng ngay").replace("tích sản", "dành dụm").replace("tiêu chuẩn nghiệm thu", "cách đánh giá kết quả").replace("tiêu chí nghiệm thu sản phẩm", "yêu cầu chất lượng").replace("biên bản nghiệm thu", "kết quả đã thống nhất").replace("giữ ranh giới rõ", "giữ sự chừng mực")
        if changed:
            save(p.name, data)
            print(p.name, changed)


if __name__ == "__main__":
    main()
