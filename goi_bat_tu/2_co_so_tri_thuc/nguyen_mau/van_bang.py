# -*- coding: utf-8 -*-
# Bảng vận theo loại cách, Tử Bình Chân Thuyên ch.32-46. Nhóm: TK Tỷ Kiếp, TH Thực, TG Thương, TA Tài, QU Chính Quan, SA Thất Sát, AN Ấn
# 'hi' thuận, 'ky' nghịch, 'khong_ky' không kỵ (trung tính có lợi nhẹ). 'than_vuong': vận trợ thân (TK, AN) là thuận.
V = [
 # Chính Quan ch.32
 ('CQ-1','Chính Quan dụng Tài Ấn, thân hơi nhược', {'hi':['AN','TK'],'ky':['TG','TH','SA']}, 'ch.32: thân hơi nhược thì vận vượng Ấn; Quan lộ kỵ hợp, kỵ hỗn Sát'),
 ('CQ-2','Chính Quan dụng Tài Ấn, Quan hơi nhẹ', {'hi':['TA'],'ky':['TG','TH','SA']}, 'ch.32: Quan nhẹ thì vận sinh Quan'),
 ('CQ-3','Chính Quan kèm Thương Thực, dụng Ấn chế', {'hi':['QU','AN'],'ky':['TA']}, 'ch.32: tránh Tài vận; Ấn trùng điệp thì Tài vô hại'),
 # Tài ch.34
 ('TA-1','Tài vượng sinh Quan', {'hi':['TK','AN'],'ky':['SA','TG']}, 'ch.34'),
 ('TA-2','Tài sinh Quan kèm Thực phá cục', {'hi':['AN','SA'],'ky':[]}, 'ch.34: hỉ Ấn, gặp Sát lại tốt'),
 ('TA-3','Tài dụng Thực sinh, Tài Thực trọng thân khinh', {'hi':['TK','AN'],'ky':[]}, 'ch.34'),
 ('TA-4','Tài dụng Thực sinh, Tài Thực khinh thân trọng', {'hi':['TA','TH','TG'],'ky':['QU','AN'],'khong_ky':['SA']}, 'ch.34: Quan Ấn vận trái lại mờ mịt'),
 ('TA-5','Tài cách bội Ấn', {'hi':['QU'],'ky':[]}, 'ch.34; thân nhược thì hỉ Ấn vượng'),
 ('TA-6','Tài cách bội Ấn, thân nhược', {'hi':['AN'],'ky':[]}, 'ch.34'),
 ('TA-7','Tài dụng Thực Ấn', {'hi':['TA','TH','TK','AN'],'ky':['QU'],'khong_ky':['SA']}, 'ch.34: Tài yếu hỉ Tài Thực, thân yếu hỉ Tỷ Ấn'),
 ('TA-8','Tài đới Thương Quan', {'hi':['TA'],'ky':['SA','QU','AN']}, 'ch.34'),
 ('TA-9','Tài đới Thất Sát', {'hi':['TH','TG','TK'],'ky':[]}, 'ch.34: hỉ phương Thực Thương thân vượng'),
 ('TA-10','Tài dụng Sát Ấn', {'hi':['AN'],'ky':['TA']}, 'ch.34'),
 ('TA-11','Tài vượng thân nhược', {'hi':['TK','AN'],'ky':['TA','TH','TG']}, 'ch.33 Từ chú: dụng Tỷ Kiếp tranh Tài thì tốt'),
 # Ấn ch.36
 ('AN-1','Ấn dụng Quan, Quan lộ Ấn trọng', {'hi':['TA','TH','TG'],'ky':[]}, 'ch.36'),
 ('AN-2','Ấn dụng Quan kèm Thương Thực', {'hi':['QU','AN'],'ky':['TH','TG'],'khong_ky':['SA']}, 'ch.36'),
 ('AN-3','Ấn nhiều gặp Tài, Tài căn khinh', {'hi':['TA'],'ky':['AN']}, 'ch.9 cách thành; suy theo nguyên lý ch.25'),
 ('AN-4','Ấn khinh Tài trọng', {'hi':['AN','TK','QU','SA'],'ky':['TA']}, 'ch.35 Từ chú; suy theo nguyên lý ch.25'),
 ('AN-5','Ấn cách, thân Ấn đều vượng, dùng Thực Thương tiết', {'hi':['TH','TG','TA'],'ky':['AN']}, 'ch.35; suy theo nguyên lý ch.25'),
 # Thực Thần ch.38
 ('TH-1','Thực thần sinh Tài, Tài Thực khinh', {'hi':['TA','TH','TG'],'ky':['QU','SA']}, 'ch.38'),
 ('TH-2','Thực thần sinh Tài, Tài Thực trọng', {'hi':['TK'],'ky':['QU','SA']}, 'ch.38'),
 ('TH-3','Thực dụng Sát Ấn', {'hi':['AN','TH','TG','QU','SA'],'ky':['TA']}, 'ch.38'),
 ('TH-4','Thực thương mang Sát', {'hi':['AN','TH','TG'],'ky':['TA']}, 'ch.38: Thực quá nặng Sát nhẹ thì Ấn lợi nhất, gặp Tài lại cát'),
 ('TH-5','Thực thần quá vượng mang Ấn', {'hi':['TA','TH','TG'],'ky':['AN','QU','SA']}, 'ch.38'),
 ('TH-6','Thực thần mang Ấn, thấu Tài giải', {'hi':['TA','TH','TG'],'ky':['AN','QU','SA']}, 'ch.38'),
 # Thất Sát ch.40
 ('SA-1','Sát dụng Thực chế, Sát trọng Thực khinh', {'hi':['TH','TG'],'ky':['QU','AN']}, 'ch.40: kỵ Quan hỗn, sợ Ấn đoạt Thực'),
 ('SA-2','Sát dụng Thực chế, Sát khinh Thực trọng', {'hi':['SA','TA'],'ky':['QU']}, 'ch.40'),
 ('SA-3','Sát dụng Thực chế, Sát Thực quân bình mà thân nhược', {'hi':['TK','AN'],'ky':['QU']}, 'ch.40'),
 ('SA-4','Sát dụng Ấn thụ', {'hi':['TG','AN','TK'],'ky':['TA']}, 'ch.40'),
 ('SA-5','Thất Sát dụng Tài', {'hi':['TA','TH','TG','SA'],'ky':['TK','AN']}, 'ch.40'),
 ('SA-6','Sát không Thực chế, dụng Nhận gánh Sát', {'hi':['AN','TK'],'ky':['QU']}, 'ch.40'),
 # Thương Quan ch.42
 ('TG-1','Thương quan dụng Tài, Tài vượng thân nhẹ', {'hi':['AN','TK'],'ky':[]}, 'ch.42'),
 ('TG-2','Thương quan dụng Tài, thân cường Tài nhẹ', {'hi':['TA','TG','TH'],'ky':[]}, 'ch.42'),
 ('TG-3','Thương quan bội Ấn', {'hi':['QU','SA','AN'],'ky':['TA'],'khong_ky':['TH','TG']}, 'ch.42: Tài địa thì hung'),
 ('TG-4','Thương quan dụng Sát Ấn', {'hi':['AN','TH','TG'],'ky':['QU','TA']}, 'ch.42: gặp Tài thì nguy'),
 ('TG-5','Thương quan mang Sát, Sát căn trọng', {'hi':['TH','TG','AN','TK'],'ky':['TA']}, 'ch.42'),
 ('TG-6','Thương quan dụng Quan', {'hi':['TA','AN'],'ky':['TH','TG']}, 'ch.42'),
 # Dương Nhận ch.44
 ('DN-1','Dương Nhận dụng Quan', {'hi':['QU','TA'],'ky':['TH','TG']}, 'ch.44: Quan căn sâu thì Ấn, Tỷ Kiếp lại tốt'),
 ('DN-2','Dương Nhận dụng Sát, Sát không quá vượng', {'hi':['SA','TA'],'ky':[]}, 'ch.44'),
 ('DN-3','Dương Nhận dụng Sát, Sát quá nặng', {'hi':['TK','AN'],'ky':[],'khong_ky':['TH','TG']}, 'ch.44'),
 ('DN-4','Dương Nhận có Quan Sát cùng xuất', {'hi':['TH','TG','TK'],'ky':['TA','QU']}, 'ch.44'),
 # Lộc Kiếp ch.46
 ('LK-1','Lộc Kiếp dụng Quan có Ấn hộ', {'hi':['TA'],'ky':['SA'],'khong_ky':['TH','TG','TK']}, 'ch.46: sợ hợp Quan, sợ Sát'),
 ('LK-2','Lộc Kiếp dụng Tài mang Thực Thương, Tài Thực nặng', {'hi':['AN'],'ky':['QU'],'khong_ky':['TK','SA']}, 'ch.46'),
 ('LK-3','Lộc Kiếp dụng Tài mang Thực Thương, Tài Thực nhẹ', {'hi':['TA','TH','TG'],'ky':['AN','TK','QU'],'khong_ky':['SA']}, 'ch.46'),
 ('LK-4','Lộc Kiếp dụng Sát Thực chế, Thực trọng Sát khinh', {'hi':['SA'],'ky':[]}, 'ch.46'),
 ('LK-5','Lộc Kiếp dụng Sát Thực chế, Thực khinh Sát trọng', {'hi':['TH','TG'],'ky':[]}, 'ch.46'),
 ('LK-6','Lộc Kiếp dụng Thực Thương', {'hi':['TA'],'ky':['AN','QU'],'khong_ky':['SA']}, 'ch.46: Thực Thương quá nặng thì Ấn không kỵ'),
 ('LK-7','Lộc Kiếp có Quan Sát cùng thấu', {'hi':['TH','TG','TK'],'ky':['AN','TA','QU']}, 'ch.46'),
]
