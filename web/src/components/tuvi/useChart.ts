"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { buildChart, inputFromQuery, inputToQuery, type BirthInput, type Chart } from "@/lib/tuvi";

// Lá số đọc từ URL (?l=duong&d=1990-9-19&gio=20:00&g=nam), mặc định là lá số mẫu.
export function useChart() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const input = useMemo(() => inputFromQuery(params), [params]);
  const chart: Chart | null = useMemo(() => {
    try {
      return buildChart(input);
    } catch {
      return null;
    }
  }, [input]);
  const [selected, setSelected] = useState<number | null>(null);

  function apply(i: BirthInput) {
    buildChart(i); // ném lỗi sớm nếu ngày không hợp lệ
    setSelected(null);
    router.replace(`${pathname}?${inputToQuery(i)}`, { scroll: false });
  }

  const query = inputToQuery(input);
  return { input, chart, selected, setSelected, apply, query };
}
