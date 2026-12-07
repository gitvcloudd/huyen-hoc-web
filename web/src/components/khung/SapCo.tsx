/* Trang "Sắp có" dùng chung (Xem hợp, Thư viện) đồng bộ phong cách thư tịch 1240px. */
import Link from "next/link";
import ThanhDau, { ChanTrang } from "./ThanhDau";

export default function SapCo({ nhan, tieuDe, children }: { nhan: string; tieuDe: string; children: React.ReactNode }) {
  return (
    <div className="alt-page">
      <ThanhDau />
      <main className="alt-main" id="noi-dung">
        <section className="alt-dem-band">
          <div className="alt-in">
            <article className="alt-sapco-card khung-kep">
              <span className="bt-ke bt-ke-tl" aria-hidden="true" />
              <span className="bt-ke bt-ke-br" aria-hidden="true" />
              <p className="alt-eyebrow">{nhan}</p>
              <h1>{tieuDe}</h1>
              <div className="alt-sapco-body">{children}</div>
              <div className="alt-hero-cta">
                <Link className="alt-btn-pri" href="/tu-vi">Về trang Tử Vi →</Link>
                <Link className="alt-btn-sec" href="/bat-tu">Về trang Bát Tự</Link>
              </div>
            </article>
          </div>
        </section>
      </main>
      <ChanTrang />
    </div>
  );
}
