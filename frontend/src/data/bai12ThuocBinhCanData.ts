import { FlashcardItem, HerbLectureItem } from './bai2ThuocGiaiBieuData';

export interface Bai12HerbItem extends HerbLectureItem {
  subGroup: 'han-luong' | 'tinh-binh' | 'on-nhiet';
  aliases?: string;
  preparation?: string;
}

// ============================================================================
// NHÓM 1: TÍNH HÀN LƯƠNG – DÙNG CHO CHỨNG NHIỆT (3 VỊ • SLIDES 6, 7, 10)
// ============================================================================
export const BAI12_HAN_LUONG_HERBS: Bai12HerbItem[] = [
  {
    id: 'bc-1-cau-dang',
    order: 1,
    slideNumber: 'Slide 6',
    group: 'phong-nhiet',
    subGroup: 'han-luong',
    name: 'Câu đằng',
    hanzi: '钩藤',
    scientificName: 'Ramulus cum Uncis Uncariae',
    partUsed: 'Đoạn thân mang móc câu (câu móc) của cây Câu đằng.',
    natureTaste: 'Vị ngọt; Tính bình / hơi hàn',
    meridians: 'Can, Tâm bào lạc',
    effects: ['Thanh nhiệt', 'Bình can tức phong', 'Trấn kinh'],
    indications: [
      'Can dương vượng: Hoa mắt, chóng mặt, ù tai, tăng huyết áp.',
      'Can phong nội động: Sốt cao co giật, kinh phong trẻ em.',
      'Nhiệt độc: Thấu chẩn, giúp ban sởi mọc đều.',
    ],
    dosage: '12 – 16 g/ngày',
    contraindications: 'Bệnh thể hư hàn.',
    preparation:
      'Hậu hạ (Quan trọng): Alcaloid hạ áp nhạy cảm với nhiệt độ. Phải cho vào sau, chỉ đun sôi nhẹ 10–15 phút cuối cùng (Slide 17: 5–10 phút cuối) để bảo tồn hoạt chất.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-12/slide-06.jpg',
    examTip:
      'Câu đằng (Can, Tâm bào lạc; 12–16 g/ngày) bắt buộc phải HẬU HẠ (cho vào sau, đun sôi nhẹ 10–15 phút cuối) vì alcaloid hạ áp nhạy cảm với nhiệt độ!',
  },
  {
    id: 'bc-2-thuyen-thoai',
    order: 2,
    slideNumber: 'Slide 7',
    group: 'phong-nhiet',
    subGroup: 'han-luong',
    name: 'Thuyền thoái',
    hanzi: '蝉蜕',
    aliases: 'Xác ve sầu',
    scientificName: 'Periostracum Cicadae',
    partUsed: 'Xác lột của con ve sầu.',
    natureTaste: 'Vị ngọt; Tính lạnh (Hàn)',
    meridians: 'Can, Thận',
    effects: ['Sơ phong thanh nhiệt', 'Trấn kinh', 'Mọc ban chẩn'],
    indications: [
      'Biểu / Phế: Ho khan, mất tiếng (phong nhiệt uất phế).',
      'Nội phong: Trẻ khóc đêm (dạ đề), sốt cao co giật, uốn ván.',
      'Mắt & Da: Mắt đỏ mộng thịt; mẩn ngứa, sởi chưa mọc thấu.',
    ],
    dosage: '3 – 6 g/ngày',
    contraindications:
      'Tuyệt đối kiêng kỵ: Phụ nữ có thai (do tính trục ứ làm động thai), chứng hư hàn, ban sởi đã mọc hết.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-12/slide-07.jpg',
    examTip:
      'Thuyền thoái (Xác ve sầu; Ngọt, Lạnh; Can, Thận; 3–6 g/ngày) trị khóc đêm trẻ em (dạ đề), mất tiếng, sởi chưa mọc thấu — CẤM phụ nữ có thai & khi ban sởi đã mọc hết!',
  },
  {
    id: 'bc-3-dia-long',
    order: 3,
    slideNumber: 'Slide 10',
    group: 'phong-nhiet',
    subGroup: 'han-luong',
    name: 'Địa long',
    hanzi: '地龙',
    aliases: 'Giun đất',
    scientificName: 'Pheretima',
    partUsed: 'Toàn thân con giun đất đã chế biến làm sạch và phơi sấy khô.',
    natureTaste: 'Vị mặn; Tính hàn',
    meridians: 'Can, Phế, Tỳ, Bàng quang',
    effects: [
      'Tức phong trấn kinh (nhiệt thịnh sinh phong)',
      'Thông kinh hoạt lạc (Đặc hiệu: hóa ứ, thông bế tắc)',
      'Bình suyễn (thanh phế nhiệt, hạ cơn hen)',
      'Thanh nhiệt lợi niệu (nhiệt kết bàng quang)',
    ],
    indications: [
      'Động kinh, sốt cao co giật do nhiệt thịnh sinh phong.',
      'Di chứng trúng phong, tê bại, phong thấp (thông kinh hoạt lạc đặc hiệu).',
      'Hen phế quản thể nhiệt (khò khè, đờm vàng).',
      'Tiểu buốt, tiểu dắt, phù thũng do nhiệt kết bàng quang.',
    ],
    dosage: '6 – 12 g/ngày',
    contraindications:
      'Kỵ người tỳ vị hư hàn. Thận trọng cho phụ nữ có thai / chu kỳ kinh (do tính trục ứ).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-12/slide-10.jpg',
    examTip:
      'Địa long (Giun đất; Mặn, Hàn; Can – Phế – Tỳ – Bàng quang; 6–12 g) có 4 tác dụng vàng: Tức phong trấn kinh + Thông kinh hoạt lạc (đặc hiệu) + Bình suyễn + Thanh nhiệt lợi niệu!',
  },
];

// ============================================================================
// NHÓM 2: TÍNH BÌNH – DÙNG CHO CẢ HÀN & NHIỆT (4 VỊ • SLIDES 8, 9, 12, 13)
// ============================================================================
export const BAI12_TINH_BINH_HERBS: Bai12HerbItem[] = [
  {
    id: 'bc-4-thien-ma',
    order: 4,
    slideNumber: 'Slide 8',
    group: 'phong-han',
    subGroup: 'tinh-binh',
    name: 'Thiên ma',
    hanzi: '天麻',
    aliases: 'Vị thuốc chủ lực trị Huyễn vựng',
    scientificName: 'Rhizoma Gastrodiae',
    partUsed: 'Thân rễ (củ) của cây Thiên ma.',
    natureTaste: 'Vị cay; Tính bình (Hàn/Nhiệt đều dùng)',
    meridians: 'Can',
    effects: [
      'Bình can tức phong (chủ lực trị huyễn vựng)',
      'Thông lạc giảm đau, trừ phong đàm',
      'Trấn kinh chỉ co giật',
    ],
    indications: [
      'Phong đàm thượng nhiễu → Chóng mặt, hoa mắt, rối loạn tiền đình (Huyễn vựng).',
      'Di chứng tai biến → Liệt nửa người, méo miệng.',
      'Can phong nội động → Động kinh, uốn ván.',
    ],
    dosage: '3 – 6 g/ngày',
    contraindications: 'Thận trọng ở người âm hư hỏa vượng, tân dịch khô kiệt.',
    specialNote:
      'Phối ngũ kinh điển: Thiên ma Câu đằng ẩm (Tăng huyết áp) / Bán hạ Bạch truật Thiên ma thang (Đau đầu phong đàm).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-12/slide-08.jpg',
    examTip:
      'Thiên ma (Cay, Bình; quy Can; 3–6 g/ngày) là VỊ THUỐC CHỦ LỰC TRỊ HUYỄN VỰNG (chóng mặt, tiền đình); nhớ cặp bài Thiên ma Câu đằng ẩm & Bán hạ Bạch truật Thiên ma thang!',
  },
  {
    id: 'bc-5-cuong-tam',
    order: 5,
    slideNumber: 'Slide 9',
    group: 'phong-han',
    subGroup: 'tinh-binh',
    name: 'Cương tàm',
    hanzi: '僵蚕',
    aliases: 'Tằm vôi',
    scientificName: 'Bombyx Batryticatus',
    partUsed: 'Con tằm chết cứng màu trắng do nhiễm Botrytis bassiana (mình trắng là tốt, cong queo là già).',
    natureTaste: 'Vị cay, mặn; Tính bình (Hàn/Nhiệt đều dùng)',
    meridians: 'Can, Tâm, Phế, Tỳ',
    effects: [
      'Tức phong chỉ kinh',
      'Khu phong chỉ thống, tán kết hóa đàm',
      'Sơ tán phong nhiệt, giải độc',
    ],
    indications: [
      'Đàm hỏa uất kết → Viêm họng, mất tiếng, loa lịch (lao hạch).',
      'Trúng phong đàm tắc → Liệt dây VII (méo miệng), kinh giản.',
      'Phong nhiệt ngoại cảm → Đau mắt đỏ, mày đay.',
    ],
    dosage: '6 – 12 g/ngày',
    contraindications: 'Tránh dùng cho người huyết hư sinh phong thuần túy.',
    preparation:
      'Bào chế bắt buộc: Phải SAO CÁM GẠO cho phồng vàng để giảm mùi tanh và tính ngứa.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-12/slide-09.jpg',
    examTip:
      'Cương tàm (Cay, Mặn; Bình; Can–Tâm–Phế–Tỳ; 6–12 g) bắt buộc SAO CÁM GẠO phồng vàng để giảm mùi tanh và tính ngứa; đặc trị liệt dây VII, lao hạch (loa lịch), mày đay!',
  },
  {
    id: 'bc-6-tang-ky-sinh',
    order: 6,
    slideNumber: 'Slide 12',
    group: 'phong-han',
    subGroup: 'tinh-binh',
    name: 'Tang ký sinh',
    hanzi: '桑寄生',
    aliases: 'Tầm gửi dâu • Vị duy nhất có tính An Thai',
    scientificName: 'Herba Taxilli',
    partUsed: 'Cành mang lá của cây Tầm gửi ký sinh trên cây Dâu.',
    natureTaste: 'Vị đắng, ngọt; Tính bình',
    meridians: 'Can, Thận',
    effects: [
      'Khử phong thấp',
      'Bổ can thận, cường cân cốt',
      'An thai (Vị thuốc duy nhất trong nhóm có tính An Thai)',
    ],
    indications: [
      'Phong thấp & Can Thận hư: Đau mỏi thắt lưng đầu gối kéo dài kèm gân xương suy yếu; tăng huyết áp ở người già.',
      'Sản / Phụ khoa: Động thai, dọa sảy thai, đau lưng khi mang thai, rong huyết, phụ nữ sau sinh thiếu sữa.',
    ],
    dosage: '8 – 12 g/ngày',
    contraindications:
      'Tuyệt đối lưu ý: Tránh thu hái nhầm tầm gửi trên cây có độc (Trúc đào, Lim). Thận trọng khi phong nhiệt tà đang thịnh.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-12/slide-12.jpg',
    examTip:
      'Tang ký sinh (Đắng, Ngọt, Bình; Can–Thận; 8–12 g) là VỊ DUY NHẤT TRONG NHÓM CÓ TÍNH AN THAI! Nhớ cảnh báo: tránh thu hái nhầm tầm gửi mọc trên cây độc (Trúc đào, Lim).',
  },
  {
    id: 'bc-7-toan-yet',
    order: 7,
    slideNumber: 'Slide 13',
    group: 'phong-han',
    subGroup: 'tinh-binh',
    name: 'Toàn yết',
    hanzi: '全蝎',
    aliases: 'Bọ cạp (CÓ ĐỘC)',
    scientificName: 'Scorpio',
    partUsed: 'Toàn thân con bọ cạp (Yết vĩ – đuôi bọ cạp có lực tức phong & công độc mạnh nhất).',
    natureTaste: 'Vị mặn, cay; Tính bình (CÓ ĐỘC)',
    meridians: 'Can',
    effects: [
      'Tức phong trấn kinh (trội hơn về tức phong, trừ ngoan phong)',
      'Công độc tán kết',
      'Thông lạc chỉ thống',
    ],
    indications: [
      'Trúng phong đàm nhiệt → Liệt nửa người, méo miệng.',
      'Đau nhức ngoan cố → Đau dây V, đau thần kinh tọa, thiên đầu thống.',
      'Nhọt độc → Đinh nhọt lở loét ác tính, loa lịch.',
    ],
    dosage: '3 – 4 con/ngày (hoặc 3 – 8 chiếc đuôi)',
    contraindications:
      'Chứa neurotoxin. Tuyệt đối kiêng kỵ phụ nữ có thai & người suy gan thận.',
    preparation:
      'DIÊM TOÀN YẾT: Phải ngâm rửa sạch muối trước khi sao.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-12/slide-13.jpg',
    examTip:
      'Toàn yết (Mặn, Cay, Bình; quy Can; CÓ ĐỘC neurotoxin): YẾT VĨ (đuôi) mạnh nhất; liều tối đa 3–4 con (hoặc 3–8 đuôi)/ngày; Diêm toàn yết phải ngâm rửa sạch muối trước khi sao; CẤM thai phụ & suy gan thận!',
  },
];

// ============================================================================
// NHÓM 3: TÍNH ÔN NHIỆT – DÙNG CHO CHỨNG HÀN (2 VỊ • SLIDES 11, 14)
// ============================================================================
export const BAI12_ON_NHIET_HERBS: Bai12HerbItem[] = [
  {
    id: 'bc-8-bach-tat-le',
    order: 8,
    slideNumber: 'Slide 11',
    group: 'phong-han',
    subGroup: 'on-nhiet',
    name: 'Bạch tật lê',
    hanzi: '白蒺藜',
    scientificName: 'Fructus Tribuli',
    partUsed: 'Quả già phơi hoặc sấy khô của cây Bạch tật lê (dạng sao đen tính ấm).',
    natureTaste: 'Vị đắng; Tính bình (Sao đen → Tính ấm)',
    meridians: 'Phế, Can',
    effects: [
      'Bình can giải uất',
      'Khu phong minh mục',
      'Hành khí tán kết, chỉ ngứa',
    ],
    indications: [
      'Can khí uất kết → Ngực sườn đầy trướng, tắc tia sữa.',
      'Can dương thượng kháng → Căng đỉnh đầu, chóng mặt.',
      'Phong nhiệt can kinh → Mắt đỏ sưng đau chảy nước mắt, màng mộng.',
      'Phong nhiệt sang chẩn → Mày đay ngứa dữ dội.',
    ],
    dosage: '8 – 12 g/ngày',
    contraindications:
      'Thận trọng / kiêng kỵ ở phụ nữ có thai (Slide 18 xếp vào nhóm cấm thai phụ). Người huyết hư khí nhược không nên dùng đơn độc.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-12/slide-11.jpg',
    examTip:
      'Bạch tật lê (Đắng; Bình, Sao đen → Ấm; Phế, Can; 8–12 g): vừa bình can giải uất (tắc tia sữa) vừa khu phong sáng mắt & trị mày đay ngứa; lưu ý thận trọng thai phụ & thể huyết hư!',
  },
  {
    id: 'bc-9-ngo-cong',
    order: 9,
    slideNumber: 'Slide 14',
    group: 'phong-han',
    subGroup: 'on-nhiet',
    name: 'Ngô công',
    hanzi: '蜈蚣',
    aliases: 'Con Rết (ĐỘC TÍNH CAO)',
    scientificName: 'Scolopendra',
    partUsed: 'Toàn thân con Rết đã loại bỏ đầu, chân, đuôi.',
    natureTaste: 'Vị cay; Tính ấm (ĐỘC TÍNH CAO)',
    meridians: 'Can',
    effects: [
      'Tức phong trấn kinh',
      'Công độc tán kết',
      'Thông lạc chỉ thống (lực tẩu tán, thông lạc mạnh hơn Toàn yết)',
    ],
    indications: [
      'Phong thấp ngoan tê → Viêm khớp dạng thấp mạn tính, bế tắc kinh lạc.',
      'Can phong nội động → Uốn ván, kinh giản co giật.',
      'Độc thư sang ung → Rắn độc cắn, mụn nhọt độc sưng tấy.',
    ],
    dosage: '2 – 6 g/ngày (tối đa 6 g/ngày)',
    contraindications:
      'Quá liều gây nôn, hạ huyết áp, tan máu. CẤM dùng cho phụ nữ có thai. Hạn chế dùng đơn độc ở người âm hư, huyết hư sinh phong.',
    preparation:
      'Bỏ đầu, chân, đuôi; tẩm gừng sao gạo nếp / sao rượu để giảm độc tính.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-12/slide-14.jpg',
    examTip:
      'Ngô công (Cay, Ấm; Can; ĐỘC TÍNH CAO, liều tối đa 6 g/ngày): phải BỎ ĐẦU, CHÂN, ĐUÔI, tẩm gừng sao gạo nếp/rượu; quá liều gây NÔN, HẠ HUYẾT ÁP, TAN MÁU; CẤM phụ nữ có thai!',
  },
];

export const BAI12_ALL_HERBS: Bai12HerbItem[] = [
  ...BAI12_HAN_LUONG_HERBS,
  ...BAI12_TINH_BINH_HERBS,
  ...BAI12_ON_NHIET_HERBS,
];

// ============================================================================
// SO SÁNH NGÔ CÔNG vs TOÀN YẾT (SLIDE 15)
// ============================================================================
export const BAI12_PAIR_COMPARISON = {
  title: 'Phân Tích Cặp Vị Thuốc Lâm Sàng: Ngô Công vs. Toàn Yết',
  slideNumber: 'Slide 15',
  formulaName: 'Bài thuốc kinh điển: CHỈ KINH TÁN',
  left: {
    name: 'Ngô Công (Con Rết – Tính Ấm)',
    strength: 'Lực TẨU TÁN, THÔNG LẠC MẠNH HƠN.',
    whenToUse: 'Bệnh mạn tính, phong thấp ngoan tê, huyết ứ, bế tắc kinh lạc sâu.',
  },
  right: {
    name: 'Toàn Yết (Bọ Cạp – Tính Bình)',
    strength: 'Lực TỨC PHONG, TRẤN KINH, TRỪ NGOAN PHONG TRỘI HƠN.',
    whenToUse: 'Cấp tính, co giật cấp, trúng phong đàm nhiệt, méo miệng.',
  },
  intersection:
    'Cùng có độc tính. Khi phối hợp trong bài CHỈ KINH TÁN → tăng cường tối đa hiệu quả chống co giật, thông lạc giảm đau.',
};

// ============================================================================
// NGUYÊN TẮC BÀO CHẾ & 3 PROTOCOLS AN TOÀN LÂM SÀNG (SLIDES 17 – 18)
// ============================================================================
export const BAI12_SAFETY_PROTOCOLS = [
  {
    id: 'protocol-1',
    title: 'Protocol 1: Tuyệt Đối Kiêng Kỵ',
    target: 'Phụ nữ có thai (hoặc đang dọa sảy thai)',
    detail:
      'Nhóm thuốc cấm: Ngô công, Toàn yết (chứa độc, phá huyết), Thuyền thoái (trục ứ trệ), Bạch tật lê.',
    tone: 'rose' as const,
  },
  {
    id: 'protocol-2',
    title: 'Protocol 2: Thận Trọng Ở Thể Hư',
    target: 'Chứng Âm hư, Huyết hư sinh phong',
    detail:
      'Hạn chế dùng đơn độc các vị tính Ôn/Nhiệt (Ngô công, Bạch tật lê sao) vì dễ gây táo, làm cạn kiệt thêm tân dịch. Phải phối hợp thuốc Bổ Âm/Huyết.',
    tone: 'amber' as const,
  },
  {
    id: 'protocol-3',
    title: 'Protocol 3: Quản Lý Độc Tính – Ngô Công & Toàn Yết',
    target: 'Kiểm soát liều tối đa & quy trình loại độc',
    detail:
      'Liều tối đa: Ngô công max 6 g/ngày; Toàn yết max 4 con/ngày (hoặc 8 chiếc đuôi). Bắt buộc loại bỏ tạp chất có độc (bỏ đầu đuôi chân rết, ngâm xả sạch muối bọ cạp) trước khi sao tẩm.',
    tone: 'red' as const,
  },
];

// ============================================================================
// 10 THẺ FLASHCARD BÀI 12 (THUỐC BÌNH CAN TỨC PHONG)
// ============================================================================
export const BAI12_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Đại cương • 3 Cơ chế sinh Nội phong (Slide 2)',
    question:
      'Bản chất của Bình Can Tức Phong là gì? Kể tên 3 cơ chế sinh Nội phong ở Slide 2 và lưu ý chẩn đoán phân biệt với Ngoại phong?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-12/slide-02.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-12/slide-02.jpg',
    imageCaption: 'Slide 2: Bản chất của Bình Can Tức Phong',
    answer:
      '• Bản chất chính: TRẤN KINH & TIỀM DƯƠNG.\n• 3 cơ chế:\n  1. Nhiệt cực sinh phong → Sốt cao, co giật cấp.\n  2. Thận âm hư (không dưỡng được Can âm) → Can dương vượng (nhức đầu, chóng mặt, tiền mãn kinh).\n  3. Huyết hư (không dưỡng được cân mạc) → Tay chân run rẩy, co giật mạn tính.\n• Chẩn đoán phân biệt: Ngoại phong (Phong hàn, Phong nhiệt) → TUYỆT ĐỐI KHÔNG dùng nhóm này đơn độc, phải dùng thuốc Giải biểu.',
  },
  {
    id: 2,
    category: 'Bào chế & Sắc nấu • Câu đằng (Slides 6 & 17)',
    question:
      'Khi kê đơn có vị Câu đằng (12–16 g/ngày), người bệnh phải sắc theo kỹ thuật gì và vì sao?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-12/slide-06.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-12/slide-06.jpg',
    imageCaption: 'Slide 6: Câu đằng (Ramulus cum Uncis Uncariae)',
    answer:
      '• Kỹ thuật: HẬU HẠ (cho vào sau cùng).\n• Lý do: Alcaloid hạ áp trong Câu đằng rất nhạy cảm với nhiệt độ.\n• Thực hành: Chỉ đun sôi nhẹ 10–15 phút cuối cùng (Slide 17: 5–10 phút cuối) để bảo tồn hoạt chất hạ áp & bình can tức phong.',
  },
  {
    id: 3,
    category: 'Vị thuốc Hàn lương • Thuyền thoái (Slide 7)',
    question:
      'Thuyền thoái (Periostracum Cicadae) là bộ phận gì, liều bao nhiêu và 3 trường hợp tuyệt đối kiêng kỵ là gì?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-12/slide-07.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-12/slide-07.jpg',
    imageCaption: 'Slide 7: Thuyền thoái – Xác ve sầu',
    answer:
      '• Bộ phận dùng: XÁC VE SẦU (Ngọt, Lạnh; quy Can, Thận; liều 3–6 g/ngày).\n• Công năng: Sơ phong thanh nhiệt, trấn kinh, mọc ban chẩn (trẻ khóc đêm dạ đề, mất tiếng, mộng thịt mắt, sởi chưa mọc thấu).\n• Tuyệt đối kiêng kỵ 3 đối tượng: (1) Phụ nữ có thai (trục ứ gây động thai); (2) Chứng hư hàn; (3) Ban sởi đã mọc hết.',
  },
  {
    id: 4,
    category: 'Vị thuốc Tính bình • Thiên ma (Slide 8)',
    question:
      'Vị thuốc nào được tôn vinh là "Vị thuốc chủ lực: Huyễn vựng"? Tính vị, quy kinh, liều dùng và 2 bài thuốc kinh điển?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-12/slide-08.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-12/slide-08.jpg',
    imageCaption: 'Slide 8: Thiên ma (Rhizoma Gastrodiae)',
    answer:
      '• THIÊN MA (Rhizoma Gastrodiae) – Tính vị: Cay, Bình; Quy kinh: Can; Liều: 3–6 g/ngày.\n• Chủ trị: Huyễn vựng (chóng mặt, hoa mắt, tiền đình), di chứng tai biến (liệt nửa người, méo miệng), động kinh, uốn ván.\n• 2 bài thuốc kinh điển: Thiên ma Câu đằng ẩm (tăng huyết áp) và Bán hạ Bạch truật Thiên ma thang (đau đầu phong đàm).',
  },
  {
    id: 5,
    category: 'Bào chế đặc thù • Cương tàm (Slide 9)',
    question:
      'Cương tàm (Bombyx Batryticatus) hình thành do tác nhân nào, chọn phẩm chất ra sao và phải sao với phụ liệu gì?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-12/slide-09.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-12/slide-09.jpg',
    imageCaption: 'Slide 9: Cương tàm (Cay, Mặn, Bình)',
    answer:
      '• Hình thành: Tằm chết do Botrytis bassiana; chọn con MÌNH TRẮNG là tốt, cong queo là già.\n• Tính vị – Quy kinh: Cay, Mặn; Bình • Can, Tâm, Phế, Tỳ • Liều: 6–12 g/ngày.\n• Bào chế: Phải SAO CÁM GẠO cho phồng vàng để giảm mùi tanh và tính ngứa.\n• Kiêng kỵ: Tránh dùng cho người huyết hư sinh phong thuần túy.',
  },
  {
    id: 6,
    category: 'Vị thuốc đa năng • Địa long (Slide 10)',
    question:
      'Nêu 4 nhóm tác dụng chính của Địa long (Giun đất) và nhóm bệnh nào vị này giữ vai trò "Đặc hiệu"?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-12/slide-10.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-12/slide-10.jpg',
    imageCaption: 'Slide 10: Địa long (Pheretima – Giun đất)',
    answer:
      '• Địa long (Mặn, Hàn; Can, Phế, Tỳ, Bàng quang; 6–12 g/ngày):\n  1. Tức phong trấn kinh (động kinh, sốt cao co giật);\n  2. THÔNG KINH HOẠT LẠC (ĐẶC HIỆU: hóa ứ, thông bế tắc trong di chứng trúng phong, tê bại, phong thấp);\n  3. Bình suyễn (hen phế quản khò khè đờm vàng);\n  4. Thanh nhiệt lợi niệu (tiểu buốt dắt, phù thũng).\n• Lưu ý: Kỵ tỳ vị hư hàn; thận trọng thai phụ / chu kỳ kinh.',
  },
  {
    id: 7,
    category: 'Sản phụ khoa & An toàn • Tang ký sinh vs Bạch tật lê (Slides 11–12)',
    question:
      'Trong nhóm Bình Can Tức Phong, vị nào DUY NHẤT có tính "An thai"? Cần lưu ý đặc biệt gì khi thu hái vị này?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-12/slide-12.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-12/slide-12.jpg',
    imageCaption: 'Slide 12: Tang ký sinh (Herba Taxilli)',
    answer:
      '• TANG KÝ SINH (Herba Taxilli – Tầm gửi dâu; Đắng, Ngọt, Bình; Can, Thận; 8–12 g/ngày) là vị thuốc DUY NHẤT có tính AN THAI.\n• Ứng dụng: Đau mỏi lưng gối do Can Thận hư, tăng huyết áp người già, động thai/dọa sảy thai, thiếu sữa sau sinh.\n• Cảnh báo sống còn: Tránh thu hái nhầm tầm gửi ký sinh trên cây có độc như TRÚC ĐÀO, LIM!',
  },
  {
    id: 8,
    category: 'Vị thuốc có độc • Toàn yết (Slide 13)',
    question:
      'Bộ phận nào của Toàn yết (Bọ cạp) có lực mạnh nhất? Liều tối đa mỗi ngày và cách xử lý Diêm toàn yết?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-12/slide-13.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-12/slide-13.jpg',
    imageCaption: 'Slide 13: Toàn yết (Scorpio)',
    answer:
      '• YẾT VĨ (đuôi bọ cạp) có lực tức phong & công độc mạnh nhất.\n• Tính vị: Mặn, Cay; Bình; quy Can; CÓ ĐỘC (chứa neurotoxin).\n• Liều: 3–4 con/ngày (hoặc 3–8 chiếc đuôi/ngày).\n• Bào chế Diêm toàn yết: Phải NGÂM RỬA SẠCH MUỐI trước khi sao.\n• Tuyệt đối kiêng kỵ: Phụ nữ có thai & suy gan thận.',
  },
  {
    id: 9,
    category: 'So sánh cặp vị • Ngô công vs Toàn yết (Slides 14–15)',
    question:
      'Phân biệt thế mạnh lâm sàng giữa Ngô công và Toàn yết, tên bài thuốc phối hợp cả hai vị và dấu hiệu quá liều Ngô công?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-12/slide-15.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-12/slide-15.jpg',
    imageCaption: 'Slide 15: Ngô công vs Toàn yết – Bài Chỉ Kinh Tán',
    answer:
      '• NGÔ CÔNG (Cay, Ấm; Can; max 6 g): Lực TẨU TÁN, THÔNG LẠC MẠNH HƠN → chọn cho bệnh mạn tính, phong thấp ngoan tê, huyết ứ, bế tắc kinh lạc sâu. Quá liều gây NÔN, HẠ HUYẾT ÁP, TAN MÁU.\n• TOÀN YẾT (Mặn Cay, Bình; Can; max 4 con/8 đuôi): Lực TỨC PHONG, TRẤN KINH, TRỪ NGOAN PHONG TRỘI HƠN → chọn cho cấp tính, co giật cấp, trúng phong đàm nhiệt.\n• Giao điểm: Bài CHỈ KINH TÁN tăng tối đa hiệu quả chống co giật & giảm đau.',
  },
  {
    id: 10,
    category: 'Nguyên tắc sắc & Phối ngũ Trị bản (Slides 16–18)',
    question:
      'Tại sao nói "Can phong nội động chỉ là NGỌN"? Phân biệt quy tắc Tiên sắc vs Hậu hạ ở Slide 17?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-12/slide-17.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-12/slide-17.jpg',
    imageCaption: 'Slide 17: Nguyên tắc bào chế & kiêng kỵ lâm sàng',
    answer:
      '• Trị tiêu tắc phải trị bản (Slide 16): Phối hợp theo gốc bệnh:\n  - Âm hư / Can dương kháng → Bổ âm tiềm dương (Thục địa, Bạch thược, Kỷ tử, Miết giáp);\n  - Nhiệt cực → Thanh nhiệt tả hỏa (Thạch cao, Trúc lịch, Chi tử);\n  - Đàm nhiệt tắc nghẽn → Hóa đàm khai khiếu (Trúc nhự, Bán hạ chế);\n  - Động kinh / Mất ngủ → An thần trọng trấn (Mẫu lệ, Long cốt).\n• Quy tắc sắc (Slide 17):\n  - TIÊN SẮC (sắc trước 15–20p): Khoáng vật, vỏ giáp xác nặng (Mẫu lệ, Thạch quyết minh đập vụn).\n  - HẬU HẠ (cho sau, đun 5–10p cuối): Vị nhạy nhiệt (Câu đằng).',
  },
];
