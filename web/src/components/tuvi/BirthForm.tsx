"use client";

import { useState, type FormEvent } from "react";
import { CHI, GIO_CHI, type BirthInput } from "@/lib/tuvi";

// Form nhập ngày giờ sinh dùng chung cho ba bản thiết kế. Giao diện do CSS của từng bản quyết định (lớp tv-form...).
export default function BirthForm({
  initial,
  onSubmit,
  submitLabel = "Lập lá số",
}: {
  initial: BirthInput;
  onSubmit: (i: BirthInput) => void;
  submitLabel?: string;
}) {
  const [v, setV] = useState<BirthInput>(initial);
  const [error, setError] = useState<string | null>(null);
  const set = (patch: Partial<BirthInput>) => setV((o) => ({ ...o, ...patch }));

  const timeOk = /^([01]?\d|2[0-3]):[0-5]\d$/.test(v.time ?? "");
  const hintBranch = timeOk ? branchOfTime(v.time!) : null;

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!v.day || !v.month || !v.year || v.day > 31 || v.month > 12 || v.year < 1900 || v.year > 2100) {
      setError("Ngày, tháng hoặc năm chưa đúng. Năm nằm trong khoảng 1900–2100.");
      return;
    }
    if (v.timeMode === "clock" && !timeOk) {
      setError("Giờ sinh viết theo 24 giờ, ví dụ 07:30 hoặc 20:00.");
      return;
    }
    setError(null);
    try {
      onSubmit(v);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  }

  return (
    <form className="tv-form" onSubmit={submit} noValidate>
      <div className="tv-seg" role="radiogroup" aria-label="Loại lịch">
        <button type="button" role="radio" aria-checked={v.calendar === "solar"} onClick={() => set({ calendar: "solar", leap: false })}>Dương lịch</button>
        <button type="button" role="radio" aria-checked={v.calendar === "lunar"} onClick={() => set({ calendar: "lunar" })}>Âm lịch</button>
      </div>

      <fieldset className="tv-date">
        <legend>Ngày sinh {v.calendar === "lunar" ? "(âm lịch)" : "(dương lịch)"}</legend>
        <label>
          <span>Ngày</span>
          <input inputMode="numeric" value={v.day || ""} onChange={(e) => set({ day: num(e.target.value) })} maxLength={2} placeholder="dd" />
        </label>
        <label>
          <span>Tháng</span>
          <input inputMode="numeric" value={v.month || ""} onChange={(e) => set({ month: num(e.target.value) })} maxLength={2} placeholder="mm" />
        </label>
        <label>
          <span>Năm</span>
          <input inputMode="numeric" value={v.year || ""} onChange={(e) => set({ year: num(e.target.value) })} maxLength={4} placeholder="yyyy" />
        </label>
        {v.calendar === "lunar" && (
          <label className="tv-check">
            <input type="checkbox" checked={!!v.leap} onChange={(e) => set({ leap: e.target.checked })} />
            <span>Tháng nhuận</span>
          </label>
        )}
      </fieldset>

      <fieldset className="tv-time">
        <legend>Giờ sinh</legend>
        <div className="tv-seg tv-seg-sm" role="radiogroup" aria-label="Cách nhập giờ">
          <button type="button" role="radio" aria-checked={v.timeMode === "clock"} onClick={() => set({ timeMode: "clock" })}>Giờ đồng hồ</button>
          <button type="button" role="radio" aria-checked={v.timeMode === "branch"} onClick={() => set({ timeMode: "branch", hourBranch: v.hourBranch ?? hintBranch ?? 0 })}>Theo chi</button>
        </div>
        {v.timeMode === "clock" ? (
          <label>
            <span className="sr-only">Giờ sinh, 24 giờ</span>
            <input inputMode="numeric" value={v.time ?? ""} onChange={(e) => set({ time: e.target.value })} placeholder="HH:MM" maxLength={5} />
            <small className="tv-hint" aria-live="polite">
              {hintBranch !== null ? `Giờ ${CHI[hintBranch]} (${GIO_CHI[hintBranch]})` : "Viết theo 24 giờ, ví dụ 20:00"}
            </small>
          </label>
        ) : (
          <label>
            <span className="sr-only">Giờ theo chi</span>
            <select value={v.hourBranch ?? 0} onChange={(e) => set({ hourBranch: Number(e.target.value) })}>
              {CHI.map((c, i) => (
                <option key={c} value={i}>{`Giờ ${c} (${GIO_CHI[i]})`}</option>
              ))}
            </select>
          </label>
        )}
      </fieldset>

      <div className="tv-seg" role="radiogroup" aria-label="Giới tính">
        <button type="button" role="radio" aria-checked={v.gender === "male"} onClick={() => set({ gender: "male" })}>Nam</button>
        <button type="button" role="radio" aria-checked={v.gender === "female"} onClick={() => set({ gender: "female" })}>Nữ</button>
      </div>

      <button type="submit" className="tv-submit">{submitLabel}</button>
      {error && <p className="tv-error" role="alert">{error}</p>}
    </form>
  );
}

function num(s: string) {
  const n = parseInt(s.replace(/\D/g, ""), 10);
  return Number.isNaN(n) ? 0 : n;
}

function branchOfTime(t: string) {
  const [h] = t.split(":").map(Number);
  return Math.floor(((h + 1) % 24) / 2);
}
