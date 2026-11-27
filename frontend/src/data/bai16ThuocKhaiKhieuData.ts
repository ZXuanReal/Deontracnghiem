import { FlashcardItem, HerbLectureItem } from './bai2ThuocGiaiBieuData';

export interface Bai16HerbItem extends HerbLectureItem {
  tendency: string;
  dosageForm: string;
  aliases?: string;
  preparation?: string;
}

export const BAI16_BE_VS_THOAT = [
  {
    aspect: 'Bản chất',
    be: 'Tà thực (Tà khí bế trở thanh khiếu).',
    thoat: 'Chính suy (Chính khí suy thoát).',
  },
  {
    aspect: 'Biểu hiện lâm sàng',
    be: 'Miệng cắn chặt, hai tay nắm chặt, đàm khò khè, mạch thực.',
    thoat: 'Miệng há, tay xòe, tiểu tiện không tự chủ, đổ mồ hôi hột, mạch vi tuyệt.',
  },
  {
    aspect: 'Hướng xử trí',
    be: 'ĐƯỢC PHÉP dùng Khai khiếu: Thông quan, khai khiếu.',
    thoat: 'TUYỆT ĐỐI KHÔNG dùng Khai khiếu đơn thuần → Ích khí, hồi dương, cố thoát.',
  },
];

export const BAI16_NHIET_VS_HAN_BE = {
  nhietBe: {
    title: 'Nhiệt bế / Đàm nhiệt',
    signs: ['Người nóng, mặt đỏ', 'Rêu lưỡi vàng', 'Mạch sác'],
    method: 'Phép LƯƠNG KHAI',
    formula: 'Thuốc Khai khiếu (Băng phiến...) + Thuốc Thanh nhiệt giải độc',
  },
  hanBe: {
    title: 'Hàn bế / Đàm trọc',
    signs: ['Người lạnh, mặt xanh/nhợt', 'Rêu lưỡi trắng', 'Mạch trì'],
    method: 'Phép ÔN KHAI',
    formula: 'Thuốc Khai khiếu (Tô hợp hương...) + Thuốc Ôn lý, trừ hàn, hóa đàm',
  },
};

// ============================================================================
// 4 VỊ THUỐC KHAI KHÍU (SLIDES 14 – 19)
// ============================================================================
export const BAI16_ALL_HERBS: Bai16HerbItem[] = [
  {
    id: 'kk-1-xa-huong',
    order: 1,
    slideNumber: 'Slide 14',
    group: 'phong-han',
    tendency: 'Khai khiếu cực mạnh (Ôn / Bình)',
    dosageForm: 'Hoàn / Tán (Liều RẤT nhỏ)',
    name: 'Xạ hương',
    hanzi: '麝香',
    scientificName: 'Moschus',
    partUsed: 'Chất tiết khô từ túi xạ của hươu xạ đực (hiện đại ưu tiên xạ hương nhân tạo đạt chuẩn để bảo tồn động vật quý hiếm).',
    natureTaste: 'Vị cay, mùi thơm nồng (Tân hương); Tính ấm / bình (Khai khiếu mạnh nhất)',
    meridians: 'Tâm, Tỳ',
    effects: ['Khai khiếu tỉnh thần (cực mạnh)', 'Hoạt huyết thông kinh', 'Tiêu thũng chỉ thống'],
    indications: [
      'Thần hôn (bế chứng).',
      'Trúng phong / kinh quyết có đàm bế.',
      'Huyết ứ, kinh bế.',
      'Chấn thương sưng đau.',
    ],
    dosage: '0,03 – 0,1 g/lần/ngày',
    preparation: 'Dùng dạng Hoàn / Tán. KHÔNG SẮC LÂU.',
    contraindications: 'Phụ nữ có thai (chống chỉ định tuyệt đối).',
    specialNote: 'Slide 21 (Đạo đức & Bảo tồn): Động vật hoang dã cần bảo tồn nghiêm ngặt → thực hành hiện đại ưu tiên xạ hương nhân tạo.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-16/slide-14.jpg',
    examTip:
      'Xạ hương (Moschus): Khai khiếu MẠNH NHẤT; liều RẤT nhỏ 0,03–0,1 g/lần/ngày dạng Hoàn/Tán (không sắc lâu); vừa hoạt huyết chỉ thống; CẤM phụ nữ có thai!',
  },
  {
    id: 'kk-2-bang-phien',
    order: 2,
    slideNumber: 'Slide 15',
    group: 'phong-nhiet',
    tendency: 'Lương khai (Mát)',
    dosageForm: 'Hoàn / Tán (Không sắc trực tiếp)',
    name: 'Băng phiến',
    hanzi: '冰片',
    aliases: 'Long não hương (Borneol)',
    scientificName: 'Borneolum',
    partUsed: 'Tinh thể trích ly từ nhựa cây Băng phiến tự nhiên hoặc tổng hợp.',
    natureTaste: 'Vị cay đắng, mùi thơm; Tính mát (Lương khai)',
    meridians: 'Tâm, Tỳ, Phế',
    effects: ['Khai khiếu tỉnh thần', 'Thanh nhiệt chỉ thống', 'Tiêu thũng'],
    indications: [
      'Nhiệt bế thần hôn, mê sảng (chuyên phép Lương khai).',
      'Mắt đỏ đau, họng đau, miệng lưỡi loét.',
      'Dùng ngoài trị sưng đau.',
    ],
    dosage: '0,15 – 0,3 g/ngày',
    preparation: 'Dạng Hoàn / Tán. KHÔNG SẮC TRỰC TIẾP (rất dễ bay hơi).',
    contraindications: 'Tránh dùng kéo dài. Thận trọng ở thai kỳ, trẻ nhỏ, người hư nhược.',
    specialNote: 'Slide 21: Phân biệt rõ borneol tự nhiên và chế phẩm tổng hợp; nhận diện theo tiêu chuẩn kiểm nghiệm.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-16/slide-15.jpg',
    examTip:
      'Băng phiến (Borneolum): LƯƠNG KHAI (tính mát, chuyên Nhiệt bế); 0,15–0,3 g dạng Hoàn/Tán, KHÔNG sắc trực tiếp vì dễ bay hơi; dùng ngoài chữa đau mắt đỏ, loét miệng, sưng đau!',
  },
  {
    id: 'kk-3-thach-xuong-bo',
    order: 3,
    slideNumber: 'Slide 16',
    group: 'phong-han',
    tendency: 'Khai khiếu vừa + Hóa đàm thấp',
    dosageForm: 'Sắc uống (Phối phương)',
    name: 'Thạch xương bồ',
    hanzi: '石菖蒲',
    scientificName: 'Acori Tatarinowii (Rhizoma Acori tatarinowii)',
    partUsed: 'Thân rễ phơi khô của cây Thạch xương bồ.',
    natureTaste: 'Vị cay đắng, mùi thơm; Tính ấm (Khai khiếu vừa)',
    meridians: 'Tâm, Vị',
    effects: ['Khai khiếu tỉnh thần', 'Hóa thấp khai vị', 'Hóa đàm', 'Ích trí'],
    indications: [
      'Đàm thấp / đàm trọc bế khiếu.',
      'Kiện vong (hay quên), mất ngủ.',
      'Ngực bụng đầy tức do thấp trệ.',
    ],
    dosage: '3 – 9 g/ngày',
    preparation: 'SẮC UỐNG hoặc phối phương (có tinh dầu → cho vào sau hoặc không sắc quá lâu, liều tính bằng gram).',
    contraindications: 'Thận trọng khi dùng liều cao / kéo dài.',
    specialNote: 'Slide 16 & 21: Lưu ý an toàn với thành phần β-asarone; luôn đối chiếu Dược điển Việt Nam.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-16/slide-16.jpg',
    examTip:
      'Thạch xương bồ (Acori Tatarinowii): Vị DUY NHẤT dùng đường SẮC UỐNG (3–9 g/ngày, không sắc quá lâu); kết hợp Khai khiếu + Hóa thấp đàm + Ích trí (hay quên); lưu ý an toàn β-asarone!',
  },
  {
    id: 'kk-4-to-hop-huong',
    order: 4,
    slideNumber: 'Slide 17',
    group: 'phong-han',
    tendency: 'Ôn khai (Ấm)',
    dosageForm: 'Hoàn / Tán (Không sắc lâu)',
    name: 'Tô hợp hương',
    hanzi: '苏合香',
    scientificName: 'Storax',
    partUsed: 'Nhựa thơm lấy từ thân cây Tô hợp hương.',
    natureTaste: 'Vị cay, mùi thơm; Tính ấm (Ôn khai)',
    meridians: 'Tâm, Tỳ',
    effects: ['Khai khiếu tỉnh thần', 'Tịch uế', 'Chỉ thống (hành khí)'],
    indications: [
      'Hàn bế, đàm trọc / uế trọc bế khiếu (chuyên phép Ôn khai).',
      'Ngực bụng đau tức do hàn ngưng khí trệ.',
    ],
    dosage: '0,3 – 1 g/ngày',
    preparation: 'Dạng Hoàn / Tán. KHÔNG SẮC LÂU.',
    contraindications: 'Tính tân tán mạnh, không dùng kéo dài. Thận trọng ở người âm hư, khí huyết hư.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-16/slide-17.jpg',
    examTip:
      'Tô hợp hương (Storax): Chuyên phép ÔN KHAI (Hàn bế, uế trọc bế khiếu, đau tức ngực bụng do hàn ngưng); 0,3–1 g dạng Hoàn/Tán (không sắc lâu)!',
  },
];

// ============================================================================
// 8 THẺ FLASHCARD BÀI 16 (THUỐC KHAI KHIẾU)
// ============================================================================
export const BAI16_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Cảnh báo Sinh tử • Bế chứng vs Thoát chứng (Slides 4–5)',
    question:
      'Phân biệt lâm sàng Bế chứng và Thoát chứng ở Slide 5? Tại sao dùng nhầm thuốc Khai khiếu cho Thoát chứng lại nguy hiểm?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-16/slide-05.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-16/slide-04.jpg',
    imageCaption: 'Slides 4–5: Bảng chẩn đoán phân biệt BẾ – THOÁT',
    answer:
      '• BẾ CHỨNG (Tà thực): Miệng cắn chặt, hai tay nắm chặt, đàm khò khè, mạch thực → Thông quan, khai khiếu.\n• THOÁT CHỨNG (Chính suy): Miệng há, tay xòe, tiểu tiện không tự chủ, đổ mồ hôi hột, mạch vi tuyệt → Ích khí, hồi dương, cố thoát (TUYỆT ĐỐI KHÔNG dùng Khai khiếu đơn thuần).\n• Lý do nguy hiểm: Thuốc khai khiếu tính tân tán, dễ hao chính khí → dùng cho Thoát chứng sẽ đẩy chính khí suy thoát nặng thêm!',
  },
  {
    id: 2,
    category: 'Biện chứng phép trị • Lương khai vs Ôn khai (Slides 6–7)',
    question:
      'Phân biệt biểu hiện Nhiệt bế vs Hàn bế và công thức phối hợp của Phép Lương khai vs Phép Ôn khai?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-16/slide-06.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-16/slide-07.jpg',
    imageCaption: 'Slides 6–7: Nhiệt bế – Hàn bế & Phép trị',
    answer:
      '• NHIỆT BẾ / ĐÀM NHIỆT: Người nóng, mặt đỏ, rêu lưỡi vàng, mạch sác ⇒ Phép LƯƠNG KHAI (Thuốc Khai khiếu + Thanh nhiệt giải độc).\n• HÀN BẾ / ĐÀM TRỌC: Người lạnh, mặt xanh/nhợt, rêu lưỡi trắng, mạch trì ⇒ Phép ÔN KHAI (Thuốc Khai khiếu + Ôn lý, trừ hàn, hóa đàm).',
  },
  {
    id: 3,
    category: 'Vị thuốc #1 • Xạ hương (Slide 14)',
    question:
      'Vị thuốc nào có lực Khai khiếu cực mạnh, liều 0,03–0,1 g/lần/ngày, vừa hoạt huyết thông kinh và kiêng kỵ tuyệt đối cho thai phụ?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-16/slide-14.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-16/slide-14.jpg',
    imageCaption: 'Slide 14: Xạ hương (Moschus)',
    answer:
      '• XẠ HƯƠNG (Moschus) – Khai khiếu cực mạnh (Ôn/Bình).\n• Công năng: Khai khiếu tỉnh thần + Hoạt huyết thông kinh + Tiêu thũng chỉ thống.\n• Liều & Dạng dùng: 0,03 – 0,1 g/lần/ngày, dạng Hoàn/Tán, KHÔNG sắc lâu.\n• Chống chỉ định: Phụ nữ có thai. Thực hành hiện đại ưu tiên xạ hương nhân tạo để bảo tồn động vật quý hiếm.',
  },
  {
    id: 4,
    category: 'Vị thuốc #2 • Băng phiến (Slide 15)',
    question:
      'Vì sao Băng phiến (Borneolum) chuyên phép Lương khai và tuyệt đối KHÔNG sắc trực tiếp?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-16/slide-15.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-16/slide-15.jpg',
    imageCaption: 'Slide 15: Băng phiến (Borneolum)',
    answer:
      '• BĂNG PHIẾN (Borneolum) – Tính mát (LƯƠNG KHAI).\n• Công năng: Khai khiếu tỉnh thần, thanh nhiệt chỉ thống, tiêu thũng (nhiệt bế mê sảng, mắt đỏ đau, họng đau, miệng lưỡi loét).\n• Liều & Cách dùng: 0,15 – 0,3 g, dạng Hoàn/Tán; KHÔNG SẮC TRỰC TIẾP vì rất dễ bay hơi.\n• Cần phân biệt borneol tự nhiên và tổng hợp; thận trọng thai kỳ, trẻ nhỏ, người hư nhược.',
  },
  {
    id: 5,
    category: 'Vị thuốc #3 • Thạch xương bồ (Slide 16)',
    question:
      'Vị thuốc Khai khiếu nào dùng đường SẮC UỐNG (3–9 g/ngày), có thêm công năng Hóa thấp đàm + Ích trí và cần lưu ý thành phần hóa học gì?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-16/slide-16.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-16/slide-16.jpg',
    imageCaption: 'Slide 16: Thạch xương bồ (Acori Tatarinowii)',
    answer:
      '• THẠCH XƯƠNG BỒ (Acori Tatarinowii) – Khai khiếu vừa, chuyên Hóa đàm thấp.\n• Công năng: Khai khiếu tỉnh thần, hóa thấp khai vị, hóa đàm, ÍCH TRÍ (kiện vong hay quên, mất ngủ, ngực bụng đầy tức).\n• Liều & Sắc: 3 – 9 g/ngày, SẮC UỐNG (cho vào sau / không sắc quá lâu để giữ tinh dầu).\n• Lưu ý an toàn: Thành phần β-asarone; thận trọng dùng liều cao/kéo dài.',
  },
  {
    id: 6,
    category: 'Vị thuốc #4 • Tô hợp hương (Slide 17)',
    question:
      'Vị thuốc nào đại diện cho phép ÔN KHAI (trị hàn bế, uế trọc bế khiếu và ngực bụng đau tức do hàn ngưng khí trệ)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-16/slide-17.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-16/slide-17.jpg',
    imageCaption: 'Slide 17: Tô hợp hương (Storax)',
    answer:
      '• TÔ HỢP HƯƠNG (Storax) – Tính ấm (ÔN KHAI).\n• Công năng: Khai khiếu tỉnh thần, TỊCH UẾ, chỉ thống (hành khí).\n• Liều & Dạng dùng: 0,3 – 1 g, dạng Hoàn/Tán, KHÔNG sắc lâu.\n• Kiêng kỵ: Tính tân tán mạnh không dùng kéo dài; thận trọng người âm hư, khí huyết hư.',
  },
  {
    id: 7,
    category: 'Tổng hợp so sánh • 4 vị Khai khiếu & Dạng bào chế (Slides 18–20)',
    question:
      'Trong 4 vị Khai khiếu, 3 vị nào dùng dạng Hoàn/Tán liều nhỏ và 1 vị nào dùng dạng Sắc uống liều bằng gram? Giải thích lý do Slide 20?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-16/slide-18.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-16/slide-20.jpg',
    imageCaption: 'Slides 18 & 20: So sánh dạng dùng 4 vị thuốc',
    answer:
      '• 3 vị Hoàn/Tán (không sắc lâu / không sắc trực tiếp): XẠ HƯƠNG (0,03–0,1g), BĂNG PHIẾN (0,15–0,3g), TÔ HỢP HƯƠNG (0,3–1g) — vì dễ bay hơi / hoạt tính cực mạnh.\n• 1 vị Sắc uống (liều gram): THẠCH XƯƠNG BỒ (3–9 g) — vì chứa tinh dầu nhưng có cấu trúc nền thực vật cần chiết xuất (không sắc quá lâu).',
  },
  {
    id: 8,
    category: 'So sánh & Cấp cứu • Khai khiếu vs An thần & YHHĐ (Slides 22–24)',
    question:
      'Phân biệt nhóm An thần vs Khai khiếu (Slide 22) và trình tự xử trí cấp cứu bệnh nhân hôn mê kết hợp YHHĐ–YHCT (Slides 23–24)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-16/slide-22.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-16/slide-24.jpg',
    imageCaption: 'Slides 22 & 24: Khai khiếu vs An thần & Lưu đồ Thần hôn',
    answer:
      '• AN THẦN vs KHAI KHIẾU: An thần dùng khi tỉnh táo nhưng tâm thần bất an/mất ngủ (mục tiêu: THẦN YÊN); Khai khiếu dùng khi thần minh bị bế, mê man, mất nhận thức (mục tiêu: THẦN TỈNH).\n• LƯU ĐỒ CẤP CỨU (Slides 23–24): (1) Đảm bảo cấp cứu YHHĐ kiểm soát ABCs (Đường thở – Hô hấp – Tuần hoàn) trước tiên; (2) Biện chứng YHCT: Thoát chứng → Ích khí hồi dương cố thoát; Bế chứng → Nhiệt bế (Lương khai) hoặc Hàn bế (Ôn khai).',
  },
];
