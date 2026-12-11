#!/usr/bin/env python3
"""Kiểm thử cho lint_chu.py theo WP2 (05_CHUAN_TIENG_VIET_VA_AUDIT.md mục 5.3 và 7)."""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import lint_chu  # noqa: E402

CAU_TRUOC_05_MUC_5_3 = [
    "Về con người bạn, Tử Vi tọa thủ cho thấy một nét riêng khó lẫn.",
    "Sao đóng ở miếu địa, chỗ sáng nhất, vì vậy mặt tốt dễ phát huy và ít bị kéo xuống.",
    "nền đỡ khá dày, việc thuộc cung này thường có người giúp và dễ thành",
    "trở lực nhiều hơn trợ lực, nên đi chậm và chắc",
    "Có hóa Kỵ trong cung nên những quyết định lớn ở mảng này nên hỏi thêm người tin cậy trước khi làm.",
    "Khi vận thuận, mạnh dạn nhận thêm việc, vì đỡ lưng ở tam phương khá vững.",
]

CAU_SAU_05_MUC_5_3 = [
    "Bạn có dáng của người đứng đầu: tự trọng, quen tự quyết, không thích bị sai bảo.",
    "Ở mảng này bạn hay gặp người giúp, việc thường xuôi.",
    "Mảng này hay gặp cản trở hơn là thuận lợi, nên làm từng bước, đừng vội.",
    "Đây là mảng dễ vướng nhất của bạn. Việc lớn ở đây nên bàn với người mình tin trước khi quyết.",
    "Lúc mọi thứ thuận, cứ nhận thêm việc: bạn có đủ người và điều kiện đứng sau.",
]

CAU_CHAN_BO_SUNG = [
    ("tu_nhay_cam", "Đương số yểu tử, sau này dễ góa chồng và lâm vào cảnh tù tội."),
    ("cau_41_chu", " ".join(["tốt"] * 42) + "."),
    ("chua_soat", "Bạn sống ngay thẳng và giữ chữ tín với mọi người."),
]


def main() -> int:
    ok = True
    # R15: chặn đúng lỗi đã duyệt, giữ các cụm chuẩn và chỉ cảnh báo lặp khuôn.
    for text in ["bấm nút chốt việc", "có độ giữ lại", "ở mức thân nhược", "ở mức thân vượng",
                 "cách máy ứng viên", "chỉ chỉ", "lò lửa đầu hè", "đất ẩm cuối xuân", "nước đầu xuân tưới"]:
        assert lint_chu.lint_text(text)["chan"], text
    for text in ["tính liền mạch", "chuyển giao giữa các giai đoạn", "tính tự chủ công việc",
                 "sự cạnh tranh ngang hàng", "nhu cầu kết nối lại"]:
        assert not lint_chu.lint_text(text)["chan"], text
    sample = [{"loi": ["Bạn làm việc rõ ràng. Cách này giúp mọi người yên tâm."]}] * 10
    assert len(lint_chu.canh_bao_khuon(sample, "mau")) == 2
    assert lint_chu.canh_bao_khuon(sample[:9], "mau") == []
    print("R15: 9 cụm chặn, 5 cụm giữ, 2 ngưỡng cảnh báo: PASS")
    print("=== Kiểm tra các câu TRƯỚC (bắt buộc bị CHẶN) ===")
    for i, c in enumerate(CAU_TRUOC_05_MUC_5_3, 1):
        res = lint_chu.lint_text(c, context_label=f"truoc_{i}")
        passed = len(res["chan"]) > 0
        print(f"  [{'PASS' if passed else 'FAIL'}] truoc_{i}: {len(res['chan'])} lỗi chặn ({[x['loai'] for x in res['chan']]})")
        if not passed:
            ok = False

    print("=== Kiểm tra các câu SAU (bắt buộc QUA 0 lỗi chặn) ===")
    for i, c in enumerate(CAU_SAU_05_MUC_5_3, 1):
        res = lint_chu.lint_text(c, context_label=f"sau_{i}")
        passed = len(res["chan"]) == 0
        print(f"  [{'PASS' if passed else 'FAIL'}] sau_{i}: chan={len(res['chan'])} cb={len(res['canh_bao'])} {res['chan']}")
        if not passed:
            ok = False

    print("=== Kiểm tra các lỗi chặn bổ sung ===")
    for name, c in CAU_CHAN_BO_SUNG:
        res = lint_chu.lint_text(
            c,
            soat_trung_thanh="sua" if name == "chua_soat" else "dat",
            check_soat=(name == "chua_soat"),
            context_label=name,
        )
        passed = len(res["chan"]) > 0
        print(f"  [{'PASS' if passed else 'FAIL'}] {name}: {[x['loai'] for x in res['chan']]}")
        if not passed:
            ok = False

    print("=== Kiểm tra cau_noi.yaml ===")
    res_cn = lint_chu.lint_yaml_file(Path(__file__).resolve().parent / "cau_noi.yaml")
    print(f"  cau_noi.yaml: checked={res_cn['checked']}, chan={len(res_cn['chan'])}, cb={len(res_cn['canh_bao'])}")
    if res_cn["chan"]:
        print("  FAIL:", res_cn["chan"])
        ok = False

    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
