/** Nét khắc dùng chung cho các nhãn công cụ tiếng Việt. */
export default function NetKhac({ loai = "sao", size = 20 }: { loai?: string; size?: number }) {
  const net: Record<string,string> = {
 lich:"M5 4h14v17H5ZM3 4h18M8 2v4m8-4v4M8 9v9m8-9v9M12 8a4 4 0 1 0 0 8 2 2 0 0 1 0-8Zm0 2h.01m0 4h.01",
 cat:"M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 1 0 0-19ZM9 9h6v6H9ZM12 4v3m0 10v3M4 12h3m10 0h3",
 nien:"M5 4h14v15H5M5 2a2 2 0 0 0-2 2v15a2 2 0 0 0 4 0V4a2 2 0 0 0-2-2Zm14 0a2 2 0 0 0-2 2v15a2 2 0 0 0 4 0V4a2 2 0 0 0-2-2ZM8 11h8m-4-3v9m0-5-3 4m3-4 3 4",
 sach:"M4 3h15v18H4ZM7 3v18M2 7h4m-4 5h4m-4 5h4M10 6h6m-6 4h6m-6 4h5m-5 4h4",
 'cuoi-hoi':"M9 9a5.5 5.5 0 1 0 0 11 5.5 5.5 0 1 0 0-11Zm6 0a5.5 5.5 0 1 0 0 11 5.5 5.5 0 1 0 0-11ZM12 8c-8-1-6-7-2-5l2 3c6-7 10 1 0 2Z",
 'khai-truong':"M2 8q5 1 10-6 5 7 10 6M4 8v3h16V8M2 14q5 1 10-4 5 5 10 4M5 14v8m14-8v8M8 22v-6h8v6M2 22h20",
 'dong-tho':"M3 16h18v3H3ZM1 19h22v3H1ZM12 16V3m-3 3h9M9 4v9m6-7v2m3-2v3M8 13h8",
 'nhap-trach':"M2 10q5 1 10-7 5 8 10 7M4 12h16M5 12v9h14v-9M9 21v-6h6v6M2 22h20M12 1v3",
 'xuat-hanh':"M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20ZM12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14ZM12 6l3 6-3 6-3-6ZM12 2v2m0 16v2M2 12h2m16 0h2",
 'ky-hop-dong':"M8 11V8c0-2 2-2 2-4a2 2 0 0 1 4 0c0 2 2 2 2 4v3ZM6 11h12v3H6ZM4 15h16v6H4ZM7 18h10",
 duong:"M12 7a5 5 0 1 0 0 10 5 5 0 1 0 0-10ZM12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
 am:"M16 3a9 9 0 1 0 5 12A8 8 0 0 1 16 3ZM19 3l1 2 2 1-2 1-1 2-1-2-2-1 2-1Z",
 sao:"M12 2Q13 10 22 12 13 14 12 22 10 14 2 12 10 10 12 2ZM5 3h.01M20 20h.01"
 };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={net[loai] ?? net.sao} /></svg>;
}
