export interface HerbLectureItem {
  id: string;
  order: number;
  slideNumber: string;
  group: 'phong-han' | 'phong-nhiet';
  name: string;
  hanzi: string;
  scientificName: string;
  partUsed: string;
  natureTaste: string;
  meridians: string;
  effects: string[];
  indications: string[];
  dosage: string;
  contraindications?: string;
  specialNote?: string;
  imageSrc: string;
  examTip: string;
}

export interface FlashcardItem {
  id: number;
  category: string;
  question: string;
  answer: string;
  frontImage?: string;
  backImage?: string;
  imageCaption?: string;
}

export const BAI2_PHONG_HAN_HERBS: HerbLectureItem[] = [
  {
    id: 'ph-1-ma-hoang',
    order: 1,
    slideNumber: 'Slide 6',
    group: 'phong-han',
    name: 'Ma hoàng',
    hanzi: '麻黄',
    scientificName: 'Herba Ephedrae',
    partUsed: 'Bộ phận trên mặt đất đã phơi hoặc sấy khô, bỏ đi các đốt của cây.',
    natureTaste: 'Vị cay (tân), đắng (khổ); Tính ấm (ôn)',
    meridians: 'Phế và Bàng quang',
    effects: ['Phát hãn giải biểu', 'Tuyên phế bình suyễn', 'Lợi niệu tiêu thũng'],
    indications: [
      'Ngoại cảm phong hàn biểu thực chứng (sợ lạnh, sốt, không có mồ hôi).',
      'Ho lâu năm, viêm khí quản, hen suyễn.',
      'Tiểu tiện không thông, phù thũng do tà nhập biểu làm Phế mất tuyên giáng.',
    ],
    dosage: '4 – 12g / ngày',
    contraindications: 'Biểu hư, tự hãn',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-06-img-1.jpeg',
    examTip:
      'Ma hoàng là vị thuốc phát hãn MẠNH NHẤT trị ngoại cảm phong hàn biểu thực (không mồ hôi), kiêm tuyên phế bình suyễn & lợi niệu tiêu thũng. Lưu ý: Thân Ma hoàng phát hãn, còn Đốt/Rễ Ma hoàng thì cầm mồ hôi nên bộ phận dùng phải BỎ ĐỐT!',
  },
  {
    id: 'ph-2-que-chi',
    order: 2,
    slideNumber: 'Slide 7',
    group: 'phong-han',
    name: 'Quế chi',
    hanzi: '桂枝',
    scientificName: 'Ramulus Cinnamomi',
    partUsed: 'Cành nhỏ cắt ngắn phơi khô của cây Quế thuộc họ Long não.',
    natureTaste: 'Vị cay, ngọt; Tính ấm',
    meridians: 'Phế, Tâm, Bàng quang',
    effects: ['Phát hãn, giải biểu', 'Thông kinh lạc', 'Trợ dương khí (ôn thông kinh mạch, trợ dương hóa khí)'],
    indications: [
      'Ngoại cảm phong hàn (dùng được cho cả biểu thực và biểu hư có mồ hôi khi phối Bạch thược).',
      'Đau nhức khớp (phong hàn thấp tý).',
      'Phù thũng (trợ Bàng quang khí hóa).',
      'Huyết ứ hàn trệ kinh lạc.',
    ],
    dosage: '4 – 20g / ngày',
    contraindications: 'Âm hư thịnh hỏa',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-07-img-1.png',
    examTip:
      'Quế chi vào kinh Phế, TÂM, Bàng quang (nhớ có kinh Tâm để ôn thông tâm dương, thông huyết mạch). Liều 4–20g/ngày, kiêng kỵ Âm hư thịnh hỏa.',
  },
  {
    id: 'ph-3-tu-to-diep',
    order: 3,
    slideNumber: 'Slide 8',
    group: 'phong-han',
    name: 'Tử tô diệp',
    hanzi: '紫苏叶',
    scientificName: 'Folium Perillae frutescentis',
    partUsed: 'Lá (hoặc có lẫn cành non) khô của cây Tử tô (Tía tô).',
    natureTaste: 'Vị cay; Tính ấm',
    meridians: 'Phế, Tỳ',
    effects: ['Giải biểu tán hàn', 'Hành khí khoan hung (an vị, chỉ ẩu)', 'An thai', 'Giải độc sát khuẩn'],
    indications: [
      'Ngoại cảm phong hàn.',
      'Thấp trệ Tỳ Vị gây tức ngực, nôn ói.',
      'Động thai (do khí trệ hoặc cảm phong hàn ở phụ nữ mang thai).',
      'Ngộ độc thức ăn do cua, cá.',
    ],
    dosage: '4 – 12g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-08-img-1.png',
    examTip:
      'Trong nhóm Phát tán phong hàn, chỉ có TỬ TÔ DIỆP có tác dụng AN THAI (trị động thai) kèm hành khí khoan hung và giải độc CUA CÁ!',
  },
  {
    id: 'ph-4-sinh-khuong',
    order: 4,
    slideNumber: 'Slide 9',
    group: 'phong-han',
    name: 'Sinh khương',
    hanzi: '生姜',
    scientificName: 'Zingiber officinale Rosc',
    partUsed: 'Thân rễ tươi của cây Gừng.',
    natureTaste: 'Vị cay; Tính ấm',
    meridians: 'Phế, Tỳ, Vị',
    effects: ['Giải biểu, tán hàn', 'Ôn phế tiêu đờm (chỉ khái)', 'Giải độc; Ôn trung chỉ ẩu (cầm nôn)'],
    indications: [
      'Cảm mạo phong hàn, tỳ vị hư hàn, phong hàn phạm phế gây ho.',
      'Dị ứng, ngộ độc do ăn tôm, cua (hoặc giải độc Bán hạ, Nam tinh).',
    ],
    dosage: '4 – 8g / ngày',
    contraindications: 'Phế nhiệt, Vị nhiệt',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-09-img-1.png',
    examTip:
      'Sinh khương được mệnh danh là "Thánh dược trị nôn" (Ôn trung chỉ ẩu), dùng thân rễ TƯƠI, quy kinh Phế - Tỳ - Vị, trị dị ứng tôm cua, kiêng kỵ Phế nhiệt & Vị nhiệt.',
  },
  {
    id: 'ph-5-huong-nhu',
    order: 5,
    slideNumber: 'Slide 10',
    group: 'phong-han',
    name: 'Hương nhu',
    hanzi: '香薷',
    scientificName: 'Herba Ocimi',
    partUsed: 'Đoạn đầu cành có / không có hoa được phơi khô.',
    natureTaste: 'Vị cay; Tính hơi ấm',
    meridians: 'Phế, Tỳ, Vị',
    effects: ['Phát hãn giải biểu', 'Hóa thấp hòa trung', 'Lợi niệu tiêu thũng'],
    indications: [
      'Ngoại cảm phong hàn, nhức đầu (đặc biệt cảm hàn mùa hè / âm thử).',
      'Đau bụng, tiêu chảy, nôn ói (do thử thấp xâm phạm Tỳ Vị).',
      'Phù thũng, cước khí.',
    ],
    dosage: '4 – 12g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-10-img-1.png',
    examTip:
      'Hương nhu được gọi là "Ma hoàng mùa hạ" vì vừa phát hãn giải biểu vừa HÓA THẤP HÒA TRUNG (trị cảm hàn kèm đau bụng, tiêu chảy, nôn ói mùa hè) và lợi niệu tiêu thũng.',
  },
  {
    id: 'ph-6-kinh-gioi',
    order: 6,
    slideNumber: 'Slide 11',
    group: 'phong-han',
    name: 'Kinh giới',
    hanzi: '荆芥',
    scientificName: 'Herba Elsholtziae ciliatae',
    partUsed: 'Đoạn ngọn cành mang lá, hoa phơi khô của cây Kinh giới.',
    natureTaste: 'Vị cay; Tính ấm',
    meridians: 'Phế và Can',
    effects: ['Giải biểu, tán phong', 'Mọc ban chẩn (thấu chẩn, chỉ ngứa)', 'Tiêu mụn nhọt'],
    indications: [
      'Cảm mạo phong hàn.',
      'Làm nhanh mọc các vết ban sởi ở thời kỳ đầu, điều trị dị ứng ngoài da.',
      'Trị mụn nhọt ở giai đoạn đầu có kết hợp với biểu chứng.',
    ],
    dosage: '4 – 16g / ngày',
    contraindications: 'Biểu hư tự ra mồ hôi; Không có ngoại cảm phong hàn.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-11-img-1.png',
    examTip:
      'Kinh giới quy kinh Phế và CAN, nổi bật với 3 tác dụng: Giải biểu tán phong – Thúc ban sởi mọc nhanh & chống dị ứng – Tiêu mụn nhọt giai đoạn đầu.',
  },
  {
    id: 'ph-7-phong-phong',
    order: 7,
    slideNumber: 'Slide 12',
    group: 'phong-han',
    name: 'Phòng phong',
    hanzi: '防风',
    scientificName: 'Radix Saposhnikoviae divaricatae',
    partUsed: 'Rễ khô của cây Phòng phong.',
    natureTaste: 'Vị cay, ngọt; Tính ấm',
    meridians: 'Bàng quang và Can',
    effects: ['Giải biểu tán phong, trừ thấp (thắng thấp chỉ thống)', 'Giải kinh (chỉ kinh攣), giải độc'],
    indications: [
      'Cảm mạo phong thấp gây tý chứng, đau đầu, choáng váng, và đau nhức xương khớp.',
    ],
    dosage: '4 – 12g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-12-img-1.jpeg',
    examTip:
      'Phòng phong là "Nhuận tễ trong thuốc phong" (vị cay, NGỌT, tính ấm), quy kinh Bàng quang & Can (không vào Phế trong slide!), có công năng đặc biệt là GIẢI KINH (chống co giật/uốn ván) và trừ phong thấp.',
  },
  {
    id: 'ph-8-khuong-hoat',
    order: 8,
    slideNumber: 'Slide 13',
    group: 'phong-han',
    name: 'Khương hoạt',
    hanzi: '羌活',
    scientificName: 'Rhizoma et Radix Notopterygii',
    partUsed: 'Thân rễ và rễ khô của cây Khương hoạt.',
    natureTaste: 'Vị cay, đắng; Tính ấm',
    meridians: 'Bàng quang, Can, Thận',
    effects: ['Tán phong hàn', 'Trừ phong thấp', 'Chỉ thống'],
    indications: [
      'Cảm mạo phong hàn (mình đau không có mồ hôi).',
      'Chân tay các khớp đau nhức nặng nề (đặc biệt thiên về NỬA NGƯỜI TRÊN: cổ gáy, vai lưng, đau đầu vùng chẩm).',
    ],
    dosage: '3 – 9g / ngày',
    contraindications: 'Thực nhiệt, hư nhiệt',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-13-img-1.png',
    examTip:
      'Nhớ từ khóa vàng của Khương hoạt: Đau nhức xương khớp thiên về NỬA NGƯỜI TRÊN (vai, gáy, đầu sau gáy kinh Thái dương Bàng quang), liều 3–9g/ngày.',
  },
  {
    id: 'ph-9-bach-chi',
    order: 9,
    slideNumber: 'Slide 14',
    group: 'phong-han',
    name: 'Bạch chỉ',
    hanzi: '白芷',
    scientificName: 'Radix Angelica dahuricae',
    partUsed: 'Rễ khô của cây Bạch chỉ.',
    natureTaste: 'Vị cay; Tính ấm',
    meridians: 'Phế, Vị, Đại trường',
    effects: ['Giải biểu tán phong', 'Chỉ thống (giảm đau)', 'Tiêu thũng bài nùng (tiêu sưng trừ mủ)'],
    indications: [
      'Ngoại cảm phong hàn gây nhức đầu (nhất là đau đầu vùng trán/Dương minh), đau răng.',
      'Phong thấp tý thống.',
      'Bạch đới, thống kinh (phụ khoa).',
      'Rắn cắn, ban chẩn ngoài da.',
    ],
    dosage: '4 – 12g / ngày',
    contraindications: 'Âm hư hỏa vượng, nhiệt thịnh',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-14-img-1.png',
    examTip:
      'Bạch chỉ quy kinh Phế, VỊ, ĐẠI TRƯỜNG → chuyên trị đau đầu vùng trán, ĐAU RĂNG, TIÊU THŨNG BÀI NÙNG (mụn nhọt có mủ), BẠCH ĐỚI & RẮN CẮN.',
  },
  {
    id: 'ph-10-te-tan',
    order: 10,
    slideNumber: 'Slide 15',
    group: 'phong-han',
    name: 'Tế tân',
    hanzi: '细辛',
    scientificName: 'Radix Asari',
    partUsed: 'Rễ khô của cây Bắc tế tân / Hán thành tế tân / Hoa tế tân.',
    natureTaste: 'Vị cay; Tính ấm, CÓ ĐỘC ÍT',
    meridians: 'Phế, Tâm, Thận',
    effects: ['Giải biểu tán hàn', 'Khứ phong chỉ thống', 'Ôn phế hóa ẩm'],
    indications: [
      'Cảm mạo phong hàn, phong thấp tý thống.',
      'Nhức đầu, đau răng, nghẹt mũi.',
      'Ho do lạnh (hàn ẩm phục Phế).',
    ],
    dosage: '1 – 4g / ngày (Liều nhỏ nhất trong nhóm!)',
    contraindications: 'Âm hư hỏa vượng; Nhức đầu do huyết hư; CẤM DÙNG VỚI LÊ LÔ (Thập bát phản).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-15-img-1.png',
    examTip:
      'Tế tân cực kỳ hay hỏi thi: (1) Có độc ít → liều dùng thấp nhất bài: 1–4g/ngày; (2) Quy kinh Phế, Tâm, Thận → Ôn phế hóa ẩm; (3) Phản LÊ LÔ trong Thập bát phản!',
  },
  {
    id: 'ph-11-thuong-nhi-tu',
    order: 11,
    slideNumber: 'Slide 16',
    group: 'phong-han',
    name: 'Thương nhĩ tử',
    hanzi: '苍耳子',
    scientificName: 'Fructus Xanthii',
    partUsed: 'Quả già phơi khô của cây Ké đầu ngựa.',
    natureTaste: 'Vị ngọt; Tính ấm',
    meridians: 'Phế, Thận, Tỳ',
    effects: ['Tán phong hàn', 'Thông tỵ khiếu (thông mũi)', 'Khư phong thấp, chỉ thống'],
    indications: [
      'Cảm mạo phong hàn, đau đầu ngạt mũi.',
      'Tỵ uyên (viêm xoang), Tỵ bế, ngạt mũi chảy nước mũi.',
      'Phong chẩn ngứa ngáy.',
      'Thấp tý co quắp.',
    ],
    dosage: '6 – 12g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-16-img-1.png',
    examTip:
      'Thương nhĩ tử là quả KÉ ĐẦU NGỰA (Fructus Xanthii), trong slide ghi vị NGỌT, tính ấm, quy kinh Phế - Thận - Tỳ; chuyên trị TỴ UYÊN, TỴ BẾ (viêm mũi xoang) kèm phong chẩn ngứa & thấp tý co quắp.',
  },
  {
    id: 'ph-12-tan-di',
    order: 12,
    slideNumber: 'Slide 17',
    group: 'phong-han',
    name: 'Tân di',
    hanzi: '辛夷',
    scientificName: 'Magnolia liliiflora Desr.',
    partUsed: 'Hoa, búp phơi khô của cây Mộc lan.',
    natureTaste: 'Vị cay; Tính ấm',
    meridians: 'Phế, Vị',
    effects: ['Tán phong hàn, thông tỵ khiếu', 'Khu phong chỉ thống'],
    indications: [
      'Cảm mạo phong hàn, nhức đầu do phong hàn.',
      'Viêm mũi dị ứng do lạnh, ngạt mũi.',
    ],
    dosage: '4 – 8g / ngày',
    contraindications: 'Âm hư thịnh hỏa',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-17-img-1.jpeg',
    examTip:
      'Cặp đôi "Thông tỵ khiếu" trị viêm mũi xoang kinh điển: Thương nhĩ tử (quả Ké đầu ngựa) + Tân di (búp hoa Mộc lan - Magnolia liliiflora, quy kinh Phế & Vị, liều 4–8g).',
  },
  {
    id: 'ph-13-thong-bach',
    order: 13,
    slideNumber: 'Slide 18',
    group: 'phong-han',
    name: 'Thông bạch',
    hanzi: '葱白',
    scientificName: 'Allium fistulosum L.',
    partUsed: 'Thân của cây hành.',
    natureTaste: 'Vị cay, đắng; Tính ấm',
    meridians: 'Phế, Vị',
    effects: ['Tán phong hàn', 'Tán hàn thông dương'],
    indications: [
      'Cảm mạo phong hàn.',
      'Âm thịnh cách dương (hàn tà thịnh ngăn trở dương khí).',
    ],
    dosage: '4 – 40g / ngày (Liều tối đa cao nhất nhóm: tới 40g!)',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-18-img-1.png',
    examTip:
      'Thông bạch (thân cây hành) có công năng đặc trưng TÁN HÀN THÔNG DƯƠNG trị chứng ÂM THỊNH CÁCH DƯƠNG, liều dùng rất rộng 4–40g/ngày.',
  },
  {
    id: 'ph-14-ho-tuy',
    order: 14,
    slideNumber: 'Slide 19',
    group: 'phong-han',
    name: 'Hồ tuy',
    hanzi: '胡荽',
    scientificName: 'Herba Coriandri Saviti',
    partUsed: 'Toàn cây rau mùi.',
    natureTaste: 'Vị cay; Tính ấm',
    meridians: 'Phế, Vị',
    effects: ['Phát biểu thấu chẩn (thúc sởi mọc)', 'Khai vị tiêu thực (kích thích tiêu hóa)'],
    indications: [
      'Sởi mọc không đều (thúc ban sởi phát ra ngoài).',
      'Thức ăn không tiêu, ăn uống không ngon miệng.',
    ],
    dosage: '4 – 8g / ngày',
    contraindications: 'Nhiệt độc thịnh tích tụ làm ban không phát.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-19-img-1.png',
    examTip:
      'Hồ tuy chính là toàn cây RAU MÙI (Herba Coriandri Saviti), vừa phát biểu thấu chẩn (trị sởi mọc không đều) vừa khai vị tiêu thực. Kiêng dùng khi nhiệt độc thịnh tích tụ làm ban không phát!',
  },
];

export const BAI2_PHONG_NHIET_HERBS: HerbLectureItem[] = [
  {
    id: 'pn-1-bac-ha',
    order: 1,
    slideNumber: 'Slide 21',
    group: 'phong-nhiet',
    name: 'Bạc hà',
    hanzi: '薄荷',
    scientificName: 'Herba Menthae',
    partUsed: 'Bộ phận trên mặt đất, thu hái vào thời kỳ vừa ra hoa của cây Bạc hà.',
    natureTaste: 'Vị cay; Tính mát',
    meridians: 'Phế, Can',
    effects: [
      'Phát tán phong nhiệt',
      'Thanh lợi đầu mục, mát họng',
      'Thấu chẩn (thúc sởi, giảm ngứa)',
      'Sơ can lý khí (giải uất)',
    ],
    indications: [
      'Cảm mạo phong nhiệt, đau đầu mắt đỏ, đau họng.',
      'Dị ứng nổi mề đay, sởi thời kỳ đầu.',
      'Can khí uất trệ Tỳ Vị gây đầy bụng khó tiêu.',
    ],
    dosage: '4 – 12g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-21-img-1.png',
    examTip:
      'Bạc hà chứa nhiều tinh dầu dễ bay hơi (khi sắc thuốc phải cho vào SAU CÙNG!). Ngoài phát tán phong nhiệt, thanh đầu mục, lợi họng, thấu chẩn, Bạc hà còn có tác dụng SƠ CAN LÝ KHÍ.',
  },
  {
    id: 'pn-2-nguu-bang-tu',
    order: 2,
    slideNumber: 'Slide 22',
    group: 'phong-nhiet',
    name: 'Ngưu bàng tử',
    hanzi: '牛蒡子',
    scientificName: 'Fructus Arctii lappae',
    partUsed: 'Quả chín phơi khô của cây Ngưu bàng.',
    natureTaste: 'Vị cay, đắng; Tính hàn',
    meridians: 'Phế và Vị',
    effects: ['Giải biểu (tán phong nhiệt)', 'Nhuận trường, thông tiện', 'Giải độc, thấu chẩn, lợi yết hầu'],
    indications: [
      'Ngoại cảm biểu chứng phong nhiệt.',
      'Ma chẩn, đậu sởi, phong chẩn.',
      'Yết hầu sưng đau, mụn nhọt ung thũng (kèm táo bón do nhiệt).',
    ],
    dosage: '4 – 12g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-22-img-1.png',
    examTip:
      'Ngưu bàng tử là vị thuốc duy nhất trong nhóm Phát tán phong nhiệt có tác dụng NHUẬN TRƯỜNG, THÔNG TIỆN (nhờ quả chứa nhiều dầu béo), cực tốt cho bệnh nhân cảm phong nhiệt sưng đau họng, mụn nhọt kèm táo bón!',
  },
  {
    id: 'pn-3-thuyen-thoai',
    order: 3,
    slideNumber: 'Slide 23',
    group: 'phong-nhiet',
    name: 'Thuyền thoái',
    hanzi: '蝉蜕',
    scientificName: 'Periostracum Cicadae',
    partUsed: 'Xác lột phơi khô của con ve sầu.',
    natureTaste: 'Vị mặn; Tính hàn',
    meridians: 'Can và Phế',
    effects: ['Tán phong, thanh nhiệt', 'Giải độc (thấu chẩn, minh mục)', 'Trấn kinh (tức phong chỉ kinh)'],
    indications: [
      'Đậu chẩn, phong chẩn ngứa ngáy.',
      'Trẻ con kinh giật, phá thương phong (uốn ván).',
      'Đầu phong choáng váng, mất tiếng (khàn tiếng).',
      'Mắt có mộng thịt.',
    ],
    dosage: '4 – 12g / ngày',
    contraindications: 'Chứng hư không do phong nhiệt; Phụ nữ có thai.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-23-img-1.png',
    examTip:
      'Thuyền thoái là vị thuốc ĐỘNG VẬT duy nhất trong bài Thuốc giải biểu (xác ve sầu), vị MẶN tính hàn. Nhớ 4 chỉ định đặc hiệu: Mất tiếng/khàn tiếng (ve kêu!) + Mắt có mộng thịt + Trẻ em kinh giật/Uốn ván + Sởi/mề đay. Kiêng kỵ: Phụ nữ có thai!',
  },
  {
    id: 'pn-4-tang-diep',
    order: 4,
    slideNumber: 'Slide 24',
    group: 'phong-nhiet',
    name: 'Tang diệp',
    hanzi: '桑叶',
    scientificName: 'Folium Mori albae',
    partUsed: 'Lá phơi khô của cây Dâu.',
    natureTaste: 'Vị đắng, hơi ngọt; Tính hàn',
    meridians: 'Phế, Can',
    effects: [
      'Sơ tán phong nhiệt',
      'Thanh phế nhuận táo',
      'Bình ức Can dương',
      'Thanh Can minh mục',
    ],
    indications: [
      'Cảm mạo phong nhiệt, ôn bệnh sơ khởi.',
      'Phế nhiệt khái thấu, táo nhiệt khái thấu (ho khan ít đờm do phế táo).',
      'Can dương thượng kháng, mắt đỏ sưng đau, mắt nhìn mờ.',
    ],
    dosage: '6 – 12g / ngày',
    contraindications: 'Hư hàn',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-24-img-1.png',
    examTip:
      'So sánh cặp đôi Tang diệp & Cúc hoa: Cả hai đều quy kinh Phế - Can, tán phong nhiệt & thanh Can minh mục; nhưng TANG DIỆP mạnh về THANH PHẾ NHUẬN TÁO (trị ho khan do táo nhiệt).',
  },
  {
    id: 'pn-5-cuc-hoa',
    order: 5,
    slideNumber: 'Slide 25',
    group: 'phong-nhiet',
    name: 'Cúc hoa',
    hanzi: '菊花',
    scientificName: 'Flos Chrysanthemi indici',
    partUsed: 'Cụm hoa phơi khô của cây cúc hoa vàng.',
    natureTaste: 'Vị ngọt, hơi đắng; Tính hơi lạnh',
    meridians: 'Phế và Can',
    effects: ['Tán phong nhiệt', 'Thanh Can minh mục', 'Thanh nhiệt giải độc'],
    indications: [
      'Cảm mạo phong nhiệt gây sốt, viêm họng, đau đầu.',
      'Đau mắt đỏ, tăng huyết áp.',
      'Mụn nhọt do nội nhiệt.',
    ],
    dosage: '4 – 24g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-25-img-1.png',
    examTip:
      'Cúc hoa (Flos Chrysanthemi indici) khác Tang diệp ở chỗ Cúc hoa có thêm công năng THANH NHIỆT GIẢI ĐỘC (trị mụn nhọt do nội nhiệt) và hay dùng trong chứng đau mắt đỏ, tăng huyết áp.',
  },
  {
    id: 'pn-6-man-kinh-tu',
    order: 6,
    slideNumber: 'Slide 26',
    group: 'phong-nhiet',
    name: 'Mạn kinh tử',
    hanzi: '蔓荆子',
    scientificName: 'Fructus Viticis trifoliae',
    partUsed: 'Quả chín của cây Mạn kinh hay cây Mạn kinh lá đơn thuộc họ Cỏ roi ngựa.',
    natureTaste: 'Vị cay, đắng; Tính hơi hàn',
    meridians: 'Can, Vị, Bàng quang',
    effects: ['Tán phong giải nhiệt', 'Thanh lợi đầu mục'],
    indications: [
      'Cảm mạo phong nhiệt, đau đầu.',
      'Mắt đỏ nhiều nước mắt, mắt mờ không rõ, lợi (nướu) răng sưng đau.',
      'Chóng mặt hoa mắt.',
    ],
    dosage: '8 – 12g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-26-img-1.png',
    examTip:
      'Mạn kinh tử quy kinh Can, VỊ, BÀNG QUANG (không quy kinh Phế!). Nhờ vào kinh Vị nên trị được LỢI (NƯỚU) RĂNG SƯNG ĐAU; vào Can & Bàng quang nên trị đau đầu, mắt đỏ nhiều nước mắt.',
  },
  {
    id: 'pn-7-sai-ho',
    order: 7,
    slideNumber: 'Slide 27',
    group: 'phong-nhiet',
    name: 'Sài hồ',
    hanzi: '柴胡',
    scientificName: 'Radix Bupleuri',
    partUsed: 'Rễ phơi khô của cây Bắc Sài hồ, họ Hoa tán.',
    natureTaste: 'Vị cay, đắng; Tính hơi hàn',
    meridians: 'Can, Đởm, Phế',
    effects: ['Sơ tán giải nhiệt (hòa giải thiếu dương)', 'Sơ can giải uất', 'Thăng cử dương khí'],
    indications: [
      'Cảm mạo phát nhiệt, HÀN NHIỆT VÃNG LAI (lúc nóng lúc lạnh – chứng Thiếu dương bán biểu bán lý).',
      'Can khí uất trệ, ngực sườn trướng đau, kinh nguyệt không đều.',
      'Khí hư hạ hãm: sa dạ dày, sa thận, sa tử cung, tiêu chảy lâu ngày gây sa trực tràng.',
    ],
    dosage: '8 – 16g / ngày',
    contraindications: 'Can phong nội động, âm hư hỏa vượng.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-27-img-1.png',
    examTip:
      '3 dấu ấn độc quyền của Sài hồ: (1) Quy kinh CAN, ĐỞM, Phế; (2) Trị HÀN NHIỆT VÃNG LAI & ngực sườn đầy tức; (3) Sơ can giải uất + THĂNG CỬ DƯƠNG KHÍ (trị các chứng sa tạng phủ: sa dạ dày, tử cung, trực tràng).',
  },
  {
    id: 'pn-8-thang-ma',
    order: 8,
    slideNumber: 'Slide 28',
    group: 'phong-nhiet',
    name: 'Thăng ma',
    hanzi: '升麻',
    scientificName: 'Rhizoma Cimicifugae',
    partUsed: 'Thân rễ phơi khô của các loài Thăng ma.',
    natureTaste: 'Vị cay, đắng; Tính bình, HƠI ĐỘC',
    meridians: 'Tỳ, Vị, Phế, Đại trường',
    effects: ['Giải biểu', 'Thăng thanh, giáng trọc (thăng dương cử hãm)', 'Tán phong giải độc (thấu chẩn)'],
    indications: [
      'Làm thuốc giải độc, trừ ôn dịch, chướng khí.',
      'Trúng độc gây đau bụng, sốt rét, lở cổ họng.',
    ],
    dosage: '4 – 8g / ngày',
    contraindications: 'Ma chẩn (sởi) đã phát; Âm hư hỏa vượng; Âm hư dương kháng.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-28-img-1.png',
    examTip:
      'Thăng ma có tính BÌNH, HƠI ĐỘC (trong slide), quy kinh Tỳ, Vị, Phế, Đại trường; phối hợp với Sài hồ trong bài Bổ trung ích khí để thăng dương. Kiêng kỵ: Ma chẩn (sởi) ĐÃ PHÁT!',
  },
  {
    id: 'pn-9-cat-can',
    order: 9,
    slideNumber: 'Slide 29',
    group: 'phong-nhiet',
    name: 'Cát căn',
    hanzi: '葛根',
    scientificName: 'Radix Puerariae thomsonii',
    partUsed: 'Rễ củ phơi khô của cây Cát căn / Phấn cát (Sắn dây).',
    natureTaste: 'Vị ngọt, cay; Tính bình',
    meridians: 'Tỳ và Vị',
    effects: ['Giải biểu, giải cơ (thư cân hoạt lạc vùng cổ gáy)', 'Giải độc (thấu chẩn)', 'Sinh tân chỉ khát (thăng dương chỉ tả)'],
    indications: [
      'Biểu chứng kèm theo triệu chứng miệng khát, đau đầu nhức đầu (cổ gáy cứng đau).',
      'Điều trị tiết tả (tiêu chảy), lỵ.',
      'Chứng đậu chẩn (sởi) mới phát.',
    ],
    dosage: '4 – 24g / ngày',
    contraindications: 'Đau đầu do bệnh ở kinh Thái dương nhưng chưa truyền vào kinh Dương minh.',
    specialNote: 'Chú ý của Giảng viên trên Slide 29: Cát căn ở Việt Nam và Cát căn ở Trung Quốc là 2 loài khác nhau!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-29-img-1.png',
    examTip:
      'Cát căn quy kinh TỲ, VỊ (không vào Phế!), tính BÌNH, nổi tiếng với công năng GIẢI CƠ, SINH TÂN CHỈ KHÁT và trị TIẾT TẢ, LỴ. Đặc biệt nhớ câu chú ý trên slide: Cát căn ở VN và TQ là 2 loài khác nhau!',
  },
  {
    id: 'pn-10-phu-binh',
    order: 10,
    slideNumber: 'Slide 30',
    group: 'phong-nhiet',
    name: 'Phù bình',
    hanzi: '浮萍',
    scientificName: 'Herba Pistiae',
    partUsed: 'Toàn cây phơi sấy khô của cây Bèo cái thuộc họ Ráy.',
    natureTaste: 'Vị cay; Tính hàn',
    meridians: 'Phế và Thận',
    effects: ['Tiêu viêm, giải độc (thấu chẩn, khu phong chỉ ngứa)', 'Lợi thủy (tiêu thũng)', 'Bình suyễn'],
    indications: [
      'Sởi ở thời kỳ đầu.',
      'Viêm thận cấp tính gây phù nề.',
      'Bệnh ngoài da như eczema, mụn nhọt, mẩn ngứa.',
      'Ho, hen suyễn; giúp thông kinh lợi tiểu.',
    ],
    dosage: '8 – 16g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-2/slide-30-img-1.png',
    examTip:
      'Phù bình là cây BÈO CÁI (Herba Pistiae, họ Ráy), quy kinh Phế & THẬN → là vị thuốc duy nhất trong nhóm Phát tán phong nhiệt có tác dụng LỢI THỦY, BÌNH SUYỄN trị viêm thận cấp gây phù nề & eczema mẩn ngứa!',
  },
];

export const BAI2_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Đại cương Thuốc giải biểu',
    question: 'Định nghĩa, cơ chế tác dụng và câu kinh điển trong Hoàng Đế Nội Kinh về thuốc giải biểu là gì?',
    answer:
      '• Định nghĩa: Thuốc có tác dụng phát tán, phát hãn, đưa ngoại tà (phong, hàn, thấp, nhiệt) ra ngoài bằng đường mồ hôi, chữa bệnh còn ở biểu không cho xâm nhập vào lý.\n• Cơ chế: Vị cay, tính khinh thanh và thăng phù, quy kinh Phế và Bàng quang → gây ra mồ hôi đưa tà khí ra ngoài.\n• Hoàng Đế Nội Kinh: "Kỳ tại bì giả, hãn nhi phát chi" (Bệnh còn ở ngoài da, phải làm cho ra mồ hôi mà phát tán đi).',
  },
  {
    id: 2,
    category: 'Lưu ý sử dụng & Sắc thuốc',
    question: '3 nguyên tắc lưu ý bắt buộc khi sử dụng và sắc thuốc giải biểu là gì?',
    answer:
      '1. Tránh phát hãn quá đà: Ra mồ hôi quá nhiều sẽ gây mất tân dịch và hao tổn dương khí.\n2. Thận trọng: Người bị Tự hãn, Đạo hãn, lâm chứng, hoặc mất máu.\n3. Quy tắc sắc thuốc: Đa số chứa nhiều tinh dầu thơm dễ bay hơi ⇒ KHÔNG ĐƯỢC SẮC QUÁ LÂU (sắc lửa to thời gian ngắn).',
  },
  {
    id: 3,
    category: 'Phân biệt 2 nhóm Giải biểu',
    question: 'So sánh đặc điểm Tính vị và Biểu chứng chủ trị của Thuốc phát tán phong hàn vs Thuốc phát tán phong nhiệt?',
    answer:
      '• Phát tán phong hàn (Tân ôn giải biểu): Vị cay, tính ấm → Trị phong hàn biểu chứng (sợ lạnh nhiều, sốt nhẹ, không mồ hôi, đầu thân đau mỏi, nước mũi trong, rêu lưỡi trắng mỏng, mạch phù khẩn).\n• Phát tán phong nhiệt (Tân lương giải biểu): Vị cay, tính mát/lạnh → Trị phong nhiệt biểu chứng & ôn bệnh sơ khởi (sốt cao, hơi sợ gió lạnh, họng khô miệng khát, mắt đỏ, đầu mép lưỡi đỏ, rêu lưỡi mỏng vàng, mạch phù sác).',
  },
  {
    id: 4,
    category: 'Ma hoàng vs Quế chi vs Hương nhu',
    question: 'So sánh công năng và chỉ định đặc trưng của Ma hoàng, Quế chi và Hương nhu?',
    answer:
      '• Ma hoàng (4–12g, bỏ đốt): Phát hãn giải biểu mạnh nhất (biểu thực), tuyên phế bình suyễn (ho hen), lợi niệu tiêu thũng.\n• Quế chi (4–20g, vào Phế/Tâm/Bàng quang): Phát hãn giải biểu, thông kinh lạc, trợ dương khí.\n• Hương nhu (4–12g, "Ma hoàng mùa hạ"): Phát hãn giải biểu, hóa thấp hòa trung (đau bụng tiêu chảy nôn ói), lợi niệu tiêu thũng.',
  },
  {
    id: 5,
    category: 'Tử tô diệp vs Sinh khương',
    question: 'Tử tô diệp và Sinh khương có điểm chung và điểm riêng nổi bật nào trong cấp cứu ngộ độc thức ăn và thai kỳ?',
    answer:
      '• Điểm chung: Đều giải biểu tán hàn, cầm nôn và giải độc hải sản (tôm, cua, cá).\n• Tử tô diệp (4–12g, Phế/Tỳ): Hành khí khoan hung, AN THAI (trị động thai), giải độc cua cá.\n• Sinh khương (4–8g, Phế/Tỳ/Vị): Ôn phế tiêu đờm, ôn trung chỉ ẩu ("thánh dược cầm nôn"), trị dị ứng tôm cua.',
  },
  {
    id: 6,
    category: 'Kinh giới – Phòng phong – Khương hoạt – Bạch chỉ',
    question: 'Điểm nhận diện nhanh của Kinh giới, Phòng phong, Khương hoạt và Bạch chỉ khi làm trắc nghiệm?',
    answer:
      '• Kinh giới (Phế, Can): Giải biểu tán phong, thúc mọc ban chẩn (sởi), tiêu mụn nhọt giai đoạn đầu.\n• Phòng phong (Bàng quang, Can): Vị cay ngọt ấm, trừ phong thấp, GIẢI KINH (chống co giật).\n• Khương hoạt (3–9g, Bàng quang/Can/Thận): Đau nhức xương khớp thiên về NỬA NGƯỜI TRÊN.\n• Bạch chỉ (Phế/Vị/Đại trường): Nhức đầu vùng trán, đau răng, tiêu thũng bài nùng, bạch đới, rắn cắn.',
  },
  {
    id: 7,
    category: 'Tế tân – Thương nhĩ tử – Tân di',
    question: 'Ba vị thuốc phát tán phong hàn nào chuyên trị bệnh lý vùng mũi xoang (nghẹt mũi, tỵ uyên) và lưu ý đặc biệt về Tế tân?',
    answer:
      '• Thương nhĩ tử (Quả Ké đầu ngựa, 6–12g): Vị ngọt tính ấm, thông tỵ khiếu (trị tỵ uyên, tỵ bế), trừ phong thấp.\n• Tân di (Búp hoa Mộc lan, 4–8g): Vị cay ấm, thông tỵ khiếu, trị viêm mũi dị ứng do lạnh.\n• Tế tân (Rễ Asarum, 1–4g): Có độc ít (liều thấp nhất 1–4g/ngày), ôn phế hóa ẩm, khứ phong chỉ thống, CẤM DÙNG VỚI LÊ LÔ!',
  },
  {
    id: 8,
    category: 'Thông bạch & Hồ tuy',
    question: 'Công năng đặc hiệu và liều dùng đáng chú ý của Thông bạch (hành) và Hồ tuy (rau mùi)?',
    answer:
      '• Thông bạch (Allium fistulosum, 4–40g/ngày – liều cao nhất): Tán phong hàn, TÁN HÀN THÔNG DƯƠNG (trị cảm phong hàn và chứng Âm thịnh cách dương).\n• Hồ tuy (Herba Coriandri Saviti, 4–8g/ngày): Phát biểu thấu chẩn (trị sởi mọc không đều) và khai vị tiêu thực (ăn không tiêu).',
  },
  {
    id: 9,
    category: 'Bạc hà – Ngưu bàng tử – Thuyền thoái',
    question: 'Phân biệt công năng đặc biệt của Bạc hà, Ngưu bàng tử và Thuyền thoái trong nhóm Phát tán phong nhiệt?',
    answer:
      '• Bạc hà (Phế, Can): Phát tán phong nhiệt, thanh lợi đầu mục, mát họng, thấu chẩn, SƠ CAN LÝ KHÍ.\n• Ngưu bàng tử (Phế, Vị): Giải biểu, giải độc, lợi yết hầu, NHUẬN TRƯỜNG THÔNG TIỆN.\n• Thuyền thoái (Xác ve sầu, vị MẶN tính hàn, Can/Phế): Tán phong thanh nhiệt, TRẤN KINH (trẻ em kinh giật, uốn ván), trị mất tiếng/khàn tiếng, mắt có mộng thịt (kiêng phụ nữ có thai).',
  },
  {
    id: 10,
    category: 'Tang diệp – Cúc hoa – Mạn kinh tử',
    question: 'Ba vị thuốc phát tán phong nhiệt nào đều có tác dụng làm sáng mắt / thanh lợi đầu mục và cách phân biệt chúng?',
    answer:
      '• Tang diệp (Lá dâu, Phế/Can): Sơ tán phong nhiệt, THANH PHẾ NHUẬN TÁO (trị ho táo nhiệt), bình ức Can dương, thanh Can minh mục.\n• Cúc hoa (Phế/Can): Tán phong nhiệt, thanh Can minh mục, THANH NHIỆT GIẢI ĐỘC (trị đau mắt đỏ, tăng huyết áp, mụn nhọt).\n• Mạn kinh tử (Can/Vị/Bàng quang): Tán phong giải nhiệt, thanh lợi đầu mục (trị đau đầu, mắt đỏ nhiều nước mắt, LỢI RĂNG SƯNG ĐAU).',
  },
  {
    id: 11,
    category: 'Sài hồ – Thăng ma – Cát căn',
    question: 'So sánh bộ ba có xu hướng thăng đề / giải cơ: Sài hồ, Thăng ma và Cát căn?',
    answer:
      '• Sài hồ (Can, Đởm, Phế): Sơ tán giải nhiệt (HÀN NHIỆT VÃNG LAI), sơ can giải uất, THĂNG CỬ DƯƠNG KHÍ (trị sa dạ dày, sa tử cung, sa trực tràng).\n• Thăng ma (Tỳ, Vị, Phế, Đại trường; tính bình, hơi độc): Giải biểu, thăng thanh giáng trọc, tán phong giải độc (kiêng khi sởi đã phát).\n• Cát căn (Tỳ, Vị; tính bình): Giải biểu, GIẢI CƠ, SINH TÂN CHỈ KHÁT, trị tiết tả và lỵ. (Lưu ý: Cát căn ở VN và TQ là 2 loài khác nhau).',
  },
  {
    id: 12,
    category: 'Phù bình (Bèo cái)',
    question: 'Vị thuốc nào trong nhóm Phát tán phong nhiệt vừa trị sởi thời kỳ đầu vừa lợi thủy tiêu thũng và bình suyễn?',
    answer:
      '• Phù bình (Herba Pistiae – Toàn cây Bèo cái họ Ráy): Vị cay, tính hàn, quy kinh Phế và Thận.\n• Tác dụng: Tiêu viêm, giải độc, LỢI THỦY, BÌNH SUYỄN.\n• Chỉ định: Sởi thời kỳ đầu, viêm thận cấp tính gây phù nề, eczema/mẩn ngứa ngoài da, ho hen suyễn. Liều 8–16g/ngày.',
  },
];
