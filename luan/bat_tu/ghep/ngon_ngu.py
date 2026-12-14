"""Các câu ánh xạ và kho sắc thái dùng chung; xuất nguyên văn sang gói TypeScript."""

NHAN_THAN_NGAN = {
    "0": "Thân cực nhược", "1": "Thân nhược", "2": "Thân trung hòa",
    "3": "Thân cường", "4": "Thân cực cường",
}

GIONG_DO_MANH = {
    "0": "Bạn cần có chỗ dựa vững chắc và thời gian hồi sức khi phải lo nhiều việc cùng lúc.",
    "1": "Sức tự gánh vác có phần hạn chế; làm vừa sức thường bền vững hơn cố nhận hết việc về mình.",
    "2": "Bạn có khả năng tự lo liệu ổn thỏa, đồng thời vẫn biết tìm sự hỗ trợ đúng lúc khi cần.",
    "3": "Khả năng tự gánh vác khá vững vàng, nhưng bạn dễ quen tự quyết và ít nhờ người khác.",
    "4": "Ý chí tự chủ rất mạnh; đôi khi việc lắng nghe góp ý còn khó hơn tự mình vượt qua trở ngại.",
}

GIONG_THAP_THAN = {
    "Tỷ Kiên": "Sự độc lập và mong muốn được đối xử ngang hàng khá rõ trong cách bạn làm việc.",
    "Kiếp Tài": "Bạn nhạy với cơ hội từ những người cùng chí hướng và có tinh thần cạnh tranh rõ nét.",
    "Thực Thần": "Bạn coi trọng tay nghề và niềm vui làm ra những điều có ích cho người khác.",
    "Thương Quan": "Khả năng tìm cách làm mới và nói rõ điều chưa hợp lý là nét nổi bật ở bạn.",
    "Thiên Tài": "Bạn dễ chú ý tới cơ hội mở rộng việc làm ăn và biết tính toán nhiều khoản thu khác nhau.",
    "Chính Tài": "Sự đều đặn, tính toán cẩn thận và trách nhiệm với gia đình là điều bạn đặt lên hàng đầu.",
    "Thất Sát": "Khi gặp việc khó, bạn tập trung rất nhanh và dám đứng ra nhận phần trách nhiệm nặng.",
    "Chính Quan": "Bạn coi trọng lời hứa, quy củ và uy tín gây dựng qua những việc làm cụ thể.",
    "Thiên Ấn": "Bạn thích tìm hiểu sâu và thường có cách nhìn riêng đối với những chuyện quen thuộc.",
    "Chính Ấn": "Học hỏi bài bản, suy nghĩ thấu đáo và nhận sự chỉ dẫn đáng tin là chỗ dựa lớn của bạn.",
}

GIONG_CACH = {
    "Tài": GIONG_THAP_THAN["Chính Tài"],
    "Lộc Kiếp": GIONG_THAP_THAN["Tỷ Kiên"],
    "Thực Thương": GIONG_THAP_THAN["Thực Thần"],
    "Quan Sát": GIONG_THAP_THAN["Chính Quan"],
    "Ấn": GIONG_THAP_THAN["Chính Ấn"],
}

SAN_PHAM_THAP_THAN = {
    "Tỷ Kiên": "Những phần việc có thể tự đảm nhiệm và chịu trách nhiệm đến cùng",
    "Kiếp Tài": "Công việc cần cùng cộng sự mở rộng cơ hội và chia sẻ thành quả rõ ràng",
    "Thực Thần": "Thành quả từ tay nghề chắc chắn, việc chăm sóc hoặc truyền đạt kinh nghiệm",
    "Thương Quan": "Ý tưởng mới, cách giải thích sáng rõ và phương án gỡ rối điểm bất tiện",
    "Thiên Tài": "Việc kinh doanh, mở rộng khách hàng và kết nối nhu cầu thực tế",
    "Chính Tài": "Thành quả đều đặn từ công việc được làm cẩn thận và giữ đúng hẹn",
    "Thất Sát": "Những việc khó cần sự quyết đoán, sức bền và trách nhiệm rõ ràng",
    "Chính Quan": "Công việc có quy củ, uy tín và tiêu chuẩn đáng tin cậy",
    "Thiên Ấn": "Kiến thức chuyên sâu và góc giải quyết khác với lối mòn quen thuộc",
    "Chính Ấn": "Học hỏi, hướng dẫn và gìn giữ kinh nghiệm hữu ích cho tập thể",
}

KHONG_PHAI_DU_PHONG = {
    "Mộc": "người cố chấp, lúc nào cũng giữ khư khư lựa chọn cũ.",
    "Hỏa": "người phô trương hay lúc nào cũng muốn được chú ý.",
    "Thổ": "người phải tự ôm hết việc thay cho mọi người.",
    "Kim": "người lạnh lùng, không biết mềm mỏng lúc cần.",
    "Thủy": "người thiếu chính kiến hay dễ đổi lòng vì hoàn cảnh.",
}

NET_HANH_DU_PHONG = {
    "Mộc": "Sự bền lòng thường rõ hơn khi bạn được theo đuổi điều mình coi trọng.",
    "Hỏa": "Nhiệt tình dễ bộc lộ khi bạn có người cùng chia sẻ mục tiêu chung.",
    "Thổ": "Sự chu đáo thường nằm trong cách bạn gìn giữ những điều đã gắn bó.",
    "Kim": "Giữ nguyên tắc vẫn có thể đi cùng cách ứng xử mềm mỏng với người thân thiết.",
    "Thủy": "Cách xoay xở linh hoạt cần đi cùng điều bạn thực sự muốn giữ lâu dài.",
}

CACH_LAM_THAP_THAN = {
    "Tỷ Kiên": "Tự lo phần chuyên môn, trao đổi ngang hàng và nói rõ trách nhiệm mỗi người",
    "Kiếp Tài": "Cùng cộng sự mở rộng cơ hội, thống nhất cách chia công và chia tiền từ đầu",
    "Thực Thần": "Rèn tay nghề vững vàng, giữ đều chất lượng và hướng dẫn để người khác dễ áp dụng",
    "Thương Quan": "Thử cách mới bằng việc nhỏ, góp ý có lý lẽ và giữ lời nói chừng mực",
    "Thiên Tài": "Hiểu nhu cầu thực tế, tính đủ chi phí và chọn cơ hội trong tầm sức của mình",
    "Chính Tài": "Làm cẩn thận từng việc, giữ đúng hẹn và thu xếp công sức vừa với khoản thu",
    "Thất Sát": "Chọn việc quan trọng để xử lý trước, quyết đoán nhưng không tự ôm hết phần khó",
    "Chính Quan": "Làm rõ điều đã nhận, giữ chữ tín và giải quyết công bằng theo quy định",
    "Thiên Ấn": "Đào sâu điều chưa hiểu, rồi đem cách nghĩ riêng ra kiểm chứng trong thực tế",
    "Chính Ấn": "Học có đầu có cuối, hỏi người am hiểu và tự quyết sau khi đã cân nhắc kỹ",
}

MOI_TRUONG_THEO_NHOM = {
    "ty_kiep": "Nơi cho phép tự chủ, trao đổi ngang hàng và ghi nhận đúng công sức",
    "thuc_thuong": "Nơi coi trọng tay nghề, lắng nghe ý tưởng và cho phép thử cách làm mới",
    "tai": "Nơi gần nhu cầu thực tế, nói rõ chuyện thu chi và phân chia lợi ích minh bạch",
    "quan_sat": "Nơi có quy củ rõ ràng, phân công minh bạch và giữ đúng cam kết",
    "an": "Nơi có điều kiện học sâu, người hướng dẫn đáng tin và thời gian chuẩn bị thấu đáo",
}

GIONG_QUAN_HE = {
    "xung": "Trong đời sống và quan hệ thân thiết, bạn cần dung hòa mong muốn riêng với những bước thay đổi hoàn cảnh.",
    "khac": "Những điều chưa hài lòng nên được nói thẳng từ sớm để khác biệt nhỏ không tích tụ thành rạn nứt.",
    "hop": "Bạn dễ tìm điểm chung với người xung quanh, nhất là khi đôi bên cùng chia sẻ việc thực tế.",
    "it": "Các trụ ít tương tác gay gắt nên nhịp sống phụ thuộc nhiều vào lựa chọn chủ động của bạn.",
}

# Tóm tắt trạng thái Điều Hậu cho Tổng quan (0 chữ Dụng/Hỉ/Kỵ)
DIEU_HAU_TOM_TAT = {
    "THAU_DU": "Yếu tố điều hòa khí mùa đã hiện rõ bên ngoài nên tinh thần và khả năng thích nghi khá ổn định.",
    "TANG_CHI": "Yếu tố điều hòa khí mùa nằm kín ở tầng bên trong nên năng lực thật thường lộ rõ dần qua thời gian.",
    "THIEU_LANH": "Khí mùa thiên lạnh mà yếu tố làm ấm chưa rõ, nên bạn sâu sắc nhưng cần môi trường cởi mở để bớt khép mình.",
    "THIEU_NONG": "Khí mùa thiên nóng khô mà yếu tố làm dịu còn mỏng, nên bạn giàu nhiệt huyết nhưng cần tránh dồn sức quá gấp.",
    "THIEU_CAN_BANG": "Khí mùa tương đối ôn hòa nhưng yếu tố cân bằng chủ đạo chưa lộ rõ, nên bạn trưởng thành chắc chắn qua cọ xát thực tế.",
}

DIEU_HAU_NHAN_NGAN = {
    "THAU_DU": "yếu tố điều hòa lộ rõ",
    "TANG_CHI": "yếu tố điều hòa ẩn trong chi",
    "THIEU_LANH": "khí mùa thiên lạnh, thiếu yếu tố làm ấm rõ",
    "THIEU_NONG": "khí mùa thiên nóng khô, thiếu yếu tố làm dịu rõ",
    "THIEU_CAN_BANG": "khí mùa ôn hòa, yếu tố cân bằng chưa nổi rõ",
}

# Nhắc quan hệ Đại vận (giữ tương thích schema, đã nâng cấp chuẩn V3)
NHAC_QUAN_HE_DAI_VAN = {
    "xung": [
        "Giai đoạn này dễ có vài lần đổi nơi ở, thay đổi công việc hoặc sắp xếp lại nếp sinh hoạt.",
        "Những thói quen từng gắn bó lâu năm có thể cần điều chỉnh lại cho hợp hoàn cảnh mới.",
        "Cách lựa chọn việc chung lẫn sinh hoạt gia đình dễ chuyển đổi qua vài mốc đáng nhớ.",
        "Khi hoàn cảnh bên ngoài xoay chuyển, bạn có dịp nhìn lại điều mình thật sự muốn giữ lâu dài.",
        "Khác biệt giữa mong muốn riêng và trách nhiệm chung cần thời gian trao đổi thẳng thắn.",
        "Mọi thay đổi lớn đều nên được thu xếp vừa sức và bàn bạc kỹ với người thân trong nhà.",
    ],
    "hop": [
        "Những cuộc gặp gỡ và hợp tác có thêm cơ hội gắn kết qua việc cùng chia sẻ trách nhiệm.",
        "Người thân hoặc cộng sự ăn ý có thể góp phần định hình nhiều lựa chọn đường dài của bạn.",
        "Các mối quan hệ quen biết lâu năm dễ mở ra một hướng cộng tác thực tế và bền vững.",
        "Sự tin cậy với đối tác và gia đình được bồi đắp dần qua những lần đồng hành lúc cần thiết.",
        "Một mối quan hệ cũ có dịp nối lại theo cách chín chắn và phù hợp với độ tuổi hiện tại.",
        "Những việc làm chung dễ đi đường dài hơn khi đôi bên giữ sự tôn trọng và rạch ròi.",
    ],
    "khac": [
        "Khác biệt về cách làm việc và sinh hoạt cần được trao đổi sớm để tránh âm thầm tích tụ.",
        "Một số băn khoăn cũ có thể quay lại, đòi hỏi bạn xử lý dứt điểm thay vì né tránh.",
        "Đôi bên cần nói rõ kỳ vọng về trách nhiệm và quyền lợi để tránh hiểu nhầm kéo dài.",
        "Những vướng mắc nhỏ nếu bỏ qua dễ làm sứt mẻ sự yên ổn vốn có của gia đình và công việc.",
        "Giữ lời hứa và nói chuyện điềm tĩnh thường đem lại kết quả tốt hơn cố tranh phần thắng.",
        "Ngay cả những quan hệ lâu năm cũng cần điều chỉnh cách ứng xử khi nhu cầu mỗi người đổi khác.",
    ],
}

NHAC_QUAN_HE_DAI_VAN_TRE = {
    "xung": [
        "Ở độ tuổi này bạn dễ trải qua việc chuyển trường, đổi chỗ ở hoặc làm quen môi trường học mới.",
        "Những thay đổi trong sinh hoạt gia đình cần được chia sẻ sớm để bạn giữ tâm lý vững vàng.",
        "Khi lịch học và môi trường sống đổi khác, sự hướng dẫn kiên nhẫn từ người lớn rất quan trọng.",
        "Bạn có thể mất một thời gian ngắn để thích nghi với thầy cô, bạn học hoặc nếp sinh hoạt mới.",
    ],
    "hop": [
        "Gia đình và thầy cô có điều kiện nâng đỡ khá tốt cho việc học lẫn sở thích lành mạnh của bạn.",
        "Tình bạn dễ bền chặt qua những hoạt động học nhóm, rèn luyện và chia sẻ cùng trang lứa.",
        "Các hoạt động tập thể mang lại thêm kinh nghiệm thực tế nếu sắp xếp vừa sức học.",
        "Sự gắn kết trong gia đình sẽ càng ấm áp hơn khi đôi bên giữ thói quen trò chuyện mỗi ngày.",
    ],
    "khac": [
        "Điều chưa thoải mái với bạn học hoặc việc học nên được chia sẻ sớm với người lớn đáng tin.",
        "Khác biệt suy nghĩ trong nhà cần được trao đổi bình tĩnh thay vì giữ im lặng quá lâu.",
        "Những hiểu lầm nhỏ ở trường lớp dễ tháo gỡ nhanh khi có sự lắng nghe từ cả hai phía.",
        "Đây là lúc thích hợp để học cách nói rõ điều mình cần mà vẫn giữ sự tôn trọng người đối diện.",
    ],
}

# Kho mở đầu Đại vận theo Polarity (6 mẫu / polarity với cụm 2 chữ đầu hoàn toàn khác nhau, 0 từ tô hồng khi nghịch)
DV_POLARITY_BANKS = {
    "NGHICH_BIEN_DONG_MANH": [
        "Áp lực lớn và sự xáo trộn hoàn cảnh dễ dồn về cùng lúc, đòi hỏi bạn giữ sự thận trọng cao độ khi quyết định việc hệ trọng.",
        "Giai đoạn thử thách rõ rệt khi nhiều mặt của công việc lẫn sinh hoạt dễ biến động mạnh ngoài dự tính ban đầu.",
        "Thận trọng phòng bị là ưu tiên hàng đầu vì thế vận tạo sức ép nặng lên cả thể lực lẫn các kế hoạch dài hạn.",
        "Nhiều biến số khó lường có thể xuất hiện dồn dập, nên bảo toàn thành quả sẵn có quan trọng hơn mở rộng mạo hiểm.",
        "Sức ép từ hoàn cảnh và quan hệ xung quanh tăng cao rõ rệt, buộc bạn phải đi chậm, kiểm soát kỹ rủi ro và giữ sức khỏe.",
        "Khó khăn đan xen biến động khiến mọi kế hoạch lớn đều cần phương án dự phòng chặt chẽ và tránh dồn toàn bộ nguồn lực.",
    ],
    "NGHICH_AP_LUC": [
        "Nhịp tiến triển chậm hơn kỳ vọng và bạn phải bỏ nhiều công sức hơn mới giữ được kết quả ổn định như trước.",
        "Sức ép công việc và trách nhiệm gia tăng đòi hỏi bạn biết lượng sức, không ôm đồm việc vượt khả năng thực tế.",
        "Kiên nhẫn củng cố nền tảng chuyên môn và giữ kỷ luật chi tiêu sẽ hiệu quả hơn cố bứt phá nóng vội lúc này.",
        "Trở ngại xuất hiện rải rác khiến tâm lý dễ mệt mỏi nếu bạn kỳ vọng mọi thứ phải trôi chảy ngay lập tức.",
        "Áp lực từ công việc lẫn tiền bạc buộc bạn đi từng bước chắc chắn, giữ khoản dự phòng an toàn và tránh dàn trải sức lực.",
        "Tốc độ phát triển có phần chững lại để thử độ bền, nên giữ uy tín và bảo vệ sức khỏe mới là lợi thế thật sự.",
    ],
    "HAI_MAT_BIEN_DONG": [
        "Bước ngoặt đáng kể dễ mở ra qua sự thay đổi chỗ ở, công việc hoặc cách sắp xếp lại các mối quan hệ thân thiết.",
        "Biến động mạnh đi kèm cơ hội đổi mới, nhưng chỉ tạo ra thành quả khi bạn chủ động chuẩn bị thay vì bị cuốn theo cảm tính.",
        "Sự dịch chuyển rõ rệt về hoàn cảnh buộc bạn phải bỏ bớt những cách làm cũ đã hết phù hợp để mở lối đi mới.",
        "Thay đổi diễn ra khá nhanh khiến nửa đầu dễ có cảm giác xáo trộn trước khi mọi thứ dần ổn định vào khuôn khổ mới.",
        "Hoàn cảnh xoay chuyển mạnh tạo ra cả áp lực lẫn thời cơ; bình tĩnh rà soát giấy tờ và tài chính sẽ giúp bạn làm chủ tình thế.",
        "Những lần điều chỉnh lớn về môi trường sống hoặc hướng làm ăn đòi hỏi bạn giữ cái đầu lạnh và bàn bạc kỹ với người thân.",
    ],
    "HAI_MAT_CAN_THU_XEP": [
        "Cơ hội và áp lực đan xen khá rõ, nên bạn cần phân chia thứ tự ưu tiên thay vì dàn trải sức lực cho nhiều việc cùng lúc.",
        "Một số điều chỉnh về hợp tác hoặc sinh hoạt phát sinh đòi hỏi sự rạch ròi ngay từ đầu để tránh hiểu lầm về sau.",
        "Thuận lợi vẫn có mặt nếu bạn đi theo sở trường, nhưng các chi tiết giấy tờ và cam kết tài chính cần kiểm tra thật kỹ.",
        "Tâm thế tỉnh táo giúp bạn gặt hái phần được mà không để những trục trặc nhỏ làm mất hòa khí với cộng sự hay người thân.",
        "Việc chung lẫn việc riêng đều cần cách thu xếp gọn gàng, nói rõ giới hạn trách nhiệm để đôi bên dễ đồng hành lâu dài.",
        "Khoảng thời gian này đòi hỏi sự khéo léo cân bằng giữa mục tiêu mở rộng với việc giữ gìn sức bền và gia đình.",
    ],
    "THUAN_ON_DINH": [
        "Hoàn cảnh tương đối ủng hộ để bạn phát huy sở trường sẵn có và từng bước tích lũy thành quả rõ rệt hơn.",
        "Nền tảng công việc và sinh hoạt có độ ổn định cao, tạo điều kiện tốt để bạn đào sâu chuyên môn và mở rộng uy tín.",
        "Những kế hoạch chuẩn bị kỹ từ trước dễ có đất triển khai trơn tru hơn khi gặp đúng cộng sự và môi trường phù hợp.",
        "Sức bền tinh thần và điều kiện xung quanh khá ăn khớp, giúp bạn tiến chắc từng bước mà không phải gồng mình quá sức.",
        "Đà phát triển giữ được sự liền mạch, thích hợp để củng cố vị thế nghề nghiệp lẫn chăm lo phần tích lũy lâu dài.",
        "Mọi việc dễ đi vào guồng ổn định hơn, miễn là bạn vẫn giữ sự chỉn chu và không chủ quan khi mọi thứ đang tiến triển tốt.",
    ],
    "TRUNG_TINH": [
        "Mọi mặt diễn tiến ở mức vừa phải, kết quả nhiều hay ít phụ thuộc lớn vào sự chủ động và kỷ luật hằng ngày của bạn.",
        "Nhịp sống không quá dồn dập nên rất hợp để rèn sâu tay nghề, thu xếp gọn việc nhà và chuẩn bị nền tảng cho bước tiếp theo.",
        "Khả năng tiến xa nằm ở sự bền bỉ tích lũy từng chút thay vì chờ một cú hích bất ngờ từ bên ngoài.",
        "Bạn có khoảng không gian tương đối chủ động để chọn lọc mối quan hệ chất lượng và điều chỉnh lịch sinh hoạt hợp lý.",
        "Từng bước củng cố chuyên môn và giữ tài chính gọn gàng sẽ giúp giai đoạn này tạo ra giá trị thực tế bền lâu.",
        "Sự ổn định đến từ cách bạn tự đặt mục tiêu vừa sức và kiên trì hoàn thành trọn vẹn thay vì chạy theo số lượng.",
    ],
}

# Góc nhìn Đại vận theo độ tuổi cao tuổi (>= 60) để tuyệt đối không nói chuyện tìm việc / thăng tiến / khởi nghiệp
DV_CAO_TUOI_SUFFIX = [
    "Ở tuổi này, ưu tiên hàng đầu là giữ nếp sinh hoạt điều độ, bảo toàn tài sản an toàn và vun đắp hòa khí cùng con cháu.",
    "Trọng tâm giai đoạn tuổi lớn nên đặt vào sức khỏe, sự thanh thản tinh thần và giữ nếp sinh hoạt giản dị, tránh bận lòng quá mức vào chuyện ngoài gia đình.",
    "Giữ lịch ăn ngủ đều đặn, vận động nhẹ nhàng và chia sẻ kinh nghiệm sống một cách nhẹ nhõm sẽ giúp tinh thần luôn vững vàng.",
    "Tài sản tích lũy nên giữ ở dạng an toàn, rõ ràng giấy tờ và ưu tiên thời gian nghỉ ngơi bên gia đình.",
    "Chọn nhịp sống chậm rãi, giữ sự vui vẻ trong nhà và tránh bận tâm quá sâu vào những tranh cãi bên ngoài là điều đáng quý nhất.",
    "Nền tảng sức khỏe và giấc ngủ sâu cần được đặt trước mọi lo toan khác, kết hợp những thú vui lành mạnh hợp tuổi.",
]

# Kho mở đầu Đại vận theo Polarity dành riêng cho tuổi NHỎ / TRẺ (< 18 tuổi)
DV_POLARITY_BANKS_TRE = {
    "NGHICH_BIEN_DONG_MANH": [
        "Giai đoạn đầu đời dễ có nhiều đổi thay về trường lớp, chỗ ở hoặc hoàn cảnh gia đình nên cần sự đồng hành sát sao của người lớn.",
        "Nhịp học tập và sinh hoạt dễ xáo trộn hơn dự tính, nhắc bạn rèn thói quen đi ngủ đúng giờ và chia sẻ sớm khi thấy căng thẳng.",
        "Áp lực từ bài vở hoặc môi trường mới xuất hiện khá rõ, nên đi từng bước vừa sức thay vì tự so sánh quá nhiều với xung quanh.",
        "Những đổi khác liên tiếp về nếp sinh hoạt đòi hỏi sự kiên nhẫn thích nghi cùng chỗ dựa tinh thần ấm áp từ gia đình.",
    ],
    "NGHICH_AP_LUC": [
        "Yêu cầu học tập và kỳ vọng từ người lớn dễ tăng lên, đòi hỏi bạn phân bổ thời gian học và nghỉ ngơi hợp lý hơn.",
        "Kết quả rèn luyện có thể tiến chậm hơn mong muốn lúc đầu, nhưng sự bền bỉ từng ngày sẽ giúp bạn tạo nền tảng rất chắc.",
        "Áp lực bài vở cùng kỳ vọng từ xung quanh tăng rõ rệt hơn, nhắc bạn sắp xếp lại lịch học và nghỉ ngơi để tránh mệt mỏi kéo dài.",
        "Đi chậm mà chắc trong từng môn học cơ bản và giữ thói quen sinh hoạt đều đặn sẽ giúp bạn vượt qua áp lực chủ động và vững vàng hơn.",
    ],
    "HAI_MAT_BIEN_DONG": [
        "Hoàn cảnh học tập hoặc nơi sinh hoạt dễ có bước chuyển mới, mang tới cả bỡ ngỡ ban đầu lẫn cơ hội mở mang hiểu biết.",
        "Sự thay đổi về trường lớp, bạn bè hoặc định hướng học hỏi đòi hỏi bạn giữ tinh thần cởi mở và chịu khó trao đổi với gia đình.",
        "Nhịp sống tuổi trẻ có nhiều biến chuyển thú vị giúp bạn sớm tự lập, miễn là vẫn giữ được sự tập trung vào mục tiêu học hành.",
        "Những trải nghiệm mới mẻ bên ngoài giúp bạn trưởng thành nhanh hơn, đi kèm yêu cầu giữ kỷ luật thời gian thật tốt.",
    ],
    "HAI_MAT_CAN_THU_XEP": [
        "Sở thích cá nhân và nhiệm vụ học tập dễ kéo bạn về hai phía, nên cần lập thời khóa biểu rõ ràng để không bỏ dở việc chính.",
        "Bạn có thêm nhiều mối quan hệ bạn bè và hoạt động ngoại khóa; chọn nhóm chơi lành mạnh sẽ giúp giai đoạn này rất đáng nhớ.",
        "Cơ hội thử sức ở nhiều kỹ năng mới mở ra khá sớm, nhưng làm gọn từng việc vẫn hiệu quả hơn ôm đồm cùng lúc.",
        "Tâm lý đôi lúc còn phân vân trước các lựa chọn học tập, nên tham khảo thêm góc nhìn từ thầy cô và người đi trước.",
    ],
    "THUAN_ON_DINH": [
        "Môi trường học tập và không khí gia đình tương đối yên ấm, tạo điều kiện tốt để bạn xây dựng nền tảng kiến thức vững chắc.",
        "Nhịp sinh hoạt ổn định giúp bạn dễ phát huy năng khiếu sẵn có và rèn luyện thói quen tự giác ngay từ sớm.",
        "Sự nâng đỡ từ gia đình và thầy cô khá rõ nét, giúp bạn tự tin hơn khi tham gia các hoạt động học thuật hay rèn luyện thể chất.",
        "Việc học và đời sống tinh thần giữ được sự hài hòa, rất thuận để nuôi dưỡng niềm yêu thích đọc sách và tìm tòi dài lâu.",
    ],
    "TRUNG_TINH": [
        "Giai đoạn trưởng thành diễn ra khá đều đặn, kết quả học tập phụ thuộc nhiều vào tính tự giác và nề nếp hằng ngày của bạn.",
        "Không khí sinh hoạt nhìn chung yên bình, rất thích hợp để rèn kỹ năng cơ bản, giữ sức khỏe và bồi đắp tình cảm gia đình.",
        "Những tiến bộ nhỏ tích lũy qua từng năm học sẽ dần tạo nên sự tự tin bền vững khi bạn bước vào ngưỡng cửa trưởng thành.",
        "Bạn có khoảng thời gian khá thoải mái để khám phá sở thích thực sự và xây dựng những tình bạn chân thành, lâu bền.",
    ],
}

# Kho mở đầu Đại vận theo Polarity dành riêng cho tuổi CAO NIÊN (>= 60 tuổi)
DV_POLARITY_BANKS_CAO = {
    "NGHICH_BIEN_DONG_MANH": [
        "Sức khỏe và nếp sinh hoạt ở giai đoạn tuổi lớn cần được chăm sóc sát sao hơn, tránh để những lo toan đột xuất làm mất ngủ kéo dài.",
        "Áp lực tinh thần hoặc biến động nhỏ trong gia đình dễ tác động nhanh tới thể lực, nên ưu tiên nghỉ ngơi và giữ mọi chuyện thật giản dị.",
        "Thận trọng bảo vệ sức khỏe tim mạch, giấc ngủ và giữ tài sản ở dạng an toàn là lựa chọn sáng suốt nhất trong khoảng thời gian này.",
        "Nhiều chuyện gia đình có thể khiến bạn bận lòng hơn thường lệ; chia sẻ bớt để con cháu cùng lo sẽ giúp tinh thần nhẹ nhõm hơn nhiều.",
    ],
    "NGHICH_AP_LUC": [
        "Thể lực dễ giảm nhanh hơn nếu nếp sinh hoạt thiếu đều đặn hoặc để những nỗi lo nhỏ kéo dài thành mất ngủ.",
        "Sức bền tuổi cao niên cần được nâng niu cẩn thận hơn, lấy bữa ăn ấm bụng, giấc ngủ sâu và sự chăm sóc đều đặn làm ưu tiên.",
        "Ưu tiên hàng đầu trong những năm này là giữ tâm thế bình an, tránh tranh luận căng thẳng và buông bớt những lo toan ngoài tầm tay.",
        "Nhịp sinh hoạt cần được điều chỉnh chậm rãi và vừa sức hơn trước, lấy sự thanh thản và niềm vui bên người thân làm điều quý nhất.",
    ],
    "HAI_MAT_BIEN_DONG": [
        "Không gian sống, lịch sinh hoạt hoặc vai trò trong gia đình có vài điều chỉnh mới, giúp bạn làm mới tinh thần nếu thu xếp vừa sức.",
        "Những dịp đi lại thăm người thân hoặc sắp xếp lại nhà cửa xuất hiện nhiều hơn; chỉ cần giữ lịch trình thong thả và đủ thời gian nghỉ.",
        "Nếp sống tuổi cao niên có sự chuyển nhịp rõ rệt, là dịp tốt để buông bớt việc bên ngoài và dành nhiều thời gian hơn cho bản thân.",
        "Hoàn cảnh gia đình có vài thay đổi đòi hỏi sự thích nghi linh hoạt, nhưng thái độ điềm đạm của bạn sẽ giúp mọi người yên tâm.",
    ],
    "HAI_MAT_CAN_THU_XEP": [
        "Chuyện nhà cửa, giấy tờ hoặc sự quan tâm dành cho con cháu có vài đầu việc cần thu xếp rõ ràng để giữ hòa khí chung.",
        "Bạn vẫn giữ được sự minh mẫn và muốn đóng góp ý kiến cho gia đình; góp ý nhẹ nhàng đúng lúc sẽ khiến người trẻ rất trân trọng.",
        "Việc chăm lo sức khỏe cần đi song song với cân đối chi tiêu dự phòng, tránh cho vay mượn thiếu chắc chắn gây bận tâm về sau.",
        "Khoảng thời gian này rất hợp để giữ nếp sinh hoạt ngăn nắp, duy trì giao lưu với bạn bè đồng niên nhưng không làm quá sức.",
    ],
    "THUAN_ON_DINH": [
        "Đời sống tinh thần tương đối thanh thản và ấm áp, rất thuận để tận hưởng niềm vui sum vầy cùng gia đình và bạn bè lâu năm.",
        "Nếp sinh hoạt đi vào quỹ đạo nhẹ nhàng, giúp bạn có nhiều thời gian cho thú vui tao nhã, đọc sách và rèn luyện dưỡng sinh đều đặn.",
        "Không khí gia đạo giữ được sự hòa thuận, tạo chỗ dựa tinh thần vững vàng để bạn sống vui khỏe và an tâm mỗi ngày.",
        "Tài chính và sinh hoạt nhìn chung gọn gàng, thích hợp duy trì các thói quen chăm sóc sức khỏe bền bỉ và chia sẻ kinh nghiệm sống.",
    ],
    "TRUNG_TINH": [
        "Nhịp sống tuổi lớn diễn ra êm đềm và vừa phải, mang lại nhiều khoảng lặng quý giá để bạn chăm sóc bản thân và gia đình.",
        "Mọi việc trong nhà nhìn chung ít xáo trộn, rất thuận để duy trì lịch ăn ngủ điều độ, đi bộ nhẹ nhàng và giữ tinh thần lạc quan.",
        "Sự bình yên đến từ nếp sống giản dị, biết bằng lòng với những điều đang có và giữ sự gắn kết ấm áp giữa các thế hệ.",
        "Bạn có đủ sự thảnh thơi để theo đuổi những sở thích lành mạnh hợp tuổi và giữ gìn nền tảng sức khỏe dẻo dai lâu dài.",
    ],
}

# Kho chủ đề Lưu niên theo Thập Thần dành riêng cho nhóm CAO TUỔI (>= 60) — 0 lời khuyên nghề nghiệp/tìm việc/góp vốn
LN_TT_CAO_TUOI = {
    "Tỷ Kiên": [
        "Bạn có dịp gặp gỡ lại bạn cũ, họ hàng đồng niên và chủ động tự thu xếp nếp sinh hoạt hằng ngày theo ý mình.",
        "Tinh thần tự chủ cao giúp bạn duy trì lịch sinh hoạt gọn gàng; khi trao đổi với con cháu nên lắng nghe thêm để giữ hòa khí.",
    ],
    "Kiếp Tài": [
        "Chi tiêu cho việc họ hàng, bạn bè hoặc giúp đỡ người thân có thể phát sinh nhiều hơn thường lệ nên cần tính gọn trong khoản dự phòng.",
        "Những lời rủ rê đầu tư hoặc vay mượn ngoài dự tính cần được từ chối khéo để bảo vệ phần tích lũy an toàn cho tuổi già.",
    ],
    "Thực Thần": [
        "Tinh thần thư thái hơn, rất hợp dành thời gian cho sở thích tao nhã, chăm sóc cây cối, đọc sách và quây quần bên con cháu.",
        "Sức khỏe và tâm trạng dễ giữ được nét nhẹ nhàng khi bạn duy trì bữa ăn ấm bụng, vận động đều và sống chậm rãi.",
    ],
    "Thương Quan": [
        "Đầu óc còn khá nhạy bén và nhiều ý kiến riêng; khi góp ý chuyện gia đình nên chọn lời nhẹ nhàng để con cháu dễ đón nhận.",
        "Bạn có hứng thú tìm hiểu điều mới mẻ hoặc sắp xếp lại đồ đạc, nhà cửa; nhớ làm vừa sức và tránh thức khuya suy nghĩ nhiều.",
    ],
    "Thiên Tài": [
        "Chuyện tài sản, nhà cửa hoặc các khoản thu chi bên ngoài có vài đầu việc cần rà soát kỹ giấy tờ và tính toán thật chắc chắn.",
        "Dù có cơ hội thu thêm khoản nhỏ hoặc thu xếp lại tài sản, bạn vẫn nên ưu tiên sự an toàn và minh bạch hơn là mạo hiểm.",
    ],
    "Chính Tài": [
        "Nếp sinh hoạt và chuyện thu chi trong nhà thiên về sự đều đặn, gọn gàng; rất hợp rà soát lại sổ sách tài sản gia đình.",
        "Tài chính giữ được sự ngăn nắp khi bạn chi tiêu có kế hoạch và đặt sự yên ổn của gia đình lên hàng đầu.",
    ],
    "Thất Sát": [
        "Áp lực tinh thần hoặc nỗi lo cho người thân dễ tăng lên, nhắc bạn chú ý nghỉ ngơi, giữ huyết áp ổn định và tránh ôm lo quá sức.",
        "Một vài việc đột xuất trong gia đình cần xử lý bình tĩnh từng bước; đừng ngại chia sẻ để con cháu cùng chung tay thu xếp.",
    ],
    "Chính Quan": [
        "Uy tín và tiếng nói của bạn trong gia đình, dòng họ được tôn trọng; thích hợp đứng ra hòa giải hoặc hướng dẫn con cháu bằng sự điềm đạm.",
        "Mọi giấy tờ hành chính, bảo hiểm hoặc thủ tục nhà đất nên được sắp xếp đầy đủ và lưu giữ gọn gàng trong năm.",
    ],
    "Thiên Ấn": [
        "Bạn chuộng không gian yên tĩnh, thích đọc sách, chiêm nghiệm hoặc quan tâm sâu hơn tới các phương pháp dưỡng sinh bảo vệ sức khỏe.",
        "Tránh để suy nghĩ một mình kéo dài thành nỗi lo không cần thiết; giữ đều các cuộc trò chuyện nhẹ nhàng với người thân sẽ giúp lòng sáng hơn.",
    ],
    "Chính Ấn": [
        "Đời sống tinh thần có nhiều sự an ủi từ gia đình và bạn bè lâu năm; rất thuận để chăm sóc nền tảng sức khỏe và giữ lịch nghỉ ngơi đều.",
        "Sự quan tâm của con cháu và nếp sống điều độ giúp bạn cảm thấy yên tâm, thoải mái hơn trong sinh hoạt thường ngày.",
    ],
}

# Kho chủ đề Lưu niên theo Thập Thần dành riêng cho nhóm TRẺ (< 25)
LN_TT_TRE = {
    "Tỷ Kiên": [
        "Bạn muốn tự lập rõ hơn trong việc học, lựa chọn nghề và kết nối nhiều với bạn bè cùng trang lứa.",
        "Sự tự tin giúp bạn chủ động thử sức, nhưng khi học nhóm hoặc làm việc chung cần phân công rõ để giữ hòa khí.",
    ],
    "Kiếp Tài": [
        "Hoạt động tập thể và các mối bạn bè khá sôi nổi, đồng thời cần quản lý chi tiêu gọn gàng tránh tiêu theo phong trào.",
        "Cạnh tranh trong học tập hoặc bước đầu đi làm rõ hơn, nhắc bạn tập trung rèn kỹ năng thật thay vì so đo bề ngoài.",
    ],
    "Thực Thần": [
        "Khả năng tiếp thu và thực hành kỹ năng nghề nghiệp tiến bộ đều; hợp học sâu một kỹ năng cụ thể thay vì học dàn trải.",
        "Tâm lý khá thoải mái để thử sức với sở thích sáng tạo, dự án học tập hoặc công việc thực tập phù hợp năng lực.",
    ],
    "Thương Quan": [
        "Nhiều ý tưởng mới và mong muốn khẳng định cá tính riêng; khi trao đổi với thầy cô hoặc người hướng dẫn cần giữ thái độ chừng mực.",
        "Bạn nhạy với những cách làm hiện đại và học nhanh qua trải nghiệm thực tế, nhưng đừng vì nóng vội mà bỏ qua kiến thức căn bản.",
    ],
    "Thiên Tài": [
        "Có dịp tiếp xúc sớm với việc làm thêm, trải nghiệm thực tế và học cách quản lý khoản thu chi cá nhân đầu tiên.",
        "Mối quen biết mở rộng khá nhanh; nên chọn lọc hoạt động có ích cho định hướng lâu dài thay vì phân tâm quá nhiều thứ.",
    ],
    "Chính Tài": [
        "Tinh thần học tập và làm việc thực tế hơn, biết lập kế hoạch thời gian lẫn tiết kiệm từng khoản nhỏ rõ ràng.",
        "Sự đều đặn và kỷ luật mỗi ngày mang lại kết quả học hành hoặc thu nhập bước đầu chắc chắn hơn các mẹo ngắn hạn.",
    ],
    "Thất Sát": [
        "Áp lực thi cử, định hướng tương lai hoặc môi trường mới khá rõ; coi đây là dịp rèn bản lĩnh và sắp xếp lịch nghỉ hợp lý.",
        "Khối lượng việc đòi hỏi sự tập trung cao; khi thấy quá tải nên chủ động hỏi thầy cô hoặc gia đình thay vì tự chịu một mình.",
    ],
    "Chính Quan": [
        "Nề nếp học tập và uy tín cá nhân được chú ý nhiều hơn; giữ đúng hạn nộp việc và lời hứa sẽ tạo nền tảng tốt cho bước sau.",
        "Môi trường có kỷ luật rõ ràng giúp bạn sớm định hình phong thái chín chắn và được người hướng dẫn tin tưởng.",
    ],
    "Thiên Ấn": [
        "Bạn thích tự tìm tòi sâu một chủ đề riêng và có góc nhìn khá độc đáo; kết hợp tự học với trao đổi cùng bạn bè sẽ hiệu quả hơn.",
        "Đôi lúc dễ suy nghĩ mông lung về hướng đi; đặt những mục tiêu nhỏ theo từng tháng sẽ giúp bạn thấy rõ tiến bộ của mình.",
    ],
    "Chính Ấn": [
        "Thuận lợi cho việc học bài bản, ôn thi lấy chứng chỉ và nhận sự chỉ dẫn tận tình từ thầy cô hoặc người đi trước.",
        "Nền tảng kiến thức được bồi đắp vững vàng hơn khi bạn kiên trì theo sát kế hoạch học tập và giữ giờ ngủ ổn định.",
    ],
}

# Kho bình luận cực tính & đa cạnh Lưu niên (tuyệt đối KHÔNG tô hồng khi BIEN_DONG_MANH)
LN_POLARITY_NOTES = {
    "BIEN_DONG_MANH_CAN_PHONG_BI": [
        "Tác động trực diện từ năm tới các trụ quan trọng khá mạnh, nên mọi quyết định lớn về tiền bạc, giấy tờ hay đổi hướng đều cần chậm lại một nhịp để kiểm tra kỹ.",
        "Năm mang nhiều lực va chạm đan xen, dễ phát sinh thay đổi ngoài dự kiến; giữ nguyên tắc an toàn, phòng rủi ro và giữ hòa khí trong nhà là ưu tiên số một.",
        "Cường độ biến động trong năm cao hơn rõ rệt so với nhiều năm khác, nên tránh hành động bốc đồng hoặc đặt cược lớn khi chưa có phương án dự phòng.",
        "Áp lực từ nhiều phía dễ dồn về cùng một thời điểm, đòi hỏi bạn giữ cái đầu lạnh, đọc kỹ từng điều khoản cam kết và chăm sóc giấc ngủ cẩn thận.",
        "Sự xáo trộn hoàn cảnh hoặc bất đồng quan điểm dễ bộc lộ rõ, nên chủ động thu gọn đầu việc và trao đổi thẳng thắn với người thân sẽ giảm hẳn rủi ro.",
        "Đây là năm cần lấy sự thận trọng làm gốc, hạn chế thay đổi đột ngột thiếu chuẩn bị và luôn chừa sẵn khoảng dự phòng cho sức khỏe lẫn tài chính.",
    ],
    "HAI_MAT_CO_AP_LUC": [
        "Bên cạnh nhịp việc chính vẫn có những va chạm hoặc điều chỉnh nhỏ phát sinh, cần trao đổi rõ ràng từ sớm để tránh hiểu nhầm kéo dài.",
        "Áp lực công việc hoặc sinh hoạt có vài đợt tăng lên, nhắc bạn phân chia thời gian hợp lý và kiểm tra kỹ giấy tờ trước khi chốt việc.",
        "Một vài thay đổi về lịch trình hoặc quan hệ xung quanh đòi hỏi sự linh hoạt và cách ứng xử chừng mực để giữ trọn sự yên ổn.",
        "Những chuyện còn dang dở từ trước dễ quay lại đòi hỏi giải quyết dứt điểm, xử lý gọn từng việc sẽ giúp nửa cuối năm nhẹ nhàng hơn.",
        "Cơ hội mới đi kèm yêu cầu khắt khe hơn về trách nhiệm, nên lượng sức trước khi nhận thêm cam kết dài hạn.",
        "Sự khác biệt quan điểm trong nhà hay nơi làm việc cần được lắng nghe bình tĩnh thay vì phản ứng vội vàng lúc đang mệt.",
    ],
    "TUONG_DOI_ON_DINH": [
        "Các trụ tương tác khá hài hòa, tạo điều kiện thuận lợi để bạn duy trì nhịp sinh hoạt gọn gàng và theo đuổi đều đặn mục tiêu đã chọn.",
        "Ít biến động gay gắt giúp bạn có khoảng lặng quý giá để bồi đắp sức khỏe, củng cố chuyên môn và vun vén cho người thân.",
        "Sự ăn khớp tương đối tốt trong năm hỗ trợ cho việc gặp gỡ, kết nối và duy trì những thỏa thuận lâu dài vốn đã chín muồi.",
        "Nhịp tiến triển thiên về ổn định, càng giữ kỷ luật đều đặn từng tuần bạn càng thấy kết quả tích lũy rõ ràng hơn.",
        "Hoàn cảnh xung quanh tương đối dễ chịu để bạn hoàn thiện những kế hoạch còn dở dang mà không bị phân tán quá nhiều.",
        "Vận trình trong năm ít sóng gió lớn, thích hợp để giữ chữ tín, chăm lo gia đình và chuẩn bị chắc tay cho các năm tiếp theo.",
    ],
}

LN_DICH_MA_NOTES = [
    "Dấu hiệu di chuyển nổi bật trong năm gắn với những chuyến đi xa, công tác hoặc sự thay đổi môi trường sinh hoạt.",
    "Lịch trình đi lại và dịch chuyển tăng rõ hơn, nên chuẩn bị sức khỏe và sắp xếp công việc gọn gàng trước mỗi chuyến đi.",
    "Năm có yếu tố dịch chuyển mạnh, dễ mở ra dịp thay đổi không gian làm việc, đi xa hoặc thăm viếng nhiều hơn thường lệ.",
    "Sự dịch chuyển chủ động đem lại góc nhìn mới mẻ, miễn là bạn giữ lịch nghỉ ngơi bù sức hợp lý.",
]

LN_KHONG_VONG_NOTES = [
    "Một vài kế hoạch đặt kỳ vọng cao có thể diễn tiến chậm hơn dự tính ban đầu, cần kiên nhẫn chờ đúng thời điểm chín muồi.",
    "Đừng vội đặt hết niềm tin vào những lời hứa chưa có cam kết cụ thể, cứ bám vào việc mình tự chủ được sẽ chắc chắn hơn.",
    "Cảm giác hơi chững lại ở một mảng việc nào đó là dịp tốt để rà soát lại hướng đi thay vì cố thúc ép kết quả ngay.",
]

LN_MO_KHO_NOTES = [
    "Tương tác chạm vào kho tích lũy trong lá số dễ kéo theo quyết định liên quan tới nhà cửa, tài sản hoặc khoản chi lớn, cần cân nhắc thật kỹ điều kiện thực tế.",
    "Chuyện tích lũy tài sản hoặc xoay xở khoản tiền lớn có thể đặt ra trong năm; chỉ giải ngân khi đã kiểm tra đầy đủ pháp lý và mức an toàn.",
]

LN_MO_KHO_NOTES_TRE = [
    "Trong năm dễ có bước chuyển đáng kể về định hướng học tập, tích lũy kỹ năng hoặc thói quen tự quản lý tiền bạc cá nhân.",
    "Một cơ hội rèn luyện hoặc khoản chi quan trọng cho việc học có thể đặt ra; bàn bạc kỹ với gia đình sẽ giúp bạn chọn phương án chắc chắn.",
]

LN_MO_KHO_NOTES_CAO = [
    "Chuyện giấy tờ nhà cửa hoặc thu xếp tài sản trong gia đình có thể cần rà soát lại cho rõ ràng, minh bạch và ưu tiên sự an toàn.",
    "Nếu có khoản chi lớn liên quan đến nhà cửa hay hỗ trợ con cháu, nên cân đối vừa sức để luôn giữ phần dự phòng yên tâm cho bản thân.",
]

LN_POLARITY_NOTES_TRE = {
    "BIEN_DONG_MANH_CAN_PHONG_BI": [
        "Nhiều thay đổi về môi trường học tập, thi cử hoặc lịch sinh hoạt có thể đến cùng lúc, nhắc bạn giữ bình tĩnh và đừng tự tạo áp lực quá sức.",
        "Nhịp sống trong năm có nhiều biến động ngoài dự tính; bám sát kế hoạch học tập cốt lõi và giữ giờ ngủ ổn định sẽ giúp bạn vững vàng hơn.",
        "Tránh vội vàng chạy theo trào lưu hay quyết định bốc đồng trong năm này, chia sẻ sớm với thầy cô hoặc gia đình khi thấy quá tải sẽ rất có ích.",
    ],
    "HAI_MAT_CO_AP_LUC": [
        "Lịch học và các mối quan hệ bạn bè có vài thay đổi nhỏ, cần sắp xếp thời gian gọn gàng để không bị phân tâm khỏi mục tiêu chính.",
        "Áp lực rèn luyện tăng nhẹ trong một vài đợt, nhưng đây cũng là dịp tốt để bạn nâng cao kỷ luật cá nhân và tính tự chủ.",
        "Một vài khác biệt quan điểm trong nhóm học hay gia đình nên được trao đổi thẳng thắn, bình tĩnh thay vì giữ im lặng.",
    ],
    "TUONG_DOI_ON_DINH": [
        "Nhịp học tập và sinh hoạt tương đối hài hòa, tạo điều kiện tốt để bạn bồi đắp kiến thức nền và rèn thói quen sống kỷ luật.",
        "Môi trường xung quanh ít xáo trộn, rất thuận để bạn chuyên tâm vào môn học yêu thích và xây dựng những tình bạn chân thành.",
        "Mọi việc diễn tiến khá đều đặn, cứ duy trì sự chăm chỉ hằng ngày bạn sẽ thấy tiến bộ rõ rệt vào cuối năm.",
    ],
}

LN_POLARITY_NOTES_CAO = {
    "BIEN_DONG_MANH_CAN_PHONG_BI": [
        "Nhịp sinh hoạt và sức khỏe trong năm cần được theo dõi sát sao hơn, tránh để những lo toan đột xuất làm ảnh hưởng tới giấc ngủ.",
        "Năm có nhiều lực va chạm về hoàn cảnh hoặc chuyện gia đình; giữ tâm thế điềm đạm, hạn chế đi xa khi mệt và tránh đứng ra gánh rủi ro giúp bạn bình an hơn.",
        "Mọi quyết định quan trọng liên quan đến sức khỏe hay giấy tờ gia đình đều nên làm chậm rãi, bàn bạc kỹ cùng con cháu để đảm bảo an toàn.",
    ],
    "HAI_MAT_CO_AP_LUC": [
        "Bên cạnh nếp sống thường ngày vẫn có vài nỗi lo nhỏ hoặc thay đổi lịch sinh hoạt, nên thu xếp vừa sức và giữ tinh thần thư thái.",
        "Một vài khác biệt suy nghĩ giữa các thế hệ trong nhà cần được lắng nghe ôn hòa để giữ trọn không khí ấm áp.",
        "Cần chú ý giữ ấm cơ thể, ăn ngủ đúng bữa và tránh bận tâm quá sâu vào những chuyện bên ngoài tầm kiểm soát.",
    ],
    "TUONG_DOI_ON_DINH": [
        "Nhịp sống trong năm khá êm đềm, rất thuận để chăm sóc sức khỏe, duy trì thói quen vận động nhẹ và quây quần cùng con cháu.",
        "Ít xáo trộn giúp bạn có nhiều thời gian tận hưởng những niềm vui giản dị như đọc sách, chăm cây và trò chuyện với bạn bè đồng niên.",
        "Không khí gia đạo nhìn chung hài hòa, thích hợp giữ nếp sinh hoạt đều đặn và nghỉ ngơi đầy đủ mỗi ngày.",
    ],
}
