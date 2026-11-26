import LaSoTuVi from "./LaSoTuVi";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10">
      <h1 className="text-2xl font-semibold">Lá số Tử Vi (bản thử kỹ thuật)</h1>
      <p className="mt-1 text-sm text-stone-500">
        Tính ngay trên trình duyệt bằng thư viện Nhật Nguyệt, lịch Việt (UTC+7).
        Không gửi dữ liệu đi đâu.
      </p>
      <LaSoTuVi />
    </main>
  );
}
