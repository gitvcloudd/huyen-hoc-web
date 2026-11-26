import Link from "next/link";

const BAN: { href: string; ten: string; ta: string; phu?: { href: string; ten: string } }[] = [
  {
    href: "/thiet-ke/e",
    ten: "Bản E: hiện đại kiểu Ouranic, nội dung lối Việt",
    ta: "Nền trắng, lá số dính bên trái, phân tích bên phải. Ba chế độ xem (Đủ sao, Chính tinh & Tứ Hóa, Vận hạn), thanh tầng thời gian và hàng thẻ đại hạn, lưu niên. Trên điện thoại là bản đồ 12 cung thu nhỏ.",
    phu: { href: "/thiet-ke/e?l=duong&d=1998-10-26&gio=13:00&g=nam", ten: "Mở thẳng lá số mẫu 26/10/1998" },
  },
  { href: "/thiet-ke/a", ten: "Bản A: cổ điển Việt", ta: "Giấy dó, mực, con dấu son đóng vào cung Mệnh và Thân. Chữ có chân cho cả trang. Khung chi tiết là tờ phụ mở dưới lá số.", phu: { href: "/thiet-ke/a/bai-luan", ten: "Bài luận mẫu" } },
  { href: "/thiet-ke/d", ten: "Bản D: nguyên mẫu astro-lens", ta: "Giữ nguyên giao diện Thiên Văn Đài của astro-lens (nền tối, vòng đại vận, năm tab, bài luận trên giấy), thay dữ liệu iztro bằng an sao Nhật Nguyệt, thêm Tuần, Triệt.", phu: { href: "/thiet-ke/d?tab=interpretation", ten: "Bài luận mẫu" } },
];

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-14">
      <h1 className="text-3xl font-semibold">Các bản thiết kế</h1>
      <p className="mt-2 text-stone-600">
        Cùng dữ liệu an sao Nhật Nguyệt, ba cách trình bày. Bản B và C đã bỏ vì không hợp phong cách Tử Vi. Nội dung luận và nguồn sách đều là chữ mẫu.
      </p>
      <ul className="mt-8 divide-y divide-stone-200 border-y border-stone-200">
        {BAN.map((b) => (
          <li key={b.href} className="py-5">
            <Link href={b.href} className="text-lg font-medium underline underline-offset-4 hover:text-amber-800">{b.ten}</Link>
            <p className="mt-1 text-stone-600">{b.ta}</p>
            {b.phu && <Link href={b.phu.href} className="mt-1 inline-block text-sm text-stone-500 underline underline-offset-4">{b.phu.ten}</Link>}
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-stone-500"><Link href="/" className="underline underline-offset-4">Trang thử kỹ thuật ban đầu</Link></p>
    </main>
  );
}
