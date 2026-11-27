> **Đã thay bằng `docs/thiet_ke/YEU_CAU_PA4.md` (27/11/2026). Không làm theo file này.** Người dùng quyết định giữ cỡ lá số hiện tại, không đổi về 3:7.

# Bổ sung cho mục 1.2 của GIAO_VIEC_CLAUDE_CODE_PA4_PA1.md: tỉ lệ 3:7 (27/11/2026)

## Sai ở đâu

Mục 1.2 bảo thử cột lá số `clamp(600px, 44vw, 860px)`, vì Claude chat đọc nhầm tỉ lệ của Ouranic. Kết quả là ở màn của người dùng, lá số chiếm khoảng 44% bề ngang, tức chia khoảng 4,5 : 5,5. Lỗi này nằm ở bản giao việc, không phải ở cách Claude Code làm.

Màn của người dùng rộng 2560 điểm ảnh, Windows đặt tỉ lệ hiển thị 125%. Vì vậy trình duyệt chỉ thấy bề ngang khoảng **2048 px CSS**: 44vw chạm trần 860 px, nhân 1,25 thành khoảng 1.075 điểm ảnh thật trên màn.

**Yêu cầu của người dùng từ đầu là 3:7**: lá số là cột hẹp bên trái chiếm khoảng 30%, phần luận chiếm khoảng 70%. Ở màn của người dùng, cột lá số phải rộng khoảng **600 px CSS**, như Ouranic. Đây là yêu cầu cứng, không được đổi để lấy chỗ cho sao.

## Ouranic làm thế nào để vừa hẹp vừa đủ sao

Ở khổ này, mỗi ô của Ouranic chỉ rộng khoảng 150 px CSS mà vẫn chứa đủ sao, nhờ:
- chữ nhỏ khoảng 10,5–11 px nhưng nét đậm vừa, rõ;
- sao xếp hai cột sát nhau;
- tên dài thì chiếm cả hàng;
- ô cao lên theo nội dung, không ép chiều cao.

## Việc cần làm

1. **Cột lá số `clamp(560px, 30vw, 640px)`, phần luận lấy toàn bộ phần còn lại.**
   - Ở 2048 px CSS, cột rộng khoảng 614 px, tức đúng 3:7.
   - Ở màn nhỏ hơn, cột giữ tối thiểu 560 px, nên tỉ lệ nhích lên khoảng 4:6 ở 1440. Chấp nhận được, vì dưới 560 px lá số không còn đọc nổi.
   - Không có trường hợp nào cột lá số rộng quá 640 px.
2. **Ô cung rộng khoảng 135–145 px vẫn phải hiện đủ sao, không "+n", không dấu "…":**
   - phông hẹp (IBM Plex Sans Condensed, hoặc phông hẹp khác có dấu tiếng Việt chuẩn), đậm 500;
   - cỡ chữ: chính tinh 13–14 px; cát tinh, sát tinh 11 px; tạp diệu 10,5 px. Không nhỏ hơn 10,5 px;
   - độ sáng viết tắt một chữ (M, V, Đ, B, H) ngay sau tên, cỡ nhỏ;
   - hai cột sao sát nhau, khoảng cách giữa hai cột khoảng 4 px. Tên dài quá nửa ô thì chiếm cả hàng;
   - ô được cao lên theo nội dung, cột trái tự cuộn nếu lá số cao hơn màn.
   - Phải giữ đủ các tiêu chí rõ nét ở mục 1.3: tương phản, đường kẻ, chữ đậm.
3. **Đo lại bằng `thu_o_cung.html`** với 6 lá số khó và lá số mẫu, ở các bề ngang CSS **2048, 1536, 1440, 1280**. 2048 và 1536 là màn 2560 và 1920 khi Windows đặt 125%. Báo số sao phải chiếm cả hàng và chiều cao lá số ở từng khổ.
4. **Chụp đối chiếu** PA4 ở 2048 px CSS cạnh ảnh `gop_y/08_ouranic_la_so_du_sao.png`. Ghi tỉ lệ đo được giữa cột lá số và phần luận vào `PA4_BAO_CAO.md`.
5. **Không động vào** bản điện thoại và các phần khác đã duyệt. Chụp lại 390 px để chắc chắn không thay đổi.
