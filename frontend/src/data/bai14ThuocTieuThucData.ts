import { FlashcardItem, HerbLectureItem } from './bai2ThuocGiaiBieuData';

export interface Bai14HerbItem extends HerbLectureItem {
  aliases?: string;
  preparation?: string;
}

export const BAI14_COMBINATION_RULES = [
  {
    id: 'rule-1',
    condition: 'Tiêu hóa kém kèm khí trệ',
    group: 'Phối hợp thuốc Hành khí',
    herbs: 'Chỉ thực, Trần bì, Hậu phác...',
  },
  {
    id: 'rule-2',
    condition: 'Tích trệ gây đầy trướng, táo bón',
    group: 'Phối hợp thuốc Tả hạ',
    herbs: 'Đại hoàng, Mang tiêu...',
  },
  {
    id: 'rule-3',
    condition: 'Tiêu hóa kém do tỳ vị hư nhược',
    group: 'Phối hợp thuốc Bổ khí kiện tỳ',
    herbs: 'Bạch truật, Hoài sơn, Đảng sâm...',
  },
];

export const BAI14_MACH_NHA_VS_DAO_NHA = {
  slideNumber: 'Slide 10',
  prepNote: 'Bào chế Đạo nha: Đạo nha sống (Sinh đạo nha), sao lên gọi là Sao đạo nha, sao cháy gọi là Tiêu đạo nha.',
  shared: 'Mạch nha và Đạo nha đều có tác dụng kiện vị, tiêu thực.',
  machNha: 'MẠCH NHA: Tác dụng tiêu thực, tiêu hóa MẠNH HƠN (nhập khẩu); kiêng thai phụ / đang cho con bú (vì làm mất sữa / thúc đẻ).',
  daoNha: 'ĐẠO NHA: Tác dụng KIỆN VỊ DƯỠNG TỲ ƯU VIỆT HƠN cho người tỳ vị hư yếu (Thuốc Nam sẵn có).',
};

// ============================================================================
// 6 VỊ THUỐC TIÊU THỰC THƯỜNG DÙNG (SLIDES 8 – 17)
// ============================================================================
export const BAI14_ALL_HERBS: Bai14HerbItem[] = [
  {
    id: 'tt-1-dao-nha',
    order: 1,
    slideNumber: 'Slide 8',
    group: 'phong-han',
    name: 'Đạo nha',
    hanzi: '稻芽',
    aliases: 'Cốc nha • Mầm thóc tẻ',
    scientificName: 'Fructus Oryzae germinatus (Oryza sativa L., họ Lúa – Poaceae)',
    partUsed: 'Hạt lúa tẻ (thóc tẻ) đã nảy mầm khoảng 0,5 cm phơi khô.',
    natureTaste: 'Vị ngọt; Tính ấm',
    meridians: 'Tỳ, Vị',
    effects: ['Tiêu hóa thức ăn bị tích trệ', 'Khai vị'],
    indications: [
      'Tiêu thực hóa tích: Trị ăn không tiêu, bụng đầy trướng, phân lỏng.',
      'Khai vị: Kích thích ăn ngon miệng.',
    ],
    dosage: '12 – 16 g/ngày (uống hoặc sao vàng)',
    preparation: 'Sinh đạo nha (dùng sống), Sao đạo nha (sao vàng), Tiêu đạo nha (sao cháy).',
    specialNote: 'Slide 10: Kiện vị dưỡng tỳ ưu việt hơn Mạch nha cho người tỳ vị hư yếu (Thuốc Nam sẵn có).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-14/slide-08.jpg',
    examTip:
      'Đạo nha (Ngọt, Ấm; Tỳ–Vị; 12–16 g/ngày) = mầm thóc tẻ 0,5 cm; kiện vị dưỡng tỳ ưu việt cho người tỳ vị hư yếu (Thuốc Nam sẵn có)!',
  },
  {
    id: 'tt-2-mach-nha',
    order: 2,
    slideNumber: 'Slide 9',
    group: 'phong-han',
    name: 'Mạch nha',
    hanzi: '麦芽',
    aliases: 'Mầm lúa mạch',
    scientificName: 'Fructus Hordei germinatus (Hordeum vulgare L., họ Lúa – Poaceae)',
    partUsed: 'Hạt đã nảy mầm của cây Lúa mạch.',
    natureTaste: 'Vị mặn; Tính bình',
    meridians: 'Tỳ, Vị',
    effects: ['Tiêu hóa', 'Khai vị', 'Thúc đẻ', 'Thông sữa / Làm mất sữa'],
    indications: [
      'Tiêu thực hóa tích: Do ăn nhiều miến, sữa, hoa quả gây đầy bụng, khó tiêu (dùng Mạch nha sao).',
      'Chữa táo bón, bụng đầy tức: Tán nhỏ uống với rượu.',
      'Làm mất sữa (Cai sữa): Sao, tán nhỏ, sắc uống.',
      'Thúc đẻ: Tán nhỏ uống với rượu.',
    ],
    dosage: '12 – 16 g/ngày',
    contraindications: 'Phụ nữ mang thai hoặc đang cho con bú.',
    specialNote: 'Slide 10: Tác dụng tiêu thực, tiêu hóa mạnh hơn Đạo nha (nhập khẩu).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-14/slide-09.jpg',
    examTip:
      'Mạch nha (Mặn, Bình; Tỳ–Vị; 12–16 g/ngày): tiêu thực mạnh hơn Đạo nha (miến, sữa, hoa quả), dùng Mạch nha sao để CAI SỮA; CẤM phụ nữ mang thai hoặc đang cho con bú!',
  },
  {
    id: 'tt-3-ke-noi-kim',
    order: 3,
    slideNumber: 'Slides 11 – 12',
    group: 'phong-han',
    name: 'Kê nội kim',
    hanzi: '鸡内金',
    aliases: 'Màng mề gà',
    scientificName: 'Corium Stomachicum Galli / Endothelium Corneum Gigeriae Galli (Gallus gallus domesticus Brisson, họ Chim trĩ – Phasianidae)',
    partUsed: 'Màng mề gà bóc rửa sạch, phơi hoặc sấy khô.',
    natureTaste: 'Vị ngọt; Tính bình',
    meridians: 'Tỳ, Vị',
    effects: ['Tiêu thực hóa tích', 'Kiện vị', 'Cầm tiêu chảy', 'Cố thận, ích tinh, sáp niệu'],
    indications: [
      'Tiêu thực hóa tích, kiện vị: Ăn uống tích trệ thức ăn nguồn gốc thực vật (rau củ) gây đầy bụng, bí tích, buồn nôn.',
      'Cầm tiêu chảy: Tỳ hư đi lỏng lâu ngày.',
      'Cố thận, ích tinh, sáp niệu: Tiểu tiện nhiều lần, đái dầm, sỏi bàng quang.',
      'Chữa mụn nhọt, vết thương lâu lành: Đốt thành than, tán nhỏ, rắc lên vết thương.',
      'Phối hợp Kim tiền thảo chữa sỏi mật.',
    ],
    dosage: '8 – 12 g/ngày (dùng sống hoặc sao đen)',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-14/slide-11.jpg',
    examTip:
      'Kê nội kim (Màng mề gà; Ngọt, Bình; Tỳ–Vị; 8–12 g): tiêu thực thức ăn nguồn gốc thực vật (rau củ) + SÁP NIỆU (đái dầm, sỏi bàng quang) + phối Kim tiền thảo chữa SỎI MẬT!',
  },
  {
    id: 'tt-4-son-tra',
    order: 4,
    slideNumber: 'Slides 13 – 14',
    group: 'phong-han',
    name: 'Sơn tra',
    hanzi: '山楂',
    aliases: 'Quả táo mèo (VN)',
    scientificName: 'Fructus Crataegi (Crataegus sp. hoặc Malus doumeri Chev., họ Hoa hồng – Rosaceae)',
    partUsed: 'Quả chín đã phơi hoặc sấy khô, thái phiến.',
    natureTaste: 'Vị chua, ngọt; Tính ấm',
    meridians: 'Tỳ, Vị, Can',
    effects: [
      'Tiêu thực hóa tích (đặc biệt thịt, dầu mỡ, sữa)',
      'Khử ứ, thông kinh',
      'Bình can hạ áp (mạch vành)',
      'Bổ khí (tăng đề kháng)',
    ],
    indications: [
      'Tiêu thực hóa tích: Đầy bụng do ăn nhiều thịt, dầu hoặc trẻ em uống sữa không tiêu, ợ chua (phối Thanh bì, Mộc hương).',
      'Khử ứ thông kinh: Bế kinh lâu ngày, sau đẻ ứ huyết đau bụng, trong ruột ứ tích đi lỵ ra máu.',
      'Bình can hạ áp: Tăng huyết áp, co thắt động mạch vành, đau vùng ngực, tim đập nhanh.',
      'Bổ khí: Tăng sức đề kháng trong trường hợp chính khí hư mệt mỏi.',
    ],
    dosage: '8 – 20 g/ngày (dùng sống hay sao đen)',
    contraindications: 'Người tỳ vị hư nhược, không có tích trệ.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-14/slide-13.jpg',
    examTip:
      'Sơn tra (Chua, Ngọt, Ấm; Tỳ–Vị–Can; 8–20 g): chuyên tiêu THỊT, DẦU MỠ, SỮA + khử ứ thông kinh (sau đẻ ứ huyết) + bình can hạ áp / mạch vành!',
  },
  {
    id: 'tt-5-than-khuc',
    order: 5,
    slideNumber: 'Slides 15 – 16',
    group: 'phong-han',
    name: 'Thần khúc',
    hanzi: '神曲',
    aliases: 'Lục Thần Khúc (6 vị)',
    scientificName: 'Massa Medicata Fermentata',
    partUsed: 'Bột mì trộn với các vị thuốc đông y cho lên men rồi phơi khô đóng thành bánh thuốc (Lục Thần Khúc: bột mì, bột hạnh nhân, bột đậu đỏ, nước ép Thanh hao, ké đầu ngựa, nghể răm; có thể dùng Ngải cứu, lá dâu, ngô thù hay nghệ).',
    natureTaste: 'Vị cay, ngọt; Tính ấm',
    meridians: 'Tỳ, Vị',
    effects: ['Tiêu hóa thức ăn', 'Kiện tỳ', 'Thông sữa'],
    indications: [
      'Tiêu hóa thức ăn bị tích trệ, đầy trướng, nôn mửa, tiêu chảy.',
      'Chữa bệnh không muốn ăn, miệng nhạt vô vị, bụng đầy trướng.',
      'Tiêu ứ sữa sau khi sinh.',
    ],
    dosage: '12 – 16 g/ngày (dạng thuốc sắc hay thuốc bột sao đen)',
    preparation: 'Chế biến tốt nhất vào MÙA HÈ để bánh thuốc dễ lên men, chứa nhiều men thủy phân và tinh dầu.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-14/slide-15.jpg',
    examTip:
      'Thần khúc (Cay, Ngọt, Ấm; Tỳ–Vị; 12–16 g): lên men tốt nhất vào MÙA HÈ (chứa nhiều men thủy phân & tinh dầu); Lục Thần Khúc 6 vị; trị tích trệ, chán ăn, tiêu ứ sữa sau sinh!',
  },
  {
    id: 'tt-6-la-bac-tu',
    order: 6,
    slideNumber: 'Slide 17',
    group: 'phong-han',
    name: 'La bặc tử',
    hanzi: '莱菔子',
    aliases: 'Hạt cải củ (Lai phục tử)',
    scientificName: 'Semen Raphani sativi (Raphanus sativus L., họ Cải – Brassicaceae)',
    partUsed: 'Hạt lấy từ quả già, chín, phơi hay sấy khô của cây Cải củ.',
    natureTaste: 'Vị ngọt; Tính bình',
    meridians: 'Phế, Tỳ',
    effects: ['Hóa đàm giáng khí', 'Kích thích tiêu hóa', 'Lợi niệu'],
    indications: [
      'Hạ giáng, bình suyễn: Hen suyễn, ho do lạnh, nhiều đờm hay viêm khí quản mạn ở người cao tuổi (phối Tô tử); ho nhiều đờm lâu ngày (phối Hạnh nhân).',
      'Tiêu thực hóa tích: Đầy bụng, chướng bụng không tiêu do ăn quá nhiều thịt (phối Chỉ xác).',
      'Lợi niệu: Chữa đái đục, phù thũng, bí đái.',
    ],
    dosage: '6 – 12 g/ngày (sao, đập vỡ nhỏ trước khi sắc)',
    contraindications: 'Người khí hư không có thực tích, đàm trệ.',
    preparation: 'Sao, đập vỡ nhỏ trước khi sắc (Slide 48: thuộc nhóm thuốc loại hạt nên giã nhỏ trước khi sắc).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-14/slide-17.jpg',
    examTip:
      'La bặc tử (Hạt cải củ; Ngọt, Bình; PHẾ – TỲ; 6–12 g): sao đập vỡ nhỏ trước khi sắc; vừa HÓA ĐÀM GIÁNG KHÍ (phối Tô tử/Hạnh nhân) vừa tiêu thịt (phối Chỉ xác) & lợi niệu!',
  },
];

// ============================================================================
// 8 THẺ FLASHCARD BÀI 14 (THUỐC TIÊU THỰC)
// ============================================================================
export const BAI14_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Đại cương • Định nghĩa & Đặc điểm chung (Slides 4–7)',
    question:
      'Thuốc tiêu thực dùng cho Thực chứng hay Hư chứng? Tính vị, quy kinh chung và 3 thể phối ngũ lâm sàng ở Slide 6?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-14/slide-06.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-14/slide-07.jpg',
    imageCaption: 'Slides 6–7: Chú ý & Đặc điểm chung Thuốc Tiêu thực',
    answer:
      '• Dùng cho thực tích (thức ăn ứ trệ — THỰC CHỨNG); nếu tỳ vị hư thì dùng thuốc kiện tỳ.\n• Đặc điểm chung (Slide 7): Vị chua, mặn hoặc ngọt; Tính ẤM (ôn) hoặc BÌNH (KHÔNG có tính lạnh/hàn); Quy kinh Tỳ, Vị.\n• 3 thể phối ngũ:\n  1. Kèm khí trệ → Hành khí (Chỉ thực, Trần bì, Hậu phác);\n  2. Đầy trướng, táo bón → Tả hạ (Đại hoàng, Mang tiêu);\n  3. Tỳ vị hư nhược → Bổ khí kiện tỳ (Bạch truật, Hoài sơn, Đảng sâm).',
  },
  {
    id: 2,
    category: 'Nhận diện vị thuốc • Đạo nha vs Mạch nha (Slides 8–10)',
    question:
      'So sánh Đạo nha (12–16 g) và Mạch nha (12–16 g) về vị–tính, thế mạnh điều trị và kiêng kỵ?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-14/slide-08.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-14/slide-10.jpg',
    imageCaption: 'Slides 8 & 10: Đạo nha và so sánh với Mạch nha',
    answer:
      '• ĐẠO NHA (Fructus Oryzae germinatus – Mầm thóc tẻ 0,5 cm): Vị NGỌT, tính ẤM; Tỳ, Vị. Kiện vị dưỡng tỳ ƯU VIỆT hơn cho người tỳ vị hư yếu (Thuốc Nam sẵn có). Sao cháy gọi là Tiêu đạo nha.\n• MẠCH NHA (Fructus Hordei germinatus – Mầm lúa mạch): Vị MẶN, tính BÌNH; Tỳ, Vị. Tiêu thực MẠNH HƠN (miến, sữa, hoa quả), CAI SỮA (sao), thúc đẻ. CẤM phụ nữ mang thai hoặc đang cho con bú!',
  },
  {
    id: 3,
    category: 'Nhận diện vị thuốc • Kê nội kim (Slides 11–12)',
    question:
      'Kê nội kim (Corium Stomachicum Galli) chuyên tiêu loại thức ăn nào? Nêu công năng ngoài tiêu hóa và phối ngũ chữa sỏi mật?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-14/slide-11.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-14/slide-12.jpg',
    imageCaption: 'Slides 11–12: Kê nội kim (Màng mề gà)',
    answer:
      '• KÊ NỘI KIM (Màng mề gà; Ngọt, Bình; Tỳ, Vị; 8–12 g/ngày dùng sống hoặc sao đen).\n• Tiêu thực thức ăn nguồn gốc THỰC VẬT (rau củ).\n• Công năng ngoài tiêu hóa: Cầm tiêu chảy (tỳ hư đi lỏng lâu ngày); CỐ THẬN ÍCH TINH SÁP NIỆU (tiểu nhiều lần, đái dầm, sỏi bàng quang); đốt than tán nhỏ rắc chữa mụn nhọt/vết thương lâu lành.\n• Chữa SỎI MẬT: Phối hợp KIM TIỀN THẢO.',
  },
  {
    id: 4,
    category: 'Nhận diện vị thuốc • Sơn tra (Slides 13–14)',
    question:
      'Sơn tra (Fructus Crataegi) khác Kê nội kim ở loại thức ăn tiêu hóa nào? Kể thêm 3 công năng ngoài tiêu thực của Sơn tra?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-14/slide-13.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-14/slide-14.jpg',
    imageCaption: 'Slides 13–14: Sơn tra (Chua, Ngọt, Ấm)',
    answer:
      '• SƠN TRA (Chua, Ngọt, Ấm; Tỳ, Vị, Can; 8–20 g/ngày): Chuyên tiêu THỊT, DẦU MỠ, SỮA (trẻ em uống sữa không tiêu; phối Thanh bì, Mộc hương).\n• 3 công năng khác (Slide 14):\n  1. Khử ứ thông kinh (bế kinh lâu ngày, sau đẻ ứ huyết đau bụng, lỵ ra máu);\n  2. Bình can hạ áp (tăng huyết áp, co thắt động mạch vành, tim đập nhanh);\n  3. Bổ khí (tăng sức đề kháng khi chính khí hư mệt mỏi).\n• Kiêng kỵ: Người tỳ vị hư nhược, không có tích trệ.',
  },
  {
    id: 5,
    category: 'Nhận diện vị thuốc • Thần khúc (Slides 15–16)',
    question:
      'Lục Thần Khúc gồm 6 vị nào? Vì sao nên chế biến Thần khúc vào mùa hè và liều dùng ra sao?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-14/slide-15.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-14/slide-16.jpg',
    imageCaption: 'Slides 15–16: Thần khúc (Massa Medicata Fermentata)',
    answer:
      '• THẦN KHÚC (Cay, Ngọt, Ấm; Tỳ, Vị; 12–16 g/ngày sắc hoặc bột sao đen).\n• Lục Thần Khúc (6 vị): Bột mì, bột hạnh nhân, bột đậu đỏ, nước ép Thanh hao, ké đầu ngựa, nghể răm (có thể dùng Ngải cứu, lá dâu, ngô thù hay nghệ).\n• Chế biến tốt nhất vào MÙA HÈ để bánh thuốc dễ lên men, chứa nhiều men thủy phân và tinh dầu.\n• Chủ trị: Thức ăn tích trệ, chán ăn nhạt miệng, TIÊU Ứ SỮA sau khi sinh.',
  },
  {
    id: 6,
    category: 'Nhận diện vị thuốc • La bặc tử (Slide 17)',
    question:
      'La bặc tử (Semen Raphani sativi) quy kinh gì, cách bào chế khi sắc và phối ngũ với vị nào để chữa hen suyễn vs ăn nhiều thịt?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-14/slide-17.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-14/slide-17.jpg',
    imageCaption: 'Slide 17: La bặc tử (Hạt cải củ)',
    answer:
      '• LA BẶC TỬ (Hạt cải củ; Ngọt, Bình; quy PHẾ, TỲ; liều 6–12 g/ngày).\n• Bào chế: SAO, ĐẬP VỠ NHỎ trước khi sắc.\n• Phối ngũ:\n  - Hen suyễn, viêm khí quản mạn người cao tuổi → phối TÔ TỬ;\n  - Ho lâu ngày, nhiều đờm → phối HẠNH NHÂN;\n  - Đầy chướng bụng do ăn quá nhiều thịt → phối CHỈ XÁC.\n• Kiêng kỵ: Người khí hư không có thực tích, đàm trệ.',
  },
  {
    id: 7,
    category: 'Tổng hợp Tiêu thực • Chọn đúng vị theo loại thức ăn',
    question:
      'Chọn đúng vị thuốc tiêu thực cho 4 tình huống: (1) Thịt dầu mỡ; (2) Rau củ thực vật; (3) Miến, sữa, hoa quả; (4) Tỳ vị hư yếu?',
    answer:
      '1. Thịt, dầu mỡ → SƠN TRA (hoặc LA BẶC TỬ phối Chỉ xác).\n2. Thực vật (rau củ) → KÊ NỘI KIM.\n3. Miến, sữa, hoa quả → MẠCH NHA (sao).\n4. Người tỳ vị hư yếu cần kiện vị dưỡng tỳ → ĐẠO NHA (thuốc Nam).',
  },
  {
    id: 8,
    category: 'Tổng hợp Tiêu thực • Sữa & Phụ sản',
    question:
      'Phân biệt vai trò liên quan đến SỮA của 3 vị: Mạch nha, Thần khúc và Sơn tra?',
    answer:
      '• MẠCH NHA: Sao tán nhỏ sắc uống để LÀM MẤT SỮA (CAI SỮA), đồng thời tiêu sữa tích trệ; CẤM phụ nữ đang cho con bú hoặc mang thai.\n• THẦN KHÚC: Công năng thông sữa, chủ trị TIÊU Ứ SỮA sau khi sinh.\n• SƠN TRA: Chữa trẻ em uống sữa không tiêu, đầy bụng ợ chua.',
  },
];
