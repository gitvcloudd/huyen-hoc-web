"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { buildChart, CHI, GIO_CHI, inputToQuery, type BirthInput } from "@/lib/tuvi";

// Lá số gần đây: lưu trên máy người xem (localStorage), không gửi đi đâu.
export interface Recent { q: string; ten: string; label: string; at: number }
const KEY = "tuvi-e-gan-day";

const listeners = new Set<() => void>();
let cache: { raw: string | null; list: Recent[] } = { raw: null, list: [] };
function readRecent(): Recent[] {
  const raw = typeof window === "undefined" ? null : localStorage.getItem(KEY);
  if (raw !== cache.raw) {
    try { cache = { raw, list: raw ? JSON.parse(raw) : [] }; } catch { cache = { raw, list: [] }; }
  }
  return cache.list;
}
const EMPTY: Recent[] = [];
export function useRecent() {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); window.addEventListener("storage", cb); return () => { listeners.delete(cb); window.removeEventListener("storage", cb); }; },
    readRecent,
    () => EMPTY,
  );
}
export function saveRecent(r: Omit<Recent, "at">) {
  const list = [{ ...r, at: Date.now() }, ...readRecent().filter((x) => x.q !== r.q)].slice(0, 8);
  localStorage.setItem(KEY, JSON.stringify(list));
  listeners.forEach((f) => f());
}
export function clearRecent() {
  localStorage.removeItem(KEY);
  listeners.forEach((f) => f());
}

export function labelOf(i: BirthInput, unknownHour: boolean) {
  const d = `${i.day}/${i.month}/${i.year}${i.calendar === "lunar" ? " (âm)" : ""}`;
  const h = unknownHour ? "không rõ giờ" : i.timeMode === "branch" ? `giờ ${CHI[i.hourBranch ?? 0]}` : i.time;
  return `${d}, ${h}, ${i.gender === "male" ? "Nam" : "Nữ"}`;
}

const YEARS = Array.from({ length: 2030 - 1920 + 1 }, (_, k) => 2030 - k);
const pad = (n: number) => String(n).padStart(2, "0");

export default function NhapLieu({ initial, onSubmit }: { initial: BirthInput; onSubmit: (q: string) => void }) {
  const recent = useRecent();
  const [ten, setTen] = useState("");
  const [cal, setCal] = useState<"solar" | "lunar">(initial.calendar);
  const [y, setY] = useState(initial.year);
  const [m, setM] = useState(initial.month);
  const [d, setD] = useState(initial.day);
  const [leap, setLeap] = useState(false);
  const [hh, setHh] = useState(Number((initial.time ?? "12:00").split(":")[0]));
  const [mm, setMm] = useState(Number((initial.time ?? "12:00").split(":")[1]));
  const [unknown, setUnknown] = useState(false);
  const [g, setG] = useState(initial.gender);
  const [error, setError] = useState<string | null>(null);

  const branch = Math.floor(((hh + 1) % 24) / 2);
  const days = cal === "lunar" ? 30 : new Date(y, m, 0).getDate();

  function submit(e: FormEvent) {
    e.preventDefault();
    const input: BirthInput = unknown
      ? { calendar: cal, year: y, month: m, day: d, leap, timeMode: "branch", hourBranch: 0, gender: g }
      : { calendar: cal, year: y, month: m, day: d, leap, timeMode: "clock", time: `${pad(hh)}:${pad(mm)}`, gender: g };
    try {
      buildChart(input);
    } catch {
      setError("Ngày này không có trên lịch đã chọn. Kiểm lại ngày, tháng, năm.");
      return;
    }
    const q = `${inputToQuery(input)}${unknown ? "&kb=1" : ""}${ten.trim() ? `&ten=${encodeURIComponent(ten.trim())}` : ""}`;
    saveRecent({ q, ten: ten.trim(), label: labelOf(input, unknown) });
    onSubmit(q);
  }

  return (
    <div className="e-input-page">
      <section className="e-input-intro">
        <h1>Lập lá số Tử Vi</h1>
        <p>An sao theo Nhật Nguyệt, lối Nam phái, lịch Việt (UTC+7). Tính ngay trên máy bạn.</p>
        <div className="e-recent">
          <div className="e-recent-h">
            <b>Lá số gần đây</b>
            <span>{recent.length}</span>
            {recent.length > 0 && <button type="button" onClick={clearRecent}>Xóa hết</button>}
          </div>
          {recent.length === 0 ? (
            <p className="e-note">Chưa có lá số nào. Lá số bạn lập sẽ hiện ở đây, chỉ lưu trên máy này.</p>
          ) : (
            <ul>
              {recent.map((r) => (
                <li key={r.q}>
                  <button type="button" onClick={() => onSubmit(r.q)}>
                    <b>{r.ten || r.label.split(",")[0]}</b>
                    <span>{r.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <form className="e-form" onSubmit={submit} noValidate>
        <h2>Nhập ngày giờ sinh</h2>
        <label className="e-field">
          <span>Tên (không bắt buộc)</span>
          <input value={ten} onChange={(e) => setTen(e.target.value)} placeholder="Tên hoặc biệt danh" maxLength={40} />
        </label>

        <div className="e-field">
          <div className="e-field-h">
            <span>Ngày sinh ({cal === "solar" ? "dương lịch" : "âm lịch"})</span>
            <div className="e-toggle" role="radiogroup" aria-label="Loại lịch">
              <button type="button" role="radio" aria-checked={cal === "solar"} onClick={() => { setCal("solar"); setLeap(false); }}>Dương lịch</button>
              <button type="button" role="radio" aria-checked={cal === "lunar"} onClick={() => setCal("lunar")}>Âm lịch</button>
            </div>
          </div>
          <div className="e-row3">
            <select aria-label="Năm" value={y} onChange={(e) => setY(+e.target.value)}>{YEARS.map((v) => <option key={v} value={v}>{v}</option>)}</select>
            <select aria-label="Tháng" value={m} onChange={(e) => setM(+e.target.value)}>{Array.from({ length: 12 }, (_, k) => <option key={k} value={k + 1}>Tháng {k + 1}</option>)}</select>
            <select aria-label="Ngày" value={Math.min(d, days)} onChange={(e) => setD(+e.target.value)}>{Array.from({ length: days }, (_, k) => <option key={k} value={k + 1}>Ngày {k + 1}</option>)}</select>
          </div>
          {cal === "lunar" && <label className="e-check"><input type="checkbox" checked={leap} onChange={(e) => setLeap(e.target.checked)} /> Tháng nhuận</label>}
        </div>

        <div className="e-field">
          <span>Giờ sinh (giờ Việt Nam)</span>
          <div className="e-time" data-off={unknown || undefined}>
            <div className="e-row2">
              <select aria-label="Giờ" value={hh} disabled={unknown} onChange={(e) => setHh(+e.target.value)}>{Array.from({ length: 24 }, (_, k) => <option key={k} value={k}>{pad(k)} giờ</option>)}</select>
              <select aria-label="Phút" value={mm} disabled={unknown} onChange={(e) => setMm(+e.target.value)}>{Array.from({ length: 60 }, (_, k) => <option key={k} value={k}>{pad(k)} phút</option>)}</select>
            </div>
            <div className="e-seal-row" aria-live="polite">
              <span className="e-seal">{unknown ? "?" : CHI[branch]}</span>
              <span>{unknown ? "Chưa rõ giờ: tạm lập theo giờ Tý (23:00–00:59)" : <>{pad(hh)}:{pad(mm)} là giờ <b>{CHI[branch]}</b> <small>({GIO_CHI[branch]})</small></>}</span>
            </div>
          </div>
          <label className="e-check"><input type="checkbox" checked={unknown} onChange={(e) => setUnknown(e.target.checked)} /> Không biết giờ sinh</label>
        </div>

        <div className="e-field">
          <span>Giới tính</span>
          <div className="e-gender" role="radiogroup" aria-label="Giới tính">
            <button type="button" role="radio" aria-checked={g === "male"} onClick={() => setG("male")}>Nam</button>
            <button type="button" role="radio" aria-checked={g === "female"} onClick={() => setG("female")}>Nữ</button>
          </div>
        </div>

        <button type="submit" className="e-submit">Lập lá số</button>
        {error && <p className="e-error" role="alert">{error}</p>}
      </form>
    </div>
  );
}
