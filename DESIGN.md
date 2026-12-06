---
name: "Vấn Thiên Các · Thư tịch Á Đông đương đại"
version: "3.0"
spec: "https://github.com/google-labs-code/design.md"
themes:
  default: "sang"
  supported: ["sang", "am", "toi"]
colors:
  sang:
    bg: "#F3EDE2"
    bg2: "#EBE3D4"
    card: "#FBF8F2"
    ink: "#231E1A"
    ink2: "#463D35"
    ink3: "#5A5047"
    son: "#9A2A1E"
    gold: "#A47B2A"
    goldInk: "#705014"
    ngoc: "#1C5E40"
    rule: "#D9CEBC"
    line: "#8C7E6A"
  am:
    bg: "#EEE4D2"
    bg2: "#E5D8C2"
    card: "#FAF4E8"
    ink: "#211C18"
    ink2: "#433A31"
    ink3: "#574D43"
    son: "#96281C"
    gold: "#9A7125"
    goldInk: "#6B4C12"
    ngoc: "#1B5A3D"
    rule: "#D3C5AE"
    line: "#877862"
  toi:
    bg: "#0E0C0A"
    bg2: "#14110D"
    card: "#16130E"
    ink: "#F2E8D4"
    ink2: "#D8CCB6"
    ink3: "#B8A98E"
    son: "#E57A6B"
    gold: "#C9A45C"
    goldInk: "#E0BD72"
    ngoc: "#7CC49B"
    rule: "#382E1E"
    line: "#7A6B52"
typography:
  display: "\"Tinos\", \"Fraunces\", Georgia, serif"
  body: "\"Be Vietnam Pro\", system-ui, sans-serif"
  mono: "\"IBM Plex Mono\", ui-monospace, monospace"
  han: "\"VTC Han\", \"Noto Serif CJK SC\", \"Songti SC\", serif"
  sealVector: "SVG Chữ Triện Việt (Điền Thể Quốc ngữ)"
spacing:
  unit: "4px"
  labelToControl: "7px"
  fieldToField: "18px"
  stepToHead: "16px"
  stepToStep: "28px"
  cardPaddingDesktop: "36px 38px 34px"
  cardPaddingMobile: "26px 18px 24px"
  touchMin: "44px"
  inputHeight: "50px"
rounded:
  control: "10px"
  segTrack: "12px"
  segItem: "9px"
  tray: "14px"
  card: "16px–20px"
  pill: "999px"
motion:
  easeMain: "cubic-bezier(.2,.8,.2,1)"
  easeUI: "cubic-bezier(.2,.7,.2,1)"
  ringOuter: "100s"
  ringTrien: "150s"
  ringGiap: "240s"
---

# DESIGN.md — Hệ thống Thiết kế Vấn Thiên Các

Tài liệu đặc tả trực quan cho giao diện **Vấn Thiên Các** theo định dạng chuẩn `google-labs-code/design.md`. Mọi chỉnh sửa CSS/JSX trong `web/src/` đều phải tuân thủ các token và luật bố cục trong tệp này để giữ tính nhất quán xuyên suốt 3 chế độ màu (**Sáng**, **Ấm**, **Tối**).

## Overview

Vấn Thiên Các theo đuổi tinh thần **Thư tịch Á Đông đương đại (Modern Scholarly Woodblock & Do Paper)**:

- **Cảm giác bề mặt:** ấm áp như giấy dó cổ (`#F3EDE2` ở Sáng, `#EEE4D2` ở Ấm) hoặc trang sách sơn mài huyền mặc về đêm (`#0E0C0A` ở Tối), có hạt giấy nhẹ `feTurbulence` (tắt hoàn toàn khi in A4).
- **Nhịp thở & thứ bậc:** ưu tiên khoảng trống có chủ đích giữa các khối chức năng hơn là chèn thêm viền hay huy hiệu. Năng lượng thị giác tập trung vào một điểm nhấn đỏ son/vàng kim duy nhất trên mỗi vùng nhìn.
- **Đồ hình & chữ Triện Việt:** sử dụng nét khắc mộc bản Á Đông âm dương (`fill-rule="evenodd"`) cho linh thú thập nhị Địa Chi và **chữ Triện Việt (Điền Thể Quốc ngữ đặc khối)** tạo hình đa giác đặc (`fill-rule="nonzero"`) các tên tiếng Việt (`Tý`–`Hợi`, `Giáp`–`Quý`) trong khuôn ấn vuông `48×48` (mọi cột khóa phẳng trần–đáy, bù đắp âm dương mái `T`/đế `Q`/chồng tầng `n-H`, chuẩn hướng dấu `sắc` `/` và `huyền` `\`) cho vòng xoay Thiên Bàn.

## Colors

Hệ màu gồm 3 tầng biến CSS trong `web/src/styles/alt-theme.css`: màu gốc giấy/mực, màu vai trò tương phản và màu hành Ngũ hành (`web/src/styles/ngu-hanh.css`).

```yaml
colorRules:
  sonAreaCap: "< 10% viewport"
  wcagTextMinRatio: 4.5
  wcagLargeTextOrStrokeMinRatio: 3.0
  printBackground: "#FFFFFF"
```

- **Đỏ son (`--son`):** chỉ dùng cho nút hành động chính (CTA), ấn triện `問`, đường nối được chọn hoặc cung Mệnh/Nhật chủ. Không rải đỏ son làm nền của toàn thanh điều khiển hay danh sách nút nhiều lựa chọn.
- **Vàng đồng (`--gold`, `--gold-ink`):** dùng làm đường kẻ khung thư tịch, nét vạch thiên văn, dấu chọn tinh tế (`--c-pick-bg` + `--c-pick-edge` + `--c-pick-fg`).
- **Tương phản cứng:** mọi chữ hiển thị trên nền phải đạt `≥ 4,5:1` (`≥ 3:1` cho chữ lớn `≥ 24px` / nét hình học). Ở chế độ **Tối**, huy hiệu nền `--son` bắt buộc dùng chữ tối `#120F0C` / `#14100C` (qua `--c-life-fg` / `--c-btn-dark-fg`), không dùng chữ trắng.

## Typography

Bốn họ phông tự chứa (không gọi Google Fonts lúc chạy trang) phân công rạch ròi theo vai trò nội dung:

```yaml
typeScale:
  heroH1: "clamp(2.75rem, 5.2vw, 4.4rem)"
  sectionH2: "clamp(1.75rem, 3vw, 2.45rem)"
  cardTitle: "18px–24px"
  bodyUI: "15.5px"
  bodyRead: "17px (line-height 1.82)"
  monoData: "10.5px–13.5px"
```

- **Tiêu đề thư tịch (`--f-disp`, Tinos):** dùng cho H1, H2, tiêu đề bước biểu mẫu, tên cung lớn và ngày âm dương trọng tâm. Không đặt cỡ nhỏ dưới `16px`.
- **Thân bài & điều khiển (`--f-ui`, Be Vietnam Pro):** dùng cho toàn bộ nhãn nút, ô nhập, mô tả và luận giải, bảo đảm dấu tiếng Việt sắc nét.
- **Số liệu lịch & Can Chi (`--f-mono`, IBM Plex Mono):** dùng `lining-nums tabular-nums` để cột giờ sinh, năm xem và bảng lịch thẳng hàng.
- **Chữ Hán & Chữ Triện Việt:** chữ Hán trên bàn lá số dùng `--f-han` (`VTC Han`, tập con `96` ký tự tự chứa); riêng vòng xoay Thiên Bàn và thẻ 12 con giáp trang chủ dùng **SVG Chữ Triện Việt (Điền Thể Quốc ngữ)** cho 12 Địa Chi và 10 Thiên Can.

## Spacing

Áp dụng thang bội số `4px` và **Luật Trong < Ngoài (Gestalt Proximity)** để mắt người đọc luôn gom đúng nhãn với ô và gom đúng bước:

```yaml
proximityHierarchy:
  insideGroupGap: "6px–8px"     # khoảng cách nhãn → ô, hoặc các ô cùng 1 hàng (g2/g3/canh-grid)
  headerToFirstField: "16px"   # tiêu đề bước 壹/貳/參 → trường đầu tiên trong bước
  betweenFieldsInStep: "18px"  # giữa 2 trường khác nhau trong cùng một bước
  betweenSteps: "28px"         # vách ngăn giữa Bước 壹 ↔ 貳 ↔ 參
  formFooterTop: "24px"        # bước cuối → nút CTA chính
```

- **Quy tắc bất biến:** khoảng cách phía TRÊN tiêu đề một bước (`betweenSteps: 28px`) phải luôn **lớn hơn rõ rệt** khoảng cách từ tiêu đề bước xuống nội dung của chính bước đó (`16px`), tuyệt đối không dùng `<legend>` đẩy khoảng cách bị nghịch.
- **Quy tắc góc chữ L (`.fc-goc`):** ngoặc góc trang trí của khung thư tịch phải cách cạnh vùng chữ/tiêu đề tối thiểu `22px` để không chạm đầu chữ ở cả `1440px` và `390px`.

## Layout

- **Chiều rộng nội dung (`.alt-in`):** `max-width: 1240px`, đệm ngang `28px` desktop (`14px` mobile `≤ 767px`), đặt `width: 100%` để không bị co khi làm con của flex column.
- **Luật Không Rớt Nút Lẻ (No Orphan Wrap):**
  - Thanh tác vụ ngang trên desktop (`1440px`): thanh `.kq-subbar` và cụm 4 nút tầng vận `.tl` phải nằm gọn trên **1 hàng thẳng**, không để nút thứ tư (`Lưu nguyệt`) rớt xuống hàng dưới gây lệch hàng.
  - Trên mobile (`≤ 767px`): mọi cụm 4 nút dùng lưới chẵn `2×2`; cụm 3 nút dùng lưới `3` cột đều hoặc nút chính chiếm trọn hàng trên (`grid-column: 1 / -1`) + 2 nút phụ chia đều `1fr 1fr` hàng dưới; lưới 12 canh giờ xuống chẵn `3×4`.

## Elevation & Depth

Ba tầng cao độ nhẹ nhàng theo chất giấy, hạn chế bóng đổ nặng nề:

```yaml
elevation:
  baseCanvas: "var(--bg) + body::after noise"
  subtleTray: "var(--bg-2), border 1px solid var(--rule)"
  raisedCard: "var(--card), border 1px solid var(--rule), shadow 0 8px 28px -10px var(--shadow)"
  heroFormOrPopover: "var(--card), border 1px solid var(--gold), shadow 0 16px 40px -18px var(--shadow-2)"
```

## Shapes

Phân biệt rạch ròi **ba hình thái bo góc** để chấm dứt tình trạng mọi phần tử đều vo tròn `999px` như nhau:

- **Ô nhập liệu (`input`, `select`) & ô canh giờ (`.alt-canh-grid button`):** bo góc **`10px`**, viền hộp **4 cạnh đồng nhất** (`1px solid var(--line)` hoặc `var(--rule)`), cao `52px` trên desktop (`46px`–`48px` mobile). Mọi thẻ `<select>` bắt buộc tắt mũi tên mặc định của hệ điều hành (`appearance: none`) và gắn mũi tên SVG căn giữa lề phải chuẩn xác theo theme (`right 11px center` trên desktop, `right 8px center` trên lưới hẹp mobile); cấm dùng bo `999px` cho `<select>`. Các nút điều khiển cùng hàng với `<select>` hoặc `<input>` (`.alt-day-nav`, `.alt-cal-bar`, `.alt-hs-tools`) bắt buộc đồng bộ cùng chiều cao (`46px`) và bo `10px`.
- **Khay lựa chọn loại trừ (Segmented Control — `.mon-chon`, `.sx`, `.tg`, `.tl`):** vỏ khay bo **`12px`** (`padding: 3px; gap: 4px; background: var(--c-seg-track); border: 1px solid var(--line)`), nút chọn bên trong bo **`9px`**, `min-height: 44px`. Tổng chiều cao khay `52px` thẳng hàng tuyệt đối với ô nhập `input`/`select`.
- **Nút hành động chính (CTA — "Thẻ bài cổ tịch"):** trên desktop dùng dáng thẻ bài vát vuông đuôi phải (`border-radius: 999px 8px 8px 999px`), phông `Tinos`, viền chỉ kim nhũ nội biên, lỗ khuy ngà và dây tua rua lụa chuyển động nhẹ `-9deg` khi di chuột (`min-height: 52px`), nút phụ đi cặp giữ vát đồng điệu và khuyên tròn rỗng; trên mobile giữ viên thuốc gọn để không gây tràn ngang.

## Motion

- **Đường cong chuẩn:** `--ease: cubic-bezier(.2,.8,.2,1)` cho chuyển động không gian; `--ease-ui: cubic-bezier(.2,.7,.2,1)` cho phản hồi di chuột/bấm.
- **Thiên Bàn đồng tâm:** vòng ngoài vạch đo xoay `100s`, vòng Địa Chi chữ Triện xoay ngược `150s`, vòng Thiên Can + 12 huy hiệu con giáp + lớp tia Tam hợp SVG (`.tb-tia`) đồng tốc xoay `240s` kèm hiệu ứng đối xoay ngược `240s` giữ linh thú và chữ luôn đứng thẳng; hover, focus bên trong hoặc click ghim (`.is-pinned`) tự động tạm dừng (`animation-play-state: paused`), vẽ Tam giác Tam Hợp, tia Xung Chiếu nét đứt, Kim chỉ đỏ son và tô sáng 2 tuổi Tam Hợp trên vành ngoài.
- **Tôn trọng giảm chuyển động:** mọi animation tắt sạch dưới `@media (prefers-reduced-motion: reduce)`, và `.vtc-reveal` có cơ chế fallback bảo đảm hiển thị đủ `opacity: 1`.

## Components

1. **`ThienBanAstrolabe` (`ThienBanSvg.tsx` & `linh-thu-trien.tsx`):**
   - Mặt đĩa thiên văn gồm vạch chia thiên độ, vòng 20 Thiên Can chữ Triện, vòng 12 Địa Chi chữ Triện và 12 ô tròn đối xoay chứa **12 linh thú cổ đại Á Đông** (Tý/Chuột → Hợi/Lợn, dùng **Mèo** cho Mão) kèm tên Địa Chi. Tâm tròn 38% hiển thị Âm lịch hôm nay mặc định và chuyển mượt sang chi tiết canh giờ · phương vị · Ngũ hành · Thái Tuế/Tam Tai + lối mở `/xem-tuoi` khi chọn con giáp.
2. **`FormCard` (`/lap-la-so` — `LapLaSo.tsx`):**
   - Thẻ biểu mẫu bo `20px`, viền vàng đồng, góc L cách nội dung thoáng, phần đầu xếp hàng tiêu đề + nút `Dùng hồ sơ đã có`, thân chia 3 bước `壹 貳 參` dùng đường kẻ nối tiếp sang phải, đồng bộ chiều cao `50px` giữa ô nhập văn bản và khay Segmented Control, đặt lưới 12 canh giờ + select giờ/phút + dòng trạng thái trong khay `.tbox` tách biệt.
3. **`ActionToolbar` (`.kq-subbar`):**
   - Thanh công cụ dính đầu trang kết quả nằm gọn 1 hàng trên desktop (`≥ 1120px`): nút quay lại + thông tin hồ sơ | chuyển môn Tử Vi/Bát Tự + khay tầng vận `.tl` | Sửa + Chia sẻ + Tải về.

## Do's and Don'ts

- **Nên (Do):**
  - Dùng chung một ngôn ngữ hình học cho mọi điều khiển cùng hàng (`input` và `select` đều hộp `10px`, cao `50px`).
  - Dùng `Segmented Control` (`12px` ngoài / `9px` trong) cho các nhóm chọn `2–4` phương án loại trừ thay vì 3–4 viên thuốc rời rạc.
  - Kiểm tra rớt dòng lẻ ở cả `1440px` và `390px` sau mỗi thay đổi.
- **Không nên (Don't):**
  - Không đặt lại 12 cung Tử Vi lên vòng xoay Thiên Bàn trang chủ; vòng xoay là nơi tôn vinh thập nhị Địa Chi, 12 con giáp cổ đại và chữ Triện.
  - Không để nhãn và ô nhập cách xa hơn khoảng cách giữa các trường; không để góc L trang trí chạm sát tiêu đề thẻ.
  - Không phá bỏ các thuộc tính selector/ARIA mà bộ kiểm tự động đang khóa (`#noi-dung`, `.alt-step`, `.mon-chon`, `.alt-canh-grid`, `.gio-r`, `.tb-nut`, `.tb-tam`, `.cg-card`, `#ch .cell`, `#ban .bt-tru`).
