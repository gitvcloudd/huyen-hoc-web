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
    netChinh: "Chu đáo, thực tế, biết thu vén việc chung và chăm lo sự yên ổn lâu dài.",
    diemCanLuuY: "Hay lo xa và dễ tự gánh thêm phần việc vụn vặt quanh mình.",
  },
  Canh: {
    hinhAnh: "Sắt thép, dao kiếm cần rèn giũa (Dương Kim)",
    netChinh: "Cương quyết, trọng nghĩa khí, phân minh đúng sai và dám nhận trách nhiệm.",
    diemCanLuuY: "Lúc quá cứng rắn, lời nói ngắn gọn dễ bị hiểu thành gay gắt.",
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
    netChinh: "Trầm tĩnh, trực giác tốt, biết lắng nghe và tìm cách giải quyết mềm mỏng.",
    diemCanLuuY: "Đôi khi nghĩ thầm nhiều mà ít nói ra, làm người thân khó đoán ý.",
  },
};

export const MO_TA_CHI: Record<string, { mua: string; netKhi: string }> = {
  Tý: { mua: "Giữa đông (Thủy vượng)", netKhi: "Sâu sắc, linh hoạt, giữ ý kín và tính toán kỹ." },
  Sửu: { mua: "Cuối đông (Thổ ẩm chứa Kim Thủy)", netKhi: "Nhẫn nại, ít phô bày, bền bỉ với việc đã nhận và coi trọng nề nếp." },
  Dần: { mua: "Đầu xuân (Mộc khởi sinh)", netKhi: "Năng động, thích mở lối mới, nhiều động lực tiến lên." },
  Mão: { mua: "Giữa xuân (Mộc thuần)", netKhi: "Khéo giao tiếp, coi trọng sự hài hòa và không gian riêng." },
  Thìn: { mua: "Cuối xuân (Thổ ẩm chứa Mộc Thủy)", netKhi: "Ôm ấp nhiều dự định, thích chuyện lớn nhưng nội tâm nhiều suy tư." },
  Tỵ: { mua: "Đầu hạ (Hỏa khởi)", netKhi: "Nhạy bén, khéo ứng biến, suy nghĩ nhanh nhưng giấu cảm xúc." },
  Ngọ: { mua: "Giữa hạ (Hỏa vượng)", netKhi: "Nhiệt huyết, rõ ràng yêu ghét, dễ bốc đồng khi bị thúc ép." },
  Mùi: { mua: "Cuối hạ (Thổ khô)", netKhi: "Ôn hòa bề ngoài, bên trong kiên định với nguyên tắc của mình." },
  Thân: { mua: "Đầu thu (Kim khởi)", netKhi: "Thực tế, nhanh tay nhanh mắt, giỏi xoay xở trong việc kỹ thuật." },
  Dậu: { mua: "Giữa thu (Kim thuần)", netKhi: "Kỹ tính, rành mạch, trọng chất lượng và hay để ý từng lỗi nhỏ." },
  Tuất: { mua: "Cuối thu (Thổ ráo)", netKhi: "Thẳng thắn, giữ chữ tín và muốn trách nhiệm mỗi người được nói rõ." },
  Hợi: { mua: "Đầu đông (Thủy khởi)", netKhi: "Khoan dung, ham học hỏi, giàu tưởng tượng và thương người." },
};

export const MO_TA_THAP_THAN: Record<string, string> = {
  "Tỷ Kiên": "Người đồng trang lứa, bạn bè cùng chí hướng; nói lên tính tự lập, tự làm tự chịu và đôi lúc thích đứng ngang hàng hơn là nghe lệnh.",
  "Kiếp Tài": "Sự cạnh tranh và chia sẻ với người ngang hàng. Dễ nhiệt tình cùng làm, nhưng chuyện tiền chung cần được nói rõ.",
  "Thực Thần": "Sức sáng tạo tự nhiên và niềm vui hưởng thụ đời sống. Hay hợp việc chuyên môn sâu hoặc làm ra thành quả bền.",
  "Thương Quan": "Đầu óc sắc bén, thích cách làm mới và dám nói khác số đông. Khi góp ý, cần cân nhắc lời nói lúc nóng giận.",
  ["Thiên" + " Tài"]: "Nguồn thu gắn với kinh doanh, cơ hội bên ngoài hoặc việc làm thêm. Thường đi cùng sự linh hoạt và tính rộng rãi.",
  "Chính Tài": "Thu nhập đều đặn từ công việc chính, tính thực tế và trách nhiệm rõ ràng với gia đình.",
  ["Thất" + " Sát"]: "Áp lực trực diện và khả năng gánh việc khó lúc căng thẳng. Có kỷ luật sẽ thành bản lĩnh, buông lỏng dễ mệt sức.",
  "Chính Quan": "Khuôn khổ, uy tín nghề nghiệp, tinh thần tôn trọng quy tắc và kỳ vọng từ gia đình hay tổ chức.",
  "Thiên Ấn": "Lối nghĩ khác biệt, thích tìm hiểu ngóc ngách sâu hoặc kỹ năng chuyên biệt; nhạy cảm, tinh ý nhưng dễ giữ tâm sự một mình.",
  "Chính Ấn": "Sự chăm sóc, học hành và lời chỉ dẫn từ người đi trước. Gắn với nhu cầu được yên tâm và hiểu kỹ trước khi hành động.",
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
      return "Con cái, chặng về sau cùng những dự định và tâm tư ít chia sẻ với người ngoài.";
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
  Bệnh: "Một chặng sức khí suy giảm trong vòng truyền thống, gợi việc lượng sức và thu xếp lại. Tên gọi này không phải kết luận về bệnh tật.",
  Tử: "Chuyển sang trạng thái tĩnh lặng, hướng vào suy nghĩ nội tâm hơn là phô bày ra ngoài (không phải nghĩa đen).",
  Mộ: "Chặng thu giữ, gìn giữ điều đã có và nhìn lại kinh nghiệm. Không hiểu tên gọi theo nghĩa đen về chuyện sinh tử.",
  Tuyệt: "Điểm chuyển tiếp từ cái cũ sang cái mới; dễ thay đổi hướng đi đột ngột nếu gặp tác động mạnh.",
  Thai: "Giai đoạn ấp ủ ý tưởng, nhiều dự định mới thành hình nhưng còn cần thời gian nuôi dưỡng.",
  Dưỡng: "Nhịp tích lũy âm thầm, chuẩn bị nền tảng từ tốn trước khi bước ra làm việc lớn.",
};

export const MO_TA_QUAN_HE: Record<LoaiQH, string> = {
  hop: "Hai chữ có sự gắn kết hoặc bổ sung cho nhau. Chỉ khi đủ điều kiện mới xét có chuyển sang hành khác hay không.",
  xung: "Sự đối ứng gợi khả năng thay đổi hoặc va chạm. Cần xem vị trí và hoàn cảnh cụ thể, không mặc nhiên coi mọi thay đổi đều bất lợi.",
  hinh: "Sự cọ xát âm ỉ từ bên trong, dễ tự gây áp lực cho chính mình hoặc vướng thủ tục, lời nói khó lọt tai.",
  hai: "Sự không thuận khó nhận ra ngay, dễ gợi những hiểu lầm hoặc điều chưa nói rõ trong quan hệ gần gũi.",
  pha: "Làm sứt mẻ hoặc trục trặc một việc hay mối quan hệ vốn đang yên ổn.",
};
