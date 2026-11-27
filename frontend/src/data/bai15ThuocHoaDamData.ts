import { FlashcardItem, HerbLectureItem } from './bai2ThuocGiaiBieuData';

export interface Bai15HerbItem extends HerbLectureItem {
  subGroup: 'thanh-hoa-nhiet-dam' | 'on-hoa-han-dam' | 'on-phe-chi-khai' | 'thanh-phe-chi-khai';
  aliases?: string;
  preparation?: string;
}

// ============================================================================
// NHÓM 1: THUỐC THANH HOÁ NHIỆT ĐÀM (7 VỊ • SLIDES 24 – 34)
// ============================================================================
export const BAI15_THANH_HOA_HERBS: Bai15HerbItem[] = [
  {
    id: 'hd-1-boi-mau',
    order: 1,
    slideNumber: 'Slides 24 – 25',
    group: 'phong-nhiet',
    subGroup: 'thanh-hoa-nhiet-dam',
    name: 'Bối mẫu',
    hanzi: '贝母',
    aliases: 'Xuyên bối mẫu',
    scientificName: 'Bulbus Fritillariae (Fritillaria spp., họ Hành – Liliaceae)',
    partUsed: 'Thân củ của cây Xuyên bối mẫu phơi khô.',
    natureTaste: 'Vị đắng; Tính lạnh',
    meridians: 'Tâm, Can, Phế',
    effects: ['Thanh táo nhuận phế', 'Hoá đàm', 'Tán kết'],
    indications: [
      'Ho do đờm nhiệt, ho khan do âm hư, VPQ, viêm phổi, áp xe phổi, đờm nhiều dính khó khạc (phối Tri mẫu).',
      'Ho, lao hạch (phối Liên kiều, Qua lâu căn).',
      'Giải độc: Mụn nhọt, viêm tuyến vú, áp xe vú (phối Liên kiều, Kim ngân hoa, Chi tử).',
    ],
    dosage: '4 – 12 g/ngày',
    contraindications: 'Phụ tử, Ô đầu (Thập bát phản).',
    preparation: 'Khi dùng nên tán thành bột rồi uống với nước thuốc sắc.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-24.jpg',
    examTip:
      'Bối mẫu (Đắng, Lạnh; Tâm–Can–Phế; 4–12 g/ngày): nên tán bột uống với nước thuốc sắc; vừa nhuận phế hóa đàm vừa TÁN KẾT (lao hạch, áp xe vú); CẤM phối Phụ tử, Ô đầu!',
  },
  {
    id: 'hd-2-qua-lau',
    order: 2,
    slideNumber: 'Slides 26 – 27',
    group: 'phong-nhiet',
    subGroup: 'thanh-hoa-nhiet-dam',
    name: 'Qua lâu / Qua lâu nhân',
    hanzi: '瓜蒌 / 瓜蒌仁',
    scientificName: 'Semen Trichosantis (Trichosanthes kirilowii Maxim., họ Bí – Cucurbitaceae)',
    partUsed: 'Hạt phơi/sấy khô (hoặc cả quả) của cây Qua lâu.',
    natureTaste: 'Vị ngọt; Tính lạnh',
    meridians: 'Phế, Vị, Đại trường',
    effects: ['Thanh nhiệt, trừ đàm', 'Khoan khoái lồng ngực', 'Nhuận tràng thông tiện'],
    indications: [
      'Thanh nhiệt, trừ thấp (phần trên): Ho, long đờm do đàm nhiệt, phế táo VPQ/VP, viêm thanh quản khàn tiếng (phối Hoàng cầm, Đởm nam tinh, Bán hạ).',
      'Trừ đàm hàn và tích trệ: Co thắt ở ngực, làm khoan khoái lồng ngực (phối Bối mẫu, Bán hạ, Quế chi).',
      'Nhuận tràng thông tiện: Táo bón (phối Đương quy, Ma nhân, Hạnh nhân).',
      'Thanh nhiệt giải độc: Tiêu viêm, mụn nhọt, áp xe phổi/ruột.',
    ],
    dosage: '12 – 16 g/ngày',
    contraindications: 'Tỳ vị hư hàn, tiêu chảy mạn tính, đờm sắc trắng loãng (và phản Ô đầu).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-26.jpg',
    examTip:
      'Qua lâu nhân (Ngọt, Lạnh; Phế–Vị–Đại trường; 12–16 g): giàu dầu béo nên vừa thanh nhiệt trừ đàm, khoan hung vừa NHUẬN TRÀNG THÔNG TIỆN — kỵ tiêu chảy mạn & đờm trắng loãng!',
  },
  {
    id: 'hd-3-tien-ho',
    order: 3,
    slideNumber: 'Slide 28',
    group: 'phong-nhiet',
    subGroup: 'thanh-hoa-nhiet-dam',
    name: 'Tiền hồ',
    hanzi: '前胡',
    scientificName: 'Radix Peucedani (Peucedanum decursivum Maxim., họ Hoa tán – Apiaceae)',
    partUsed: 'Rễ cây Tiền hồ (Tuệ Tĩnh lấy cây Chỉ thiên làm Tiền hồ Nam).',
    natureTaste: 'Vị đắng, cay; Tính hơi lạnh',
    meridians: 'Phế',
    effects: ['Trừ đàm', 'Hạ khí', 'Phát tán phong nhiệt'],
    indications: [
      'Trừ đờm, hạ khí: Ho do phong nhiệt, đờm vàng dính khó thở (dùng với Tang bạch bì, Bối mẫu, Khổ hạnh nhân).',
      'Phát tán phong nhiệt: Phong nhiệt phạm phế gây ho, viêm họng, phế quản, phổi (dùng với Ngưu bàng tử, Tang diệp, Bạc hà, Cát cánh).',
    ],
    dosage: '6 – 12 g/ngày',
    contraindications: 'Thể âm hư dẫn đến ho khan hoặc ho đờm trắng loãng.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-28.jpg',
    examTip:
      'Tiền hồ (Đắng, Cay, Hơi lạnh; quy Phế; 6–12 g): vừa trừ đàm hạ khí vừa PHÁT TÁN PHONG NHIỆT; Tuệ Tĩnh dùng cây Chỉ thiên làm Tiền hồ Nam; kỵ ho khan âm hư!',
  },
  {
    id: 'hd-4-thien-truc-hoang',
    order: 4,
    slideNumber: 'Slide 29',
    group: 'phong-nhiet',
    subGroup: 'thanh-hoa-nhiet-dam',
    name: 'Thiên trúc hoàng',
    hanzi: '天竺黄',
    scientificName: 'Concretio Silicea Bambusa (Bambusa textilis McClure / Schizostachyum chinense Rendle, họ Lúa – Poaceae)',
    partUsed: 'Bột trong ống cây Tre hoặc cây Nứa do dịch tiết ra ngưng kết lại mà thành.',
    natureTaste: 'Vị ngọt; Tính lạnh',
    meridians: 'Tâm',
    effects: ['Khử đàm, bình suyễn', 'Thanh tâm, trấn kinh'],
    indications: [
      'Khử đàm, bình suyễn: Viêm phế quản, viêm phổi khó thở, khò khè.',
      'Thanh tâm, trấn kinh: Sốt cao gây hôn mê, vật vã, nói sảng; trẻ em sốt cao co giật.',
    ],
    dosage: '3 – 6 g/ngày',
    specialNote:
      'So với Trúc lịch (rất lạnh), Thiên trúc hoàng tính HOÀ HOÃN nên ưu tiên dùng cho trẻ em co giật sốt cao.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-29.jpg',
    examTip:
      'Thiên trúc hoàng (Ngọt, Lạnh; quy TÂM; 3–6 g): tính HOÀ HOÃN hơn Trúc lịch → ưu tiên cho TRẺ EM SỐT CAO CO GIẬT, hôn mê nói sảng!',
  },
  {
    id: 'hd-5-truc-lich',
    order: 5,
    slideNumber: 'Slide 30',
    group: 'phong-nhiet',
    subGroup: 'thanh-hoa-nhiet-dam',
    name: 'Trúc lịch',
    hanzi: '竹沥',
    scientificName: 'Succus Bambusae (Bambusa tuldoides Munro., họ Lúa – Poaceae)',
    partUsed: 'Nước ép từ cây Tre non hay măng vòi tre.',
    natureTaste: 'Vị ngọt; Tính rất lạnh',
    meridians: 'Tâm, Vị, Đại trường',
    effects: ['Trừ đàm nhiệt, khai bế', 'Thanh nhiệt trừ phiền, chữa hôn mê co giật', 'Sinh tân chỉ khát'],
    indications: [
      'Khử đàm, khai bế: Đàm trệ/đàm lưu gây tê dại, co quắp hoặc đàm ngưng ở phế gây viêm phổi khó thở, hen suyễn.',
      'Thanh nhiệt trừ phiền: Sốt cao gây hôn mê co giật, vật vã.',
      'Chữa khát nước do sốt gây mất tân dịch.',
    ],
    dosage: '40 – 80 g/ngày',
    contraindications: 'Người không có đàm nhiệt.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-30.jpg',
    examTip:
      'Trúc lịch (Ngọt, RẤT LẠNH; Tâm–Vị–Đại trường; liều lớn 40–80 g/ngày): trừ đàm nhiệt cực mạnh (tê dại co quắp, co giật vật vã, khát nước mất tân dịch)!',
  },
  {
    id: 'hd-6-truc-nhu',
    order: 6,
    slideNumber: 'Slides 31 – 32',
    group: 'phong-nhiet',
    subGroup: 'thanh-hoa-nhiet-dam',
    name: 'Trúc nhự',
    hanzi: '竹茹',
    aliases: 'Đạm trúc nhự, Trúc nhị thanh',
    scientificName: 'Caulis Bambusae In Taeniam (Bambusa tuldoides Munro., họ Lúa – Poaceae)',
    partUsed: 'Tinh (sợi) cây Tre non.',
    natureTaste: 'Vị ngọt; Tính hơi lạnh',
    meridians: 'Phế, Vị, Can',
    effects: ['Thanh phế, trừ đàm nhiệt', 'Thanh vị, giáng nghịch chỉ nôn', 'Chỉ huyết & An thai do sốt'],
    indications: [
      'Khử đàm trị ho: Đờm nhiều do VPQ, viêm phổi (hay dùng với Bán hạ, Trần bì).',
      'Thanh vị chỉ nôn: Nôn và nấc do vị nhiệt (nôn ra nước chua hoặc nôn khan).',
      'Chữa xuất huyết: Chảy máu do sốt rối loạn thành mạch (chảy máu cam, rong huyết).',
      'An thai: Do sốt gây động thai (dùng nước tinh tre sao vàng sắc uống từ từ).',
    ],
    dosage: '6 – 12 g/ngày (uống hay sao vàng với nước gừng)',
    contraindications: 'Người tỳ vị hư hàn.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-31.jpg',
    examTip:
      'Trúc nhự (Tinh tre non; Ngọt, Hơi lạnh; Phế–Vị–Can; 6–12 g): vừa thanh phế trừ đàm, THANH VỊ CHỈ NÔN (nấc do vị nhiệt), cầm máu & AN THAI do sốt!',
  },
  {
    id: 'hd-7-cat-canh',
    order: 7,
    slideNumber: 'Slides 33 – 34',
    group: 'phong-han',
    subGroup: 'thanh-hoa-nhiet-dam',
    name: 'Cát cánh',
    hanzi: '桔梗',
    scientificName: 'Radix Platycodi grandiflori / Radix Platycodonis (Platycodon grandiflorum Jacq. A. DC., họ Hoa chuông – Campanulaceae)',
    partUsed: 'Rễ phơi khô của cây Cát cánh.',
    natureTaste: 'Vị đắng, cay; Tính hơi ấm',
    meridians: 'Phế',
    effects: ['Ôn phế tán hàn, chỉ khái, trừ đàm', 'Thông phế khí, lợi hầu họng', 'Tiêu viêm, làm bớt mủ (tuyên phế bài nùng)'],
    indications: [
      'Trừ đờm, chỉ ho, tuyên phế do phong hàn: Ho, ngạt mũi, khản tiếng, đau họng, tức ngực (phối Tỳ bà diệp, Tang bạch bì, Cam thảo; hoặc Hạnh nhân, Bạc hà, Tô tử).',
      'Thông phế khí, lợi hầu họng: Phế khí tắc, viêm họng, viêm amidan (phối Cam thảo).',
      'Tiêu viêm, làm bớt mủ: Áp xe phổi, vết thương ngoại khoa nhiễm trùng (dùng ngoài).',
    ],
    dosage: '6 – 12 g/ngày',
    contraindications: 'Người âm hư hỏa vượng ho lâu ngày, ho ra máu. Liều quá lớn gây đau đầu, buồn nôn.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-33.jpg',
    examTip:
      'Cát cánh (Đắng, Cay, Hơi ấm; quy PHẾ; 6–12 g): nổi bật với công năng TUYÊN PHẾ LỢI HẦU HỌNG (khản tiếng, viêm họng) & BÀI NÙNG (áp xe phổi); kỵ âm hư ho ra máu!',
  },
];

// ============================================================================
// NHÓM 2: THUỐC ÔN HOÁ HÀN ĐÀM (4 VỊ • SLIDES 35 – 43)
// ============================================================================
export const BAI15_ON_HOA_HERBS: Bai15HerbItem[] = [
  {
    id: 'hd-8-bach-gioi-tu',
    order: 8,
    slideNumber: 'Slides 36 – 37',
    group: 'phong-han',
    subGroup: 'on-hoa-han-dam',
    name: 'Bạch giới tử',
    hanzi: '白芥子',
    aliases: 'Hạt cải trắng',
    scientificName: 'Semen Sinapis Albae (Sinapis alba L., họ Cải – Brassicaceae)',
    partUsed: 'Hạt của cây Cải trắng.',
    natureTaste: 'Vị đắng; Tính ấm',
    meridians: 'Phế',
    effects: ['Ôn phế trừ đàm', 'Tán kết, thông lợi khí', 'Chỉ thống, tiêu ung nhọt'],
    indications: [
      'Hành khí, giảm đau: Chứng ÂM TRỞ do đàm gây đau lưng, chân tay, cổ gáy, gân cốt, đau không cố định (phối Nhục quế, Mộc hương).',
      'Khử đờm, chỉ ho: Ho, tức ngực, khó thở, hen nhiều đờm do đàm thấp (phối Tô tử, Lai phục tử).',
      'Tiêu ung nhọt, tán kết: Nhọt ban đầu, nhọt bọc, áp xe lạnh (nghiền bột hòa giấm bôi ngoài).',
    ],
    dosage: '4 – 12 g/ngày (dùng sống hay sao)',
    contraindications: 'Bôi ngoài gây kích ứng da (không đắp lâu). Uống quá liều gây đau bụng, viêm dạ dày, ruột.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-36.jpg',
    examTip:
      'Bạch giới tử (Hạt cải trắng; Đắng, Ấm; quy Phế; 4–12 g): chuyên trị ĐÀM LƯU KINH LẠC / CHỨNG ÂM TRỞ (đau bắp thịt/lưng không cố định) & áp xe lạnh (bôi ngoài dễ kích ứng da)!',
  },
  {
    id: 'hd-9-ban-ha',
    order: 9,
    slideNumber: 'Slides 38 – 39',
    group: 'phong-han',
    subGroup: 'on-hoa-han-dam',
    name: 'Bán hạ',
    hanzi: '半夏',
    aliases: 'Bán hạ Bắc / Bán hạ Nam (Chóc chuột)',
    scientificName: 'Rhizoma Pinelliae (Pinellia ternata (Thunb.) Breit. / VN: Typhonium divaricatum, họ Ráy – Araceae)',
    partUsed: 'Thân rễ cây Bán hạ Bắc hoặc Chóc chuột / Chóc ri ở Việt Nam.',
    natureTaste: 'Vị cay; Tính hơi nóng, CÓ ĐỘC, gây ngứa',
    meridians: 'Tỳ, Vị',
    effects: ['Táo thấp hoá đàm', 'Hoà vị, giáng nghịch chỉ nôn', 'Tiêu viêm, tán kết'],
    indications: [
      'Táo thấp hoá đàm, chỉ ho: Ho đờm nhiều, tức ngực, hoa mắt; VPQ mạn kèm mất ngủ (phối Trần bì, Bạch linh, Cam thảo).',
      'Giáng nghịch chỉ nôn: Nôn mửa do lạnh, nôn ở phụ nữ có thai, đàm gây kinh giản (phối Nước gừng, Chỉ xác, Phèn phi).',
      'Tiêu phù, giảm đau, giải độc: Rắn cắn sưng đau (giã nát, đắp).',
      'Hàn nhiệt lẫn lộn: Ngực đầy, nôn, tiêu chảy (phối Gừng, Hoàng cầm, Hoàng liên).',
    ],
    dosage: '6 – 12 g/ngày',
    contraindications: 'Người có chứng táo nhiệt, phụ nữ có thai (cấm dùng dạng sống; không dùng cho người âm hư).',
    preparation: 'Khương bán hạ: tác dụng CHỈ NÔN • Pháp bán hạ: tác dụng TRỪ ĐỜM • Khúc bán hạ: KIỆN TỲ, TIÊU THỰC.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-38.jpg',
    examTip:
      'Bán hạ (Cay, Hơi nóng, CÓ ĐỘC gây ngứa; Tỳ–Vị; 6–12 g): nhớ 3 dạng chế Slide 39: KHƯƠNG bán hạ (chỉ nôn), PHÁP bán hạ (trừ đờm), KHÚC bán hạ (kiện tỳ tiêu thực)!',
  },
  {
    id: 'hd-10-tao-giac',
    order: 10,
    slideNumber: 'Slides 40 – 41',
    group: 'phong-han',
    subGroup: 'on-hoa-han-dam',
    name: 'Tạo giác',
    hanzi: '皂角',
    aliases: 'Quả bồ kết',
    scientificName: 'Fructus Gleditsiae abnormalis (Gleditsia fera (Lour.) Merr. / australis Hemsl., họ Đậu – Fabaceae)',
    partUsed: 'Quả cây bồ kết bỏ hạt (ngoài ra còn dùng Hạt – Tạo giác tử, Gai – Tạo giác thích).',
    natureTaste: 'Vị cay, mặn; Tính ấm',
    meridians: 'Phế, Đại trường',
    effects: ['Trừ đàm thông khiếu, khai bế', 'Trừ mủ tán kết', 'Thông tiện, thúc sữa'],
    indications: [
      'Khử đàm, chỉ ho: Bệnh đờm đặc, ngưng trệ, ngực đầy trướng, ho khan, suyễn tức.',
      'Thông khiếu, khai bế: Trúng phong, cấm khẩu, điên giản, đờm nghẽn cổ họng.',
      'Sản khoa & Tiêu hóa: Sau sinh sữa/nhau thai không xuống; bí tiểu, táo bón (sao tồn tính làm thuốc đạn), gây trung tiện sau mổ (xông hậu môn).',
      'Bộ phận khác: Tạo giác tử (bí đại tiện, ngứa lở, lao hạch); Tạo giác thích (mụn nhọt, thông sữa với Xuyên sơn giáp, làm nhau thai xuống).',
    ],
    dosage: '3 – 6 g/ngày (sao đen hoặc tán nhỏ làm hoàn)',
    contraindications: 'Không phải tà thực / thể thực. Phụ nữ có thai hoặc người nôn ra máu (và người âm hư).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-40.jpg',
    examTip:
      'Tạo giác (Quả bồ kết; Cay Mặn, Ấm; Phế–Đại trường; 3–6 g): khai khiếu thông bế mạnh (trúng phong cấm khẩu, bí đại tiện/trung tiện sau mổ); phân biệt Tạo giác tử (hạt) & Tạo giác thích (gai)!',
  },
  {
    id: 'hd-11-thien-nam-tinh',
    order: 11,
    slideNumber: 'Slides 42 – 43',
    group: 'phong-han',
    subGroup: 'on-hoa-han-dam',
    name: 'Thiên nam tinh',
    hanzi: '天南星',
    scientificName: 'Rhizoma Arisaematis (Arisaema erubescens (Wall.) Schott, họ Ráy – Araceae)',
    partUsed: 'Thân rễ phơi khô cạo vỏ ngoài.',
    natureTaste: 'Vị đắng, cay; Tính ấm, CÓ ĐỘC',
    meridians: 'Phế, Can, Tỳ',
    effects: ['Táo thấp, hoá đàm', 'Khu phong, giảm co cứng', 'Tán kết, tiêu thũng'],
    indications: [
      'Táo thấp hoá đàm: Đờm nhiều do tỳ vị hư (VPQ mạn tính, giãn phế quản).',
      'Thần kinh, phong thấp và co giật: Liệt dây VII, đau dây thần kinh tọa do lạnh, chóng mặt, trúng phong, đờm tắc nghẽn, liệt nửa người, động kinh, kinh phong co giật, uốn ván.',
      'Dùng ngoài: Tiêu viêm, trị ung thũng, rắn/côn trùng cắn (tán bột hòa giấm hoặc rượu đắp nơi đau).',
    ],
    dosage: '3 – 9 g/ngày (thuốc đã bào chế)',
    contraindications:
      'KHÔNG dùng cho sốt cao co giật, liệt nửa người do nhũn não! Người âm huyết hư, tân dịch kém. Thận trọng với phụ nữ có thai.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-42.jpg',
    examTip:
      'Thiên nam tinh (Đắng Cay, Ấm, CÓ ĐỘC; Phế–Can–Tỳ; 3–9 g đã bào chế): khu phong chỉ co giật (liệt VII, uốn ván, đờm tắc) nhưng KHÔNG DÙNG cho sốt cao co giật hay liệt do nhũn não!',
  },
];

// ============================================================================
// NHÓM 3: THUỐC ÔN PHẾ CHỈ KHÁI (6 VỊ • SLIDES 50 – 60)
// ============================================================================
export const BAI15_ON_PHE_HERBS: Bai15HerbItem[] = [
  {
    id: 'hd-12-bach-bo',
    order: 12,
    slideNumber: 'Slides 51 – 52',
    group: 'phong-han',
    subGroup: 'on-phe-chi-khai',
    name: 'Bách bộ',
    hanzi: '百部',
    scientificName: 'Radix Stemonae (Stemona tuberosa Lour, họ Bách bộ – Stemonaceae)',
    partUsed: 'Rễ của cây Bách bộ.',
    natureTaste: 'Vị ngọt; Tính bình',
    meridians: 'Phế, Tỳ',
    effects: ['Nhuận phế chỉ khái', 'Trừ giun, sát trùng'],
    indications: [
      'Ôn phế, nhuận phế, chỉ khái: Ho lâu ngày do lao, VPQ mạn, người già bị ho, ho gà (phối Mạch môn, Tang bạch bì, Cam thảo, Xạ can).',
      'Trị giun kim (đặt hậu môn) & Sát trùng (ghẻ lở dùng ngoài, diệt chấy rận).',
    ],
    dosage: '3 – 6 g/ngày (sao với mật luyện)',
    contraindications: 'Người viêm loét dạ dày, tiêu chảy.',
    specialNote:
      'Tác dụng dược lý (Slide 52): Alcaloid ức chế trung khu hô hấp; dịch chiết kháng khuẩn mạnh, ĐẶC BIỆT với vi khuẩn lao.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-52.jpg',
    examTip:
      'Bách bộ (Ngọt, Bình; Phế–Tỳ; 3–6 g sao mật luyện): đặc trị ho lâu ngày do LAO, ho gà (ức chế trực khuẩn lao), trị giun kim & ghẻ lở; kỵ loét dạ dày, tiêu chảy!',
  },
  {
    id: 'hd-13-bach-qua',
    order: 13,
    slideNumber: 'Slides 53 – 54',
    group: 'phong-han',
    subGroup: 'on-phe-chi-khai',
    name: 'Bạch quả',
    hanzi: '白果',
    scientificName: 'Semen Ginkgo (Ginkgo biloba L., họ Bạch quả – Ginkgoaceae)',
    partUsed: 'Hạt của cây Bạch quả.',
    natureTaste: 'Vị đắng, ngọt, chát; Tính bình, hơi độc',
    meridians: 'Phế, Tỳ',
    effects: ['Liễm phế chữa ho, hen suyễn', 'Cố sáp chỉ đới'],
    indications: [
      'Ho mạn do phế hư với âm thịnh do hư (phối Nhân sâm, Can khương, Hạnh nhân, Cam thảo).',
      'Ho hen do phế nhiệt (dùng với Hoàng cầm, Tang bạch bì).',
      'Ra khí hư nhiều do thấp hàn (phối Bạch truật, Thương truật, Liên nhục, Hoài sơn) hoặc do thấp nhiệt (phối Thương truật, Hoàng bá, Sa tiền tử).',
    ],
    dosage: '6 – 12 g/ngày (không nên dùng liều cao)',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-53.jpg',
    examTip:
      'Bạch quả (Đắng Ngọt Chát, Bình, Hơi độc; Phế–Tỳ; 6–12 g): LIỄM PHẾ trị ho hen & CỐ SÁP trị khí hư (tùy hàn/nhiệt phối Bạch truật hoặc Hoàng bá)!',
  },
  {
    id: 'hd-14-kho-hanh-nhan',
    order: 14,
    slideNumber: 'Slides 55 – 56',
    group: 'phong-han',
    subGroup: 'on-phe-chi-khai',
    name: 'Khổ hạnh nhân',
    hanzi: '苦杏仁',
    scientificName: 'Semen Armeniacae Amarum (Prunus armeniaca L., họ Hoa hồng – Rosaceae)',
    partUsed: 'Hạt của quả chín cây Mơ.',
    natureTaste: 'Vị đắng; Tính ấm, hơi độc',
    meridians: 'Phế, Đại trường',
    effects: ['Ôn phế chỉ khái', 'Làm thông phế khí, bình suyễn, long đờm', 'Nhuận tràng'],
    indications: [
      'Ho & hen do lạnh (phối Ma hoàng, Cam thảo); phong nhiệt (phối Ngưu bàng tử, Tang diệp, Cát cánh, Cam thảo); nhiệt ở phế ho hen cấp: bài Ma hạnh thạch cam thang (Ma hoàng, Thạch cao, Cam thảo).',
      'VPQ, hen phế quản: bài Hạnh tô tán (Tô diệp, Cát cánh, Chỉ xác, Trần bì, Đại táo).',
      'Nhuận tràng: Táo bón do thiếu tân dịch ở người già, phụ nữ sau đẻ (phối Đương quy, Bạch thược).',
    ],
    dosage: '6 – 12 g/ngày (giã nhỏ trước khi sắc)',
    contraindications: 'Tỳ vị hư, tiêu chảy KHÔNG dùng. Liều cao dễ gây độc → phải chế biến giảm độc.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-55.jpg',
    examTip:
      'Khổ hạnh nhân (Đắng, Ấm, Hơi độc; Phế–Đại trường; 6–12 g giã nhỏ khi sắc): bài Ma hạnh thạch cam thang & Hạnh tô tán; giàu dầu béo nhuận tràng nên CẤM người tiêu chảy!',
  },
  {
    id: 'hd-15-hung-chanh',
    order: 15,
    slideNumber: 'Slides 57 – 58',
    group: 'phong-han',
    subGroup: 'on-phe-chi-khai',
    name: 'Húng chanh',
    hanzi: '到手香 (Tần dày lá)',
    scientificName: 'Folium Plectranthi amboinici (Coleus aromaticus Lour., họ Bạc hà – Lamiaceae)',
    partUsed: 'Lá tươi cây Húng chanh.',
    natureTaste: 'Vị cay; Tính nóng',
    meridians: 'Tâm, Phế',
    effects: ['Chữa ho, hen', 'Kháng khuẩn, giải cảm cúm', 'Giảm co thắt cơ trơn ruột'],
    indications: [
      'Ho, hen, viêm họng, viêm phế quản, viêm amygdal, cảm cúm.',
      'Trẻ em: Lá tươi thái nhỏ, hấp với đường phèn hoặc mật ong.',
    ],
    dosage: '10 – 16 g/ngày (khoảng 5–7 lá tươi sắc uống hay nhai nuốt nước dần)',
    specialNote:
      'Dược lý (Slide 58): Tinh dầu ức chế nhiều vi khuẩn (lao, trực khuẩn mủ xanh, tụ cầu, nấm...), dịch chiết ức chế phế cầu; giảm tiết histamin & acetylcholin.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-57.jpg',
    examTip:
      'Húng chanh (Lá tươi; Cay, Nóng; Tâm–Phế; 10–16 g = 5–7 lá): hấp đường phèn/mật ong cho trẻ em; tinh dầu ức chế phế cầu, tụ cầu, trực khuẩn lao!',
  },
  {
    id: 'hd-16-tu-uyen',
    order: 16,
    slideNumber: 'Slide 59',
    group: 'phong-han',
    subGroup: 'on-phe-chi-khai',
    name: 'Tử uyển',
    hanzi: '紫菀',
    scientificName: 'Radix et Rhizoma Asteris tatarici (Aster tataricus L.f., họ Cúc – Asteraceae)',
    partUsed: 'Thân rễ và rễ cây Tử uyển.',
    natureTaste: 'Vị đắng, ngọt; Tính ấm',
    meridians: 'Phế',
    effects: ['Dưỡng phế giáng khí nghịch', 'Trừ ho, bình suyễn, long đờm'],
    indications: [
      'Ho, hen và long đờm do ngoại cảm phong hàn (phối Kinh giới, Cát cánh, Cam thảo, Tô tử).',
      'Dưỡng phế: Phế hư do phần âm bị tổn thương gây ho mạn (phối Tri mẫu, Bối mẫu, vị dưỡng âm bổ phế, trừ ho, cầm máu).',
    ],
    dosage: '6 – 12 g/ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-59.jpg',
    examTip:
      'Tử uyển (Đắng Ngọt, Ấm; quy Phế; 6–12 g): vừa ôn phế long đờm do phong hàn vừa DƯỠNG PHẾ trị ho mạn do âm hư!',
  },
  {
    id: 'hd-17-khoan-dong-hoa',
    order: 17,
    slideNumber: 'Slide 60',
    group: 'phong-han',
    subGroup: 'on-phe-chi-khai',
    name: 'Khoản đông hoa',
    hanzi: '款冬花',
    scientificName: 'Flos Tussilaginis Farfarae (Tussilago farfara L., họ Cúc – Asteraceae)',
    partUsed: 'Nụ hoa phơi hay sấy khô của cây Khoản đông.',
    natureTaste: 'Vị cay, ngọt; Tính ấm',
    meridians: 'Phế',
    effects: ['Nhuận phế, hạ khí', 'Giảm ho, trừ đờm'],
    indications: [
      'Ho do ngoại tà (phối Kinh giới, Tô tử, Cát cánh); ho do phế hư (phối Bối mẫu, Sa sâm, Hoài sơn).',
      'Ho do lạnh, ứ dịch, nhiệt thịnh, đờm loãng (phối Ma hoàng, Xạ can, Tế tân, Bán hạ).',
      'Do phế nhiệt (phối Tang bạch bì, Tri mẫu, Khổ hạnh nhân).',
    ],
    dosage: '6 – 12 g/ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-60.jpg',
    examTip:
      'Khoản đông hoa (Nụ hoa; Cay Ngọt, Ấm; quy Phế; 6–12 g): nhuận phế hạ khí, phối ngũ linh hoạt cho cả ho ngoại tà, phế hư, đờm loãng lẫn phế nhiệt!',
  },
];

// ============================================================================
// NHÓM 4: THUỐC THANH PHẾ CHỈ KHÁI (2 VỊ • SLIDES 61 – 63)
// ============================================================================
export const BAI15_THANH_PHE_HERBS: Bai15HerbItem[] = [
  {
    id: 'hd-18-tang-bach-bi',
    order: 18,
    slideNumber: 'Slide 62',
    group: 'phong-nhiet',
    subGroup: 'thanh-phe-chi-khai',
    name: 'Tang bạch bì',
    hanzi: '桑白皮',
    scientificName: 'Cortex Mori Radicis (Morus alba L., họ Dâu tằm – Moraceae)',
    partUsed: 'Vỏ rễ bỏ lớp bần của cây Dâu tằm.',
    natureTaste: 'Vị ngọt; Tính lạnh',
    meridians: 'Phế',
    effects: ['Thanh phế nhiệt', 'Chữa ho hen', 'Lợi niệu tiêu phù'],
    indications: [
      'Ho, hen, đờm nhiều do VPQ, viêm họng, viêm phổi (kết hợp Địa cốt bì, Cam thảo).',
      'Đàm thấp trệ do tỳ hư gây phù thũng, bí tiểu, hen do khí nghịch: dùng với Đại phúc bì, Trần bì, Bạch linh bì, Sinh khương bì (bài Ngũ bì ẩm).',
    ],
    dosage: '6 – 12 g/ngày (dùng sống hay sao với mật)',
    contraindications: 'Người ho do PHẾ HÀN.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-62.jpg',
    examTip:
      'Tang bạch bì (Vỏ rễ Dâu bỏ lớp bần; Ngọt, Lạnh; quy Phế; 6–12 g): thanh phế nhiệt chỉ khái + LỢI NIỆU TIÊU PHÙ (bài Ngũ bì ẩm); CẤM người ho do phế hàn!',
  },
  {
    id: 'hd-19-ty-ba-diep',
    order: 19,
    slideNumber: 'Slide 63',
    group: 'phong-nhiet',
    subGroup: 'thanh-phe-chi-khai',
    name: 'Tỳ bà diệp',
    hanzi: '枇杷叶',
    aliases: 'Lá nhót tây',
    scientificName: 'Folium Eriobotryae (Eriobotrya japonica (Thunb.) Lindl., họ Hoa hồng – Rosaceae)',
    partUsed: 'Lá cây Nhót tây.',
    natureTaste: 'Vị đắng; Tính bình',
    meridians: 'Phế, Vị',
    effects: ['Thanh phế nhiệt, vị nhiệt', 'Hạ khí giáng nghịch, chỉ nôn', 'Chỉ khát'],
    indications: [
      'Chữa ho: Phế nhiệt, khó thở, tức ngực, đờm khó khạc, ho cảm phong hàn, ho đờm nhiệt, khí suyễn.',
      'Thanh vị, chỉ nôn: Nôn do sốt, nấc (vị nhiệt) — dùng với Lô căn, Trúc nhự.',
      'Chỉ khát do nhiệt gây mất tân dịch.',
    ],
    dosage: '6 – 12 g/ngày hay 2 – 3 lá',
    contraindications: 'Người thể hàn, ho hàn.',
    preparation: 'BẮT BUỘC rửa sạch lông mịn bám ở lá, bỏ vào TÚI VẢI để sắc cùng với thuốc (tránh lông kích ứng hầu họng gây ho).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-15/slide-63.jpg',
    examTip:
      'Tỳ bà diệp (Đắng, Bình; Phế–Vị; 6–12 g hay 2–3 lá): phải RỬA SẠCH LÔNG MỊN & BỌC TÚI VẢI SẮC; vừa thanh phế chỉ khái vừa THANH VỊ CHỈ NÔN (phối Lô căn, Trúc nhự)!',
  },
];

export const BAI15_ALL_HERBS: Bai15HerbItem[] = [
  ...BAI15_THANH_HOA_HERBS,
  ...BAI15_ON_HOA_HERBS,
  ...BAI15_ON_PHE_HERBS,
  ...BAI15_THANH_PHE_HERBS,
];

// ============================================================================
// 10 THẺ FLASHCARD BÀI 15 (THUỐC HOÁ ĐÀM – CHỈ KHÁI BÌNH SUYỄN)
// ============================================================================
export const BAI15_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Đại cương Hóa đàm & Chỉ khái • Cấm kỵ chung (Slides 22, 48–49)',
    question:
      'Nêu 2 cấm kỵ quan trọng ở Slide 22 (Nhóm hóa đàm) và 2 cấm kỵ ở Slide 49 (Nhóm chỉ khái bình suyễn)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-15/slide-22.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-15/slide-49.jpg',
    imageCaption: 'Slides 22 & 49: Phân loại Hóa đàm & Cấm kỵ Chỉ khái',
    answer:
      '• Slide 22 (Thuốc Hóa Đàm):\n  - Thanh hóa nhiệt đàm (mát/lạnh): KHÔNG dùng cho người DƯƠNG HƯ.\n  - Ôn hóa hàn đàm (ấm/nóng): KHÔNG dùng Bán hạ, Nam tinh, Tạo giác cho người ÂM HƯ.\n• Slide 49 (Thuốc Chỉ Khái Bình Suyễn):\n  1. Người TIÊU CHẢY không dùng vị HẠNH NHÂN.\n  2. Bệnh SỞI lúc bắt đầu mọc hay đang mọc ban: KHÔNG ĐƯỢC dùng thuốc chữa ho (ảnh hưởng mọc ban & dễ biến chứng).',
  },
  {
    id: 2,
    category: 'Thanh hóa nhiệt đàm • Bối mẫu & Qua lâu (Slides 24–27)',
    question:
      'So sánh cách dùng & công năng của Bối mẫu (4–12 g) và Qua lâu nhân (12–16 g)? Cả hai cùng phản vị nào?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-15/slide-24.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-15/slide-26.jpg',
    imageCaption: 'Slides 24 & 26: Bối mẫu & Qua lâu nhân',
    answer:
      '• BỐI MẪU (Bulbus Fritillariae; Đắng, Lạnh; Tâm–Can–Phế): Nên tán bột uống với nước thuốc sắc. Thanh táo nhuận phế, hóa đàm, TÁN KẾT (lao hạch, áp xe vú — phối Liên kiều). Kiêng Phụ tử, Ô đầu.\n• QUA LÂU NHÂN (Semen Trichosantis; Ngọt, Lạnh; Phế–Vị–Đại trường): Thanh nhiệt trừ đàm, khoan lồng ngực & NHUẬN TRÀNG THÔNG TIỆN. Kỵ tỳ vị hư hàn, tiêu chảy mạn, đờm trắng loãng.',
  },
  {
    id: 3,
    category: 'Thanh hóa nhiệt đàm • Thiên trúc hoàng vs Trúc lịch vs Trúc nhự (Slides 29–32)',
    question:
      'Phân biệt 3 vị thuốc nguồn gốc từ cây Tre (Họ Lúa): Thiên trúc hoàng, Trúc lịch và Trúc nhự?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-15/slide-29.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-15/slide-31.jpg',
    imageCaption: 'Slides 29 & 31: Bộ ba vị thuốc từ Tre',
    answer:
      '1. THIÊN TRÚC HOÀNG (3–6 g; Ngọt, Lạnh; Tâm): Bột dịch tiết ngưng kết trong ống tre → tính HOÀ HOÃN, ưu tiên dùng cho TRẺ EM SỐT CAO CO GIẬT.\n2. TRÚC LỊCH (40–80 g; Ngọt, RẤT LẠNH; Tâm–Vị–Đại trường): Nước tre non → cực lạnh, trị đàm trệ tê dại co quắp, sốt cao hôn mê vật vã, khát mất tân dịch.\n3. TRÚC NHỰ (6–12 g; Ngọt, Hơi lạnh; Phế–Vị–Can): Sợi/tinh tre non → thanh phế hóa đàm, THANH VỊ CHỈ NÔN (nấc do vị nhiệt), cầm máu & AN THAI do sốt.',
  },
  {
    id: 4,
    category: 'Thanh hóa nhiệt đàm • Tiền hồ & Cát cánh (Slides 28, 33–34)',
    question:
      'Nêu điểm khác biệt về tính vị và công năng đặc hiệu giữa Tiền hồ (6–12 g) và Cát cánh (6–12 g)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-15/slide-28.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-15/slide-33.jpg',
    imageCaption: 'Slides 28 & 33: Tiền hồ & Cát cánh',
    answer:
      '• TIỀN HỒ (Đắng Cay, Hơi lạnh; Phế): Trừ đàm, hạ khí, PHÁT TÁN PHONG NHIỆT (Tuệ Tĩnh lấy Chỉ thiên làm Tiền hồ Nam). Kỵ ho khan âm hư.\n• CÁT CÁNH (Đắng Cay, Hơi ấm; Phế): Ôn phế tán hàn chỉ khái, THÔNG PHẾ KHÍ LỢI HẦU HỌNG (khản tiếng, viêm họng, amidan — phối Cam thảo) & TIÊU VIÊM LÀM BỚT MỦ (áp xe phổi). Kỵ âm hư ho ra máu.',
  },
  {
    id: 5,
    category: 'Ôn hóa hàn đàm • Bạch giới tử (Slides 35–37)',
    question:
      'Chứng "Âm trở" ở Slide 35 là gì và vị thuốc Ôn hóa hàn đàm nào đặc trị chứng này?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-15/slide-36.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-15/slide-37.jpg',
    imageCaption: 'Slides 36–37: Bạch giới tử (Hạt cải trắng)',
    answer:
      '• CHỨNG ÂM TRỞ: Hàn đàm ứ lại ở thịt/kinh lạc gây đau các bắp thịt ê ẩm, đau lưng chân tay cổ gáy KHÔNG NHẤT ĐỊNH ở chỗ nào.\n• Vị đặc trị: BẠCH GIỚI TỬ (Hạt cải trắng – Semen Sinapis Albae; Đắng, Ấm; Phế; 4–12 g).\n• Lưu ý: Bôi ngoài (hòa giấm trị áp xe lạnh) dễ KÍCH ỨNG DA; uống quá liều gây đau bụng, viêm dạ dày ruột.',
  },
  {
    id: 6,
    category: 'Ôn hóa hàn đàm • Bán hạ & 3 dạng chế biến (Slides 38–39)',
    question:
      'Kể tên 3 dạng chế biến của Bán hạ (Khương – Pháp – Khúc) trên Slide 39 và công dụng riêng của từng dạng?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-15/slide-38.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-15/slide-39.jpg',
    imageCaption: 'Slides 38–39: Bán hạ (Rhizoma Pinelliae)',
    answer:
      '• BÁN HẠ (Cay, Hơi nóng, CÓ ĐỘC gây ngứa; Tỳ–Vị; 6–12 g; VN dùng Chóc chuột/Chóc ri).\n• 3 dạng chế Slide 39:\n  1. KHƯƠNG BÁN HẠ → Tác dụng CHỈ NÔN;\n  2. PHÁP BÁN HẠ → Tác dụng TRỪ ĐỜM;\n  3. KHÚC BÁN HẠ → Tác dụng KIỆN TỲ, TIÊU THỰC.\n• Kiêng kỵ: Người chứng táo nhiệt, âm hư, phụ nữ có thai.',
  },
  {
    id: 7,
    category: 'Ôn hóa hàn đàm • Tạo giác & Thiên nam tinh (Slides 40–43)',
    question:
      'Phân biệt các bộ phận dùng của cây Bồ kết (Slides 40–41) và chống chỉ định thần kinh đặc biệt của Thiên nam tinh (Slide 43)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-15/slide-40.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-15/slide-42.jpg',
    imageCaption: 'Slides 40 & 42: Tạo giác & Thiên nam tinh',
    answer:
      '• TẠO GIÁC (Quả bồ kết bỏ hạt; 3–6 g): Trừ đàm thông khiếu khai bế (trúng phong cấm khẩu), sao tồn tính thông tiện. Khác với Tạo giác tử (hạt: bí đại tiện, ngứa lở) & Tạo giác thích (gai: mụn nhọt, thông sữa).\n• THIÊN NAM TINH (Đắng Cay, Ấm, CÓ ĐỘC; Phế–Can–Tỳ; 3–9 g đã chế): Trị liệt VII, đờm tắc, uốn ván — nhưng KHÔNG DÙNG cho sốt cao co giật hay liệt nửa người do NHŨN NÃO!',
  },
  {
    id: 8,
    category: 'Ôn phế chỉ khái • Bách bộ & Bạch quả (Slides 51–54)',
    question:
      'Nêu liều dùng, cách bào chế và tác dụng dược lý nổi bật của Bách bộ (Slide 52) so với Bạch quả (Slide 53)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-15/slide-52.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-15/slide-53.jpg',
    imageCaption: 'Slides 52–53: Bách bộ & Bạch quả',
    answer:
      '• BÁCH BỘ (Radix Stemonae; Ngọt, Bình; Phế–Tỳ; 3–6 g sao với mật luyện): Nhuận phế chỉ khái (ho lao, ho gà), trị giun kim (đặt hậu môn), diệt chấy rận. Alcaloid ức chế trung khu hô hấp; dịch chiết kháng khuẩn mạnh đặc biệt VI KHUẨN LAO. Kỵ loét dạ dày, tiêu chảy.\n• BẠCH QUẢ (Semen Ginkgo; Đắng Ngọt Chát, Bình, hơi độc; Phế–Tỳ; 6–12 g): Liễm phế chữa ho hen & trị ra khí hư nhiều.',
  },
  {
    id: 9,
    category: 'Ôn phế chỉ khái • Khổ hạnh nhân – Húng chanh – Tử uyển – Khoản đông hoa',
    question:
      '2 bài thuốc kinh điển chứa Khổ hạnh nhân (Slide 56) là gì? Cách dùng Húng chanh cho trẻ em (Slide 57)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-15/slide-55.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-15/slide-57.jpg',
    imageCaption: 'Slides 55 & 57: Khổ hạnh nhân & Húng chanh',
    answer:
      '• KHỔ HẠNH NHÂN (Đắng, Ấm, hơi độc; Phế–Đại trường; 6–12 g giã nhỏ khi sắc):\n  - MA HẠNH THẠCH CAM THANG (Ma hoàng, Hạnh nhân, Thạch cao, Cam thảo) → nhiệt ở phế ho hen cấp;\n  - HẠNH TÔ TÁN (Hạnh nhân, Tô diệp, Cát cánh, Chỉ xác, Trần bì, Đại táo) → VPQ, hen PQ.\n  - Kỵ tiêu chảy!\n• HÚNG CHANH (Cay, Nóng; Tâm–Phế; 10–16 g = 5–7 lá tươi): Trẻ em thái nhỏ HẤP ĐƯỜNG PHÈN hoặc MẬT ONG.',
  },
  {
    id: 10,
    category: 'Thanh phế chỉ khái • Tang bạch bì & Tỳ bà diệp (Slides 62–63)',
    question:
      'So sánh Tang bạch bì (bài Ngũ bì ẩm) và Tỳ bà diệp (lưu ý bào chế bắt buộc khi sắc Slide 48 & 63)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-15/slide-62.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-15/slide-63.jpg',
    imageCaption: 'Slides 62–63: Tang bạch bì & Tỳ bà diệp',
    answer:
      '• TANG BẠCH BÌ (Vỏ rễ Dâu bỏ lớp bần; Ngọt, Lạnh; quy Phế; 6–12 g sống/sao mật): Thanh phế nhiệt chỉ khái + LỢI NIỆU TIÊU PHÙ (bài NGŨ BÌ ẨM: Tang bạch bì, Đại phúc bì, Trần bì, Bạch linh bì, Sinh khương bì). Kỵ ho phế hàn.\n• TỲ BÀ DIỆP (Lá nhót tây; Đắng, Bình; Phế–Vị; 6–12 g hay 2–3 lá): Thanh phế chỉ khái + THANH VỊ CHỈ NÔN (Lô căn, Trúc nhự). Bắt buộc RỬA SẠCH LÔNG MỊN & BỌC TÚI VẢI SẮC!',
  },
];
