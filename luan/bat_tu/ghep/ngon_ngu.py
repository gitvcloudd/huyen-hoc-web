"""Các câu ánh xạ dùng chung; xuất nguyên văn sang gói TypeScript."""
NHAN_THAN_NGAN = {
    "0": "Thân cực nhược", "1": "Thân nhược", "2": "Thân trung hòa",
    "3": "Thân cường", "4": "Thân cực cường",
}
GIONG_DO_MANH = {
    "0": "Bạn cần có chỗ dựa và thời gian hồi sức khi phải lo nhiều việc cùng lúc.",
    "1": "Sức tự gánh vác có phần hạn chế; làm vừa sức thường bền hơn cố nhận hết việc về mình.",
    "2": "Bạn có khả năng tự lo liệu, đồng thời vẫn biết tìm sự hỗ trợ khi cần.",
    "3": "Khả năng tự gánh vác khá vững, nhưng bạn dễ quen tự quyết và ít nhờ người khác.",
    "4": "Ý chí tự chủ rất mạnh; đôi khi việc lắng nghe còn khó hơn tự mình vượt qua trở ngại.",
}
GIONG_THAP_THAN = {
    "Tỷ Kiên": "Sự độc lập và mong muốn được đối xử ngang hàng khá rõ trong cách bạn làm việc.",
    "Kiếp Tài": "Bạn nhạy với cơ hội từ những người cùng chí hướng và có tinh thần cạnh tranh.",
    "Thực Thần": "Bạn coi trọng tay nghề và niềm vui làm ra những điều có ích cho người khác.",
    "Thương Quan": "Khả năng tìm cách làm mới và nói rõ điều chưa hợp lý là một nét đáng chú ý.",
    "Thiên Tài": "Bạn dễ chú ý tới cơ hội mở rộng việc làm ăn và biết tính toán những khoản thu khác nhau.",
    "Chính Tài": "Sự đều đặn, tính toán cẩn thận và trách nhiệm với gia đình là điều bạn coi trọng.",
    "Thất Sát": "Khi gặp việc khó, bạn có khả năng tập trung và dám đứng ra nhận trách nhiệm.",
    "Chính Quan": "Bạn coi trọng lời hứa, phép tắc và uy tín gây dựng qua những việc làm cụ thể.",
    "Thiên Ấn": "Bạn thích tìm hiểu sâu và thường có cách nhìn riêng đối với những việc quen thuộc.",
    "Chính Ấn": "Học hỏi, suy nghĩ thấu đáo và nhận sự chỉ dẫn đáng tin thường là điểm tựa của bạn.",
}
GIONG_CACH = {
    "Tài": GIONG_THAP_THAN["Chính Tài"],
    "Lộc Kiếp": GIONG_THAP_THAN["Tỷ Kiên"],
    "Thực Thương": GIONG_THAP_THAN["Thực Thần"],
    "Quan Sát": GIONG_THAP_THAN["Chính Quan"],
    "Ấn": GIONG_THAP_THAN["Chính Ấn"],
}
SAN_PHAM_THAP_THAN = {
    "Tỷ Kiên": "Những việc có thể tự đảm nhiệm và chịu trách nhiệm đến cùng",
    "Kiếp Tài": "Công việc cần cùng người khác tìm cơ hội và chia sẻ thành quả",
    "Thực Thần": "Sản phẩm từ tay nghề, việc chăm sóc hoặc truyền đạt kinh nghiệm",
    "Thương Quan": "Ý tưởng mới, cách giải thích sáng rõ và giải pháp cho điều còn bất tiện",
    "Thiên Tài": "Việc kinh doanh, tìm khách hàng và kết nối nhu cầu thực tế",
    "Chính Tài": "Thành quả đều đặn từ công việc được làm cẩn thận",
    "Thất Sát": "Những việc khó cần quyết đoán, sức bền và trách nhiệm rõ ràng",
    "Chính Quan": "Công việc có quy củ, lời hứa và tiêu chuẩn đáng tin",
    "Thiên Ấn": "Kiến thức chuyên biệt và cách giải quyết khác với thói quen sẵn có",
    "Chính Ấn": "Học hỏi, hướng dẫn và gìn giữ kinh nghiệm có ích",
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
    "Hỏa": "Nhiệt tình dễ bộc lộ khi bạn có người cùng chia sẻ điều đang quan tâm.",
    "Thổ": "Sự chu đáo thường nằm trong cách bạn gìn giữ những điều đã gắn bó.",
    "Kim": "Giữ nguyên tắc vẫn có thể đi cùng cách ứng xử mềm mỏng với người gần gũi.",
    "Thủy": "Cách xoay xở linh hoạt cần đi cùng điều bạn thực sự muốn gìn giữ.",
}
CACH_LAM_THAP_THAN = {
    "Tỷ Kiên": "Tự lo phần chuyên môn, trao đổi ngang hàng và nói rõ trách nhiệm mỗi người",
    "Kiếp Tài": "Cùng người khác tìm cơ hội, thống nhất cách chia công và chia tiền từ đầu",
    "Thực Thần": "Rèn tay nghề, làm đều chất lượng và giải thích để người khác dễ sử dụng",
    "Thương Quan": "Thử cách mới bằng việc nhỏ, góp ý có lý lẽ và giữ lời nói chừng mực",
    "Thiên Tài": "Hiểu nhu cầu thực tế, tính đủ chi phí và chọn cơ hội trong khả năng của mình",
    "Chính Tài": "Làm cẩn thận từng việc, giữ hẹn và thu xếp công sức vừa với khoản thu",
    "Thất Sát": "Chọn việc quan trọng để xử lý trước, quyết đoán nhưng không nhận hết phần khó",
    "Chính Quan": "Làm rõ điều đã nhận, giữ chữ tín và giải quyết công bằng theo phép tắc",
    "Thiên Ấn": "Đào sâu điều chưa hiểu, rồi đem cách nghĩ riêng ra thử trong thực tế",
    "Chính Ấn": "Học có đầu có cuối, hỏi người am hiểu và tự quyết sau khi đã cân nhắc",
}
MOI_TRUONG_THEO_NHOM = {
    "ty_kiep": "Nơi cho phép tự chủ, trao đổi ngang hàng và ghi nhận đúng công sức",
    "thuc_thuong": "Nơi coi trọng tay nghề, lắng nghe ý tưởng và cho phép thử cách làm mới",
    "tai": "Nơi gần nhu cầu thực tế, nói rõ chuyện thu chi và cách chia lợi ích",
    "quan_sat": "Nơi có phép tắc, phân rõ trách nhiệm và giữ đúng điều đã hẹn",
    "an": "Nơi có điều kiện học sâu, người hướng dẫn và thời gian chuẩn bị thấu đáo",
}
GIONG_QUAN_HE = {
    "xung": "Bạn có thể phải dung hòa mong muốn riêng với những thay đổi trong đời sống và quan hệ gần gũi.",
    "khac": "Những điều chưa hài lòng cần được nói rõ, tránh để khác biệt nhỏ kéo dài trong các mối gần gũi.",
    "hop": "Bạn dễ tìm điểm chung với người gần gũi; sự gắn bó cần được vun đắp qua những việc cùng chia sẻ.",
    "it": "Các trụ ít tương tác mạnh; cách sống còn phụ thuộc nhiều vào hoàn cảnh và lựa chọn của bạn.",
}
NHAC_QUAN_HE_DAI_VAN = {
    "xung": [
        "Một chặng đời có thể đi qua vài lần đổi nơi ở hoặc nếp sinh hoạt.",
        "Những điều từng quen thuộc dần cần được sắp xếp lại cho phù hợp hoàn cảnh.",
        "Cách lựa chọn và quan hệ với người thân có thể thay đổi qua nhiều bước nhỏ.",
        "Khi môi trường sống đổi khác, bạn có dịp nhìn lại điều mình muốn giữ lâu dài.",
        "Sự khác biệt giữa mong muốn riêng và việc chung cần thời gian để dung hòa.",
        "Những đổi thay cần được thu xếp vừa sức, có sự chia sẻ của người gần gũi.",
    ],
    "hop": [
        "Các mối gắn bó có thời gian được vun đắp qua việc cùng chia sẻ trách nhiệm.",
        "Người thân hoặc bạn đồng hành có thể góp phần định hình những lựa chọn dài lâu.",
        "Những người thường gặp có thể cùng bạn thu xếp một việc mang ý nghĩa lâu dài.",
        "Sự tin cậy thường được bồi đắp dần từ những lần ở bên nhau khi cần.",
        "Quan hệ cũ có thể bước sang một cách gắn bó khác, phù hợp với tuổi tác.",
        "Những điều làm chung cần được gìn giữ bằng sự tôn trọng và thỏa thuận rõ ràng.",
    ],
    "khac": [
        "Khác biệt về cách sống cần được nhìn nhận sớm để tránh âm thầm tích tụ.",
        "Một số mối bận tâm có thể trở lại, đòi hỏi bạn chọn cách giải quyết bền vững.",
        "Đôi bên cần hiểu rõ điều có thể trông đợi ở nhau trong chặng đường này.",
        "Những chuyện nhỏ chưa nói rõ có thể ảnh hưởng tới sự yên ổn về lâu dài.",
        "Giữ lời và trao đổi thẳng thắn thường quan trọng hơn cố tranh phần đúng.",
        "Mối gắn bó lâu năm cũng cần được điều chỉnh khi nhu cầu của mỗi người thay đổi.",
    ],
}
NHAC_QUAN_HE_DAI_VAN_TRE = {
    "xung": [
        "Chặng tuổi này có thể có lần chuyển trường, đổi chỗ ở hoặc làm quen bạn mới.",
        "Những thay đổi trong gia đình cần được giải thích để bạn không phải tự lo lắng.",
        "Khi nếp học và giờ sinh hoạt đổi khác, sự chỉ dẫn kiên nhẫn sẽ rất cần thiết.",
        "Bạn có thể cần thời gian thích nghi với thầy cô, bạn học hoặc nơi ở mới.",
    ],
    "hop": [
        "Gia đình và thầy cô có thể cùng nâng đỡ việc học và những sở thích của bạn.",
        "Tình bạn dễ hình thành qua những lần cùng học, cùng chơi và biết nhường nhịn nhau.",
        "Các hoạt động chung có thể đem thêm niềm vui nếu phù hợp với sức và tuổi.",
        "Sự gần gũi trong nhà cần được vun đắp bằng hỏi han và lắng nghe mỗi ngày.",
    ],
    "khac": [
        "Điều chưa vui với bạn học nên được nói sớm cùng người lớn mà bạn tin cậy.",
        "Khác biệt tính nết trong nhà cần được trò chuyện bình tĩnh, tránh trách phạt khi đang nóng.",
        "Những hiểu lầm nhỏ dễ gỡ hơn khi thầy cô và gia đình cùng chịu lắng nghe.",
        "Bạn cần được hướng dẫn cách nói điều mình muốn mà vẫn tôn trọng người khác.",
    ],
}
