import Link from "next/link";

const BAN = [
  { href: "/thiet-ke/a", ten: "Bản A: cổ điển Việt", ta: "Giấy dó, mực, con dấu son đóng vào cung Mệnh và Thân. Chữ có chân cho cả trang. Khung chi tiết là tờ phụ mở dưới lá số." },
  { href: "/thiet-ke/b", ten: "Bản B: hiện đại tối giản", ta: "Nền trắng, một họ chữ, màu chỉ dành cho Tứ Hóa. Cung được chọn đảo sang nền đen. Cột phải là tóm tắt, chọn cung thì thành khung chi tiết." },
  { href: "/thiet-ke/c", ten: "Bản C: lai", ta: "Phần tóm tắt và lá số hiện đại, thiên bàn chàm sẫm, chi tiết cung trượt ra từ mép phải. Bài luận trình bày như tạp chí." },
  { href: "/thiet-ke/d", ten: "Bản D: nguyên mẫu astro-lens", ta: "Giữ nguyên giao diện Thiên Văn Đài của astro-lens (nền tối, vòng đại vận, năm tab, bài luận trên giấy), thay dữ liệu iztro bằng an sao Nhật Nguyệt, thêm Tuần, Triệt.", essay: "?tab=interpretation" },
];

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-14">
      <h1 className="text-3xl font-semibold">Bốn bản thiết kế</h1>
      <p className="mt-2 text-stone-600">
        Cùng một lá số mẫu (19/9/1990, 20:00, Nam), cùng dữ liệu an sao Nhật Nguyệt, bốn cách trình bày. Nội dung luận và nguồn sách đều là chữ mẫu.
      </p>
      <ul className="mt-8 divide-y divide-stone-200 border-y border-stone-200">
        {BAN.map((b) => (
          <li key={b.href} className="py-5">
            <Link href={b.href} className="text-lg font-medium underline underline-offset-4 hover:text-amber-800">{b.ten}</Link>
            <p className="mt-1 text-stone-600">{b.ta}</p>
            <Link href={"essay" in b ? `${b.href}${b.essay}` : `${b.href}/bai-luan`} className="mt-1 inline-block text-sm text-stone-500 underline underline-offset-4">Bài luận mẫu</Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-stone-500"><Link href="/" className="underline underline-offset-4">Trang thử kỹ thuật ban đầu</Link></p>
    </main>
  );
}
