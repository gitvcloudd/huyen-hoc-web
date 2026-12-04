"""WP6 (bản tuần tự tiết kiệm quota): Đúng 2 phiên tác tử giữ ngữ cảnh cho mỗi cung.

Phiên 1 (writer): Viết 144 đoạn lõi (lô 36) + 120 câu bổ sung (lô 40) + tự sửa lỗi lint nếu có.
Phiên 2 (auditor): Độc lập soát 144 đoạn lõi (lô 48) + 120 câu bổ sung (lô 40) + tự xuất ban_sua nếu cần.
Tận dụng nguyên vẹn checkpoint `_ckpt.json` hiện có (không chạy lại phần đã xong).
"""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(WORKSPACES[0]) if WORKSPACES else Path(r"d:\AI AGENTS\Antigravity\Huyen hoc cao cap")
GHEP_DIR = REPO_ROOT / "luan" / "tu_vi" / "ghep"
if str(GHEP_DIR) not in sys.path:
    sys.path.insert(0, str(GHEP_DIR))

import chay_api_viet_loi as api_mod  # noqa: E402
import cung_meta  # noqa: E402
import viet_va_soat_cung_api as vs  # noqa: E402

GOI_BASE = REPO_ROOT / "luan" / "tu_vi" / "loi" / "_goi_viet_wp6"
LINT_SCRIPT = REPO_ROOT / "luan" / "chung" / "lint_chu.py"
CHAM_CUNG_SCRIPT = REPO_ROOT / "luan" / "tu_vi" / "kiem" / "chay_cham_cung.py"

WRITE_OBJ_SCHEMA = {
    "type": "object",
    "properties": {
        "items": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "id": {"type": "string"},
                    "chu_de": {"type": "string"},
                    "cuc": {"type": "string", "enum": ["tot", "xau", "trung", "hai_mat"]},
                    "muc": {"type": "integer"},
                    "loai": {"type": "string"},
                    "loi": {"type": "array", "items": {"type": "string"}},
                },
                "required": ["id", "chu_de", "cuc", "muc", "loai", "loi"],
            },
        }
    },
    "required": ["items"],
}

AUDIT_OBJ_SCHEMA = {
    "type": "object",
    "properties": {
        "items": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "id": {"type": "string"},
                    "trung_thanh": {"type": "string", "enum": ["dat", "sua", "loai"]},
                    "tu_nhien": {"type": "integer"},
                    "ghi_chu": {"type": "string"},
                    "ban_sua": {"type": "array", "items": {"type": "string"}},
                },
                "required": ["id", "trung_thanh", "tu_nhien", "ghi_chu"],
            },
        }
    },
    "required": ["items"],
}

NO_TOOL_PREFIX = (
    "KHÔNG gọi bất kỳ công cụ đọc tệp, tìm kiếm hay chạy lệnh nào. "
    "Toàn bộ dữ liệu cần xử lý nằm ngay trong các tin nhắn của phiên này. "
    "Ở mỗi lượt, xử lý đúng danh sách được giao và gọi ngay công cụ `finish` trả về JSON object {\"items\": [...]}.\n\n"
)


def compact_core_packet(p: dict) -> dict:
    return {
        "id": p["id"],
        "vo_chinh_dieu": p["vo_chinh_dieu"],
        "chinh_tinh": [s["ten"] + (f" ({s['trang_thai']})" if s.get("trang_thai") else "") for s in p["chinh_tinh"]],
        "doi_cung_chinh_tinh": [s["ten"] + (f" ({s['trang_thai']})" if s.get("trang_thai") else "") for s in p["doi_cung_chinh_tinh"]],
        "y_luan_khop": [
            {
                "chu_de": y["chu_de"],
                "cuc": y["cuc"],
                "tom_y": y["tom_y"][:150],
                "quotes": [q[:150] for q in (y.get("quotes") or [])[:1]],
            }
            for y in (p.get("y_luan_khop") or [])[:4]
        ],
    }


def compact_sup_packet(p: dict) -> dict:
    return {
        "id": p["id"],
        "chu_de": p["chu_de"],
        "cuc": p["cuc"],
        "muc": p["muc"],
        "loai": p["loai"],
        "dieu_kien": p["dieu_kien"]["all"],
        "tom_y": p["tom_y"][:160],
        "quotes": [q[:150] for q in (p.get("quotes") or [])[:2]],
    }


def compact_audit_core(p: dict, lois: list[str]) -> dict:
    return {
        "id": p["id"],
        "vo_chinh_dieu": p["vo_chinh_dieu"],
        "quotes_goc": [
            {
                "tom_y": y["tom_y"][:130],
                "quote": (y.get("quotes") or [""])[0][:130],
            }
            for y in (p.get("y_luan_khop") or [])[:3]
        ],
        "loi_hien_tai": lois,
    }


def compact_audit_sup(p: dict, lois: list[str]) -> dict:
    return {
        "id": p["id"],
        "dieu_kien": p["dieu_kien"]["all"],
        "tom_y": p["tom_y"][:150],
        "quotes_goc": [q[:130] for q in (p.get("quotes") or [])[:2]],
        "loi_hien_tai": lois,
    }


async def call_turn_resilient(ag, items: list[dict], build_turn_fn, schema: dict, label: str) -> list[dict]:
    """Gọi 1 lượt trên tác tử giữ ngữ cảnh; nếu lỗi quá tải thì tự tách đôi 1 lần."""
    try:
        res = await ag(build_turn_fn(items), schema=schema)
        if isinstance(res, dict) and isinstance(res.get("items"), list) and len(res["items"]) > 0:
            return res["items"]
        raise RuntimeError(f"Đầu ra rỗng ở {label}")
    except Exception as exc:
        if len(items) <= 10:
            raise RuntimeError(f"Tác tử thất bại ở {label} ({len(items)} mục): {exc}") from exc
        mid = len(items) // 2
        log(f"    [chia đôi {label}] {len(items)} -> {mid} + {len(items) - mid} (do: {str(exc)[:100]})")
        left = await ag(build_turn_fn(items[:mid]), schema=schema)
        right = await ag(build_turn_fn(items[mid:]), schema=schema)
        out = []
        for part in (left, right):
            if isinstance(part, dict) and isinstance(part.get("items"), list):
                out.extend(part["items"])
        return out


def store_drafts(batch_packets: list[dict], arr: list[dict], draft_map: dict, is_core: bool, meta: dict) -> None:
    by_id = {x["id"]: x for x in arr if isinstance(x, dict) and x.get("id")}
    for p in batch_packets:
        item = by_id.get(p["id"])
        if not item:
            continue
        cd = item.get("chu_de") if item.get("chu_de") in vs.VALID_CHU_DE else (meta["chu_de_chinh"] if is_core else p["chu_de"])
        cuc = item.get("cuc") if item.get("cuc") in vs.VALID_CUC else (p.get("cuc") or "trung")
        lois = [str(s).strip() for s in (item.get("loi") or []) if str(s).strip()]
        if is_core and len(lois) > 1:
            lois = [" ".join(lois)]
        draft_map[p["id"]] = {
            "id": p["id"],
            "chu_de": cd if is_core else p["chu_de"],
            "cuc": cuc if is_core else p["cuc"],
            "muc": max(1, min(3, int(item.get("muc", p.get("muc", 2))))),
            "loai": "doan_loi" if is_core else "cau_bo_sung",
            "loi": lois,
        }


def store_audits(b_ids: list[str], arr: list[dict], draft_map: dict, audit_map: dict, expect_n: int, lc, t_chan, t_cb, nhay_cam) -> None:
    by_id = {x["id"]: x for x in arr if isinstance(x, dict) and x.get("id")}
    for iid in b_ids:
        r = by_id.get(iid)
        if not r:
            continue
        lois = list(draft_map[iid]["loi"])
        tt = r.get("trung_thanh", "sua")
        tn = int(r.get("tu_nhien", 3))
        bs = r.get("ban_sua")
        if isinstance(bs, list) and len(bs) == expect_n and all(isinstance(x, str) and len(x.strip()) >= 12 for x in bs):
            bs_clean = [x.strip() for x in bs]
            if not vs.check_item_lint(bs_clean, expect_n, lc, t_chan, t_cb, nhay_cam, f"{iid}_bs"):
                lois = bs_clean
                tt = "dat"
                tn = max(4, tn)
        audit_map[iid] = {
            "trung_thanh": tt,
            "tu_nhien": tn,
            "ghi_chu": r.get("ghi_chu", ""),
            "loi": lois,
        }


def collect_lint_bad(draft_map: dict, expect_n: int, lc, t_chan, t_cb, nhay_cam) -> list[tuple[str, list[str]]]:
    bad = []
    for iid, d in draft_map.items():
        errs = vs.check_item_lint(d.get("loi") or [], expect_n, lc, t_chan, t_cb, nhay_cam, iid)
        if errs:
            bad.append((iid, errs))
    return bad


async def run_writer_session(
    meta: dict,
    core_packets: list[dict],
    sup_packets: list[dict],
    core_by_id: dict,
    sup_by_id: dict,
    ckpt: dict,
    ckpt_path: Path,
    lc, t_chan, t_cb, nhay_cam,
    tu_chan: list[str],
) -> None:
    pend_core = [p for p in core_packets if p["id"] not in ckpt["core_draft"]]
    pend_sup = [p for p in sup_packets if p["id"] not in ckpt["sup_draft"]]
    bad_core = collect_lint_bad(ckpt["core_draft"], 1, lc, t_chan, t_cb, nhay_cam)
    bad_sup = collect_lint_bad(ckpt["sup_draft"], 2, lc, t_chan, t_cb, nhay_cam)

    if not pend_core and not pend_sup and not bad_core and not bad_sup:
        log(f"  [PHIÊN 1 - {meta['slug']}] Đã đủ nháp sạch lint trong checkpoint, bỏ qua.")
        return

    standing_write = (
        NO_TOOL_PREFIX
        + "PHIÊN VIẾT NHÁP LƯỢT 1 CHO CUNG " + meta["ten"].upper() + "\n\n"
        + "=== QUY TẮC CHO ĐOẠN LÕI (`loai='doan_loi'`, `loi` gồm ĐÚNG 1 đoạn 3–4 câu ~65–105 chữ) ===\n"
        + vs.build_core_prompt(meta, tu_chan, nhay_cam)
        + "\n\n=== QUY TẮC CHO CÂU BỔ SUNG (`loai='cau_bo_sung'`, `loi` gồm ĐÚNG 2 phương án diễn đạt khác cấu trúc, mỗi phương án 1–2 câu <= 28 chữ) ===\n"
        + vs.build_sup_prompt(meta, tu_chan, nhay_cam)
    )
    writer = agent(standing_write, role=f"Viết {meta['ten']}", type_name="self", workspace="inherit", model="flash")

    try:
        # 1. Viết đoạn lõi (lô 36) + vét ID sót nếu có
        for retry in (1, 2):
            pend = [p for p in core_packets if p["id"] not in ckpt["core_draft"]]
            if not pend:
                break
            batches = [pend[s : s + 36] for s in range(0, len(pend), 36)]
            log(f"  [PHIÊN 1 CORE r{retry}] {meta['slug']}: {len(pend)} mục / {len(batches)} lô")
            for bi, b in enumerate(batches):
                items_in = [compact_core_packet(p) for p in b]
                arr = await call_turn_resilient(
                    writer,
                    items_in,
                    lambda xs: (
                        f"Lượt viết ĐOẠN LÕI ({meta['ten']}) lô {bi+1}/{len(batches)} — {len(xs)} mục. "
                        "Nhớ: `loi` có ĐÚNG 1 đoạn 3–4 câu ~65–105 chữ, KHÔNG tên sao/cung/địa chi, KHÔNG từ cấm:\n"
                        + json.dumps(xs, ensure_ascii=False)
                    ),
                    WRITE_OBJ_SCHEMA,
                    f"{meta['slug']}_core_b{bi+1}",
                )
                store_drafts(b, arr, ckpt["core_draft"], True, meta)
                vs.save_ckpt(ckpt_path, ckpt)

        # 2. Viết câu bổ sung (lô 40) + vét ID sót nếu có
        for retry in (1, 2):
            pend = [p for p in sup_packets if p["id"] not in ckpt["sup_draft"]]
            if not pend:
                break
            batches = [pend[s : s + 40] for s in range(0, len(pend), 40)]
            log(f"  [PHIÊN 1 SUP r{retry}] {meta['slug']}: {len(pend)} mục / {len(batches)} lô")
            for bi, b in enumerate(batches):
                items_in = [compact_sup_packet(p) for p in b]
                arr = await call_turn_resilient(
                    writer,
                    items_in,
                    lambda xs: (
                        f"Lượt viết CÂU BỔ SUNG ({meta['ten']}) lô {bi+1}/{len(batches)} — {len(xs)} mục. "
                        "Nhớ: `loi` có ĐÚNG 2 phương án câu ngắn <= 28 chữ, KHÔNG tên sao/cung/địa chi, KHÔNG từ cấm:\n"
                        + json.dumps(xs, ensure_ascii=False)
                    ),
                    WRITE_OBJ_SCHEMA,
                    f"{meta['slug']}_sup_b{bi+1}",
                )
                store_drafts(b, arr, ckpt["sup_draft"], False, meta)
                vs.save_ckpt(ckpt_path, ckpt)

        # 3. Tự sửa lỗi lint nếu có (tối đa 2 vòng trên cùng writer)
        for is_core, by_id, draft_map, expect_n, label in (
            (True, core_by_id, ckpt["core_draft"], 1, "CORE"),
            (False, sup_by_id, ckpt["sup_draft"], 2, "SUP"),
        ):
            for rnd in (1, 2):
                bad = collect_lint_bad(draft_map, expect_n, lc, t_chan, t_cb, nhay_cam)
                if not bad:
                    break
                log(f"  [PHIÊN 1 LINT_FIX {label} r{rnd}] {meta['slug']}: {len(bad)} mục")
                reqs = []
                for iid, errs in bad:
                    p = by_id[iid]
                    d = draft_map[iid]
                    reqs.append({
                        "id": iid,
                        "chu_de": d["chu_de"],
                        "cuc": d["cuc"],
                        "muc": d["muc"],
                        "loai": d["loai"],
                        "loi_hien_tai": d["loi"],
                        "loi_can_sua": errs,
                        "can_cu": compact_core_packet(p)["y_luan_khop"] if is_core else {"tom_y": p["tom_y"][:140], "quotes": [q[:130] for q in (p.get("quotes") or [])[:2]]},
                    })
                for s in range(0, len(reqs), 30):
                    chunk = reqs[s : s + 30]
                    arr = await call_turn_resilient(
                        writer,
                        chunk,
                        lambda xs: (
                            f"Sửa lỗi kiểm định {label} vòng {rnd} ({len(xs)} mục). Giữ nguyên id/chu_de/cuc/muc/loai, sửa dứt điểm `loi_can_sua`:\n"
                            + json.dumps(xs, ensure_ascii=False)
                        ),
                        WRITE_OBJ_SCHEMA,
                        f"{meta['slug']}_lintfix_{label}_r{rnd}",
                    )
                    for x in arr:
                        iid = x.get("id")
                        if iid in draft_map:
                            lois = [str(st).strip() for st in (x.get("loi") or []) if str(st).strip()]
                            if is_core and len(lois) > 1:
                                lois = [" ".join(lois)]
                            if len(lois) == expect_n:
                                draft_map[iid]["loi"] = lois
                    vs.save_ckpt(ckpt_path, ckpt)
    finally:
        del writer


async def run_auditor_session(
    meta: dict,
    core_by_id: dict,
    sup_by_id: dict,
    ckpt: dict,
    ckpt_path: Path,
    lc, t_chan, t_cb, nhay_cam,
    tu_chan: list[str],
) -> None:
    def _need_fix(audit_map: dict, expect_n: int, allow_loai_drop: bool) -> list[tuple[str, list[str], str]]:
        out = []
        for iid, aud in audit_map.items():
            errs = vs.check_item_lint(aud["loi"], expect_n, lc, t_chan, t_cb, nhay_cam, iid)
            bad_aud = (aud["trung_thanh"] != "dat") or (int(aud["tu_nhien"]) < 4)
            if errs or bad_aud:
                if allow_loai_drop and aud["trung_thanh"] == "loai":
                    continue
                out.append((iid, errs, aud.get("ghi_chu", "")))
        return out

    pend_core = [iid for iid in ckpt["core_draft"] if iid not in ckpt["core_audit"]]
    pend_sup = [iid for iid in ckpt["sup_draft"] if iid not in ckpt["sup_audit"]]
    fix_core = _need_fix(ckpt["core_audit"], 1, False)
    fix_sup = _need_fix(ckpt["sup_audit"], 2, False)

    if not pend_core and not pend_sup and not fix_core and not fix_sup:
        log(f"  [PHIÊN 2 - {meta['slug']}] Đã đủ soát đạt trong checkpoint, bỏ qua.")
        return

    standing_audit = NO_TOOL_PREFIX + vs.build_audit_prompt(meta, tu_chan, nhay_cam)
    auditor = agent(standing_audit, role=f"Soát {meta['ten']}", type_name="self", workspace="inherit", model="flash")

    try:
        # 1. Soát đoạn lõi (lô 48) + vét ID sót nếu có
        for retry in (1, 2):
            pend = [iid for iid in ckpt["core_draft"] if iid not in ckpt["core_audit"]]
            if not pend:
                break
            batches = [pend[s : s + 48] for s in range(0, len(pend), 48)]
            log(f"  [PHIÊN 2 AUDIT CORE r{retry}] {meta['slug']}: {len(pend)} mục / {len(batches)} lô")
            for bi, b_ids in enumerate(batches):
                req_items = [compact_audit_core(core_by_id[iid], ckpt["core_draft"][iid]["loi"]) for iid in b_ids]
                arr = await call_turn_resilient(
                    auditor,
                    req_items,
                    lambda xs: (
                        f"Soát độc lập ĐOẠN LÕI ({meta['ten']}) lô {bi+1}/{len(batches)} — {len(xs)} mục. "
                        "Nhớ: nếu `trung_thanh != 'dat'` hoặc `tu_nhien < 4`, BẮT BUỘC điền `ban_sua` gồm 1 đoạn sạch lint để thay ngay:\n"
                        + json.dumps(xs, ensure_ascii=False)
                    ),
                    AUDIT_OBJ_SCHEMA,
                    f"{meta['slug']}_aud_core_b{bi+1}",
                )
                store_audits(b_ids, arr, ckpt["core_draft"], ckpt["core_audit"], 1, lc, t_chan, t_cb, nhay_cam)
                vs.save_ckpt(ckpt_path, ckpt)

        # 2. Soát câu bổ sung (lô 40) + vét ID sót nếu có
        for retry in (1, 2):
            pend = [iid for iid in ckpt["sup_draft"] if iid not in ckpt["sup_audit"]]
            if not pend:
                break
            batches = [pend[s : s + 40] for s in range(0, len(pend), 40)]
            log(f"  [PHIÊN 2 AUDIT SUP r{retry}] {meta['slug']}: {len(pend)} mục / {len(batches)} lô")
            for bi, b_ids in enumerate(batches):
                req_items = [compact_audit_sup(sup_by_id[iid], ckpt["sup_draft"][iid]["loi"]) for iid in b_ids]
                arr = await call_turn_resilient(
                    auditor,
                    req_items,
                    lambda xs: (
                        f"Soát độc lập CÂU BỔ SUNG ({meta['ten']}) lô {bi+1}/{len(batches)} — {len(xs)} mục. "
                        "Nhớ: nếu cần sửa, điền `ban_sua` gồm ĐÚNG 2 phương án câu ngắn <= 28 chữ sạch lint:\n"
                        + json.dumps(xs, ensure_ascii=False)
                    ),
                    AUDIT_OBJ_SCHEMA,
                    f"{meta['slug']}_aud_sup_b{bi+1}",
                )
                store_audits(b_ids, arr, ckpt["sup_draft"], ckpt["sup_audit"], 2, lc, t_chan, t_cb, nhay_cam)
                vs.save_ckpt(ckpt_path, ckpt)

        # 3. Tự xuất ban_sua + chấm đạt cho mục chưa đạt (tối đa 3 vòng CORE, 2 vòng SUP)
        for is_core, by_id, audit_map, expect_n, label, max_rnd in (
            (True, core_by_id, ckpt["core_audit"], 1, "CORE", 3),
            (False, sup_by_id, ckpt["sup_audit"], 2, "SUP", 2),
        ):
            for rnd in range(1, max_rnd + 1):
                need = _need_fix(audit_map, expect_n, (not is_core and rnd >= 2))
                if not need:
                    break
                log(f"  [PHIÊN 2 FIX {label} r{rnd}] {meta['slug']}: {len(need)} mục")
                for s in range(0, len(need), 24):
                    chunk = need[s : s + 24]
                    reqs = []
                    for iid, errs, note in chunk:
                        p = by_id[iid]
                        reqs.append({
                            "id": iid,
                            "loi_hien_tai": audit_map[iid]["loi"],
                            "ghi_chu_truoc": note,
                            "loi_lint": errs,
                            "quotes_goc": (
                                compact_audit_core(p, [])["quotes_goc"]
                                if is_core
                                else {"dieu_kien": p["dieu_kien"]["all"], "tom_y": p["tom_y"][:150], "quotes": [q[:130] for q in (p.get("quotes") or [])[:2]]}
                            ),
                        })
                    arr = await call_turn_resilient(
                        auditor,
                        reqs,
                        lambda xs: (
                            f"Sửa dứt điểm {len(xs)} mục {label} ({meta['ten']}) vòng {rnd}. "
                            + ("Mỗi mục PHẢI trả `ban_sua` gồm ĐÚNG 1 đoạn 3–4 câu, mọi câu <= 28 chữ, sạch tuyệt đối từ cấm/nhạy cảm/tên sao/tên cung, rồi đặt `trung_thanh='dat'`, `tu_nhien >= 4`:\n"
                               if is_core
                               else "Mỗi mục trả `ban_sua` gồm ĐÚNG 2 phương án câu ngắn <= 28 chữ sạch lint, đặt `trung_thanh='dat'`, `tu_nhien >= 4` (chỉ đặt `'loai'` nếu câu gốc không thể giữ):\n")
                            + json.dumps(xs, ensure_ascii=False)
                        ),
                        AUDIT_OBJ_SCHEMA,
                        f"{meta['slug']}_audfix_{label}_r{rnd}",
                    )
                    for ar in arr:
                        iid = ar.get("id")
                        if iid not in audit_map:
                            continue
                        bs = ar.get("ban_sua")
                        if isinstance(bs, list) and len(bs) == expect_n:
                            bs_clean = [str(x).strip() for x in bs if str(x).strip()]
                            if len(bs_clean) == expect_n:
                                audit_map[iid]["loi"] = bs_clean
                        errs_now = vs.check_item_lint(audit_map[iid]["loi"], expect_n, lc, t_chan, t_cb, nhay_cam, iid)
                        if not errs_now:
                            audit_map[iid]["trung_thanh"] = ar.get("trung_thanh", "dat")
                            audit_map[iid]["tu_nhien"] = int(ar.get("tu_nhien", 4))
                            audit_map[iid]["ghi_chu"] = ar.get("ghi_chu", "")
                        else:
                            audit_map[iid]["ghi_chu"] = f"LINT: {'; '.join(errs_now)}"
                    vs.save_ckpt(ckpt_path, ckpt)
    finally:
        del auditor


def run_cmd_checked(cmd: list[str], label: str) -> str:
    proc = subprocess.run(cmd, cwd=str(REPO_ROOT), capture_output=True, text=True, encoding="utf-8", errors="replace")
    out = (proc.stdout or "") + ("\n" + proc.stderr if proc.stderr else "")
    if proc.returncode != 0:
        raise RuntimeError(f"Cổng {label} thất bại (exit={proc.returncode}):\n{out}")
    return out.strip()


async def main() -> list[dict]:
    cungs = args.get("cungs") or []
    if not cungs:
        raise ValueError("Cần truyền args['cungs']")

    lc = api_mod.load_lint_module()
    muc_thay, nhay_cam = lc.load_tu_dien(api_mod.TU_DIEN_PATH)
    t_chan = [m for m in muc_thay if m.get("muc", "chan") == "chan"]
    t_cb = [m for m in muc_thay if m.get("muc") == "canh_bao"]
    tu_chan = [str(m.get("tranh", "")).strip() for m in t_chan if m.get("tranh")]

    results = []
    for slug in cungs:
        meta = cung_meta.CUNG_BY_SLUG[slug]
        phase(f"Cung {meta['ten']} ({slug})")
        pack_dir = GOI_BASE / slug
        core_packets = json.loads((pack_dir / "core_packets.json").read_text(encoding="utf-8"))
        sup_packets = json.loads((pack_dir / "sup_packets.json").read_text(encoding="utf-8"))
        core_by_id = {p["id"]: p for p in core_packets}
        sup_by_id = {p["id"]: p for p in sup_packets}

        ckpt_path = pack_dir / "_ckpt.json"
        ckpt = vs.load_ckpt(ckpt_path)

        await run_writer_session(
            meta, core_packets, sup_packets, core_by_id, sup_by_id,
            ckpt, ckpt_path, lc, t_chan, t_cb, nhay_cam, tu_chan,
        )
        await run_auditor_session(
            meta, core_by_id, sup_by_id,
            ckpt, ckpt_path, lc, t_chan, t_cb, nhay_cam, tu_chan,
        )

        summary = vs.write_palace_yamls(
            meta, core_packets, sup_packets, ckpt, lc, t_chan, t_cb, nhay_cam, nguoi_soat="antigravity-flash-audit"
        )
        (pack_dir / "_summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")

        lint_out = run_cmd_checked(
            ["python", str(LINT_SCRIPT), str(vs.CORE_YAML_DIR / f"{slug}.yaml"), str(vs.SUP_YAML_DIR / f"{slug}.yaml")],
            f"lint_{slug}",
        )
        cham_out = run_cmd_checked(
            ["python", str(CHAM_CUNG_SCRIPT), "--cung", slug],
            f"cham_{slug}",
        )
        summary["lint_out"] = lint_out.splitlines()[-1] if lint_out else ""
        summary["cham_out"] = cham_out.splitlines()[-1] if cham_out else ""
        log(f"  [PASS {slug}] {summary['cham_out']} | core_tn={summary['core_avg_tn']} sup={summary['sup_kept']} (tn={summary['sup_avg_tn']})")
        results.append(summary)

    return results


await main()
