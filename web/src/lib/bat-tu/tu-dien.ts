import type { LoaiQH, Tru } from "./phieu";

export type MoTaNhatChu = {
  hinhAnh: string;
  netChinh: string;
  diemCanLuuY: string;
};

export const MO_TA_NHAT_CHU: Record<string, MoTaNhatChu> = {
  Giáp: {
    hinhAnh: "Cây gỗ lớn mọc thẳng (Dương Mộc)",
    netChinh: "Thẳng thắn, có chí vươn lên, coi trọng lẽ phải và không thích vòng vo.",
    diemCanLuuY: "Khi quá cứng dễ thành bảo thủ, ôm nhiều việc một mình.",
  },
  Ất: {
    hinhAnh: "Dây leo, hoa cỏ dẻo dai (Âm Mộc)",
    netChinh: "Mềm mại, biết lựa theo hoàn cảnh, khéo xoay xở và bền bỉ âm thầm.",
    diemCanLuuY: "Lúc thiếu tự tin dễ do dự hoặc chiều ý người khác quá mức.",
  },
  Bính: {
    hinhAnh: "Ánh nắng mặt trời rực rỡ (Dương Hỏa)",
    netChinh: "Cởi mở, nhiệt tình, hào sảng, dễ tạo không khí ấm áp cho tập thể.",
    diemCanLuuY: "Nóng vội hoặc nói thẳng quá dễ làm người nghe chạnh lòng.",
  },
  Đinh: {
    hinhAnh: "Ngọn đèn, ánh nến ấm áp (Âm Hỏa)",
    netChinh: "Tinh tế, giàu cảm xúc, quan sát sâu và hay để tâm đến từng chi tiết nhỏ.",
    diemCanLuuY: "Nghĩ nhiều vào ban đêm, dễ mệt lòng khi ôm nỗi bận tâm riêng.",
  },
  Mậu: {
    hinhAnh: "Núi đồi, bờ đê vững chãi (Dương Thổ)",
    netChinh: "Điềm đạm, giữ chữ tín, làm chỗ dựa đáng tin cậy cho gia đình và đồng đội.",
    diemCanLuuY: "Chậm đổi mới, đôi khi hơi nặng nề khi cần quyết nhanh.",
  },
  Kỷ: {
    hinhAnh: "Đất vườn tược màu mỡ (Âm Thổ)",
    netChinh: "Chu đáo, thực tế, giỏi vun vén hậu cần và giữ sự ổn định lâu dài.",
    diemCanLuuY: "Hay lo xa và dễ tự gánh thêm phần việc vụn vặt quanh mình.",
  },
  Canh: {
    hinhAnh: "Sắt thép, dao kiếm cần rèn giũa (Dương Kim)",
    netChinh: "Cương quyết, trọng nghĩa khí, phân minh đúng sai và dám nhận trách nhiệm.",
    diemCanLuuY: "Dễ cứng rắn hoặc nói cắt gọn khiến người xung quanh thấy gắt.",
  },
  Tân: {
    hinhAnh: "Đồ trang sức, kim loại đã mài dũa (Âm Kim)",
    netChinh: "Sắc sảo, có gu thẩm mỹ, trọng thể diện và thích mọi thứ gọn ghẽ, chuẩn mực.",
    diemCanLuuY: "Nhạy cảm với lời chê, dễ tự tạo áp lực phải làm thật hoàn hảo.",
  },
  Nhâm: {
    hinhAnh: "Sông lớn, biển cả mênh mông (Dương Thủy)",
    netChinh: "Phóng khoáng, đầu óc linh hoạt, nghĩ rộng và thích thử sức ở môi trường mới.",
    diemCanLuuY: "Dễ tản mát mục tiêu nếu thiếu người hoặc khuôn khổ nhắc nhở.",
  },
  Quý: {
    hinhAnh: "Hạt mưa nhỏ, sương mai thấm dần (Âm Thủy)",
    netChinh: "Trầm tĩnh, trực giác tốt, khéo lắng nghe và biết cách đi đường vòng nhẹ nhàng.",
    diemCanLuuY: "Đôi khi nghĩ thầm nhiều mà ít nói ra, làm người thân khó đoán ý.",
  },
};

export const MO_TA_CHI: Record<string, { mua: string; netKhi: string }> = {
  Tý: { mua: "Giữa đông (Thủy vượng)", netKhi: "Sâu sắc, linh hoạt, giữ ý kín và tính toán kỹ." },
  Sửu: { mua: "Cuối đông (Thổ ẩm chứa Kim Thủy)", netKhi: "Nhẫn nại, lầm lì làm tới cùng, giữ nền nếp cũ." },
  Dần: { mua: "Đầu xuân (Mộc khởi sinh)", netKhi: "Năng động, thích mở lối mới, nhiều động lực tiến lên." },
  Mão: { mua: "Giữa xuân (Mộc thuần)", netKhi: "Khéo giao tiếp, coi trọng sự hài hòa và không gian riêng." },
  Thìn: { mua: "Cuối xuân (Thổ ấm)", netKhi: "Ôm ấp nhiều dự định, thích chuyện lớn nhưng nội tâm nhiều suy tư." },
  Tỵ: { mua: "Đầu hạ (Hỏa khởi)", netKhi: "Nhạy bén, khéo ứng biến, suy nghĩ nhanh nhưng giấu cảm xúc." },
  Ngọ: { mua: "Giữa hạ (Hỏa vượng)", netKhi: "Nhiệt huyết, rõ ràng yêu ghét, dễ bốc đồng khi bị thúc ép." },
  Mùi: { mua: "Cuối hạ (Thổ khô)", netKhi: "Ôn hòa bề ngoài, bên trong kiên định với nguyên tắc của mình." },
  Thân: { mua: "Đầu thu (Kim khởi)", netKhi: "Thực tế, nhanh tay nhanh mắt, giỏi xoay xở trong việc kỹ thuật." },
  Dậu: { mua: "Giữa thu (Kim thuần)", netKhi: "Kỹ tính, rành mạch, trọng chất lượng và hay để ý từng lỗi nhỏ." },
  Tuất: { mua: "Cuối thu (Thổ ráo)", netKhi: "Thẳng thắn, giữ chữ tín, coi trọng ranh giới rõ ràng." },
  Hợi: { mua: "Đầu đông (Thủy khởi)", netKhi: "Khoan dung, ham học hỏi, giàu tưởng tượng và thương người." },
};

export const MO_TA_THAP_THAN: Record<string, string> = {
  "Tỷ Kiên": "Người đồng trang lứa, bạn bè cùng chí hướng; nói lên tính tự lập, tự làm tự chịu và đôi lúc thích đứng ngang hàng hơn là nghe lệnh.",
  "Kiếp Tài": "Tính cạnh tranh, sự chia sẻ nguồn lực với người quanh mình; vừa giúp dám bứt phá trong tập thể vừa nhắc giữ rõ ranh giới tiền bạc.",
  "Thực Thần": "Sức sáng tạo tự nhiên và niềm vui hưởng thụ đời sống. Hay hợp việc chuyên môn sâu hoặc làm ra thành quả bền.",
  "Thương Quan": "Đầu óc sắc bén, thích cách làm mới và dám nói khác số đông. Hợp nghề trình bày hoặc phân tích, cần kềm lời lúc nóng.",
  ["Thiên" + " Tài"]: "Tiền bạc đến từ cơ hội mở rộng, kinh doanh hoặc việc ngoài luồng. Kéo theo tinh thần hào phóng, thích tự do.",
  "Chính Tài": "Thu nhập đều đặn từ công việc chính, tính thực tế và trách nhiệm rõ ràng với gia đình.",
  ["Thất" + " Sát"]: "Áp lực trực diện và khả năng gánh việc khó lúc căng thẳng. Có kỷ luật sẽ thành bản lĩnh, buông lỏng dễ mệt sức.",
  "Chính Quan": "Khuôn khổ, uy tín nghề nghiệp, tinh thần tôn trọng quy tắc và kỳ vọng từ gia đình hay tổ chức.",
  "Thiên Ấn": "Lối nghĩ khác biệt, thích tìm hiểu ngóc ngách sâu hoặc kỹ năng chuyên biệt; nhạy cảm, tinh ý nhưng dễ giữ tâm sự một mình.",
  "Chính Ấn": "Nơi nương tựa tinh thần, bằng cấp, sự che chở của mẹ hoặc người đi trước; giúp giữ nếp sống ổn định, cân nhắc kỹ trước khi hành động.",
};

export function giaiNghiaCungVi(tru: Tru): string {
  switch (tru) {
    case "nam":
      return "Gốc gia đình bên nội ngoại, nếp nhà thuở nhỏ và môi trường xã hội rộng bên ngoài.";
    case "thang":
      return "Môi trường trưởng thành, cha mẹ, đồng nghiệp và công việc chính ở tuổi sung sức.";
    case "ngay":
      return "Chính bản thân (trên) và người bạn đời, mái ấm riêng tư (dưới).";
    case "gio":
      return "Con cái, chặng về sau, những việc làm riêng tư và tâm tư ít chia sẻ ra ngoài.";
  }
}

export const MO_TA_TRUONG_SINH: Record<string, string> = {
  ["Tràng" + " sinh"]: "Khí mới bắt đầu nảy mầm, nhiều sức mở đường và khả năng học cái mới nhanh.",
  "Trường sinh": "Khí mới bắt đầu nảy mầm, nhiều sức mở đường và khả năng học cái mới nhanh.",
  "Mộc dục": "Giai đoạn nhạy cảm với cảm xúc và cái đẹp; dễ rung động nhưng cũng hay đổi ý theo hoàn cảnh.",
  "Quan đới": "Đang vào guồng trưởng thành, có ý thức khẳng định mình và giữ hình ảnh cá nhân.",
  "Lâm quan": "Khí lực vững vàng, tự đứng trên đôi chân mình và sẵn sàng gánh việc độc lập.",
  ["Đế" + " vượng"]: "Độ chín mạnh nhất của chu kỳ, nhiều nội lực tự chủ nhưng cần tránh tự tin quá đà.",
  Suy: "Khí bắt đầu dịu xuống theo hướng điềm đạm, bớt va chạm, biết lượng sức hơn trước.",
  Bệnh: "Cơ thể và tinh thần nhạy với mệt mỏi, hợp nhịp làm việc vừa phải và chăm sức khỏe đều.",
  Tử: "Chuyển sang trạng thái tĩnh lặng, hướng vào suy nghĩ nội tâm hơn là phô bày ra ngoài (không phải nghĩa đen).",
  Mộ: "Xu hướng thu gom, cất giữ kinh nghiệm hay tiền bạc vào chỗ kín đáo, chắc ăn mới mở ra.",
  Tuyệt: "Điểm chuyển tiếp từ cái cũ sang cái mới; dễ thay đổi hướng đi đột ngột nếu gặp tác động mạnh.",
  Thai: "Giai đoạn ấp ủ ý tưởng, nhiều dự định mới thành hình nhưng còn cần thời gian nuôi dưỡng.",
  Dưỡng: "Nhịp tích lũy âm thầm, chuẩn bị nền tảng từ tốn trước khi bước ra làm việc lớn.",
};

export const MO_TA_QUAN_HE: Record<LoaiQH, string> = {
  hop: "Hai chữ có lực hút hoặc bổ sung cho nhau, dễ tạo sự gắn kết, thỏa thuận hoặc đổi tính chất sang hành mới.",
  xung: "Hai khí đứng đối diện thúc đẩy nhau dịch chuyển. Ngoài đời hay gắn với chuyện đổi chỗ ở, đổi việc hoặc nói thẳng để giải tỏa.",
  hinh: "Sự cọ xát âm ỉ từ bên trong, dễ tự gây áp lực cho chính mình hoặc vướng thủ tục, lời nói khó lọt tai.",
  hai: "Hai chữ lệch nhịp ngầm với nhau, ít bộc phát ngay nhưng dễ gây hiểu lầm âm thầm giữa người thân quen.",
  pha: "Làm gián đoạn hoặc xô lệch phần nào sự trọn vẹn của một mối quan hệ hay kế hoạch đang yên ổn.",
};
