import { FlashcardItem, HerbLectureItem } from './bai2ThuocGiaiBieuData';

export interface Bai7HerbItem extends Omit<HerbLectureItem, 'imageSrc'> {
  subGroup: 'cong-ha' | 'nhuan-ha' | 'truc-thuy';
  pinyin: string;
  aliases?: string;
  imageSrc?: string;
}

// ============================================================================
// NHÓM 1: THUỐC CÔNG HẠ (4 VỊ • SLIDES 9 – 21)
// ============================================================================
export const BAI7_CONG_HA_HERBS: Bai7HerbItem[] = [
  {
    id: 'th-1-dai-hoang',
    order: 1,
    slideNumber: 'Slides 11 – 13 & 16',
    group: 'phong-nhiet',
    subGroup: 'cong-ha',
    name: 'Đại hoàng',
    pinyin: 'Dàhuáng',
    hanzi: '大黄',
    scientificName: 'Rheum palmatum L. / Rheum tanguticum / Rheum officinale Baill., họ Rau răm (Polygonaceae)',
    partUsed: 'Thân rễ khô của cây Đại hoàng.',
    natureTaste: 'Vị đắng; Tính hàn (cường độ tả hạ 6/10)',
    meridians: 'Tỳ, Vị, Đại trường, Can, Tâm bào',
    effects: [
      'Tả hạ công tích (thanh tả thực nhiệt tràng vị đã “kết thành hình” rõ rệt)',
      'Thanh nhiệt tả hỏa (“phủ để rút củi”)',
      'Lương huyết giải độc (trị huyết nhiệt thổ nục, ung nhọt trường ung)',
      'Trục ứ thông kinh (vào huyết phận phá ứ, thay cũ đổi mới)',
      'Lợi thấp thoái hoàng (trị thấp nhiệt lỵ, hoàng đản)',
    ],
    indications: [
      'Thực nhiệt táo bón – vị chủ lực 3 bài Thừa khí thang (Đại / Tiểu / Điều vị thừa khí thang).',
      'Huyết nhiệt thổ nục (nôn ra máu, chảy máu cam), họng răng sưng đau.',
      'Ung nhọt, trường ung.',
      'Thấp nhiệt lỵ, hoàng đản (Nhân trần cao thang).',
      'Ứ huyết bế kinh, đòn ngã tổn thương.',
    ],
    dosage: 'Sắc uống 3 – 15g / ngày • Dùng sống lực mạnh nhất (CHO SAU, không sắc lâu!)',
    contraindications: 'Phụ nữ có thai, hành kinh, cho con bú; Tỳ Vị hư nhược.',
    specialNote:
      '4 dạng bào chế Đại hoàng cực hay hỏi thi (Slide 12): (1) SỐNG: lực tả hạ mạnh nhất – cho vào SAU, không sắc lâu; (2) TỬU CHÍCH (chế rượu): thanh nhiệt thượng tiêu (đầu mặt, mắt đỏ); (3) THỤC CHƯNG (nấu chín): tả hạ hòa hoãn, thiên hoạt huyết hóa ứ; (4) SAO CHÁY (Đại hoàng thán): chỉ huyết (cầm máu)!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-7/herb-01-dai-hoang.png',
    examTip:
      'Đại hoàng là “Tướng quân” của nhóm Công hạ (vào 5 kinh: Tỳ, Vị, Đại trường, Can, Tâm bào): Nhớ 4 dạng bào chế (Sống cho sau – Tửu chích thanh thượng tiêu – Thục chưng hòa hoãn – Sao cháy chỉ huyết) và khác Mang tiêu ở chỗ Đại hoàng vào HUYẾT PHẬN phá ứ, trị táo kết đã “kết thành hình”!',
  },
  {
    id: 'th-2-mang-tieu',
    order: 2,
    slideNumber: 'Slides 14 – 16',
    group: 'phong-nhiet',
    subGroup: 'cong-ha',
    name: 'Mang tiêu',
    pinyin: 'Mángxiāo',
    hanzi: '芒硝',
    scientificName: 'Khoáng vật Natri Sulfat (Na2SO4.10H2O)',
    partUsed: 'Khoáng vật thiên nhiên chứa Natri sulfat tinh chế.',
    natureTaste: 'Vị mặn, đắng; Tính hàn (cường độ tả hạ 5/10)',
    meridians: 'Vị, Đại trường',
    effects: [
      'Tả hạ thông tiện',
      'Nhuận táo nhuyễn kiên (làm mềm phân rắn – hợp khi táo kết “thực chưa kết hình”)',
      'Thanh hỏa tiêu thũng (dùng ngoài đắp mắt đỏ có dử, miệng lưỡi lở loét)',
    ],
    indications: [
      'Thực nhiệt táo kết: phối Tương tu với Đại hoàng để tăng lực (Đại thừa khí thang, Điều vị thừa khí thang).',
      'Trường ung phúc thống: phối Đại hoàng, Đan bì, Đào nhân (Đại hoàng mẫu đơn bì thang).',
      'Nhũ ung (viêm vú), trĩ sang, đau họng, mắt đỏ có dử: dùng ngoài hoặc phối Băng phiến, Chu sa.',
    ],
    dosage: '6 – 12g / ngày • KHÔNG SẮC, hòa tan vào nước thuốc đã sắc xong để uống!',
    contraindications: 'Phụ nữ có thai, cho con bú thận trọng; KỴ PHỐI (không dùng chung) với LƯU HOÀNG và TAM LĂNG!',
    specialNote:
      'Điểm thi trắc nghiệm kinh điển (Slides 15–16): (1) Mang tiêu là khoáng vật dễ tan nên KHÔNG SẮC, hòa uống; (2) Kỵ phối Lưu hoàng, Tam lăng (Thập cửu úy: Lưu hoàng úy Phác tiêu/Mang tiêu; Tam lăng úy Mang tiêu); (3) Có công dụng DÙNG NGOÀI đắp mắt đỏ, lở miệng mà Đại hoàng không có!',
    examTip:
      'Nhớ cặp Tương tu kinh điển Đại hoàng + Mang tiêu: Đại hoàng vị Đắng (trục thực đã kết thành hình, vào huyết phận phá ứ), Mang tiêu vị MẶN (nhuyễn kiên nhuận táo, KHÔNG SẮC mà hòa uống, KỴ Lưu hoàng & Tam lăng)!',
  },
  {
    id: 'th-3-phan-ta-diep',
    order: 3,
    slideNumber: 'Slides 17 – 18 & 21',
    group: 'phong-nhiet',
    subGroup: 'cong-ha',
    name: 'Phan tả diệp',
    pinyin: 'Fānxièyè',
    hanzi: '番泻叶',
    scientificName: 'Cassia angustifolia Vahl / Cassia acutifolia Delile, họ Vang (Caesalpiniaceae)',
    partUsed: 'Lá chét phơi khô của cây Phan tả diệp.',
    natureTaste: 'Vị ngọt, đắng; Tính hàn (cường độ tả hạ 7/10)',
    meridians: 'Đại trường',
    effects: [
      'Tả nhiệt hành trệ, thông tiện (liều nhỏ nhuận hạ nhẹ, liều lớn tả hạ mạnh)',
      'Lợi thủy (trị thủy thũng trướng đầy)',
    ],
    indications: [
      'Táo bón thực nhiệt, kể cả táo bón thói quen / người cao tuổi (kèm bệnh mạch vành, cao huyết áp dùng liều nhỏ).',
      'Táo bón kèm đầy trướng: phối Đại hoàng, Chỉ thực, Hậu phác.',
      'Thủy thũng trướng đầy: phối Khiên ngưu tử, Đại phúc bì.',
    ],
    dosage: '2 – 6g / ngày • HÃM UỐNG (như trà) hoặc cho vào SAU khi sắc!',
    contraindications: 'Phụ nữ có thai, cho con bú, hành kinh thận trọng; liều cao gây buồn nôn, đau bụng.',
    specialNote:
      'Cách dùng đặc trưng (Slide 18): Chỉ dùng 2–6g, HÃM UỐNG hoặc cho vào sau khi sắc (liều nhỏ ~2–3g nhuận hạ nhẹ, liều lớn tả hạ mạnh tới 7/10 nhưng dễ gây đau bụng buồn nôn)!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-7/herb-03-phan-ta-diep.png',
    examTip:
      'Phan tả diệp (Cassia angustifolia, quy duy nhất 1 kinh ĐẠI TRƯỜNG) nổi bật ở đặc điểm phụ thuộc liều: Liều nhỏ nhuận hạ nhẹ (hãm uống như trà), liều lớn tả hạ mạnh (7/10) dễ gây đau bụng, buồn nôn!',
  },
  {
    id: 'th-4-lo-hoi',
    order: 4,
    slideNumber: 'Slides 19 – 21',
    group: 'phong-nhiet',
    subGroup: 'cong-ha',
    name: 'Lô hội',
    pinyin: 'Lúhuì',
    hanzi: '芦荟',
    scientificName: 'Aloe vera L. var. chinensis / Aloe barbadensis Miller, họ Lô hội (Asphodelaceae)',
    partUsed: 'Dịch cô đặc khô từ lá cây Lô hội.',
    natureTaste: 'Vị đắng (cực đắng); Tính hàn (cường độ tả hạ 7/10)',
    meridians: 'Can, Vị, Đại trường',
    effects: [
      'Tả hạ thông tiện (7/10)',
      'Thanh Can tả hỏa (trị Can hỏa vượng, kinh giản co giật)',
      'Sát trùng liệu cam (trị cam tích trẻ em, ngoài trị ghẻ lở)',
    ],
    indications: [
      'Nhiệt kết táo bón kèm tâm phiền, Can hỏa vượng: phối Chu sa (Cánh y hoàn).',
      'Kinh giản co giật do Can hỏa: phối Long đởm thảo (Đương quy long hội hoàn – ứng dụng cả bệnh bạch cầu thể Can kinh thực hỏa).',
      'Cam tích trẻ em: phối Sử quân tử.',
      'Ghẻ lở (dùng ngoài).',
    ],
    dosage: '2 – 5g / ngày • Nên vào HOÀN TÁN (vì vị cực đắng khó uống dạng thang!); dùng ngoài vừa đủ',
    contraindications: 'Phụ nữ có thai, cho con bú, Tỳ Vị hư nhược, ăn kém đại tiện lỏng thận trọng.',
    specialNote:
      'Dạng dùng bắt buộc nhớ (Slides 20–21): Lô hội có vị CỰC ĐẮNG, khó uống dạng thang nên luôn dùng vào HOÀN TÁN (2–5g)!',
    examTip:
      'Trong nhóm Công hạ, LÔ HỘI đặc trưng với 3 từ khóa: (1) Dịch cô đặc khô, vị CỰC ĐẮNG → vào HOÀN TÁN; (2) THANH CAN TẢ HỎA (Đương quy long hội hoàn); (3) SÁT TRÙNG LIỆU CAM (cam tích trẻ em)!',
  },
];

// ============================================================================
// NHÓM 2: THUỐC NHUẬN HẠ (3 VỊ • SLIDES 22 – 31)
// ============================================================================
export const BAI7_NHUAN_HA_HERBS: Bai7HerbItem[] = [
  {
    id: 'th-5-hoa-ma-nhan',
    order: 5,
    slideNumber: 'Slides 24 – 26 & 28 – 29',
    group: 'phong-han',
    subGroup: 'nhuan-ha',
    name: 'Hỏa ma nhân',
    pinyin: 'Huǒmárén',
    hanzi: '火麻仁',
    aliases: 'Ma tử nhân',
    scientificName: 'Cannabis sativa L., họ Gai dầu (Cannabaceae)',
    partUsed: 'Hạt chín khô của cây Đại ma (Gai dầu công nghiệp var. sativa – hàm lượng THC thấp).',
    natureTaste: 'Vị ngọt; Tính bình (nhẹ nhất nhóm tả hạ: 4/10)',
    meridians: 'Tỳ, Vị, Đại trường',
    effects: ['Đơn thuần nhuận tràng thông tiện (nhẹ nhàng, dùng lâu dài được)'],
    indications: [
      'Táo bón do huyết hư, tân dịch hao tổn ở người già, sản phụ, thể nhược.',
      'Táo bón kèm tích trệ nhẹ (Tỳ ước): phối Đại hoàng, Hậu phác (Ma tử nhân hoàn).',
      'Táo bón đơn thuần do tân dịch khô: phối trong Ngũ nhân hoàn.',
    ],
    dosage: 'Sắc uống 10 – 15g / ngày',
    contraindications: 'Không có kiêng kỵ đặc biệt; nhẹ nhất nhóm tả hạ (4/10), có thể dùng lâu dài.',
    specialNote:
      'Lưu ý khoa học (Slide 25) & Phân biệt tên gọi (Slide 28): • Phân loài Cannabis sativa var. sativa (THC thấp) dùng làm hạt/sợi công nghiệp (Hỏa ma nhân); còn var. indica (THC cao) là gai dầu y tế (cần sa). • Tránh nhầm “Ma tử nhân” (Hỏa ma nhân) với “Ma nhân” (Mè đen – tên Hán cổ Hồ ma 胡麻)!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-7/herb-05-hoa-ma-nhan.png',
    examTip:
      'Hỏa ma nhân là vị NHẸ NHẤT toàn nhóm tả hạ (4/10), quy kinh Tỳ-Vị-Đại trường, công năng ĐƠN THUẦN nhuận tràng thông tiện, dùng lâu dài được! Nhớ phân biệt var. sativa (THC thấp – hạt/sợi) vs var. indica (THC cao)!',
  },
  {
    id: 'th-6-me-den',
    order: 6,
    slideNumber: 'Slides 27 – 29',
    group: 'phong-han',
    subGroup: 'nhuan-ha',
    name: 'Mè đen (Hắc chi ma)',
    pinyin: 'Hēizhīmá',
    hanzi: '黑芝麻',
    aliases: 'Hồ ma (胡麻), Ma nhân (dễ nhầm Hỏa ma nhân!)',
    scientificName: 'Sesamum indicum L., họ Vừng (Pedaliaceae)',
    partUsed: 'Hạt chín phơi khô của cây Mè đen.',
    natureTaste: 'Vị ngọt; Tính bình',
    meridians: 'Can, Thận, Đại trường',
    effects: [
      'Công năng KÉP: Bổ Can Thận, ích tinh huyết',
      'Nhuận trường táo (thông tiện)',
    ],
    indications: [
      'Tinh huyết khuy hư: hoa mắt, ù tai, tóc bạc sớm, rụng tóc, lưng gối mỏi yếu (Tang ma hoàn; hoặc phối Thục địa, Hà thủ ô).',
      'Trường táo tiện bí do tinh huyết hư: phối Đương quy, Nhục thung dung, Hỏa ma nhân.',
    ],
    dosage: 'Sắc uống 9 – 15g / ngày',
    contraindications: 'Người Tỳ hư đại tiện lỏng không nên dùng.',
    specialNote:
      'Phân biệt với Hỏa ma nhân (Slide 29): Hỏa ma nhân vào Tỳ-Vị-Đại trường (chỉ đơn thuần nhuận tràng); còn Mè đen vào CAN – THẬN – Đại trường nên có công năng KÉP vừa BỔ CAN THẬN ÍCH TINH HUYẾT (tóc bạc sớm, hoa mắt ù tai) vừa nhuận trường!',
    examTip:
      'Gặp bệnh nhân táo bón KÈM tóc bạc sớm, rụng tóc, hoa mắt ù tai (Can Thận tinh huyết hư) → chọn ngay MÈ ĐEN (Hắc chi ma – quy kinh Can, Thận, Đại trường, bài Tang ma hoàn)!',
  },
  {
    id: 'th-7-mat-ong',
    order: 7,
    slideNumber: 'Slides 30 – 31',
    group: 'phong-han',
    subGroup: 'nhuan-ha',
    name: 'Mật ong (Phong mật)',
    pinyin: 'Fēngmì',
    hanzi: '蜂蜜',
    scientificName: 'Sản phẩm của ong mật Apis cerana / Apis mellifera, họ Ong mật (Apidae)',
    partUsed: 'Mật tinh khiết của loài ong mật.',
    natureTaste: 'Vị ngọt; Tính bình',
    meridians: 'Phế, Tỳ, Đại trường',
    effects: [
      'Bổ trung, chỉ thống (trị Tỳ khí hư vị quản thống)',
      'Nhuận táo (nhuận Phế trị ho khan & nhuận trường trị táo bón)',
      'Giải độc (GIẢI ĐỘC Ô ĐẦU / PHỤ TỬ!)',
      'Dùng ngoài: sinh cơ liễm sang (trị bỏng, vết thương lâu lành); làm tá dược hoàn tán',
    ],
    indications: [
      'Tỳ khí hư vị quản thống (đau dạ dày): phối Bạch thược, Cam thảo.',
      'Phế táo ho khan: phối Nhân sâm, Sinh địa (Quỳnh ngọc cao).',
      'Trường táo tiện bí: phối Sinh địa, Đương quy, Hỏa ma nhân.',
      'Giải độc Ô đầu / Phụ tử; đắp ngoài trị bỏng, vết thương không liền miệng.',
    ],
    dosage: '15 – 30g hòa uống; ngoài dùng lượng thích hợp',
    contraindications: 'Thấp trở trung mãn, thấp nhiệt đàm trệ, đại tiện lỏng thận trọng. ⚠️ CẤM DÙNG CHO TRẺ EM DƯỚI 1 TUỔI (nguy cơ ngộ độc BOTULINUM)!',
    specialNote:
      '2 chi tiết cực kỳ đắt giá cho bài thi (Slides 30–31): (1) Mật ong có tác dụng GIẢI ĐỘC Ô ĐẦU / PHỤ TỬ; (2) TUYỆT ĐỐI KHÔNG DÙNG cho trẻ em DƯỚI 1 TUỔI vì nguy cơ ngộ độc Clostridium botulinum!',
    examTip:
      'Nhớ 3 đặc điểm độc quyền của Mật ong trong nhóm Nhuận hạ: Quy kinh PHẾ – Tỳ – Đại trường (nên trị được Phế táo ho khan – Quỳnh ngọc cao) + Giải độc Ô đầu/Phụ tử + Cấm trẻ < 1 tuổi (botulinum)!',
  },
];

// ============================================================================
// NHÓM 3: THUỐC TRỤC THỦY (6 VỊ • SLIDES 32 – 51)
// ============================================================================
export const BAI7_TRUC_THUY_HERBS: Bai7HerbItem[] = [
  {
    id: 'th-8-cam-toai',
    order: 8,
    slideNumber: 'Slides 35 – 36, 39 & 51',
    group: 'phong-nhiet',
    subGroup: 'truc-thuy',
    name: 'Cam toại',
    pinyin: 'Gānsùi',
    hanzi: '甘遂',
    scientificName: 'Euphorbia kansui T.N. Liou ex T.P. Wang, họ Thầu dầu (Euphorbiaceae)',
    partUsed: 'Rễ củ khô của cây Cam toại (bắt buộc chế giấm giảm độc).',
    natureTaste: 'Vị đắng; Tính hàn; CÓ ĐỘC (Lực trục thủy MẠNH NHẤT toàn nhóm tả hạ!)',
    meridians: 'Phế, Thận, Đại trường',
    effects: [
      'Tả thủy trục ẩm MẠNH NHẤT toàn nhóm (đi vào cốc đạo/đường ruột, phá tích tụ nước ở lồng ngực, ổ bụng)',
      'Tiêu thũng tán kết (ung nhọt dùng ngoài)',
    ],
    indications: [
      'Thủy thũng trướng đầy, đàm ẩm, đại tiểu tiện bất lợi (thực chứng): phối Đại kích, Nguyên hoa, Đại táo (Thập táo thang).',
      'Hung kết, tràng kết ứ nước (Đại hãm hung thang), đàm mê cuồng giản.',
      'Huyết thủy tích ở phụ nữ: phối Đại hoàng, A giao.',
      'Ung nhọt (dùng ngoài).',
    ],
    dosage: '0,5 – 1,5g TÁN BỘT vào hoàn tán (không sắc vì hoạt chất không tan trong nước!); chế giấm giảm độc',
    contraindications: 'Phụ nữ có thai, thể nhược CẤM DÙNG; KHÔNG DÙNG CHUNG VỚI CAM THẢO (Thập bát phản)!',
    specialNote:
      'Cam toại đứng ĐẦU toàn nhóm tả hạ về sức trục thủy! Phải TÁN BỘT (0,5–1,5g), CHẾ GIẤM giảm độc và tuyệt đối KỴ CAM THẢO!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-7/herb-08-cam-toai.png',
    examTip:
      'Slide 39 & 51: CAM TOẠI là vị trục thủy MẠNH NHẤT toàn nhóm (đi vào cốc đạo phá tích nước ngực bụng – Đại hãm hung thang & Thập táo thang), chỉ dùng 0,5–1,5g tán bột, chế giấm, kỵ Cam thảo!',
  },
  {
    id: 'th-9-dai-kich',
    order: 9,
    slideNumber: 'Slides 37 – 39 & 51',
    group: 'phong-nhiet',
    subGroup: 'truc-thuy',
    name: 'Đại kích',
    pinyin: 'Dàjǐ',
    hanzi: '大戟',
    scientificName: 'Euphorbia pekinensis Rupr., họ Thầu dầu (Euphorbiaceae)',
    partUsed: 'Rễ khô của cây Đại kích (cần chế giấm giảm độc).',
    natureTaste: 'Vị đắng; Tính hàn; CÓ ĐỘC (Lực trục thủy mạnh, kém Cam toại)',
    meridians: 'Phế, Tỳ, Thận',
    effects: [
      'Tả thủy trục ẩm (đi theo KINH LẠC để phá ngưng trệ)',
      'Tiêu thũng tán kết (kiêm trị tý thống, mụn nhọt, tràng nhạc vùng cổ gáy nách)',
    ],
    indications: [
      'Thủy thũng, cổ trướng, đàm ẩm: thường phối cùng Cam toại trong Thập táo thang, Chu xa hoàn.',
      'Ung nhọt, đàm hạch, tràng nhạc vùng cổ gáy nách: dùng ngoài hoặc phối Hạ khô thảo, Huyền sâm.',
    ],
    dosage: 'Sắc 1,5 – 3g; tán bột 1g / lần; cần chế giấm giảm độc',
    contraindications: 'Phụ nữ có thai, thể nhược CẤM DÙNG; KHÔNG DÙNG CHUNG VỚI CAM THẢO (Thập bát phản)!',
    specialNote:
      'So sánh với Cam toại (Slide 39): Cam toại đi vào CỐC ĐẠO (đường ruột, mạnh hơn); còn Đại kích đi theo KINH LẠC để phá ngưng trệ nên kiêm trị được Tý thống và Tràng nhạc vùng cổ gáy nách!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-7/herb-09-dai-kich.png',
    examTip:
      'Nhớ đối chiếu Slide 39: Cam toại = đi Cốc đạo (mạnh nhất, trị hung kết/đàm mê); ĐẠI KÍCH = đi Kinh lạc (kém Cam toại, kiêm trị Tý thống & Tràng nhạc cổ gáy nách), cả hai đều kỵ Cam thảo & chế giấm!',
  },
  {
    id: 'th-10-nguyen-hoa',
    order: 10,
    slideNumber: 'Slides 40 – 41, 45 & 51',
    group: 'phong-han',
    subGroup: 'truc-thuy',
    name: 'Nguyên hoa',
    pinyin: 'Yuánhuā',
    hanzi: '芫花',
    scientificName: 'Daphne genkwa Sieb. et Zucc., họ Trầm (Thymelaeaceae)',
    partUsed: 'Nụ hoa khô của cây Nguyên hoa (chế giấm giảm độc).',
    natureTaste: 'Vị đắng, cay; Tính ÔN; CÓ ĐỘC (lực trục thủy 8/10 – kém Cam toại, Đại kích)',
    meridians: 'Phế, Tỳ, Thận',
    effects: [
      'Tả thủy trục ẩm (sở trường trục nước tụ ở NGỰC SƯỜN – huyền ẩm)',
      'Khứ đàm chỉ khái (hợp suyễn ho do đình ẩm ngực sườn)',
      'Ngoài dùng sát trùng liệu sang (ghẻ lở, đầu lở)',
    ],
    indications: [
      'Thủy thũng, cổ trướng, tràn dịch màng phổi (phối Cam toại, Đại kích, Đại táo trong Thập táo thang).',
      'Suyễn ho do huyền ẩm (nước tụ ở ngực sườn); trị được hoàng đản.',
      'Ghẻ lở, đầu lở (dùng ngoài).',
    ],
    dosage: 'Sắc 1,5 – 3g; tán bột 0,6 – 0,9g / lần; chế giấm giảm độc',
    contraindications: 'Phụ nữ có thai, thể nhược CẤM DÙNG; KHÔNG DÙNG CHUNG VỚI CAM THẢO! (Slide 45: Cấm dùng khi đang nghẹn hoặc ho dữ vì tính hung hãn dễ gây phản ứng mạnh).',
    specialNote:
      'Trong bộ 3 Thập táo thang (Cam toại – Đại kích – Nguyên hoa), chỉ có NGUYÊN HOA dùng NỤ HOA, tính ÔN (khinh dương) nên chuyên trục thủy ở NGỰC SƯỜN (huyền ẩm, tràn dịch màng phổi)!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-7/herb-10-nguyen-hoa.png',
    examTip:
      'Nguyên hoa (Daphne genkwa – nụ hoa, vị đắng cay tính ÔN) là vị chuyên trục nước ở NGỰC SƯỜN (huyền ẩm, tràn dịch màng phổi) trong Thập táo thang, chế giấm, kỵ Cam thảo!',
  },
  {
    id: 'th-11-khien-nguu-tu',
    order: 11,
    slideNumber: 'Slides 42 – 45 & 51',
    group: 'phong-nhiet',
    subGroup: 'truc-thuy',
    name: 'Khiên ngưu tử',
    pinyin: 'Qiānniúzǐ',
    hanzi: '牵牛子',
    aliases: 'Hắc sửu (hạt đen) / Bạch sửu (hạt trắng vàng)',
    scientificName: 'Pharbitis nil (L.) Choisy / Pharbitis purpurea (L.) Voigt, họ Bìm bìm (Convolvulaceae)',
    partUsed: 'Hạt chín khô của cây Bìm bìm biếc / Bìm bìm tía (sao dùng để giảm độc lực).',
    natureTaste: 'Vị đắng; Tính hàn; CÓ ĐỘC (độc nhẹ hơn nhóm trên – lực 8/10)',
    meridians: 'Phế, Thận, Đại trường',
    effects: [
      'Tả thủy thông tiện (thiên hạ khí, tả ứ trệ ở Tam tiêu; độc nhẹ hơn nên dùng rộng rãi hơn)',
      'Tiêu đàm địch ẩm',
      'Sát trùng công tích (trị giun sán, thực trệ táo bón)',
    ],
    indications: [
      'Thủy thũng cổ trướng: đơn dùng hoặc phối Hồi hương; bệnh nặng phối trong Chu xa hoàn.',
      'Đàm ẩm suyễn khái, mặt phù: phối Đại hoàng, Binh lang.',
      'Trùng tích phúc thống (đau bụng giun): phối Binh lang, Sử quân tử.',
    ],
    dosage: 'Sắc 3 – 6g; tán bột 1,5 – 3g / lần; SAO DÙNG để giảm độc lực',
    contraindications: 'Phụ nữ có thai CẤM DÙNG; KHÔNG DÙNG CHUNG VỚI BA ĐẬU / BA ĐẬU SƯƠNG (tương phản)!',
    specialNote:
      'Lưu ý bào chế & Kỵ phối (Slides 43 & 58): Khác bộ 3 Thập táo thang (chế giấm, kỵ Cam thảo), Khiên ngưu tử dùng cách SAO CHÍN để giảm độc lực và KỴ BA ĐẬU!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-7/herb-11-khien-nguu-tu.png',
    examTip:
      'Khiên ngưu tử (Hắc sửu / Bạch sửu – hạt Bìm bìm) có 3 điểm dễ nhớ: (1) Độc nhẹ hơn nên dùng rộng rãi hơn, kiêm SÁT TRÙNG (giun sán); (2) SAO CHÍN giảm độc; (3) KỴ BA ĐẬU (không kỵ Cam thảo)!',
  },
  {
    id: 'th-12-thuong-luc',
    order: 12,
    slideNumber: 'Slides 46 – 47 & 51',
    group: 'phong-nhiet',
    subGroup: 'truc-thuy',
    name: 'Thương lục',
    pinyin: 'Shānglù',
    hanzi: '商陆',
    scientificName: 'Phytolacca acinosa Roxb. / Phytolacca americana L., họ Thương lục (Phytolaccaceae)',
    partUsed: 'Rễ khô của cây Thương lục.',
    natureTaste: 'Vị đắng; Tính hàn; CÓ ĐỘC (lực trục thủy trung bình)',
    meridians: 'Phế, Tỳ, Thận, Đại trường',
    effects: [
      'Trục thủy tiêu thũng, thông lợi nhị tiện (đại & tiểu tiện)',
      'Ngoài dùng giải độc tán kết (ung nhọt sang độc)',
    ],
    indications: [
      'Thủy thũng trướng đầy, đại tiểu tiện bất lợi (thực chứng): bài kinh điển SƠ TẠC ẨM TỬ (phối Khương hoạt, Tần giao, Trạch tả, Mộc thông, Phục linh bì...).',
      'Viêm thận cấp, hội chứng thận hư (thể hạ tiêu thấp nhiệt).',
      'Ung nhọt sang độc (giã đắp hoặc sắc rửa ngoài).',
    ],
    dosage: 'Sắc uống 3 – 9g / ngày (dùng sống hoặc chế giấm)',
    contraindications: 'Phụ nữ có thai CẤM DÙNG.',
    specialNote:
      'Thương lục là vị chủ lực trong bài kinh điển SƠ TẠC ẨM TỬ trị toàn thân thủy thũng, thông lợi cả nhị tiện (đại và tiểu tiện)!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-7/herb-12-thuong-luc.png',
    examTip:
      'Nhớ nhanh Thương lục (Phytolacca acinosa): Thông lợi NHỊ TIỆN, lực trục thủy trung bình (3–9g sắc), gắn liền với bài thuốc kinh điển SƠ TẠC ẨM TỬ!',
  },
  {
    id: 'th-13-ba-dau-suong',
    order: 13,
    slideNumber: 'Slides 48 – 51',
    group: 'phong-han',
    subGroup: 'truc-thuy',
    name: 'Ba đậu sương',
    pinyin: 'Bādòu shuāng',
    hanzi: '巴豆霜',
    scientificName: 'Croton tiglium L., họ Thầu dầu (Euphorbiaceae)',
    partUsed: 'Nhân hạt chín khô của cây Ba đậu đã ÉP BỚT DẦU (còn 18–20% dầu béo) thành Ba đậu sương mới được uống trong! (Ba đậu sống rất độc CHỈ DÙNG NGOÀI).',
    natureTaste: 'Vị CAY; Tính NÓNG (ÔN); RẤT ĐỘC (Tuấn hạ mạnh & nhanh nhất nhóm!)',
    meridians: 'Vị, Đại trường',
    effects: [
      'Tuấn hạ lãnh tích (xổ mạnh tích tụ do HÀN TÍCH)',
      'Trục thủy thoái thũng',
      'Khứ đàm lợi yết (trị hầu phong đàm ủng tắc)',
      'Ngoài dùng thực nhọt lở (ăn mòn mủ độc)',
    ],
    indications: [
      'Hàn tích táo bón, bụng đầy đau cấp, tắc ruột do hàn tích: bài TAM VẬT BỊ CẤP HOÀN (Ba đậu sương + Can khương + Đại hoàng lượng bằng nhau – mạnh hơn Đại hoàng phụ tử thang).',
      'Trẻ em đàm tích.',
      'Hầu phong đàm ủng tắc: thổi họng gây nôn hoặc phối Cát cánh, Bối mẫu (Tam vật bạch tán).',
    ],
    dosage: '0,1 – 0,3g / lần vào HOÀN TÁN (Liều nhỏ nhất toàn bài – CHỈ DÙNG BA ĐẬU SƯƠNG ép dầu còn 18–20%!)',
    contraindications: 'Phụ nữ có thai, thể nhược TUYỆT ĐỐI CẤM DÙNG; KHÔNG DÙNG CHUNG VỚI KHIÊN NGƯU TỬ!',
    specialNote:
      '⚠️ 5 con số & từ khóa BẮT BUỘC thuộc lòng về Ba đậu sương (Slides 48–51): (1) Tính vị duy nhất CAY, NÓNG trong nhóm trục thủy, RẤT ĐỘC (mạnh và nhanh nhất); (2) Ép bớt dầu còn 18–20% thành Ba đậu sương mới uống trong (Ba đậu sống chỉ dùng ngoài); (3) Liều cực nhỏ 0,1–0,3g vào hoàn tán; (4) Bài Tam vật bị cấp hoàn (trị hàn tích cấp); (5) KỴ KHIÊN NGƯU TỬ!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-7/herb-13-ba-dau-suong.png',
    examTip:
      'Ba đậu sương là ngôi sao ra thi của Bài 7: Duy nhất CAY NÓNG (trị HÀN TÍCH cấp – Tam vật bị cấp hoàn), RẤT ĐỘC, ép dầu còn 18–20%, liều 0,1–0,3g hoàn tán, tuyệt đối kỵ Khiên ngưu tử và phụ nữ có thai!',
  },
];

export const BAI7_ALL_HERBS: Bai7HerbItem[] = [
  ...BAI7_CONG_HA_HERBS,
  ...BAI7_NHUAN_HA_HERBS,
  ...BAI7_TRUC_THUY_HERBS,
];

// ============================================================================
// CÁC BẢNG SO SÁNH & PHỐI NGŨ LÂM SÀNG (SLIDES 16, 21, 29, 39, 45, 51, 53–57)
// ============================================================================
export const BAI7_COMPARE_DAIHOANG_MANGTIEU = [
  {
    criteria: 'Điểm chung',
    daiHoang: 'Cùng tả hạ, đạo trệ, trị tích trệ thực nhiệt, đại tiện táo kết, thường phối hợp dùng chung',
    mangTieu: 'Cùng tả hạ, đạo trệ, trị tích trệ thực nhiệt, đại tiện táo kết, thường phối hợp dùng chung',
  },
  {
    criteria: 'Khí vị & Cơ chế',
    daiHoang: 'Đắng, hàn, khí vị nồng hậu, lực trầm giáng → Thiên thanh tả thực nhiệt tràng vị đã “KẾT THÀNH HÌNH” rõ rệt',
    mangTieu: 'Mặn, hàn → Thiên nhuyễn kiên nhuận táo, hợp khi táo kết còn “THỰC CHƯA KẾT HÌNH”',
  },
  {
    criteria: 'Sở trường riêng',
    daiHoang: 'Vào HUYẾT PHẬN phá ứ, khử tích, thay cũ đổi mới → Trị huyết ứ bế kinh, thổ huyết, nục huyết do huyết nhiệt',
    mangTieu: 'DÙNG NGOÀI thanh nhiệt tiêu thũng (đắp mắt đỏ có dử, miệng lưỡi lở loét) – công dụng Đại hoàng không có',
  },
];

export const BAI7_COMPARE_4_CONG_HA = [
  { herb: 'Đại hoàng', taste: 'Đắng, hàn', strength: '6/10', note: 'Không sắc lâu nếu dùng sống (cho sau); thận trọng thai kỳ, kinh nguyệt' },
  { herb: 'Mang tiêu', taste: 'Mặn, đắng, hàn', strength: '5/10', note: 'Không sắc, hòa uống; kỵ phối Lưu hoàng, Tam lăng' },
  { herb: 'Phan tả diệp', taste: 'Ngọt, đắng, hàn', strength: '7/10', note: 'Hãm uống / cho sau; liều cao gây đau bụng, buồn nôn' },
  { herb: 'Lô hội', taste: 'Đắng, hàn', strength: '7/10', note: 'Vị cực đắng, khó uống dạng thang, nên vào hoàn tán' },
];

export const BAI7_COMPARE_HOAMANHAN_MEDEN = [
  { criteria: 'Quy kinh', hoaMaNhan: 'Tỳ, Vị, Đại trường', meDen: 'Can, Thận, Đại trường' },
  { criteria: 'Công năng cốt lõi', hoaMaNhan: 'Đơn thuần nhuận tràng thông tiện', meDen: 'KÉP: vừa Bổ Can Thận, ích tinh huyết, vừa nhuận trường táo' },
  { criteria: 'Chỉ định', hoaMaNhan: 'Táo bón do huyết hư, tân dịch hao tổn thông thường (người già, sản phụ, thể nhược)', meDen: 'Táo bón kèm hội chứng Can Thận tinh huyết hư rõ: hoa mắt, ù tai, râu tóc bạc sớm/rụng tóc, lưng gối mỏi yếu' },
  { criteria: 'Phối ngũ điển hình', hoaMaNhan: 'Ma tử nhân hoàn; Ngũ nhân hoàn', meDen: 'Tang ma hoàn; phối Thục địa/Hà thủ ô (bổ tinh huyết); phối Đương quy, Nhục thung dung, Hỏa ma nhân (nhuận tràng)' },
];

export const BAI7_COMPARE_DAIKICH_CAMTOAI = [
  { criteria: 'Khí vị – Đặc điểm', daiKich: 'Lực tả thủy kém Cam toại; đi theo KINH LẠC để phá ngưng trệ', camToai: 'Tả thủy mãnh liệt hơn Đại kích (mạnh nhất nhóm); đi vào CỐC ĐẠO (đường ruột), phá tích tụ nước ở lồng ngực, ổ bụng' },
  { criteria: 'Sở trường / Chủ trị', daiKich: 'Kiêm trị tý thống (đau nhức phong thấp) và mụn nhọt, tràng nhạc vùng cổ, gáy, nách', camToai: 'Trị hung kết, tràng kết ứ nước (Đại hãm hung thang) và đàm mê, cuồng giản' },
];

export const BAI7_COMPARE_NGUYENHOA_KHIENNGUU = [
  { criteria: 'Khí vị – Đặc điểm', nguyenHoa: 'Khinh dương, lực tả thủy rất mạnh; cấm dùng khi đang nghẹn hoặc ho vì tính hung hãn dễ gây phản ứng mạnh', khienNguu: 'Lực kém Nguyên hoa nhưng thiên hạ khí, tả ứ trệ ở Tam tiêu; độc tính nhẹ hơn nên dùng rộng rãi hơn Nguyên hoa' },
  { criteria: 'Sở trường / Chủ trị', nguyenHoa: 'Sở trường trục nước tụ ở NGỰC SƯỜN (Thập táo thang) chủ trị ho suyễn do huyền ẩm; trị được hoàng đản', khienNguu: 'Kiêm SÁT TRÙNG khử tích dùng trị giun sán và thực trệ táo bón' },
];

export const BAI7_COMPARE_6_TRUC_THUY = [
  { herb: 'Cam toại', toxicity: 'Có độc', power: 'Mạnh nhất — đứng đầu toàn nhóm tả hạ', caution: 'Thai kỳ, thể nhược cấm; kỵ Cam thảo' },
  { herb: 'Đại kích', toxicity: 'Có độc', power: 'Mạnh, kém Cam toại', caution: 'Thai kỳ, thể nhược cấm; kỵ Cam thảo' },
  { herb: 'Nguyên hoa', toxicity: 'Có độc', power: '8/10 — kém Cam toại, Đại kích', caution: 'Thai kỳ, thể nhược cấm; kỵ Cam thảo' },
  { herb: 'Thương lục', toxicity: 'Có độc', power: 'Trung bình', caution: 'Thai kỳ cấm dùng' },
  { herb: 'Khiên ngưu tử', toxicity: 'Có độc (nhẹ hơn)', power: '8/10 — tương đương Nguyên hoa', caution: 'Thai kỳ cấm; kỵ Ba đậu' },
  { herb: 'Ba đậu (sương)', toxicity: 'RẤT ĐỘC', power: 'Tuấn hạ — mạnh và nhanh nhất, tính ôn', caution: 'Thai kỳ, thể nhược cấm; kỵ Khiên ngưu tử' },
];

export const BAI7_PHOI_NGU_THE_BENH = [
  { syndrome: 'Táo bón do thực nhiệt tích trệ, đủ 4 chứng Bĩ – Mãn – Táo – Thực (Dương minh phủ thực)', groupChoice: 'Công hạ (tuấn hạ)', formula: 'Đại hoàng, Mang tiêu, Chỉ thực, Hậu phác (Đại thừa khí thang)' },
  { syndrome: 'Táo bón/tích trệ thực nhiệt nhẹ hơn — táo chưa rõ, hoặc táo thực không bĩ mãn', groupChoice: 'Công hạ (khinh hạ / hoãn hạ)', formula: 'Bỏ Mang tiêu (Tiểu thừa khí thang); hoặc bỏ Chỉ thực – Hậu phác (Điều vị thừa khí thang)' },
  { syndrome: 'Táo bón/tích trệ do HÀN TÍCH, bệnh khởi cấp, chính khí chưa suy', groupChoice: 'Công hạ mạnh (tuấn hạ hàn tích)', formula: 'Ba đậu sương, Can khương, Đại hoàng lượng bằng nhau (Tam vật bị cấp hoàn)' },
  { syndrome: 'Hàn thực kết ở lý, đau bụng táo bón nhẹ hơn, chưa cần cấp cứu', groupChoice: 'Ôn hạ', formula: 'Đại hoàng, Phụ tử, Tế tân (Đại hoàng phụ tử thang)' },
  { syndrome: 'Táo bón do Vị trường táo nhiệt kèm Tỳ ước', groupChoice: 'Nhuận hạ kết hợp tả nhiệt', formula: 'Hỏa ma nhân, Hạnh nhân, Bạch thược, Đại hoàng, Chỉ thực, Hậu phác, Mật ong (Ma tử nhân hoàn)' },
  { syndrome: 'Táo bón do Thận dương hư, tân dịch bất túc ở người già', groupChoice: 'Ôn nhuận thông tiện', formula: 'Nhục thung dung, Đương quy, Ngưu tất, Trạch tả, Thăng ma, Chỉ xác (Tế xuyên tiễn)' },
  { syndrome: 'Táo bón đơn thuần do tân dịch khô ở người già, sản phụ sau sinh', groupChoice: 'Nhuận hạ đơn thuần', formula: 'Đào nhân, Hạnh nhân, Bá tử nhân, Tùng tử nhân, Úc lý nhân, Trần bì (Ngũ nhân hoàn)' },
  { syndrome: 'Thủy thũng, cổ trướng, đàm ẩm, thực chứng, cần tác dụng mạnh', groupChoice: 'Trục thủy (độc tính cao)', formula: 'Cam toại, Đại kích, Nguyên hoa đều 10g, Đại táo 10 quả (Thập táo thang)' },
  { syndrome: 'Thủy thũng, cổ trướng, cần an toàn hơn, kèm trùng tích', groupChoice: 'Trục thủy (độc tính thấp hơn)', formula: 'Khiên ngưu tử phối Nguyên hoa, Đại kích, Cam toại, Đại hoàng... (Chu xa hoàn)' },
];

export const BAI7_BENH_LY_HIEN_DAI = [
  { herb: 'Đại hoàng', formula: 'Đại thừa khí thang; Đại hoàng phụ tử thang; Đại sài hồ thang; Lục vị năng tiêu nang', disease: 'Đột quỵ cấp; viêm đường mật/túi mật/tụy cấp; bệnh thận đái tháo đường, suy thận; béo phì, rối loạn lipid máu' },
  { herb: 'Mang tiêu', formula: 'Tinh lâu thừa khí thang; Đại thừa khí thang', disease: 'Đột quỵ cấp thể đàm nhiệt phủ thực; viêm tụy cấp, viêm đường mật, tắc ruột' },
  { herb: 'Phan tả diệp', formula: 'Liều nhỏ (~5g) hãm/sắc uống', disease: 'Táo bón người cao tuổi kèm bệnh mạch vành, cao huyết áp' },
  { herb: 'Lô hội', formula: 'Đương quy long hội hoàn', disease: 'Bệnh bạch cầu, bệnh lý huyết học (thể Can kinh thực hỏa)' },
  { herb: 'Hỏa ma nhân', formula: 'Đại định phong châu', disease: 'Bệnh Wilson; múa vờn Huntington (thể Can Thận lưỡng khuy)' },
  { herb: 'Cam toại', formula: 'Thập táo thang; Đại hãm hung thang', disease: 'Hội chứng thận hư, tràn dịch màng phổi, cổ trướng; trướng bụng cấp do đàm nhiệt thủy kết' },
  { herb: 'Đại kích', formula: 'Thập táo thang; Chu xa hoàn', disease: 'Tràn dịch màng phổi, thủy thũng toàn thân; cổ trướng do khí trệ thủy trệ' },
  { herb: 'Nguyên hoa', formula: 'Thập táo thang', disease: 'Tràn dịch màng phổi, thủy thũng ngực sườn' },
  { herb: 'Thương lục', formula: 'Sơ tạc ẩm tử', disease: 'Viêm thận cấp, hội chứng thận hư (thể hạ tiêu thấp nhiệt)' },
  { herb: 'Khiên ngưu tử', formula: 'Khống diên đan; Kỷ tiêu lịch hoàng hoàn; Chu xa hoàn', disease: 'Phù thũng, đàm ẩm tích tụ ngực hoành; bệnh thận mạn biến chứng suy tim; cổ trướng nặng' },
  { herb: 'Ba đậu sương', formula: 'Tam vật bạch tán', disease: 'Tắc ruột do hàn tích, đau bụng do hàn trệ tích kết nặng' },
];

// ============================================================================
// 10 THẺ FLASHCARD BÀI 7 (4 THẺ HÌNH ẢNH NHẬN DIỆN THUỐC + 6 THẺ TRỌNG TÂM)
// ============================================================================
export const BAI7_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Nhận diện vị thuốc • Nhóm Công hạ (Slides 13 & 18)',
    question: 'Nhìn hình dược liệu: Hãy gọi tên 2 vị thuốc nhóm Công hạ (#1 và #2) cùng cách dùng đặc biệt để giữ tối đa hiệu lực tả hạ?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-7/flashcards/fc-01-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-7/flashcards/fc-01-ans.png',
    imageCaption: '2 vị thuốc Công hạ có ảnh gốc trong bài: Thân rễ Đại hoàng & Lá Phan tả diệp',
    answer:
      '• Vị #1 – ĐẠI HOÀNG (Rheum palmatum – 6/10): Vị chủ lực 3 bài Thừa khí thang. Dùng SỐNG lực mạnh nhất (cho SAU, không sắc lâu); Tửu chích thanh thượng tiêu; Thục chưng hòa hoãn; Sao cháy chỉ huyết.\n• Vị #2 – PHAN TẢ DIỆP (Cassia angustifolia – 7/10): Liều 2–6g, HÃM UỐNG hoặc cho vào sau khi sắc (liều nhỏ nhuận hạ nhẹ, liều lớn tả hạ mạnh dễ gây đau bụng, buồn nôn).',
  },
  {
    id: 2,
    category: 'Nhận diện vị thuốc • Nhóm Nhuận hạ (Slide 26)',
    question: 'Nhìn hình hạt dược liệu: Đây là vị thuốc nào nhẹ nhất nhóm Tả hạ (4/10) và cần phân biệt 2 phân loài nào năm 1970?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-7/flashcards/fc-02-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-7/flashcards/fc-02-ans.png',
    imageCaption: 'Vị thuốc Nhuận hạ giàu dầu béo, nhẹ nhất nhóm tả hạ (4/10), có thể dùng lâu dài',
    answer:
      '• HỎA MA NHÂN (Ma tử nhân – Cannabis sativa L., họ Gai dầu): Vị ngọt, tính bình, quy Tỳ-Vị-Đại trường → Đơn thuần nhuận tràng thông tiện (10–15g).\n• Phân loài (1970): var. sativa (THC thấp → cung cấp hạt/sợi công nghiệp); var. indica (THC cao → gai dầu y tế / cần sa).\n• Tránh nhầm tên gọi “Ma nhân” (Mè đen – Hồ ma) với “Ma tử nhân” (Hỏa ma nhân)!',
  },
  {
    id: 3,
    category: 'Nhận diện vị thuốc • 4 vị Trục thủy có độc (Slides 36, 38, 41, 47)',
    question: 'Nhìn hình 4 vị thuốc Trục thủy có độc từ #1 đến #4: Gọi tên từng vị và cho biết 3 vị nào cùng kỵ Cam thảo trong bài Thập táo thang?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-7/flashcards/fc-03-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-7/flashcards/fc-03-ans.png',
    imageCaption: '4 vị thuốc Trục thủy có độc thường chế giấm giảm độc: Cam toại, Đại kích, Nguyên hoa, Thương lục',
    answer:
      '• Vị #1 – CAM TOẠI (Mạnh nhất toàn nhóm tả hạ, đi vào cốc đạo, 0,5–1,5g tán bột) — Kỵ Cam thảo!\n• Vị #2 – ĐẠI KÍCH (Kém Cam toại, đi theo kinh lạc, trị tý thống & tràng nhạc) — Kỵ Cam thảo!\n• Vị #3 – NGUYÊN HOA (Nụ hoa tím, tính ÔN, chuyên trục thủy ngực sườn – huyền ẩm) — Kỵ Cam thảo!\n• Vị #4 – THƯƠNG LỤC (Quả chùm đỏ tía, thông lợi nhị tiện, bài Sơ tạc ẩm tử).\n⇒ Bộ 3 trong Thập táo thang cùng kỵ Cam thảo & chế giấm: CAM TOẠI + ĐẠI KÍCH + NGUYÊN HOA!',
  },
  {
    id: 4,
    category: 'Nhận diện cặp Tương phản • Khiên ngưu tử vs Ba đậu sương (Slides 44 & 50)',
    question: 'Nhìn hình 2 vị thuốc Trục thủy CẤM DÙNG CHUNG với nhau: Gọi tên 2 vị này, cách bào chế giảm độc và liều dùng đặc biệt của vị #2?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-7/flashcards/fc-04-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-7/flashcards/fc-04-ans.png',
    imageCaption: 'Cặp tương phản nổi tiếng: Hạt Bìm bìm (Bạch sửu/Hắc sửu) và Ba đậu (chế Ba đậu sương)',
    answer:
      '• Vị #1 – KHIÊN NGƯU TỬ (Bạch sửu & Hắc sửu – hạt Bìm bìm): Đắng hàn, độc nhẹ hơn, kiêm sát trùng → SAO CHÍN giảm độc (3–6g sắc), KỴ BA ĐẬU!\n• Vị #2 – BA ĐẬU SƯƠNG (Croton tiglium): Duy nhất CAY NÓNG, RẤT ĐỘC, tuấn hạ mạnh & nhanh nhất (trị hàn tích cấp – Tam vật bị cấp hoàn) → Ép bớt dầu còn 18–20% thành Ba đậu sương mới uống trong (liều cực nhỏ 0,1–0,3g vào hoàn tán), Ba đậu sống chỉ dùng ngoài, KỴ KHIÊN NGƯU TỬ!',
  },
  {
    id: 5,
    category: 'Đại cương & Nguyên tắc vàng (Slides 6 – 8)',
    question: 'Nêu 3 cơ chế YHCT của thuốc Tả hạ (giải nghĩa “phủ để rút củi”) và nguyên tắc tối thượng khi dùng thuốc Tả hạ mạnh?',
    answer:
      '• 3 cơ chế YHCT:\n  (1) Tả hạ thông tiện trừ tích trệ táo kết;\n  (2) Thanh nhiệt tả hỏa – “PHỦ ĐỂ RÚT CỦI” (rút củi dưới đáy nồi: xả táo nhiệt ở Đại trường để hạ sốt cao/bốc hỏa ở trên);\n  (3) Trục thủy thoái thũng.\n• Nguyên tắc tối thượng (chữ đỏ Slide 8): “TRÚNG BỆNH TỨC CHỈ” — đạt hiệu quả dừng ngay, không quá liều; vị có độc phải bào chế đúng phép!',
  },
  {
    id: 6,
    category: 'Phân biệt Đại hoàng – Mang tiêu (Slides 12, 15, 16)',
    question: 'Phân biệt nhanh Đại hoàng và Mang tiêu về khí vị, cách sắc, đối tượng táo kết, sở trường riêng và kiêng kỵ phối ngũ?',
    answer:
      '• ĐẠI HOÀNG: Đắng hàn (6/10) • Dùng sống cho sau • Trị táo kết đã “KẾT THÀNH HÌNH” • Sở trường: vào HUYẾT PHẬN phá ứ, trị bế kinh, thổ nục.\n• MANG TIÊU (Natri sulfat): Mặn đắng hàn (5/10) • KHÔNG SẮC, hòa vào nước thuốc đã sắc để uống • Nhuyễn kiên nhuận táo, hợp khi “THỰC CHƯA KẾT HÌNH” • Sở trường: DÙNG NGOÀI đắp mắt đỏ có dử, lở miệng • Kỵ phối: LƯU HOÀNG và TAM LĂNG!',
  },
  {
    id: 7,
    category: 'Nhóm Nhuận hạ • Hỏa ma nhân, Mè đen & Mật ong (Slides 28–31)',
    question: 'So sánh điểm khác nhau giữa Hỏa ma nhân, Mè đen và Mật ong? Vì sao Mật ong cấm dùng cho trẻ dưới 1 tuổi?',
    answer:
      '• Hỏa ma nhân (Tỳ, Vị, Đại trường): Đơn thuần nhuận tràng thông tiện (nhẹ nhất 4/10).\n• Mè đen / Hắc chi ma (Can, Thận, Đại trường): Công năng KÉP — vừa Bổ Can Thận ích tinh huyết (tóc bạc sớm, hoa mắt ù tai) vừa nhuận trường.\n• Mật ong / Phong mật (Phế, Tỳ, Đại trường): Bổ trung chỉ thống, nhuận Phế ho khan (Quỳnh ngọc cao), GIẢI ĐỘC Ô ĐẦU/PHỤ TỬ, sinh cơ liễm sang.\n• Cấm trẻ < 1 tuổi dùng Mật ong vì nguy cơ NGỘ ĐỘC BOTULINUM!',
  },
  {
    id: 8,
    category: 'So sánh 3 bài Thừa khí thang & 2 bài trị Hàn tích (Slide 53)',
    question: 'Phân biệt Đại / Tiểu / Điều vị thừa khí thang (Nhiệt tích) và Tam vật bị cấp hoàn / Đại hoàng phụ tử thang (Hàn tích)?',
    answer:
      '• ĐẠI thừa khí thang (Đại hoàng + Mang tiêu + Chỉ thực + Hậu phác): Đủ 4 chứng Bĩ – Mãn – Táo – Thực (tuấn hạ).\n• TIỂU thừa khí thang (bỏ Mang tiêu): Táo chưa rõ (khinh hạ).\n• ĐIỀU VỊ thừa khí thang (bỏ Chỉ thực, Hậu phác): Táo thực không bĩ mãn (hoãn hạ).\n• TAM VẬT BỊ CẤP HOÀN (Ba đậu sương + Can khương + Đại hoàng): Hàn tích cấp cứu, bệnh khởi đột ngột, chính khí chưa suy.\n• ĐẠI HOÀNG PHỤ TỬ THANG (Đại hoàng + Phụ tử + Tế tân): Hàn thực kết ở lý nhẹ hơn, chưa cần cấp cứu (Ôn hạ).',
  },
  {
    id: 9,
    category: 'Độc tính & Xử trí cấp cứu ngộ độc nhóm Trục thủy (Slide 58)',
    question: 'Nêu dấu hiệu ngộ độc nhóm thuốc Trục thủy và 4 bước xử trí ban đầu quan trọng nhất?',
    answer:
      '• Triệu chứng ngộ độc: Đau bụng dữ dội, tiêu chảy nhiều nước, nôn, chóng mặt, vã mồ hôi lạnh; nặng: tụt huyết áp, rối loạn điện giải/nhịp tim, suy hô hấp, co giật, hôn mê, tử vong.\n• Xử trí ban đầu:\n  1. NGỪNG THUỐC NGAY;\n  2. Trong vài giờ đầu cân nhắc gây nôn / rửa dạ dày, than hoạt;\n  3. Bù nước – điện giải tích cực;\n  4. Theo dõi sát huyết động, hô hấp, ý thức → chuyển tuyến/hồi sức cấp cứu ngay khi có dấu hiệu nặng, hỗ trợ gan thận.',
  },
  {
    id: 10,
    category: 'Vai trò Bào chế giảm độc toàn Bài 7 (Slide 58)',
    question: 'Tổng kết 3 phương pháp Bào chế giảm độc đặc trưng cho nhóm Trục thủy trong Bài 7?',
    answer:
      '1. CHẾ GIẤM giảm độc: Cam toại, Đại kích, Nguyên hoa (và Thương lục có thể chế giấm).\n2. CHẾ SƯƠNG ép bớt dầu béo (còn 18–20%): Ba đậu → Ba đậu sương (mới được uống trong với liều 0,1–0,3g).\n3. SAO CHÍN giảm độc lực: Khiên ngưu tử.',
  },
];
