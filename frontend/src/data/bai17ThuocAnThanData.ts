import { FlashcardItem, HerbLectureItem } from './bai2ThuocGiaiBieuData';

export interface Bai17HerbItem extends HerbLectureItem {
  subGroup: 'trong-tran' | 'duong-tam';
  aliases?: string;
  preparation?: string;
}

export const BAI17_NGU_TANG_THAN = [
  { organ: '1. Tâm chủ thần minh', detail: 'Chủ thần minh (lý trí): sự nhanh nhẹn, sáng suốt. Ngủ hay giật mình tỉnh giấc.' },
  { organ: '2. Can tàng hồn', detail: 'Can bệnh: Khó dỗ giấc ngủ.' },
  { organ: '3. Tỳ tàng ý', detail: 'Khi Tỳ bệnh: Ngủ mơ linh tinh. Thông tin bị xả ra trong giấc ngủ.' },
  { organ: '4. Phế tàng phách', detail: 'Phách (phần con): bản năng, bản tính. Ít ảnh hưởng.' },
  { organ: '5. Thận tàng chí', detail: 'Thận bệnh: Ngủ mơ ác mộng. Ngủ dậy mệt.' },
];

export const BAI17_COMBINATION_NOTES = [
  'Trị chứng Tâm hỏa vượng → dùng với thuốc thanh tâm giáng hỏa',
  'Trị chứng đàm nhiệt nhiễu tâm → dùng với thuốc hóa đàm, thanh nhiệt',
  'Trị chứng can dương thượng cang → dùng với bình can tiềm dương',
  'Trị các chứng huyết ứ khí trệ → dùng hoạt huyết, khử ứ',
  'Chứng hư tổn gây thần trí không yên → dùng thuốc bổ',
];

export const BAI17_CROSSOVER_TABLE = [
  { herb: 'Thạch quyết minh', binhCan: '+++', anThan: '+/-', note: 'Bình Can, thanh Can, minh mục' },
  { herb: 'Trân châu mẫu', binhCan: '+++', anThan: '++', note: 'Bình Can + an thần' },
  { herb: 'Mẫu lệ', binhCan: '+++', anThan: '+++', note: 'Tiềm dương + trọng trấn an thần' },
  { herb: 'Đại giả thạch', binhCan: '++', anThan: '+', note: 'Thiên về trọng trấn giáng nghịch' },
  { herb: 'Từ thạch', binhCan: '++', anThan: '+++', note: 'Tiềm dương + trọng trấn an thần + ích Thận' },
];

// ============================================================================
// NHÓM 1: TRỌNG TRẤN AN THẦN (4 VỊ CHI TIẾT • SLIDES 10 – 18)
// ============================================================================
export const BAI17_TRONG_TRAN_HERBS: Bai17HerbItem[] = [
  {
    id: 'at-1-chu-sa',
    order: 1,
    slideNumber: 'Slides 10 – 11, 18',
    group: 'phong-nhiet',
    subGroup: 'trong-tran',
    name: 'Chu sa',
    hanzi: '朱砂',
    aliases: 'Đan sa',
    scientificName: 'Cinnabaris (Sunfua thủy ngân thiên nhiên HgS)',
    partUsed: 'Dạng bột sống chưa chế qua lửa, thành phần là sunfua thủy ngân thiên nhiên HgS.',
    natureTaste: 'Tính lạnh, vị ngọt, CÓ ĐỘC',
    meridians: 'Tâm',
    effects: ['Trấn tâm an thần (mạnh nhất; liều lớn có tác dụng tư âm dưỡng huyết)', 'Thanh nhiệt giải độc'],
    indications: [
      'Trấn tâm an thần: Tinh thần bất an, tâm thần bất thường, tim đập loạn, hồi hộp, mất ngủ, động kinh (dùng được cả hư chứng và thực chứng — Slide 18).',
      'Giải độc: Tâm hỏa, miệng lưỡi lở, phồng rộp, dùng ngoài trị mụn nhọt.',
    ],
    dosage: '0,4 – 2 g/ngày (tán bột / hoàn)',
    contraindications: 'Không nên dùng quá liều để tránh ngộ độc. KHÔNG dùng lửa đun trực tiếp / KHÔNG sắc uống.',
    preparation: 'KHÔNG dùng lửa đun trực tiếp để tránh chiết xuất ra thủy ngân gây ngộ độc (Slide 9 & 11).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-01-chu-sa.jpg',
    examTip:
      'Chu sa (HgS; Lạnh, Ngọt, CÓ ĐỘC; quy Tâm; 0,4–2 g/ngày): Trọng trấn an thần MẠNH NHẤT; TUYỆT ĐỐI KHÔNG SẮC / KHÔNG ĐUN LỬA TRỰC TIẾP tránh giải phóng thủy ngân độc!',
  },
  {
    id: 'at-2-tu-thach',
    order: 2,
    slideNumber: 'Slides 12 – 13, 18',
    group: 'phong-nhiet',
    subGroup: 'trong-tran',
    name: 'Từ thạch',
    hanzi: '磁石',
    scientificName: 'Magnetitum (Quặng chứa sắt từ, thành phần chính Fe3O4)',
    partUsed: 'Quặng có chứa sắt từ, thành phần chính Fe3O4, dạng bột mịn hoặc đập dập.',
    natureTaste: 'Tính lạnh, vị mặn',
    meridians: 'Tâm, Can, Thận',
    effects: [
      'Trấn kinh an thần',
      'Bổ thận ích tinh, bình can tiềm dương, thông nhĩ, minh mục',
      'Nạp khí định suyễn',
    ],
    indications: [
      'Can hỏa thượng xung, Can dương vượng (chóng mặt, mắt hoa, tai ù điếc tai).',
      'Thận hư gây khó thở (Thận không nạp khí).',
      'Mất ngủ, hồi hộp (trục nối hoàn hảo Tâm – Can – Thận, Slide 42–43).',
    ],
    dosage: 'Thuốc sắc 15 – 30 g/ngày; dạng bột 1 – 3 g/ngày',
    preparation: 'Đập dập và SẮC UỐNG TRƯỚC (Tiên sắc).',
    contraindications: 'Sau khi uống khó tiêu, không nên dùng nhiều. Thận trọng khi Tỳ vị hư hàn.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-02-tu-thach.jpg',
    examTip:
      'Từ thạch (Fe3O4; Lạnh, Mặn; Tâm–Can–Thận; sắc 15–30g, bột 1–3g): đập dập sắc trước; nổi bật với BÌNH CAN TIỀM DƯƠNG + THÔNG NHĨ MINH MỤC (ù tai, mắt mờ) + NẠP KHÍ ĐỊNH SUYỄN!',
  },
  {
    id: 'at-3-long-cot',
    order: 3,
    slideNumber: 'Slides 14 – 15, 18',
    group: 'phong-han',
    subGroup: 'trong-tran',
    name: 'Long cốt',
    hanzi: '龙骨',
    scientificName: 'Os Draconis (Khối xương động vật hóa đá)',
    partUsed: 'Khối xương của loài động vật chôn dưới đất lâu năm hóa đá (như đá vôi), sắc trắng, chắc, cứng.',
    natureTaste: 'Vị ngọt, chát; Tính bình',
    meridians: 'Can, Đởm, Tâm, Thận',
    effects: ['Trấn kinh an thần', 'Bình Can tiềm dương', 'Thu liễm cố sáp'],
    indications: [
      'Tâm thận lưỡng hư: Thần không yên, đi tiểu nhiều lần.',
      'Can thận âm hư, can dương vượng: Hoa mắt, chóng mặt, dễ cáu gắt, dễ nổi nóng.',
      'Chứng thoát (do thận hư / khí hư): Di tinh, hoạt tinh, tiểu không tự chủ, đổ mồ hôi trộm, băng lậu, tiêu chảy mạn.',
    ],
    dosage: '12 – 20 g/ngày (dạng sắc; có thể rắc ngoài da)',
    contraindications: 'Thấp nhiệt tích trệ không nên dùng. Long cốt KỴ CÁ.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-03-long-cot.jpg',
    examTip:
      'Long cốt (Ngọt Chát, Bình; Can–Đởm–Tâm–Thận; 12–20 g): vừa Trấn kinh, Bình can tiềm dương, vừa THU LIỄM CỐ SÁP (di tinh, đạo hãn, sáp niệu); nhớ chi tiết LONG CỐT KỴ CÁ!',
  },
  {
    id: 'at-4-tran-chau-mau',
    order: 4,
    slideNumber: 'Slides 16 – 17',
    group: 'phong-nhiet',
    subGroup: 'trong-tran',
    name: 'Trân châu mẫu',
    hanzi: '珍珠母',
    scientificName: 'Concha Margaritifera Usta (Hạt ngọc / vỏ trai họ Trân châu)',
    partUsed: 'Hạt ngọc / lớp xà cừ vỏ con trai thuộc họ Trân châu.',
    natureTaste: 'Tính lạnh, vị mặn, ngọt',
    meridians: 'Can, Tâm',
    effects: ['Trấn kinh an thần', 'Minh mục, trừ màn che mắt', 'Thu liễm sinh cơ'],
    indications: [
      'Tâm thần không yên, buồn phiền, nóng sốt, khát, họng đau.',
      'Can dương vượng: Đau đầu, hoa mắt, chóng mặt, ù tai, kích thích và mất ngủ.',
      'Kinh Can có Phong nhiệt: Mắt đau, sưng đỏ, sợ ánh sáng.',
      'Dùng ngoài làm lành vết thương, mụn nhọt vỡ không liền miệng.',
    ],
    dosage: '20 – 40 g/ngày nấu (sắc); 0,3 – 1 g/ngày làm hoàn',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-04-tran-chau-mau.jpg',
    examTip:
      'Trân châu mẫu (Lạnh, Mặn Ngọt; Can–Tâm; nấu 20–40g, hoàn 0,3–1g): là một trong 3 cầu nối vàng Bình Can Tiềm Dương + An Thần, kiêm MINH MỤC (mắt đau đỏ) & SINH CƠ!',
  },
];

// ============================================================================
// NHÓM 2: DƯỠNG TÂM AN THẦN (11 VỊ CHI TIẾT • SLIDES 20 – 33)
// ============================================================================
export const BAI17_DUONG_TAM_HERBS: Bai17HerbItem[] = [
  {
    id: 'at-5-toan-tao-nhan',
    order: 5,
    slideNumber: 'Slides 20, 32, 45',
    group: 'phong-han',
    subGroup: 'duong-tam',
    name: 'Toan táo nhân',
    hanzi: '酸枣仁',
    scientificName: 'Semen Ziziphi spinosae (Nhân hạt táo chua)',
    partUsed: 'Nhân hạt táo phơi hay sấy khô của cây táo.',
    natureTaste: 'Tính bình, vị ngọt, chua',
    meridians: 'Tâm, Can, Đởm',
    effects: ['Dưỡng tâm, ích can', 'An thần', 'Liễm hãn, dưỡng âm sinh tân'],
    indications: [
      'Âm huyết hư, tâm quý (hồi hộp đánh trống ngực), thất miên (mất ngủ).',
      'Đạo hãn (đổ mồ hôi trộm ban đêm), tự hãn.',
    ],
    dosage: '10 – 20 g/ngày (SAO ĐEN)',
    preparation: 'Sao đen, sắc uống (Slide 20 & 32). Lưu ý Slide 32: có thể gây táo.',
    specialNote:
      'Slide 45 & 47: Key vị của nhóm Dưỡng tâm an thần — dù tác động Tâm & Can, hoàn toàn thuộc nhóm Dưỡng, không phải Trầm giáng.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-05-toan-tao-nhan.jpg',
    examTip:
      'Toan táo nhân (Bình, Ngọt Chua; Tâm–Can–Đởm; 10–20 g SAO ĐEN): vị thuốc chủ lực cho mất ngủ HƯ CHỨNG kèm tâm quý & ĐẠO HÃN / TỰ HÃN!',
  },
  {
    id: 'at-6-ba-tu-nhan',
    order: 6,
    slideNumber: 'Slides 21, 32',
    group: 'phong-han',
    subGroup: 'duong-tam',
    name: 'Bá tử nhân',
    hanzi: '柏子仁',
    scientificName: 'Semen Platycladi (Hạt cây Trắc bá)',
    partUsed: 'Hạt của cây trắc bá.',
    natureTaste: 'Tính bình, vị ngọt',
    meridians: 'Tâm, Thận, Đại trường',
    effects: ['Dưỡng tâm an thần', 'Nhuận trường, thông tiện'],
    indications: [
      'Mất ngủ hồi hộp do tâm âm hư, tâm thận bất giao, tâm quý thất miên.',
      'Kèm TÁO BÓN do thiếu tân dịch ở người suy nhược.',
    ],
    dosage: '10 – 20 g/ngày (sao vàng)',
    contraindications: 'Thận trọng dùng khi người đại tiện lỏng, nhiều đàm.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-06-ba-tu-nhan.jpg',
    examTip:
      'Bá tử nhân (Bình, Ngọt; Tâm–Thận–Đại trường; 10–20 g sao vàng): Dưỡng tâm an thần + NHUẬN TRÀNG THÔNG TIỆN (mất ngủ kèm táo bón); kỵ đại tiện lỏng, nhiều đàm!',
  },
  {
    id: 'at-7-da-giao-dang',
    order: 7,
    slideNumber: 'Slides 22, 32',
    group: 'phong-han',
    subGroup: 'duong-tam',
    name: 'Dạ giao đằng',
    hanzi: '夜交藤',
    aliases: 'Thủ ô đằng',
    scientificName: 'Caulis Polygoni multiflori',
    partUsed: 'Thân leo phơi hay sấy khô của cây Dạ giao đằng (Hà thủ ô đỏ).',
    natureTaste: 'Tính bình, vị ngọt',
    meridians: 'Tâm, Can',
    effects: ['Dưỡng tâm an thần', 'Khử phong thông lạc, trừ phong chẩn'],
    indications: [
      'Hư phiền mất ngủ, tâm thần bất ninh (do huyết hư).',
      'Huyết hư phong thấp tý thống (đau nhức xương khớp), phong chẩn ngứa.',
    ],
    dosage: '15 – 30 g/ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-07-da-giao-dang.jpg',
    examTip:
      'Dạ giao đằng / Thủ ô đằng (Bình, Ngọt; Tâm–Can; 15–30 g): vừa dưỡng tâm an thần (mất ngủ huyết hư) vừa KHỬ PHONG THÔNG LẠC (phong thấp tý thống, phong chẩn)!',
  },
  {
    id: 'at-8-linh-chi',
    order: 8,
    slideNumber: 'Slides 23, 32',
    group: 'phong-han',
    subGroup: 'duong-tam',
    name: 'Linh chi',
    hanzi: '灵芝',
    scientificName: 'Ganoderma lucidum',
    partUsed: 'Mũ và cuống nấm linh chi.',
    natureTaste: 'Tính bình, vị ngọt',
    meridians: 'Tâm, Phế, Thận (Slide 35: Tâm, Can, Phế, Thận)',
    effects: ['An thần bổ khí (dưỡng khí huyết)', 'Trừ đàm chỉ khái'],
    indications: [
      'Tâm thần bất ninh, thất miên, kinh quý ở người suy nhược.',
      'Khó thở đàm nhiều, hư lao, ho suyễn lâu ngày.',
    ],
    dosage: '3 – 15 g/ngày (tán bột hoặc sắc uống)',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-08-linh-chi.jpg',
    examTip:
      'Linh chi (Bình, Ngọt; Tâm–Phế–Thận; 3–15 g): An thần BỔ KHÍ + TRỪ ĐÀM CHỈ KHÁI (hư lao, ho suyễn lâu ngày ở người suy nhược)!',
  },
  {
    id: 'at-9-hop-hoan-bi',
    order: 9,
    slideNumber: 'Slides 24, 32',
    group: 'phong-han',
    subGroup: 'duong-tam',
    name: 'Hợp hoan bì',
    hanzi: '合欢皮',
    scientificName: 'Cortex Albiziae',
    partUsed: 'Vỏ cành cây hợp hoan.',
    natureTaste: 'Tính bình, vị ngọt',
    meridians: 'Tâm, Can (Slide 35: Tâm, Can, Phế)',
    effects: ['An thần giải uất', 'Hoạt huyết tiêu thũng'],
    indications: [
      'Chứng mất ngủ, tinh thần uất ức, căng thẳng, cáu gắt giận dữ (Can khí uất).',
      'Đau nhức sang chấn, ung thũng.',
    ],
    dosage: '10 – 15 g/ngày',
    contraindications: 'Thận trọng với phụ nữ có thai.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-09-hop-hoan-bi.jpg',
    examTip:
      'Hợp hoan bì (Bình, Ngọt; Tâm–Can; 10–15 g): chuyên AN THẦN GIẢI UẤT (mất ngủ do căng thẳng, uất ức, cáu gắt) + hoạt huyết tiêu thũng; thận trọng thai phụ!',
  },
  {
    id: 'at-10-vien-chi',
    order: 10,
    slideNumber: 'Slides 25 – 26, 32',
    group: 'phong-han',
    subGroup: 'duong-tam',
    name: 'Viễn chí',
    hanzi: '远志',
    scientificName: 'Radix Polygalae',
    partUsed: 'Vỏ rễ phơi khô của cây Viễn chí.',
    natureTaste: 'Tính hơi ấm',
    meridians: 'Tâm, Can, Đởm (Slide 36: Tâm, Phế, Thận)',
    effects: ['Ninh tâm an thần', 'Khử đàm khai khiếu', 'Giao thông tâm thận, ích trí', 'Tiêu tán ung thũng'],
    indications: [
      'Mất ngủ, ngủ hay mơ, hay quên (Tâm Thận bất giao).',
      'Ho đàm nhiều, đàm trở tâm khiếu gây co giật.',
      'Ung thũng sang độc.',
    ],
    dosage: '5 – 15 g/ngày',
    preparation: 'Khi dùng thì BỎ LÕI và CHÍCH MẬT (Slide 26 & 32).',
    contraindications: 'Thận trọng dùng khi vị hỏa, loét dạ dày – tá tràng.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-10-vien-chi.jpg',
    examTip:
      'Viễn chí (Hơi ấm; 5–15 g): BỎ LÕI & CHÍCH MẬT; nổi bật với GIAO THÔNG TÂM THẬN + ÍCH TRÍ + KHỬ ĐÀM KHAI KHIẾU; thận trọng vị hỏa, loét dạ dày!',
  },
  {
    id: 'at-11-long-nhan',
    order: 11,
    slideNumber: 'Slides 27, 32',
    group: 'phong-han',
    subGroup: 'duong-tam',
    name: 'Long nhãn',
    hanzi: '龙眼肉',
    scientificName: 'Arillus Longan',
    partUsed: 'Thịt quả nhãn phơi khô.',
    natureTaste: 'Tính hơi ấm, vị ngọt',
    meridians: 'Tâm, Tỳ',
    effects: ['Bổ ích tâm tỳ', 'Dưỡng huyết an thần'],
    indications: ['Tâm tỳ hư tổn, khí huyết bất túc gây mất ngủ, suy nhược, kém ăn.'],
    dosage: '5 – 15 g/ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-11-long-nhan.jpg',
    examTip:
      'Long nhãn (Hơi ấm, Ngọt; Tâm–Tỳ; 5–15 g): vừa BỔ ÍCH TÂM TỲ vừa DƯỠNG HUYẾT AN THẦN cho người mất ngủ kém ăn, suy nhược!',
  },
  {
    id: 'at-12-vong-nem',
    order: 12,
    slideNumber: 'Slides 28, 33',
    group: 'phong-han',
    subGroup: 'duong-tam',
    name: 'Vông nem',
    hanzi: '刺桐叶',
    aliases: 'Lá vông',
    scientificName: 'Folium Erythrinae',
    partUsed: 'Lá tươi hoặc khô của cây Vông nem.',
    natureTaste: 'Vị đắng; Tính bình',
    meridians: 'Tâm (Slide 36: Can, Thận)',
    effects: ['An thần thông huyết', 'Tiêu độc sát khuẩn'],
    indications: [
      'Thất miên (mất ngủ, khó vào giấc do Can hỏa, kèm ngứa).',
      'Mụn nhọt, lên da non, thông tiểu.',
    ],
    dosage: '8 – 16 g/ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-12-vong-nem.jpg',
    examTip:
      'Vông nem (Đắng, Bình; 8–16 g): vị thuốc Nam quen thuộc vừa an thần thông huyết vừa TIÊU ĐỘC SÁT KHUẨN (mụn nhọt, lên da non, thông tiểu)!',
  },
  {
    id: 'at-13-lac-tien',
    order: 13,
    slideNumber: 'Slides 29, 33',
    group: 'phong-nhiet',
    subGroup: 'duong-tam',
    name: 'Lạc tiên',
    hanzi: '西番莲',
    scientificName: 'Herba Passiflorae',
    partUsed: 'Dây, lá, hoa phơi khô của cây Lạc tiên.',
    natureTaste: 'Vị ngọt; Tính mát',
    meridians: 'Tâm, Can',
    effects: ['An thần thanh nhiệt', 'Tiêu viêm'],
    indications: ['Thất miên (mất ngủ do Tâm Can nhiệt thịnh), khát nước, bứt rứt, đau mắt đỏ.'],
    dosage: '8 – 16 g/ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-13-lac-tien.jpg',
    examTip:
      'Lạc tiên (Ngọt, Mát; Tâm–Can; 8–16 g): An thần THANH NHIỆT tiêu viêm (mất ngủ, khát nước, bứt rứt, đau mắt đỏ)!',
  },
  {
    id: 'at-14-binh-voi',
    order: 14,
    slideNumber: 'Slides 30, 33',
    group: 'phong-nhiet',
    subGroup: 'duong-tam',
    name: 'Củ bình vôi',
    hanzi: '千金藤 (Bình vôi)',
    scientificName: 'Tuber Stephaniae',
    partUsed: 'Củ của cây Bình vôi.',
    natureTaste: 'Vị đắng (khổ), ngọt (cam); Tính lương',
    meridians: 'Tâm, Can, Vị (Slide 36)',
    effects: ['An thần', 'Tuyên phế'],
    indications: [
      'Mất ngủ nặng, sốt nóng, nhức đầu mạn tính.',
      'Đau dạ dày, đau nhức xương khớp.',
      'Ho nhiều đờm, hen suyễn khó thở.',
    ],
    dosage: '6 – 12 g/ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-14-binh-voi.jpg',
    examTip:
      'Củ bình vôi (Đắng Ngọt, Tính lương; Tâm–Can–Vị; 6–12 g): vừa AN THẦN (mất ngủ, nhức đầu, đau dạ dày) vừa TUYÊN PHẾ (ho nhiều đờm, hen suyễn)!',
  },
  {
    id: 'at-15-lien-tam',
    order: 15,
    slideNumber: 'Slides 31, 33',
    group: 'phong-nhiet',
    subGroup: 'duong-tam',
    name: 'Liên tâm',
    hanzi: '莲子心',
    aliases: 'Tâm sen',
    scientificName: 'Embryo Nelumbinis',
    partUsed: 'Mầm trong hạt sen.',
    natureTaste: 'Vị ngọt (vị đắng thanh tâm); Tính mát',
    meridians: 'Tâm, Can (Slide 36: Tâm)',
    effects: ['An thần thanh nhiệt (Thanh tâm giải nhiệt)', 'Tiêu viêm'],
    indications: ['Thất miên (mất ngủ kèm bứt rứt phiền táo do Tâm hỏa vượng), khát nước, đau mắt đỏ.'],
    dosage: '8 – 16 g/ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-17/herb-15-lien-tam.jpg',
    examTip:
      'Liên tâm (Mầm hạt sen; Tính mát; Tâm–Can; 8–16 g): Thanh tâm giải nhiệt, chuyên trị mất ngủ bứt rứt phiền táo do TÂM HỎA VƯỢNG!',
  },
];

export const BAI17_ALL_HERBS: Bai17HerbItem[] = [
  ...BAI17_TRONG_TRAN_HERBS,
  ...BAI17_DUONG_TAM_HERBS,
];

// ============================================================================
// CASE STUDY LÂM SÀNG (SLIDE 48)
// ============================================================================
export const BAI17_CASE_STUDY = {
  title: 'Bệnh Án Lâm Sàng: Mất Ngủ Kéo Dài Kèm Đạo Hãn (Slide 48)',
  patient:
    'Bệnh nhân nữ, 48 tuổi, nhân viên kế toán. Mất ngủ kéo dài gần 3 tháng nay; công việc nhiều, ăn uống kém, trằn trọc khó vào giấc, ngủ không sâu hay giật mình tỉnh giấc, hồi hộp đánh trống ngực (tâm quý). Đêm ngủ hay đổ mồ hôi trộm (đạo hãn) ướt cả áo, sáng dậy mệt mỏi uể oải. Sắc mặt nhợt nhạt, người gầy, chất lưỡi đỏ, rêu lưỡi ít, mạch tế sác. Không táo bón, không ho suyễn, không cáu gắt.',
  questions: [
    {
      q: 'Câu 1: Tình trạng mất ngủ của bệnh nhân thuộc "Thực chứng" hay "Hư chứng"? Nên ưu tiên nhóm thuốc an thần nào?',
      a: 'Thuộc HƯ CHỨNG (Âm huyết hư: Tâm Can huyết hư, mạch tế sác, lưỡi đỏ ít rêu, sắc mặt nhợt, mệt mỏi). Nên ưu tiên nhóm DƯỠNG TÂM AN THẦN để nuôi dưỡng Tâm Can huyết, giúp Thần tự yên.',
    },
    {
      q: 'Câu 2: Lựa chọn MỘT vị thuốc an thần phù hợp nhất và biện luận dựa trên công dụng – chủ trị?',
      a: 'Vị phù hợp nhất: TOAN TÁO NHÂN (Bình, ngọt chua; Tâm, Can, Đởm). Công năng: Dưỡng tâm, ích can, an thần, LIỄM HÃN — đáp ứng đúng bệnh cảnh âm huyết hư, tâm quý, thất miên kèm ĐẠO HÃN (trong khi bệnh nhân không táo bón nên không cần Bá tử nhân, không cáu gắt nên không cần Hợp hoan bì, không ho suyễn nên không cần Linh chi/Bình vôi).',
    },
    {
      q: 'Câu 3: Khi dùng vị thuốc trên ở dạng thuốc sắc, cần lưu ý bào chế (sao tẩm) như thế nào?',
      a: 'Theo Slide 20 & 32: Dùng liều 10 – 20 g/ngày, cần SAO ĐEN trước khi sắc uống để phát huy tối đa tác dụng an thần, liễm hãn.',
    },
  ],
};

// ============================================================================
// 10 THẺ FLASHCARD BÀI 17 (NHÓM THUỐC AN THẦN)
// ============================================================================
export const BAI17_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Đại cương & Ngũ tạng • Thần – Hồn – Ý – Phách – Chí (Slides 3–4)',
    question:
      'Nối đúng triệu chứng giấc ngủ với 5 tạng (Tâm – Can – Tỳ – Phế – Thận) và phân biệt chỉ định Trọng trấn vs Dưỡng tâm?',
    answer:
      '• 5 tạng tàng Thần (Slide 3):\n  1. Tâm chủ thần minh → Ngủ hay giật mình tỉnh giấc;\n  2. Can tàng hồn → Khó dỗ giấc ngủ;\n  3. Tỳ tàng ý → Ngủ mơ linh tinh;\n  4. Phế tàng phách → Bản năng, ít ảnh hưởng;\n  5. Thận tàng chí → Ngủ mơ ác mộng, ngủ dậy mệt.\n• Phân loại (Slide 4): Trọng trấn an thần ⋙ THỰC CHỨNG (hưng phấn, kinh quý, phiền táo) • Dưỡng tâm an thần ⋙ HƯ CHỨNG (ức chế, tâm quý, kiện vong).',
  },
  {
    id: 2,
    category: 'Trọng trấn #1 • Chu sa (Slides 10–11, 18)',
    question:
      'Nhìn hình khoáng vật đỏ sẫm (HgS) này: Đây là vị thuốc gì? Vì sao TUYỆT ĐỐI không được sắc hoặc đun lửa trực tiếp?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-17/herb-01-chu-sa.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-17/herb-01-chu-sa.jpg',
    imageCaption: 'Khoáng vật sunfua thủy ngân thiên nhiên HgS (Slide 10)',
    answer:
      '• CHU SA / ĐAN SA (Cinnabaris – sunfua thủy ngân thiên nhiên HgS; Lạnh, Ngọt, CÓ ĐỘC; quy Tâm; liều 0,4–2 g/ngày).\n• Đặc biệt: Trọng trấn an thần mạnh nhất (dùng được cả hư & thực chứng ở liều cao tư âm dưỡng huyết), thanh nhiệt giải độc.\n• Chú ý sống còn: KHÔNG sắc uống / KHÔNG dùng lửa đun trực tiếp để tránh chiết xuất ra thủy ngân gây ngộ độc!',
  },
  {
    id: 3,
    category: 'Trọng trấn #2 • Từ thạch (Slides 12–13)',
    question:
      'Nhìn hình quặng sắt từ (Fe3O4) này: Tên vị thuốc, liều sắc vs liều bột, và công năng nào giúp trị khó thở do Thận hư?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-17/herb-02-tu-thach.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-17/herb-02-tu-thach.jpg',
    imageCaption: 'Quặng sắt từ Fe3O4 (Slide 12)',
    answer:
      '• TỪ THẠCH (Magnetitum; Lạnh, Mặn; quy Tâm, Can, Thận).\n• Liều & Sắc: Thuốc sắc 15–30 g/ngày (đập dập và sắc uống trước); dạng bột 1–3 g/ngày.\n• Công năng: Trấn kinh an thần + Bổ thận ích tinh bình can tiềm dương (thông nhĩ, minh mục trị ù tai điếc tai, mắt hoa) + NẠP KHÍ ĐỊNH SUYỄN (trị Thận hư gây khó thở).',
  },
  {
    id: 4,
    category: 'Trọng trấn #3 • Long cốt (Slides 14–15)',
    question:
      'Nhìn hình khối xương hóa đá này: Đây là vị thuốc gì? Ngoài an thần & tiềm dương, nó còn công năng gì và kiêng kỵ gì đặc biệt?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-17/herb-03-long-cot.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-17/herb-03-long-cot.jpg',
    imageCaption: 'Khối xương động vật hóa đá (Slide 14)',
    answer:
      '• LONG CỐT (Ngọt, Chát, Bình; Can, Đởm, Tâm, Thận; liều 12–20 g/ngày dạng sắc, có thể rắc ngoài da).\n• Công năng: Trấn kinh an thần + Bình Can tiềm dương + THU LIỄM CỐ SÁP (di tinh, hoạt tinh, tiểu không tự chủ, mồ hôi trộm).\n• Kiêng kỵ: Thấp nhiệt tích trệ không nên dùng; LONG CỐT KỴ CÁ!',
  },
  {
    id: 5,
    category: 'So sánh Trọng trấn ↔ Tiềm dương • Slide 41',
    question:
      'Trong bảng so sánh 5 vị (Thạch quyết minh, Trân châu mẫu, Mẫu lệ, Đại giả thạch, Từ thạch) trên Slide 41, 3 vị nào xuất sắc nhất khi vừa Bình Can Tiềm Dương vừa An Thần?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-17/slide-41.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-17/slide-42.jpg',
    imageCaption: 'Slides 41–42: Bảng so sánh & 3 cầu nối vàng',
    answer:
      '• 3 vị xuất sắc nhất ("vừa bình can tiềm dương vừa an thần"):\n  1. MẪU LỆ (Bình can +++ | An thần +++ | Nhuyễn kiên tán kết, thu liễm cố sáp);\n  2. TỪ THẠCH (Bình can ++ | An thần +++ | Ích Thận nạp khí);\n  3. TRÂN CHÂU MẪU (Bình can +++ | An thần ++ | Thanh can minh mục, sinh cơ).\n• Thạch quyết minh chủ yếu bình can minh mục (+/- an thần); Đại giả thạch thiên về trọng trấn giáng nghịch.',
  },
  {
    id: 6,
    category: 'Dưỡng tâm #1 • Toan táo nhân (Slides 20 & 45)',
    question:
      'Nhìn hình nhân hạt táo này: Vị thuốc nào chủ trị mất ngủ âm huyết hư kèm ĐẠO HÃN / TỰ HÃN, và phải sao chế thế nào?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-17/herb-05-toan-tao-nhan.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-17/herb-05-toan-tao-nhan.jpg',
    imageCaption: 'Nhân hạt táo (Slide 20)',
    answer:
      '• TOAN TÁO NHÂN (Bình, Ngọt Chua; Tâm, Can, Đởm; liều 10–20 g/ngày).\n• Công năng: Dưỡng tâm, ích can, an thần, LIỄM HÃN (đạo hãn, tự hãn).\n• Bào chế: SAO ĐEN trước khi sắc uống (có thể gây táo).\n• Lưu ý Slide 45: Hoàn toàn thuộc nhóm Dưỡng tâm an thần, không phải nhóm Trầm giáng.',
  },
  {
    id: 7,
    category: 'Dưỡng tâm #2 • Bá tử nhân & Dạ giao đằng (Slides 21–22)',
    question:
      'Phân biệt vị Dưỡng tâm nào kiêm NHUẬN TRÀNG THÔNG TIỆN (Slide 21) và vị nào kiêm KHỬ PHONG THÔNG LẠC (Slide 22)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-17/herb-06-ba-tu-nhan.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-17/herb-07-da-giao-dang.jpg',
    imageCaption: 'Slides 21–22: Bá tử nhân & Dạ giao đằng',
    answer:
      '• BÁ TỬ NHÂN (Hạt Trắc bá; Bình, Ngọt; Tâm–Thận–Đại trường; 10–20 g sao vàng): Dưỡng tâm an thần + NHUẬN TRƯỜNG THÔNG TIỆN (tâm âm hư mất ngủ kèm táo bón). Thận trọng khi đại tiện lỏng, nhiều đàm.\n• DẠ GIAO ĐẰNG / THỦ Ô ĐẰNG (Thân leo; Bình, Ngọt; Tâm–Can; 15–30 g): Dưỡng tâm an thần + KHỬ PHONG THÔNG LẠC (huyết hư phong thấp tý thống, trừ phong chẩn).',
  },
  {
    id: 8,
    category: 'Dưỡng tâm #3 • Viễn chí & Hợp hoan bì (Slides 24–26)',
    question:
      'Nhìn hình vỏ rễ này: Vị thuốc nào có tính hơi ấm, tác dụng GIAO THÔNG TÂM THẬN, ích trí, khử đàm khai khiếu và phải sơ chế ra sao?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-17/herb-10-vien-chi.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-17/herb-09-hop-hoan-bi.jpg',
    imageCaption: 'Slide 25: Vỏ rễ Viễn chí',
    answer:
      '• VIỄN CHÍ (Hơi ấm; Tâm–Can–Đởm / Tâm–Phế–Thận; 5–15 g): Ninh tâm an thần, khử đàm khai khiếu, tiêu tán ung thũng, GIAO THÔNG TÂM THẬN, ích trí.\n• Bào chế bắt buộc: BỎ LÕI và CHÍCH MẬT; thận trọng vị hỏa, loét dạ dày tá tràng.\n• Phân biệt HỢP HOAN BÌ (vỏ cành, Bình ngọt, 10–15 g): An thần GIẢI UẤT (uất ức, cáu gắt) + hoạt huyết tiêu thũng; thận trọng thai phụ.',
  },
  {
    id: 9,
    category: 'Dưỡng tâm #4 • Long nhãn, Linh chi, Vông nem, Lạc tiên, Bình vôi, Liên tâm',
    question:
      'Chọn nhanh 4 vị Dưỡng tâm theo triệu chứng đi kèm: (1) Suy nhược, hư lao ho suyễn; (2) Tâm tỳ hư kém ăn; (3) Tâm hỏa bứt rứt; (4) Ho đờm hen suyễn + đau dạ dày?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-17/herb-14-binh-voi.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-17/herb-15-lien-tam.jpg',
    imageCaption: 'Slides 30–31: Củ bình vôi & Liên tâm',
    answer:
      '1. Suy nhược, hư lao ho suyễn → LINH CHI (3–15 g; an thần bổ khí, trừ đàm chỉ khái).\n2. Tâm tỳ hư kém ăn → LONG NHÃN (5–15 g; hơi ấm ngọt; bổ ích tâm tỳ, dưỡng huyết).\n3. Tâm hỏa bứt rứt, đau mắt đỏ → LIÊN TÂM hoặc LẠC TIÊN (8–16 g; mát; thanh tâm giải nhiệt).\n4. Ho nhiều đờm, hen suyễn, đau dạ dày → CỦ BÌNH VÔI (6–12 g; đắng ngọt lương; an thần, tuyên phế).',
  },
  {
    id: 10,
    category: '5 Tầng Công Năng & Case Study Lâm Sàng (Slides 47–48)',
    question:
      'Nhắc lại chuỗi 5 Tầng Công Năng Liên Tục (Slide 47) và vị thuốc đáp án cho bệnh nhân nữ 48 tuổi mất ngủ + tâm quý + đạo hãn (Slide 48)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-17/slide-47.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-17/herb-05-toan-tao-nhan.jpg',
    imageCaption: 'Slide 47 (5 Tầng Công Năng) & Đáp án Bệnh án Slide 48 (Toan táo nhân)',
    answer:
      '• 5 Tầng (Slide 47): Dưỡng tâm an thần (Key: Toan táo nhân) → Trọng trấn an thần → Bình can tiềm dương + Trọng trấn an thần (Key hinges: Từ thạch – Mẫu lệ – Trân châu mẫu) → Bình can tiềm dương → Bình can tức phong / Tức phong chỉ kinh.\n• Bệnh án Slide 48: Hư chứng (Tâm Can âm huyết hư + đạo hãn) → nhóm Dưỡng tâm an thần → chọn TOAN TÁO NHÂN (10–20 g, SAO ĐEN sắc uống).',
  },
];
