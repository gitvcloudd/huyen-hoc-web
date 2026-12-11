"""Biên tập phần được duyệt R15.1; giữ nguyên điều kiện và nguồn căn cứ."""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[4]
sys.path[:0] = [str(ROOT / "luan/chung"), str(Path(__file__).parent)]
from lint_chu import parse_simple_yaml
from bien_tap_r15 import emit

SK = {
    "VUONG.MOC": (
        "Mộc nổi trội được liên hệ với gân cơ, cổ vai gáy và mắt; cần để ý khi căng thẳng hoặc ngồi lâu.",
        "Xen kẽ việc ngồi với vận động nhẹ, cho mắt nghỉ và thả lỏng vùng cổ vai.",
        ["Cổ vai và mắt thường dễ mỏi hơn sau những đợt tập trung lâu hoặc dồn nhiều bực bội. Xen kẽ vận động nhẹ sẽ dễ giữ sức hơn.",
         "Bạn nên để ý cảm giác căng gân cơ khi ngồi lâu hoặc làm việc quá sức. Một quãng nghỉ mắt, vươn vai giữa buổi sẽ phù hợp hơn cố làm liền."]),
    "VUONG.HOA": (
        "Hỏa nổi trội được liên hệ với sự hưng phấn, giấc ngủ và nhịp hồi sức sau căng thẳng.",
        "Dành khoảng yên tĩnh trước giờ ngủ và tránh dồn nhiều việc căng thẳng sát cuối ngày.",
        ["Sau ngày bận rộn, bạn dễ còn tỉnh táo dù cơ thể đã cần nghỉ. Nên dành một khoảng yên tĩnh buổi tối để giấc ngủ bớt bị xáo trộn.",
         "Những đợt căng thẳng hoặc nhiều tranh luận có thể khiến bạn khó thư giãn ngay. Giữ giờ nghỉ đều và giảm việc kích thích sát giờ ngủ sẽ dễ hồi sức hơn."]),
    "VUONG.THO": (
        "Thổ nổi trội được liên hệ với tiêu hóa và nếp ăn uống, dễ nặng nề hơn nếu ăn thất thường hoặc ngồi lâu.",
        "Giữ giờ ăn đều, ăn thong thả và vận động nhẹ phù hợp với sức mình.",
        ["Bạn thường cần để ý bữa ăn và cảm giác nặng nề sau những ngày ít vận động. Ăn thong thả, đúng giờ và đi lại nhẹ sẽ dễ duy trì sự thoải mái hơn.",
         "Ngồi lâu và ăn vội dễ làm sinh hoạt của bạn thiếu nhẹ nhàng. Nên thu xếp bữa ăn đều, vừa sức và có lúc đứng dậy đi lại."]),
    "VUONG.KIM": (
        "Kim nổi trội được liên hệ với cổ họng, đường thở và làn da, nhất là khi giao mùa hanh khô.",
        "Giữ phòng thoáng sạch, tránh khói bụi và chú ý vùng cổ họng khi thời tiết đổi.",
        ["Khi trời hanh khô hoặc đổi mùa, cổ họng và làn da thường là những chỗ bạn cần chăm chút hơn. Không gian thoáng sạch sẽ dễ chịu hơn nơi nhiều khói bụi.",
         "Bạn nên để ý đường thở và cảm giác khô rát khi sinh hoạt trong phòng bí hoặc quá lạnh. Giữ nơi nghỉ sạch, thoáng và hợp thời tiết là điều đáng quan tâm."]),
    "VUONG.THUY": (
        "Thủy nổi trội được liên hệ với giữ ấm lưng chân, sức bền và khả năng hồi phục khi sinh hoạt quá sức.",
        "Giữ ấm lưng chân khi trời lạnh, ngủ đều và tránh dồn sức về đêm.",
        ["Bạn thường cần thêm thời gian hồi sức sau những đợt thức khuya hoặc gắng sức lâu. Giữ ấm lưng chân và ngủ đều sẽ hợp hơn cố làm tới kiệt sức.",
         "Nhịp nghỉ ngơi đáng được giữ kỹ, nhất là khi trời lạnh và việc nhiều. Bạn nên lượng sức, tránh kéo dài những đêm phải thức muộn."]),
    "YEU.MOC": (
        "Mộc mỏng được liên hệ với độ dẻo dai của gân cơ, cổ vai gáy và nhu cầu nghỉ mắt.",
        "Duy trì vận động nhẹ, thay đổi tư thế ngồi và cho mắt nghỉ sau lúc tập trung.",
        ["Gân cơ và vùng cổ vai thường dễ mỏi nếu bạn ít vận động hoặc giữ một tư thế quá lâu. Nên dành những quãng ngắn để vươn vai và nghỉ mắt.",
         "Bạn cần chăm chút sự dẻo dai qua những hoạt động vừa sức và đều đặn. Tránh để việc tập trung lâu khiến mình quên đổi tư thế hoặc cho mắt nghỉ."]),
    "YEU.HOA": (
        "Hỏa mỏng gợi lưu ý về nhịp ngủ nghỉ, cảm giác ấm áp và việc hồi sức sau ngày thiếu vận động.",
        "Giữ giờ ngủ đều, vận động vừa sức và dành thời gian thư giãn buổi tối.",
        ["Bạn có thể thấy khó lấy lại sự hứng khởi khi nhiều ngày chỉ ngồi yên hoặc ngủ thất thường. Vận động nhẹ và nghỉ đều sẽ dễ duy trì sức sống hơn.",
         "Sau những ngày căng thẳng, nên dành đủ thời gian để thư giãn và hồi sức. Một nếp ngủ nghỉ ổn định thường hợp hơn lúc cố quá sức, lúc nghỉ bù kéo dài."]),
    "YEU.THO": (
        "Thổ mỏng được liên hệ với tiêu hóa và khả năng thích nghi với những thay đổi trong giờ ăn.",
        "Ăn đều bữa, tránh ăn vội và chọn lượng thức ăn phù hợp với thể trạng.",
        ["Nếp ăn uống thường cần được giữ đều, nhất là những hôm bạn bận hoặc lo nghĩ nhiều. Bỏ bữa rồi ăn dồn dễ khiến cơ thể khó chịu hơn.",
         "Bạn nên để ý cảm giác tiêu hóa khi giờ ăn thay đổi liên tục. Thu xếp những bữa vừa phải và ăn thong thả sẽ dễ giữ sự ổn định hơn."]),
    "YEU.KIM": (
        "Kim mỏng được liên hệ với cổ họng, đường thở, làn da và việc hồi sức khi thời tiết đổi.",
        "Giữ phòng ngủ thoáng sạch, tránh khói bụi và chú ý cổ họng khi trở gió.",
        ["Cổ họng, đường thở và làn da thường cần được để ý khi giao mùa. Bạn nên giữ nơi nghỉ thoáng sạch và tránh ở lâu trong không khí nhiều khói bụi.",
         "Sau những ngày bận rộn hoặc thời tiết đổi nhanh, bạn có thể cần nghỉ kỹ hơn. Một không gian sạch, dễ thở sẽ phù hợp hơn nơi quá bí hoặc hanh khô."]),
    "YEU.THUY": (
        "Thủy mỏng được liên hệ với giấc ngủ sâu, giữ ấm lưng chân và nhịp hồi sức sau khi gắng sức.",
        "Giữ giờ ngủ ổn định, chú ý lưng chân khi trời lạnh và nghỉ đủ sau những đợt bận.",
        ["Giấc ngủ sâu và thời gian hồi phục là những điều bạn nên giữ kỹ. Những đêm thức muộn liên tiếp dễ khiến sức bền giảm rõ hơn vào ngày sau.",
         "Bạn thường cần tránh dồn sức quá lâu, nhất là khi đã thiếu ngủ. Giữ ấm lưng chân và nghỉ đủ giữa các đợt bận rộn sẽ dễ lấy lại sức hơn."]),
    "CAN_BANG": (
        "Các hành tương đối cân đối gợi nền thể trạng ổn định, dễ hồi sức hơn khi duy trì sinh hoạt đều.",
        "Giữ nếp ăn ngủ đều, vận động vừa sức và duy trì việc chăm sóc sức khỏe thường ngày.",
        ["Nền thể trạng của bạn nhìn chung khá ổn định và dễ hồi sức khi giữ nếp sinh hoạt đều. Điều đáng quý là tiếp tục chăm mình cả lúc đang thấy khỏe.",
         "Bạn thường lấy lại sức khá thuận nếu được ăn ngủ và nghỉ ngơi đúng nếp. Sự ổn định ấy nên được gìn giữ bằng vận động vừa sức mỗi ngày."]),
    "CHIEN": (
        "Hai hành đối ứng cùng mạnh gợi thể trạng dễ mệt theo từng đợt căng thẳng và cần khoảng nghỉ giữa các đợt bận.",
        "Chừa khoảng nghỉ giữa các việc căng thẳng, không dồn nhiều lịch hẹn sát nhau.",
        ["Sức lực có thể lên xuống theo từng đợt căng thẳng, nhất là khi nhiều việc cùng dồn lại. Chừa khoảng nghỉ giữa các chặng bận sẽ dễ hồi phục hơn.",
         "Bạn dễ thấy mệt sau những giai đoạn phải liên tục căng mình ứng phó. Nên thu xếp lúc nghỉ xen kẽ, thay vì đợi mọi việc xong hết mới chăm lại sức mình."]),
    "THO_LECH": (
        "Thổ dày gợi cơ thể nhạy với thời tiết ẩm nồm hoặc hanh nóng, trong đó tiêu hóa thường cần được chú ý.",
        "Giữ bữa ăn điều độ, ăn chín uống sạch và điều chỉnh sinh hoạt khi trời đổi ẩm hoặc nóng khô.",
        ["Khi trời chuyển ẩm nồm hoặc hanh nóng, cơ thể bạn thường nhạy hơn, nhất là ở đường tiêu hóa. Nên giữ bữa ăn đều và thu xếp sinh hoạt theo thời tiết.",
         "Những thay đổi thời tiết đột ngột có thể khiến bạn thấy nặng nề hoặc ăn uống kém thoải mái. Giữ nếp ăn ngủ ổn định sẽ dễ thích nghi hơn."]),
}

LN = {
    "TY_KIEN": "Giữ sự tự chủ, trao đổi bình đẳng và nói rõ phần mình có thể đảm nhận.",
    "KIEP_TAI": "Cân nhắc trước khi góp tiền hoặc nhận lời giúp; dành riêng phần cần cho gia đình.",
    "THUC_THAN": "Dành thời gian cho việc làm có ích, niềm vui vừa sức và chia sẻ điều mình biết.",
    "THUONG_QUAN": "Trình bày điều muốn thay đổi kèm lý do rõ ràng và giữ giọng trao đổi chừng mực.",
    "THIEN_TAI": "Tìm hiểu kỹ các lời mời cùng làm và giữ khoản tiền có thể dùng ngay khi cần.",
    "CHINH_TAI": "Thu xếp khoản chi cần thiết, giữ nguồn thu vừa sức và quan tâm sự yên ổn của mái nhà.",
    "THAT_SAT": "Chọn điều quan trọng để lo trước, nhờ người cùng chia sẻ và giữ thời gian nghỉ.",
    "CHINH_QUAN": "Đọc kỹ giấy tờ, giữ đúng điều đã hẹn và thu xếp rõ phần trách nhiệm chung.",
    "THIEN_AN": "Dành thời gian học điều mình thích, giữ sinh hoạt đều và trò chuyện với người tin cậy.",
    "CHINH_AN": "Hỏi người am hiểu khi cần, chăm việc học và dành sự quan tâm cho người thân.",
}

CO_DIEU_KIEN = {
    "BT.TT.HV.THUC_THUONG", "BT.TT.NG.CHUYEN_MON", "BT.TT.TI.THUC_SINH_TAI", "BT.TT.TI.TY_KIEP_TRANH",
    "BT.TT.NT.QUAN_AN_GIAY_TO", "BT.TT.NT.THOA_THUAN_TIEN", "BT.LT.THE.HN-01", "BT.LT.THE.HN-08",
    "BT.QH.CAN.XUNG.NAM_NGAY", "BT.TS.DM.THANG",
}
MAU_02 = "Nếu đi đúng sở trường và giữ chi tiêu chừng mực, bạn dễ nhận được thành quả xứng đáng với công sức bỏ ra. Bước sang tuổi trung niên, đà tích lũy tốt hơn nên dễ có của ăn của để."


def main():
    for p in (ROOT / "luan/bat_tu/loi").glob("*.yaml"):
        data = parse_simple_yaml(p.read_text(encoding="utf-8"))
        changed = 0
        for x in data["muc_loi"]:
            before = repr(x)
            mid = x["id"]
            if mid.startswith("BT.SK."):
                ly, viec, lois = SK[mid.removeprefix("BT.SK.")]
                x.update(ly=ly, viec_nen_lam=viec, loi=lois)
            if mid.startswith("BT.VAN.LN."):
                x["viec_nen_lam"] = LN[mid.removeprefix("BT.VAN.LN.")]
            if mid == "BT.QH.CHI.HOP.THANG_GIO":
                x["loi"][0] = MAU_02
                x["loi"][1] = "Công sức dành đúng sở trường có thể để lại thành quả lâu bền. Nếu biết thu vén và giữ chi tiêu chừng mực, bạn dễ tích lũy tốt hơn từ tuổi trung niên."
            if mid == "BT.TS.MT.NONG":
                x.update(ly="Mùa sinh hoặc cục thế thiên ấm nóng, hợp không gian thông thoáng, dịu nắng và có cây xanh.",
                         loi=["Bạn thường dễ chịu hơn ở nơi thoáng, dịu nắng và có góc nhìn ra cây xanh. Những chiều oi bức, một khoảng nghỉ mát mẻ cũng khiến sinh hoạt nhẹ nhàng hơn.",
                              "Một nơi ở thông thoáng, tránh nắng gắt thường hợp với bạn. Có thể chăm chút thêm bóng mát và ánh sáng dịu ở góc nghỉ quen thuộc."])
            if mid == "BT.TS.MT.LANH":
                x.update(ly="Mùa sinh hoặc cục thế thiên mát lạnh, hợp căn nhà đón nắng sớm, khô ráo và ấm áp.",
                         loi=["Bạn thường thấy dễ chịu hơn ở căn phòng khô ráo, có nắng sớm và đủ ấm về tối. Một góc sinh hoạt sáng sủa sẽ hợp hơn nơi ẩm bí lâu ngày.",
                              "Nơi ở đón được nắng nhẹ và giữ khô thoáng thường đem lại cảm giác dễ chịu cho bạn. Lúc trời lạnh, nên chăm chút sự ấm áp ở chỗ nghỉ."])
            if mid == "BT.TS.MT.CAN":
                x["loi"] = ["Nơi ở sạch sẽ, sáng vừa đủ và có góc nghỉ tách khỏi chỗ làm thường hợp với bạn. Sắp xếp gọn gàng cũng khiến việc giữ nếp sinh hoạt dễ hơn.",
                            "Một không gian gọn và dễ chịu sẽ thuận cho sinh hoạt đều đặn. Bạn có thể bắt đầu từ việc sắp lại những thứ mình dùng mỗi ngày."]
            if mid in CO_DIEU_KIEN:
                x["do_chac"] = "nói kèm điều kiện"
            for field in ["ly", "viec_nen_lam"]:
                if field in x:
                    x[field] = x[field].replace("khâu nghiệm thu và thanh lý hợp đồng", "bước kiểm tra và chốt kết quả cuối cùng").replace("giữ ranh giới tài chính và sinh hoạt gọn gàng", "tách bạch chuyện tiền bạc và giữ nếp sinh hoạt gọn gàng").replace("kiểm tra chéo", "rà soát kỹ").replace("góp ý khéo với cấp trên", "góp ý chừng mực với người cùng làm")
            if repr(x) != before:
                x["soat"].update(nguoi_soat="codex-r15.1", ngay="2026-12-11", tu_nhien=4)
                changed += 1
        if changed:
            text = "# R15.1: biên tập theo đặc tả; giữ điều kiện và nguồn căn cứ.\n" + "\n".join(emit(data)) + "\n"
            assert parse_simple_yaml(text) == data
            p.write_text(text, encoding="utf-8")
            print(p.name, changed)
    examples = ROOT / "luan/chung/vi_du_nguoi_dung.yaml"
    data = parse_simple_yaml(examples.read_text(encoding="utf-8"))
    x = next(x for x in data["vi_du"] if x["id"] == "R15.MAU.02")
    x["sau"] = MAU_02
    x["ly_do"] = "R15.1: Người dùng cho phép thêm điều kiện đi đúng sở trường và giữ chi tiêu; hợp chi chưa đủ để chốt lời thuận tuyệt đối."
    text = "# Mẫu chuẩn người dùng; mẫu 02 được phép mềm hóa ở R15.1.\n" + "\n".join(emit(data)) + "\n"
    assert parse_simple_yaml(text) == data
    examples.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    main()
