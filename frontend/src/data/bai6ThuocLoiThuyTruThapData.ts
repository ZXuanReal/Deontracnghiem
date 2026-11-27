import { FlashcardItem, HerbLectureItem } from './bai2ThuocGiaiBieuData';

export interface Bai6HerbItem extends HerbLectureItem {
  subGroup: 'tieu-thung' | 'thong-lam' | 'thoai-hoang';
  pinyin: string;
  aliases?: string;
}

// ============================================================================
// NHÓM 1: THUỐC LỢI THỦY TIÊU THŨNG (4 VỊ • SLIDES 7 – 18)
// ============================================================================
export const BAI6_TIEU_THUNG_HERBS: Bai6HerbItem[] = [
  {
    id: 'lt-1-phuc-linh',
    order: 1,
    slideNumber: 'Slides 9 – 12',
    group: 'phong-han',
    subGroup: 'tieu-thung',
    name: 'Phục linh',
    pinyin: 'Fúlíng',
    hanzi: '茯苓',
    aliases: 'Bạch phục linh, Bạch linh',
    scientificName: 'Poria cocos (Schw.) Wolf, họ Nấm lỗ (Polyporaceae)',
    partUsed: 'Nấm lỗ hạch khô của nấm Phục linh. (Phụ dược: Phục linh bì = vỏ ngoài; Phục thần = phần lõi có bọc rễ thông).',
    natureTaste: 'Vị ngọt, nhạt; Tính bình',
    meridians: 'Tâm, Phế, Tỳ, Thận',
    effects: [
      'Lợi thủy thấm thấp (chuyên trị thủy thũng mọi thể)',
      'Kiện Tỳ (trị Tỳ hư tiết tả)',
      'Ninh tâm an thần (trị mất ngủ hồi hộp)',
    ],
    indications: [
      'Thủy thũng mọi thể (bài thuốc điển hình: Ngũ linh tán).',
      'Đàm ẩm tâm quý – ngực sườn đầy, hồi hộp chóng mặt (Linh quế truật cam thang).',
      'Tỳ hư tiết tả (Sâm linh bạch truật tán).',
      'Mất ngủ, hồi hộp, tâm thần bất an (Quy tỳ thang).',
    ],
    dosage: 'Sắc uống 10 – 15g / ngày (Phục linh bì: 15–30g; Phục thần: 10–15g)',
    contraindications: 'Thận trọng ở người hư hàn tinh hoạt, Thận hư di niệu. (Bài 1: Uống Phục linh kiêng ăn giấm!)',
    specialNote:
      'Phụ dược & Phân biệt (Slides 10–11): • Phục linh bì (vỏ ngoài, Phế-Tỳ-Thận, 15–30g): chuyên lợi thủy tiêu thũng. • Phục thần (lõi bọc rễ thông, Tâm-Tỳ-Thận, 10–15g): chuyên ninh tâm an thần. • Xích phục linh (lớp thịt hồng/nâu đỏ): thiên thanh lợi thấp nhiệt (khác Bạch phục linh thiên kiện Tỳ). • THỔ PHỤC LINH (Smilax glabra, họ Bách hợp): KHÁC HOÀN TOÀN nguồn gốc, thuộc nhóm Thanh nhiệt giải độc (trị nhiệt tý, giang mai, ghẻ lở), KHÔNG thuộc nhóm lợi thủy trừ thấp!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-6/herb-01-phuc-linh.png',
    examTip:
      'Phục linh vị ngọt nhạt tính BÌNH, vào 4 kinh Tâm-Phế-Tỳ-Thận → lợi thủy mà KHÔNG hại chính khí, dùng cho thủy thũng MỌI THỂ! Nhớ phân biệt 3 cặp cực hay ra thi: Phục linh bì (tiêu thũng) vs Phục thần (an thần); Bạch phục linh (kiện Tỳ) vs Xích phục linh (thanh thấp nhiệt); Phục linh vs Thổ phục linh (Smilax glabra – Thanh nhiệt giải độc)!',
  },
  {
    id: 'lt-2-y-di-nhan',
    order: 2,
    slideNumber: 'Slides 13 – 14',
    group: 'phong-nhiet',
    subGroup: 'tieu-thung',
    name: 'Ý dĩ nhân',
    pinyin: 'Yìyǐrén',
    hanzi: '薏苡仁',
    aliases: 'Bo bo',
    scientificName: 'Coix lacryma-jobi L. var. ma-yuen (Roman.) Stapf, họ Lúa (Poaceae)',
    partUsed: 'Hạt của cây Ý dĩ (Bo bo).',
    natureTaste: 'Vị ngọt, nhạt; Tính hơi hàn',
    meridians: 'Tỳ, Vị, Phế',
    effects: [
      'Lợi thủy thấm thấp',
      'Kiện Tỳ chỉ tả',
      'Trừ tý (thư cân trừ thấp tý co rút)',
      'Bài nùng, giải độc tán kết (trị Phế ung, Trường ung)',
    ],
    indications: [
      'Thủy thũng, cước khí.',
      'Tỳ hư tiết tả.',
      'Thấp tý co rút, đau khớp do thấp nhiệt (bài Tứ diệu tán; Gút, viêm khớp).',
      'Phế ung (áp xe phổi), Trường ung (viêm ruột thừa/đại tràng); hỗ trợ mụn cóc, ung thư.',
    ],
    dosage: 'Sắc uống 9 – 30g / ngày',
    contraindications: 'Tính hoạt lợi, phụ nữ có thai thận trọng.',
    specialNote:
      'Lưu ý bào chế cực quan trọng (Slide 13 – chữ đỏ): Dùng SỐNG để thanh thấp nhiệt (lợi thủy, trừ tý, bài nùng); SAO VÀNG để kiện Tỳ chỉ tả!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-6/herb-02-y-di-nhan.png',
    examTip:
      'Ý dĩ nhân (hạt Bo bo, họ Lúa) quy kinh Tỳ, Vị, PHẾ → nhờ vào Phế nên có thêm công năng BÀI NÙNG trị Phế ung, Trường ung! Học thuộc lòng nguyên tắc bào chế: "SỐNG dùng thanh thấp nhiệt, SAO VÀNG kiện Tỳ chỉ tả"!',
  },
  {
    id: 'lt-3-trach-ta',
    order: 3,
    slideNumber: 'Slides 15 – 17',
    group: 'phong-nhiet',
    subGroup: 'tieu-thung',
    name: 'Trạch tả',
    pinyin: 'Zéxiè',
    hanzi: '泽泻',
    aliases: 'Mã đề nước',
    scientificName: 'Alisma orientalis (Sam.) Juzep. / Alisma plantago-aquatica L., họ Trạch tả (Alismataceae)',
    partUsed: 'Thân rễ khô của cây Trạch tả (Mã đề nước).',
    natureTaste: 'Vị ngọt, nhạt; Tính hàn',
    meridians: 'Thận, Bàng quang',
    effects: [
      'Lợi thủy thấm thấp MẠNH NHẤT NHÓM',
      'Tiết nhiệt (tả Thận hỏa / Tướng hỏa)',
      'Hóa trọc giáng chỉ (hỗ trợ hạ mỡ máu)',
    ],
    indications: [
      'Thủy thũng, tiết tả (Ngũ linh tán).',
      'Nhiệt lâm, di tinh do Tướng hỏa vượng (phối trong Lục vị địa hoàng hoàn).',
      'Hỗ trợ hạ mỡ máu (tăng lipid máu), đái tháo đường, biến chứng thận.',
    ],
    dosage: 'Sắc uống 6 – 10g / ngày (chích muối khi cần dẫn vào Thận)',
    contraindications: 'Thận hư không kèm thấp nhiệt thận trọng; dùng lâu/liều cao dễ thương âm.',
    specialNote:
      'Trạch tả là vị thuốc LỢI THỦY THẤM THẤP MẠNH NHẤT nhóm Lợi thủy tiêu thũng. Trong bài Lục vị địa hoàng hoàn, Trạch tả phối với Thục địa để "tả Thận trọc, tiết Tướng hỏa", chống nê trệ!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-6/herb-03-trach-ta.png',
    examTip:
      'Từ khóa vàng của Trạch tả (Mã đề nước): (1) Lợi thủy thấm thấp MẠNH NHẤT nhóm; (2) Quy kinh Thận, Bàng quang → tiết Tướng hỏa (Lục vị địa hoàng hoàn); (3) Hóa trọc giáng chỉ (hạ mỡ máu); (4) Chích muối để dẫn vào Thận; dùng lâu/liều cao gây THƯƠNG ÂM!',
  },
  {
    id: 'lt-4-ngoc-me-tu',
    order: 4,
    slideNumber: 'Slide 18 & 22',
    group: 'phong-han',
    subGroup: 'tieu-thung',
    name: 'Ngọc mễ tu (Râu ngô)',
    pinyin: 'Yùmǐxū',
    hanzi: '玉米须',
    aliases: 'Râu bắp, Râu ngô',
    scientificName: 'Zea mays L., họ Lúa (Poaceae)',
    partUsed: 'Vòi nhụy, núm nhụy của cây Ngô.',
    natureTaste: 'Vị ngọt, nhạt; Tính bình',
    meridians: 'Thận, Can, Đởm',
    effects: [
      'Lợi thủy tiêu thũng',
      'Lợi thấp thoái hoàng (lợi mật)',
    ],
    indications: [
      'Thủy thũng (viêm thận, hội chứng thận hư).',
      'Lâm chứng do Bàng quang thấp nhiệt.',
      'Hoàng đản: dùng được cho CẢ DƯƠNG HOÀNG VÀ ÂM HOÀNG; sỏi mật, đái tháo đường.',
    ],
    dosage: 'Sắc uống 15 – 30g / ngày; dùng tươi tăng gấp đôi (30 – 60g)',
    specialNote:
      'Điểm đặc biệt: Nằm trong nhóm Lợi thủy tiêu thũng nhưng quy kinh Thận, CAN, ĐỞM nên có thêm tác dụng lợi thấp thoái hoàng, dùng được cho cả dương hoàng và âm hoàng!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-6/herb-04-ngoc-me-tu.png',
    examTip:
      'Ngọc mễ tu (Râu ngô) vị ngọt nhạt tính BÌNH, quy kinh Thận – CAN – ĐỞM → vừa lợi thủy tiêu thũng vừa lợi thấp thoái hoàng (trị được cả Dương hoàng lẫn Âm hoàng), liều khô 15–30g, dùng TƯƠI TĂNG GẤP ĐÔI!',
  },
];

// ============================================================================
// NHÓM 2: THUỐC LỢI THỦY THÔNG LÂM (5 VỊ • SLIDES 19 – 31)
// ============================================================================
export const BAI6_THONG_LAM_HERBS: Bai6HerbItem[] = [
  {
    id: 'lt-5-xa-tien-tu',
    order: 5,
    slideNumber: 'Slides 21 – 22',
    group: 'phong-nhiet',
    subGroup: 'thong-lam',
    name: 'Xa tiền tử',
    pinyin: 'Chēqiánzǐ',
    hanzi: '车前子',
    aliases: 'Hạt Mã đề',
    scientificName: 'Plantago asiatica L. / Plantago depressa Willd., họ Xa tiền (Plantaginaceae)',
    partUsed: 'Hạt chín phơi khô của cây Mã đề (khi sắc nên cho vào TÚI LỌC vì hạt có chất nhầy).',
    natureTaste: 'Vị ngọt; Tính hàn',
    meridians: 'Can, Thận, Phế, Tiểu trường',
    effects: [
      'Thanh nhiệt lợi tiểu thông lâm',
      'Thấm thấp chỉ tả ("Lợi tiểu tiện nhi thực đại tiện")',
      'Minh mục (thanh Can sáng mắt)',
      'Trừ đàm (thanh Phế hóa đàm chỉ khái)',
    ],
    indications: [
      'Nhiệt lâm, thủy thũng (bài Bát chính tán; viêm tiết niệu, tiểu máu, suy thận).',
      'Thử thấp tiết tả (tiêu chảy do thấp nhiệt mùa hè – lợi tiểu để cầm tiêu chảy).',
      'Mắt đỏ sưng đau, mắt mờ hoa mắt (do Can hỏa / Can Thận âm hư).',
      'Đàm nhiệt khái thấu (ho đờm vàng đặc do Phế nhiệt).',
    ],
    dosage: 'Sắc uống 9 – 15g / ngày • BẮT BUỘC cho vào túi lọc (Bao tiên) khi sắc!',
    contraindications: 'Phụ nữ có thai, Thận hư tinh hoạt thận trọng.',
    specialNote:
      'Cách sắc đặc biệt (Slide 21): Xa tiền tử là hạt nhỏ có nhiều chất nhầy nên KHI SẮC PHẢI CHO VÀO TÚI LỌC (Bao tiên) để tránh khê nồi và vẩn đục nước thuốc!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-6/herb-05-xa-tien-tu.png',
    examTip:
      'Xa tiền tử (Hạt Mã đề) có 4 công năng gắn chặt với 4 kinh Can – Thận – Phế – Tiểu trường: Thông lâm (Tiểu trường/Thận) + Thấm thấp chỉ tả + Minh mục (Can) + Trừ đàm chỉ khái (Phế). Nhớ kỹ: Cho vào TÚI LỌC khi sắc!',
  },
  {
    id: 'lt-6-moc-thong',
    order: 6,
    slideNumber: 'Slides 23 – 24 & 27',
    group: 'phong-nhiet',
    subGroup: 'thong-lam',
    name: 'Mộc thông',
    pinyin: 'Mùtōng',
    hanzi: '木通',
    scientificName: 'Akebia quinata (Thunb.) Decne. / Akebia trifoliata (Thunb.) Koidz',
    partUsed: 'Thân leo phơi khô thái phiến của cây Mộc thông (Akebia – AN TOÀN).',
    natureTaste: 'Vị đắng; Tính hàn',
    meridians: 'Tâm, Tiểu trường, Bàng quang',
    effects: [
      'Lợi tiểu thông lâm (lực giáng tiết & lợi thủy mạnh hơn Thông thảo)',
      'Thanh Tâm trừ phiền (dẫn Tâm hỏa xuống Tiểu trường ra ngoài theo đường tiểu)',
      'Thông kinh hạ nhũ (thông khí huyết, lợi quan tiết, thông tia sữa)',
    ],
    indications: [
      'Lâm chứng, thủy thũng (Bát chính tán; Long đởm tả can thang).',
      'Tâm phiền, miệng lưỡi lở loét, tiểu đỏ (Đạo xích tán).',
      'Kinh bế, thiếu sữa (tắc tia sữa), thấp nhiệt tý thống do khí trệ huyết ứ.',
    ],
    dosage: 'Sắc uống 3 – 6g / ngày (không dùng liều cao/kéo dài)',
    contraindications: 'Thai phụ thận trọng; không dùng liều cao kéo dài.',
    specialNote:
      '⚠️ CẢNH BÁO AN TOÀN ĐẶC BIỆT (Slides 23 & 46): PHẢI PHÂN BIỆT Mộc thông (Akebia – an toàn) với QUAN MỘC THÔNG / QUẢNG MỘC THÔNG (chi Aristolochia chứa acid aristolochic GÂY ĐỘC THẬN, ĐÃ BỊ CẤM – liên hệ Bài 1 Thông tư 42/2017/TT-BYT)!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-6/herb-06-moc-thong.png',
    examTip:
      'Mộc thông vị ĐẮNG HÀN, vào TÂM – Tiểu trường – Bàng quang → nổi tiếng nhất với bài Đạo xích tán (thanh Tâm hỏa trị lở miệng, tiểu đỏ), công năng Thông kinh hạ nhũ và CẢNH BÁO không nhầm với Quan mộc thông (Aristolochia) độc thận!',
  },
  {
    id: 'lt-7-thong-thao',
    order: 7,
    slideNumber: 'Slides 25 – 27',
    group: 'phong-nhiet',
    subGroup: 'thong-lam',
    name: 'Thông thảo',
    pinyin: 'Tōngcǎo',
    hanzi: '通草',
    scientificName: 'Tetrapanax papyrifer (Hook.) K. Koch, họ Ngũ gia bì (Araliaceae)',
    partUsed: 'Lõi thân cây khô trắng, nhẹ xốp của cây Thông thảo.',
    natureTaste: 'Vị ngọt, nhạt; Tính hơi hàn',
    meridians: 'Phế, Vị',
    effects: [
      'Thanh nhiệt lợi tiểu (khí thanh nhẹ, lợi thủy nhẹ hơn Mộc thông nhưng lợi mà không hại)',
      'Thông khí hạ nhũ (thiên tiết Phế lợi niệu, hạ nhũ chấp, thông cửu khiếu phía trên)',
    ],
    indications: [
      'Thấp nhiệt lâm chứng, thủy thũng tiểu ít (Hoàng cầm hoạt thạch thang).',
      'Sản hậu thiếu sữa, tắc tia sữa.',
      'Thấp ôn, thử ôn kèm thấp (Tam nhân thang).',
    ],
    dosage: 'Sắc uống 3 – 5g / ngày',
    contraindications: 'Phụ nữ có thai thận trọng; lưu ý tên gọi dễ nhầm giữa y văn cổ và hiện nay.',
    specialNote:
      'So sánh với Mộc thông (Slide 27): Cả 2 cùng thanh nhiệt lợi tiểu và chữa tắc tia sữa. Nhưng Mộc thông vị ĐẮNG (thiên thanh Tâm hỏa, thông kinh bế, lợi quan tiết); còn Thông thảo vị NGỌT NHẠT, khí thanh nhẹ (quy Phế Vị, thiên tiết Phế lợi niệu, hạ nhũ chấp, lợi mà không hại)!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-6/herb-07-thong-thao.png',
    examTip:
      'Thông thảo dùng LÕI THÂN (trắng xốp, họ Ngũ gia bì), vị ngọt nhạt hơi hàn, quy kinh PHẾ – VỊ (không vào Tâm như Mộc thông!), liều 3–5g → chuyên thông khí hạ nhũ (tắc tia sữa) và lợi thủy nhẹ nhàng trong Thấp ôn (Tam nhân thang)!',
  },
  {
    id: 'lt-8-dang-tam-thao',
    order: 8,
    slideNumber: 'Slides 28 – 29',
    group: 'phong-nhiet',
    subGroup: 'thong-lam',
    name: 'Đăng tâm thảo',
    pinyin: 'Dēngxīncǎo',
    hanzi: '灯心草',
    aliases: 'Cỏ bấc đèn',
    scientificName: 'Juncus effusus L., họ Bấc (Juncaceae)',
    partUsed: 'Lõi thân khô của cây Đăng tâm thảo (cỏ bấc đèn).',
    natureTaste: 'Vị ngọt, nhạt; Tính hơi hàn',
    meridians: 'Tâm, Phế, Tiểu trường',
    effects: [
      'Lợi tiểu tiện',
      'Thanh Tâm hỏa (trừ phiền)',
    ],
    indications: [
      'Nhiệt lâm hỗ trợ (phối làm tá dược trong Bát chính tán).',
      'Tâm phiền mất ngủ, tiểu gắt do Tâm hỏa.',
      'Trẻ nhỏ Tâm nhiệt khóc đêm (Dạ đề).',
      'Chế thán (đốt thành than) dùng ngoài bôi trị lở loét miệng lưỡi.',
    ],
    dosage: 'Sắc uống 1 – 3g / ngày (Liều nhỏ nhất trong Bài 6!); chế thán dùng ngoài trị lở miệng',
    contraindications: 'Lực yếu, thường làm tá dược, ít dùng đơn độc liều lớn.',
    specialNote:
      'Đăng tâm thảo cực nhẹ (cỏ bấc đèn) nên liều sắc chỉ 1–3g, rất hay dùng cho TRẺ NHỎ TÂM NHIỆT KHÓC ĐÊM và chế thán bôi ngoài trị lở loét miệng lưỡi!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-6/herb-08-dang-tam-thao.png',
    examTip:
      'Nhớ 3 điểm nhận diện độc nhất của Đăng tâm thảo (Cỏ bấc đèn): (1) Liều dùng nhỏ nhất bài: 1–3g; (2) Trị TRẺ NHỎ TÂM NHIỆT KHÓC ĐÊM; (3) Chế thán dùng ngoài trị lở loét miệng lưỡi!',
  },
  {
    id: 'lt-9-ty-giai',
    order: 9,
    slideNumber: 'Slides 30 – 31',
    group: 'phong-han',
    subGroup: 'thong-lam',
    name: 'Tỳ giải',
    pinyin: 'Bìxiè',
    hanzi: '萆薢',
    scientificName: 'Dioscorea septemloba Thunb. / D. futschauensis / D. hypoglauca, họ Củ nâu (Dioscoreaceae)',
    partUsed: 'Thân rễ khô thái phiến của cây Tỳ giải.',
    natureTaste: 'Vị đắng; Tính bình',
    meridians: 'Thận, Vị',
    effects: [
      'Lợi thấp khử trọc (phân thanh bí trọc – tách phần trong và đục)',
      'Khu phong trừ tý (giảm đau lưng gối, khớp)',
    ],
    indications: [
      'Vị CHỦ LỰC trị CAO LÂM (tiểu đục như nước vo gạo / đái dưỡng chấp), bạch trọc, đới hạ quá nhiều (bài Tỳ giải phân thanh ẩm).',
      'Phong thấp tý thống, lưng gối đau nhức; Gút mạn tính.',
    ],
    dosage: 'Sắc uống 9 – 15g / ngày',
    contraindications: 'Thận âm hư, di tinh hoạt tinh thận trọng.',
    specialNote:
      'Tỳ giải là vị thuốc CHỦ LỰC SỐ 1 trị CAO LÂM (tiểu đục như nước vo gạo, tiểu dưỡng chấp) nhờ công năng "Lợi thấp khử trọc (phân thanh)"!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-6/herb-09-ty-giai.png',
    examTip:
      'Cứ gặp câu hỏi thi nhắc đến "CAO LÂM" (đái đục, dưỡng chấp), "bạch trọc", "phân thanh khử trọc" hay bài "Tỳ giải phân thanh ẩm" → Đáp án chắc chắn là TỲ GIẢI (vị đắng, tính bình, quy kinh Thận – Vị)!',
  },
];

// ============================================================================
// NHÓM 3: THUỐC LỢI THẤP THOÁI HOÀNG (2 VỊ • SLIDES 32 – 40)
// ============================================================================
export const BAI6_THOAI_HOANG_HERBS: Bai6HerbItem[] = [
  {
    id: 'lt-10-nhan-tran',
    order: 10,
    slideNumber: 'Slides 34 – 37 & 40',
    group: 'phong-nhiet',
    subGroup: 'thoai-hoang',
    name: 'Nhân trần',
    pinyin: 'Yīnchén',
    hanzi: '茵陈',
    aliases: 'Nhân trần bắc (họ Cúc) • Nhân trần nam / Hoắc hương núi / Chè cát (họ Mõm chó)',
    scientificName: 'Nhân trần bắc: Artemisia scoparia / A. capillaris (họ Cúc – Asteraceae) • Nhân trần nam: Adenosma caeruleum R. Br (họ Mõm chó – Scrophulariaceae)',
    partUsed: 'Phần trên mặt đất phơi khô của cây Nhân trần.',
    natureTaste: 'Vị đắng, cay; Tính hơi hàn',
    meridians: 'Tỳ, Vị, Can, Đởm',
    effects: [
      'Thanh lợi thấp nhiệt',
      'Lợi đởm THOÁI HOÀNG (Sở trường số 1 về giảm vàng da!)',
    ],
    indications: [
      'Vị CHỦ LỰC trị HOÀNG ĐẢN (vàng da, viêm gan, tắc mật): trị được cả DƯƠNG HOÀNG (phối Chi tử, Đại hoàng trong Nhân trần cao thang) lẫn ÂM HOÀNG (phối Phụ tử, Can khương trong Nhân trần tứ nghịch thang).',
      'Thấp ôn; thủy thũng do gan cứng bụng nước; tăng lipid máu.',
      'Thấp sang ngứa ngáy (dùng ngoài sắc rửa).',
    ],
    dosage: 'Sắc uống 6 – 15g / ngày; dùng ngoài sắc rửa',
    contraindications: 'Huyết hư phát hoàng (vàng da không do thấp nhiệt) thận trọng.',
    specialNote:
      'Phân biệt 2 loài trên Slide 34–37: • Nhân trần BẮC: Artemisia scoparia / capillaris (họ Cúc – Asteraceae). • Nhân trần NAM (Hoắc hương núi, Chè cát): Adenosma caeruleum (họ Mõm chó – Scrophulariaceae). So sánh Slide 40: Nhân trần sở trường THOÁI HOÀNG (vàng da), Kim tiền thảo sở trường BÀI THẠCH (sỏi)!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-6/herb-10-nhan-tran.png',
    examTip:
      'Nhân trần là YẾU DƯỢC CHỦ LỰC TRỊ HOÀNG ĐẢN (cả Dương hoàng lẫn Âm hoàng tùy phối ngũ)! Nhớ tên khoa học của cả 2 loại: Nhân trần Bắc = Artemisia (họ Cúc), Nhân trần Nam = Adenosma caeruleum (họ Mõm chó)!',
  },
  {
    id: 'lt-11-kim-tien-thao',
    order: 11,
    slideNumber: 'Slides 38 – 40',
    group: 'phong-nhiet',
    subGroup: 'thoai-hoang',
    name: 'Kim tiền thảo',
    pinyin: 'Jīnqiáncǎo',
    hanzi: '金钱草',
    aliases: 'Cây đồng tiền lông, Vảy rồng',
    scientificName: 'Desmodium styracifolium, họ Đậu (Fabaceae)',
    partUsed: 'Toàn cây khô của cây Kim tiền thảo.',
    natureTaste: 'Vị ngọt, mặn; Tính hơi hàn',
    meridians: 'Can, Đởm, Thận, Bàng quang',
    effects: [
      'Lợi thấp thoái hoàng (lợi Đởm lực mạnh)',
      'Lợi tiểu thông lâm, BÀI THẠCH (nhờ vị mặn nhuyễn kiên tán kết – Sở trường số 1 về sỏi!)',
      'Giải độc tiêu thũng (trị ung nhọt sang độc)',
    ],
    indications: [
      'Vị CHỦ LỰC BÀI THẠCH: trị Thạch lâm / Nhiệt lâm (sỏi tiết niệu, sỏi thận, tăng acid uric, Gút).',
      'Hoàng đản, sỏi mật (phối Nhân trần, Đại hoàng, Uất kim).',
      'Ung nhọt sang độc, rắn cắn.',
    ],
    dosage: 'Sắc uống 15 – 60g / ngày (PHẢI DÙNG LIỀU CAO mới có hiệu quả bài thạch!)',
    specialNote:
      'Điểm cực hay hỏi thi (Slides 38 & 40): Kim tiền thảo có vị NGỌT, MẶN (hơi hàn) nên thiên nhuyễn kiên tán kết → sở trường BÀI THẠCH (sỏi mật + sỏi tiết niệu), bắt buộc dùng LIỀU CAO 15–60g mới đạt hiệu quả tống sỏi!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-6/herb-11-kim-tien-thao.png',
    examTip:
      'Kim tiền thảo (Desmodium styracifolium – họ Đậu) có vị NGỌT, MẶN, hơi hàn, vào đủ 4 kinh Can – Đởm – Thận – Bàng quang → vừa bài sỏi MẬT vừa bài sỏi TIẾT NIỆU (Thạch lâm)! Nhớ liều cao nhất bài: 15–60g/ngày!',
  },
];

export const BAI6_ALL_HERBS: Bai6HerbItem[] = [
  ...BAI6_TIEU_THUNG_HERBS,
  ...BAI6_THONG_LAM_HERBS,
  ...BAI6_THOAI_HOANG_HERBS,
];

// ============================================================================
// CÁC BẢNG SO SÁNH & PHỐI NGŨ LÂM SÀNG (SLIDES 6, 27, 40, 42–45)
// ============================================================================
export const BAI6_COMPARE_LOITHUY_THANHNHIET = [
  {
    criteria: 'Cơ chế tác dụng',
    loiThuy: 'Thấm lợi, đưa THẤP ra ngoài theo đường tiểu (xu hướng đi xuống)',
    thanhNhiet: 'Thanh tả, đưa NHIỆT ra bằng tính hàn lương, tả hỏa',
  },
  {
    criteria: 'Tính vị đặc trưng',
    loiThuy: 'Ngọt nhạt là chủ yếu (nhạt thì thấm lợi)',
    thanhNhiet: 'Đắng hàn là chủ yếu (đắng thì giáng tiết)',
  },
  {
    criteria: 'Phạm vi chủ trị',
    loiThuy: 'Thủy thũng, tiểu bất lợi, tiết tả, đàm ẩm, lâm chứng, hoàng đản',
    thanhNhiet: 'Sốt cao, thực nhiệt chứng, hỏa độc, tâm phiền, mụn nhọt',
  },
  {
    criteria: 'Vùng giao thoa dễ nhầm',
    loiThuy: 'Nhóm Lợi thủy THÔNG LÂM (Mộc thông, Xa tiền tử...) vừa lợi thủy vừa thanh nhiệt hạ tiêu',
    thanhNhiet: 'Nhóm Thanh nhiệt táo thấp (Hoàng bá, Chi tử...) có kiêm thanh thấp nhiệt hạ tiêu',
  },
];

export const BAI6_COMPARE_MOCTHONG_THONGTHAO = [
  {
    criteria: 'Điểm chung',
    mocThong: 'Cùng thanh nhiệt lợi tiểu, thông hành kinh lạc, cùng chữa được tắc tia sữa (hạ nhũ)',
    thongThao: 'Cùng thanh nhiệt lợi tiểu, thông hành kinh lạc, cùng chữa được tắc tia sữa (hạ nhũ)',
  },
  {
    criteria: 'Khí vị – Đặc điểm nổi bật',
    mocThong: 'Vị ĐẮNG (hàn); lực giáng tiết mạnh hơn; lực lợi thủy nói chung mạnh hơn Thông thảo',
    thongThao: 'Vị NGỌT NHẠT (hơi hàn), khí thanh nhẹ; lực lợi thủy nhẹ hơn Mộc thông nhưng lợi mà không hại',
  },
  {
    criteria: 'Sở trường / Chủ trị riêng',
    mocThong: 'Thiên thanh TÂM HỎA (tâm phiền, miệng lưỡi sinh sang – Đạo xích tán); thông khí huyết, lợi quan tiết, trị tý thống do khí trệ huyết ứ và kinh bế',
    thongThao: 'Thiên tiết PHẾ lợi niệu, hạ nhũ chấp, thông cửu khiếu phía trên (quy kinh Phế, Vị)',
  },
];

export const BAI6_COMPARE_KTT_NHANTRAN = [
  {
    criteria: 'Khí vị – Đặc điểm nổi bật',
    kimTienThao: 'Ngọt, mặn, hơi hàn; thiên NHUYỄN KIÊN TÁN KẾT (bài thạch), lợi Đởm lực mạnh',
    nhanTran: 'Đắng, cay, hơi hàn (giáng tiết); thiên chuyên giảm hoàng đản (thoái hoàng) và lợi thủy lợi Can',
  },
  {
    criteria: 'Sở trường / Chủ trị riêng',
    kimTienThao: 'Vị chủ lực trị SỎI MẬT, SỎI TIẾT NIỆU (thạch lâm), ung nhọt thũng độc → Sở trường: BÀI THẠCH (liều cao 15–60g)',
    nhanTran: 'Vị chủ lực trị cả DƯƠNG HOÀNG lẫn ÂM HOÀNG (tùy phối ngũ), thấp ôn và thủy thũng do gan cứng bụng nước → Sở trường: THOÁI HOÀNG',
  },
];

export const BAI6_PHOI_NGU_THE_BENH = [
  {
    syndrome: 'Thủy thũng do Bàng quang khí hóa bất lợi, kèm biểu chứng nhẹ',
    groupChoice: 'Lợi thủy tiêu thũng, ôn dương hóa khí',
    formula: 'Trạch tả, Phục linh, Trư linh, Bạch truật, Quế chi (Ngũ linh tán)',
  },
  {
    syndrome: 'Phù toàn thân do Tỳ Thận dương hư, chân tay lạnh, tiêu lỏng',
    groupChoice: 'Ôn dương kiện Tỳ, hành khí lợi thủy',
    formula: 'Phụ tử, Can khương, Phục linh, Bạch truật (Thực tỳ tán; phối Chân vũ thang)',
  },
  {
    syndrome: 'Phù do Tỳ hư thấp trệ, ngực bụng đầy trướng',
    groupChoice: 'Kiện Tỳ hành khí lợi thủy (vỏ dược liệu)',
    formula: 'Tang bạch bì, Trần bì, Đại phúc bì, Phục linh bì (Ngũ bì ẩm)',
  },
  {
    syndrome: 'Biểu hư kèm phong thủy: ra mồ hôi, sợ gió, phù nặng nề',
    groupChoice: 'Ích khí, kiện Tỳ, lợi thủy tiêu phù',
    formula: 'Phòng kỷ, Hoàng kỳ, Bạch truật, Cam thảo (Phòng kỷ hoàng kỳ thang)',
  },
  {
    syndrome: 'Đàm ẩm do Trung dương bất túc: ngực sườn đầy, chóng mặt',
    groupChoice: 'Ôn dương hóa ẩm, kiện Tỳ lợi thủy',
    formula: 'Phục linh, Quế chi, Bạch truật, Cam thảo (Linh quế truật cam thang)',
  },
  {
    syndrome: 'Thấp nhiệt hạ tiêu, tiểu buốt gắt kèm táo bón (thực chứng)',
    groupChoice: 'Thanh nhiệt tả hỏa, lợi thủy thông lâm',
    formula: 'Hoạt thạch, Mộc thông, Xa tiền tử, Chi tử, Đại hoàng (Bát chính tán)',
  },
  {
    syndrome: 'Nhiệt lâm, huyết lâm nhẹ, chưa kết thực',
    groupChoice: 'Thanh lợi kiêm hòa huyết',
    formula: 'Xích phục linh, Đương quy, Xích thược, Sơn chi (Ngũ lâm tán)',
  },
  {
    syndrome: 'Thạch lâm, sa lâm (sỏi tiết niệu)',
    groupChoice: 'Thanh nhiệt lợi niệu, bài thạch',
    formula: 'Xa tiền tử, Thạch vĩ, Hoạt thạch (Thạch vĩ tán); hoặc Kim tiền thảo liều cao',
  },
  {
    syndrome: 'Tâm hỏa vượng: tâm phiền, miệng lưỡi lở loét, tiểu đỏ',
    groupChoice: 'Thanh Tâm lợi thủy dưỡng âm',
    formula: 'Sinh địa, Mộc thông, Trúc diệp, Cam thảo (Đạo xích tán)',
  },
  {
    syndrome: 'Thấp ôn giai đoạn đầu, thấp nặng hơn nhiệt',
    groupChoice: 'Tuyên sướng khí cơ, thanh lợi thấp nhiệt',
    formula: 'Hạnh nhân, Bạch đậu khấu, Ý dĩ nhân, Hoạt thạch (Tam nhân thang)',
  },
  {
    syndrome: 'Hoàng đản dương hoàng, thân mắt vàng tươi, tiểu đỏ',
    groupChoice: 'Thanh nhiệt lợi thấp thoái hoàng',
    formula: 'Nhân trần, Chi tử, Đại hoàng (Nhân trần cao thang)',
  },
  {
    syndrome: 'Hoàng đản âm hoàng, sắc vàng tối, chân tay lạnh',
    groupChoice: 'Ôn dương hóa thấp, lợi đởm thoái hoàng',
    formula: 'Nhân trần phối Phụ tử, Can khương, Cam thảo (Nhân trần tứ nghịch thang)',
  },
  {
    syndrome: 'Sỏi mật, đởm trướng hông sườn đau do Can Đởm thấp nhiệt',
    groupChoice: 'Lợi thấp thoái hoàng, bài thạch, sơ Can',
    formula: 'Kim tiền thảo phối Nhân trần, Đại hoàng, Uất kim',
  },
];

export const BAI6_BENH_LY_HIEN_DAI = [
  { herb: 'Phục linh', formula: 'Linh quế truật cam thang; Tế sinh thận khí hoàn', modernDisease: 'Suy tim, bệnh thận mạn, phù thũng; mất ngủ, béo phì' },
  { herb: 'Ý dĩ nhân', formula: 'Tứ diệu tán; Tam nhân thang', modernDisease: 'Gút, viêm khớp; viêm đại tràng, béo phì' },
  { herb: 'Trạch tả', formula: 'Lục vị địa hoàng hoàn', modernDisease: 'Đái tháo đường, biến chứng thận; tăng lipid máu' },
  { herb: 'Ngọc mễ tu', formula: 'Bài thuốc dân gian bài thạch', modernDisease: 'Viêm thận, hội chứng thận hư; sỏi mật, đái tháo đường' },
  { herb: 'Xa tiền tử', formula: 'Bát chính tán; Tế sinh thận khí hoàn', modernDisease: 'Suy thận, béo phì; viêm tiết niệu, tiểu máu' },
  { herb: 'Mộc thông', formula: 'Long đởm tả can thang; Bát chính tán', modernDisease: 'Viêm/sỏi tiết niệu; viêm tai giữa, lở miệng' },
  { herb: 'Thông thảo', formula: 'Hoàng cầm hoạt thạch thang', modernDisease: 'Phù toàn thân, bí tiểu; tắc tia sữa' },
  { herb: 'Đăng tâm thảo', formula: 'Bát chính tán', modernDisease: 'Tiểu gắt do Tâm hỏa; trẻ quấy khóc đêm' },
  { herb: 'Tỳ giải', formula: 'Tỳ giải phân thanh ẩm', modernDisease: 'Đái đục, dưỡng chấp; Gút mạn, khí hư' },
  { herb: 'Nhân trần', formula: 'Nhân trần hao (cao) thang', modernDisease: 'Viêm gan, vàng da tắc mật; tăng lipid máu' },
  { herb: 'Kim tiền thảo', formula: 'Thạch vĩ tán gia giảm', modernDisease: 'Sỏi tiết niệu, sỏi mật; tăng acid uric, Gút' },
];

// ============================================================================
// 10 THẺ FLASHCARD BÀI 6 (6 THẺ HÌNH ẢNH NHẬN DIỆN THUỐC + 4 THẺ TRỌNG TÂM)
// ============================================================================
export const BAI6_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Nhận diện vị thuốc • Lợi thủy tiêu thũng (4 vị)',
    question: 'Nhìn hình dược liệu: Hãy gọi tên 4 vị thuốc trọng tâm của nhóm Lợi thủy tiêu thũng (Bài 6) từ #1 đến #4?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-6/flashcards/fc-01-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-6/flashcards/fc-01-ans.png',
    imageCaption: '4 vị thuốc nhóm Lợi thủy tiêu thũng (Slides 8–18): Nấm lỗ hạch, Hạt bo bo, Mã đề nước, Râu ngô',
    answer:
      '• Vị #1 – PHỤC LINH (Poria cocos): Ngọt nhạt, bình • Lợi thủy thấm thấp, kiện Tỳ, ninh tâm an thần.\n• Vị #2 – Ý DĨ NHÂN (Bo bo): Ngọt nhạt, hơi hàn • Sống thanh thấp nhiệt, sao vàng kiện Tỳ chỉ tả, trừ tý, bài nùng.\n• Vị #3 – TRẠCH TẢ (Mã đề nước): Ngọt nhạt, hàn • Lợi thủy thấm thấp MẠNH NHẤT nhóm, tiết Thận hỏa, hạ mỡ máu.\n• Vị #4 – NGỌC MỄ TU (Râu ngô): Ngọt nhạt, bình • Lợi thủy tiêu thũng, lợi thấp thoái hoàng (dùng tươi tăng gấp đôi).',
  },
  {
    id: 2,
    category: 'Phân biệt dược liệu dễ nhầm • Slide 11–12',
    question: 'Nhìn hình 2 vị thuốc có tên gần giống nhau (Slide 12): Đây là 2 vị thuốc gì và khác nhau hoàn toàn ở nhóm thuốc nào?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-6/flashcards/fc-02-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-6/flashcards/fc-02-ans.png',
    imageCaption: 'Slide 11–12: So sánh Bạch phục linh (nấm lỗ trắng) với Thổ phục linh (rễ củ nâu đỏ)',
    answer:
      '• Bên TRÁI – BẠCH PHỤC LINH (Poria cocos, họ Nấm lỗ): Thuộc nhóm LỢI THỦY TRỪ THẤP → Lợi thủy thấm thấp, kiện Tỳ, ninh tâm an thần.\n• Bên PHẢI – THỔ PHỤC LINH (Smilax glabra, họ Bách hợp): KHÁC HOÀN TOÀN nguồn gốc, thuộc nhóm THANH NHIỆT GIẢI ĐỘC → Chủ trị chứng nhiệt tý, giang mai, thấp nhiệt lâm trọc, ghẻ lở!\n*(Ngoài ra: Xích phục linh cùng nấm Poria cocos nhưng lớp thịt hồng/nâu đỏ, thiên thanh lợi thấp nhiệt).*',
  },
  {
    id: 3,
    category: 'Nhận diện vị thuốc • Lợi thủy thông lâm (4 vị)',
    question: 'Nhìn hình dược liệu: Hãy gọi tên 4 vị thuốc nhóm Lợi thủy thông lâm (Slides 23–31) từ #1 đến #4 và sở trường từng vị?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-6/flashcards/fc-03-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-6/flashcards/fc-03-ans.png',
    imageCaption: '4 vị thuốc nhóm Lợi thủy thông lâm: Thân leo cắt khoanh, Lõi thân trắng xốp, Cỏ bấc đèn, Thân rễ thái phiến',
    answer:
      '• Vị #1 – MỘC THÔNG (Akebia quinata): Đắng, hàn • Thanh Tâm trừ phiền (Đạo xích tán), thông kinh hạ nhũ. ⚠️ Không nhầm Quan mộc thông (Aristolochia) độc thận!\n• Vị #2 – THÔNG THẢO (Tetrapanax papyrifer): Ngọt nhạt, hơi hàn • Khí thanh nhẹ, vào Phế Vị, hạ nhũ chấp (tắc tia sữa).\n• Vị #3 – ĐĂNG TÂM THẢO (Cỏ bấc đèn): Ngọt nhạt, hơi hàn • Liều nhỏ 1–3g, thanh Tâm hỏa trị trẻ khóc đêm, chế thán bôi lở miệng.\n• Vị #4 – TỲ GIẢI (Dioscorea septemloba): Đắng, bình • Vị CHỦ LỰC trị CAO LÂM (đái đục/dưỡng chấp), phân thanh khử trọc.',
  },
  {
    id: 4,
    category: 'Nhận diện vị thuốc • Lợi thấp thoái hoàng (2 vị)',
    question: 'Nhìn hình 2 vị thuốc trọng tâm của nhóm Lợi thấp thoái hoàng (Slides 34–40): Đây là 2 vị gì và phân biệt sở trường của từng vị?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-6/flashcards/fc-04-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-6/flashcards/fc-04-ans.png',
    imageCaption: 'Slide 40: So sánh cặp đôi Nhân trần (sở trường Thoái hoàng) & Kim tiền thảo (sở trường Bài thạch)',
    answer:
      '• Vị #1 – NHÂN TRẦN (Đắng, cay, hơi hàn): SỞ TRƯỜNG THOÁI HOÀNG → Vị chủ lực trị cả Dương hoàng (Nhân trần cao thang) lẫn Âm hoàng (Nhân trần tứ nghịch thang).\n• Vị #2 – KIM TIỀN THẢO (Ngọt, mặn, hơi hàn): SỞ TRƯỜNG BÀI THẠCH → Vị chủ lực trị sỏi mật, sỏi tiết niệu (thạch lâm) nhờ vị mặn nhuyễn kiên tán kết (dùng liều cao 15–60g).',
  },
  {
    id: 5,
    category: 'Câu hỏi hình ảnh trên Slide 22 (Nồi nước sâm)',
    question: 'Slide 22 – "Kể tên các vị thuốc trong hình": Hãy kể tên các vị thuốc lợi thủy, thanh nhiệt quen thuộc xuất hiện trong mâm nước sâm này?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-6/flashcards/fc-05-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-6/flashcards/fc-05-ans.png',
    imageCaption: 'Câu hỏi nhận diện thực tế trực tiếp từ Slide 22 của ThS.BS. Dư Thị Cẩm Quỳnh',
    answer:
      'Các vị thuốc trong hình (Nồi nước sâm thanh nhiệt – lợi thủy):\n• NGỌC MỄ TU (Râu ngô) – ở chính giữa\n• XA TIỀN THẢO (Cây Mã đề) – bó lá xanh phía dưới giữa\n• BẠCH MAO CĂN (Rễ cỏ tranh) – bó rễ trắng góc dưới phải\n• MÍA LAU (3 khúc bên phải) • LÁ DỨA (góc trái) • LA HÁN QUẢ (quả tròn màu nâu) • HẢI TẢO / RONG BIỂN (gói trắng phía trên) • LÁ THUỐC DÒI (bó lá tím nâu phía dưới trái) • ĐƯỜNG PHÈN (chén góc trên phải).',
  },
  {
    id: 6,
    category: 'Phân biệt Nhân trần Nam vs Nhân trần Bắc (Slides 34–37)',
    question: 'Nhìn 2 hình dược liệu Nhân trần (Slides 36–37): Hình nào là Nhân trần Nam, hình nào là Nhân trần Bắc? Tên khoa học và họ thực vật là gì?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-6/flashcards/fc-06-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-6/flashcards/fc-06-ans.png',
    imageCaption: 'Phân biệt Nhân trần Nam (hoa tím, thân nâu đen khi khô) và Nhân trần Bắc (phủ lông trắng xám mịn)',
    answer:
      '• Bên TRÁI – NHÂN TRẦN NAM (Hoắc hương núi, Chè cát): Adenosma caeruleum R. Br, thuộc họ MÕM CHÓ (Scrophulariaceae) – cây hoa tím, phơi khô có màu nâu sẫm.\n• Bên PHẢI – NHÂN TRẦN BẮC: Artemisia scoparia / Artemisia capillaris, thuộc họ CÚC (Asteraceae) – thân lá khô phủ lớp lông trắng xám mịn rất đặc trưng.',
  },
  {
    id: 7,
    category: 'Đại cương & Cơ chế YHCT (Slides 4 & 6)',
    question: 'Cơ chế YHCT cốt lõi của thuốc Lợi thủy trừ thấp là gì và làm sao phân biệt với nhóm Thuốc Thanh nhiệt?',
    answer:
      '• Cơ chế YHCT: "Nhạt thì thấm lợi, đắng thì giáng tiết; tác dụng có xu hướng đi xuống".\n• Lợi thủy trừ thấp: Chủ yếu vị NGỌT NHẠT → thấm lợi, đưa THẤP ra theo đường tiểu (trị thủy thũng, tiểu bất lợi).\n• Thanh nhiệt: Chủ yếu vị ĐẮNG HÀN → thanh tả, đưa NHIỆT ra bằng hàn lương tả hỏa (trị sốt cao, nhiệt chứng).\n• Giao thoa dễ nhầm: Nhóm Lợi thủy THÔNG LÂM (Mộc thông, Xa tiền tử...) vừa lợi thủy vừa thanh nhiệt hạ tiêu.',
  },
  {
    id: 8,
    category: 'Phụ dược Phục linh & Cách dùng đặc biệt (Slides 10, 13, 16, 21)',
    question: 'Nêu cách dùng / bào chế đặc biệt của 4 vị: Phục linh bì vs Phục thần, Ý dĩ nhân, Trạch tả và Xa tiền tử?',
    answer:
      '• Phục linh bì (vỏ, 15–30g): chuyên lợi thủy tiêu thũng; Phục thần (lõi bọc rễ thông, 10–15g): chuyên ninh tâm an thần.\n• Ý dĩ nhân: Dùng SỐNG thanh thấp nhiệt; SAO VÀNG kiện Tỳ chỉ tả.\n• Trạch tả: CHÍCH MUỐI khi cần dẫn thuốc vào Thận (lưu ý dùng lâu/liều cao gây thương âm).\n• Xa tiền tử: Hạt nhỏ nhiều chất nhầy nên BẮT BUỘC cho vào TÚI LỌC (Bao tiên) khi sắc!',
  },
  {
    id: 9,
    category: 'Phối ngũ bài thuốc kinh điển (Slides 42–43)',
    question: 'Nối nhanh 6 bài thuốc kinh điển trong Bài 6 với thể bệnh lâm sàng tương ứng: Ngũ linh tán, Linh quế truật cam thang, Bát chính tán, Đạo xích tán, Nhân trần cao thang, Nhân trần tứ nghịch thang?',
    answer:
      '• Ngũ linh tán: Thủy thũng do Bàng quang khí hóa bất lợi, kèm biểu chứng nhẹ.\n• Linh quế truật cam thang: Đàm ẩm do Trung dương bất túc (ngực sườn đầy, chóng mặt).\n• Bát chính tán: Thấp nhiệt hạ tiêu, tiểu buốt gắt kèm táo bón (thực chứng).\n• Đạo xích tán: Tâm hỏa vượng (tâm phiền, miệng lưỡi lở loét, tiểu đỏ).\n• Nhân trần cao thang: Hoàng đản DƯƠNG HOÀNG (vàng tươi, tiểu đỏ).\n• Nhân trần tứ nghịch thang: Hoàng đản ÂM HOÀNG (sắc vàng tối, chân tay lạnh).',
  },
  {
    id: 10,
    category: 'Chống chỉ định & Cảnh báo an toàn (Slide 46)',
    question: 'Nêu 3 đối tượng chống chỉ định / thận trọng chung của nhóm thuốc Lợi thủy trừ thấp và cảnh báo an toàn quan trọng nhất bài?',
    answer:
      '• 3 đối tượng thận trọng chung:\n  1. Phụ nữ có thai (thận trọng vị hoạt lợi mạnh như Ý dĩ nhân, Xa tiền tử, Mộc thông, Thông thảo).\n  2. Âm hư tân dịch hao tổn (dễ hao thương tân dịch → phối dưỡng âm sinh tân khi cần).\n  3. Thận hư di tinh, di niệu (thận trọng vị thẩm lợi mạnh như Phục linh, Trạch tả, Xa tiền tử, Tỳ giải).\n• Cảnh báo an toàn quan trọng nhất: KHÔNG NHẦM Mộc thông (Akebia – an toàn) với QUAN MỘC THÔNG (Aristolochia – độc thận, đã bị cấm)!',
  },
];
