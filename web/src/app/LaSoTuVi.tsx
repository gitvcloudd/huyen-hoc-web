"use client";

import { useState, type FormEvent } from "react";
import { castZiWei } from "@nhatnguyet/ziwei";

type Gender = "male" | "female";

export default function LaSoTuVi() {
  const [date, setDate] = useState("1990-09-19");
  const [time, setTime] = useState("20:00");
  const [gender, setGender] = useState<Gender>("male");
  const [svg, setSvg] = useState<string | null>(null);
  const [notes, setNotes] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  function lapLaSo(e: FormEvent) {
    e.preventDefault();
    try {
      const chart = castZiWei({ date, time, gender, lang: "vi" });
      setSvg(chart.toSvg({ lang: "vi" }));
      setNotes(chart.notes ?? []);
      setError(null);
    } catch (err) {
      setSvg(null);
      setNotes([]);
      setError(err instanceof Error ? err.message : String(err));
    }
  }

  const input =
    "rounded-md border border-stone-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600";

  return (
    <>
      <form onSubmit={lapLaSo} className="mt-6 flex flex-wrap items-end gap-4">
        <label className="flex flex-col gap-1 text-sm">
          Ngày sinh (dương lịch)
          <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={input} />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Giờ sinh
          <input type="time" required value={time} onChange={(e) => setTime(e.target.value)} className={input} />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Giới tính
          <select value={gender} onChange={(e) => setGender(e.target.value as Gender)} className={input}>
            <option value="male">Nam</option>
            <option value="female">Nữ</option>
          </select>
        </label>
        <button
          type="submit"
          className="rounded-md bg-amber-700 px-5 py-2 font-medium text-white hover:bg-amber-800"
        >
          Lập lá số
        </button>
      </form>

      {error && <p className="mt-6 text-red-700">Lỗi: {error}</p>}

      {svg && (
        <section className="mt-8">
          <div className="la-so mx-auto max-w-[760px]" dangerouslySetInnerHTML={{ __html: svg }} />
          {notes.length > 0 && (
            <ul className="mx-auto mt-4 max-w-[760px] list-disc pl-5 text-sm text-stone-600">
              {notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          )}
        </section>
      )}
    </>
  );
}
