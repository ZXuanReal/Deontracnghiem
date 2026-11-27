import { FlashcardItem, HerbLectureItem } from './bai2ThuocGiaiBieuData';

export interface Bai13HerbItem extends HerbLectureItem {
  subGroup: 'khu-u' | 'luong-huyet' | 'on-kinh';
  aliases?: string;
  preparation?: string;
}

// ============================================================================
// PHẦN MỞ ĐẦU: TỪ VỰNG GIẢI PHẪU & VÍ DỤ DANH PHÁP DƯỢC LIỆU (SLIDES 2 – 13)
// ============================================================================
export const BAI13_NOMENCLATURE_PARTS = [
  { term: 'Radix', meaning: 'Rễ', example: 'Radix Ginseng – Rễ/củ nhân sâm', group: 'Hệ gốc & thân' },
  { term: 'Rhizoma', meaning: 'Thân rễ, củ', example: 'Rhizoma Coptidis – Hoàng liên', group: 'Hệ gốc & thân' },
  { term: 'Cortex', meaning: 'Vỏ thân/rễ', example: 'Cortex Cinnamomi – Nhục quế', group: 'Hệ gốc & thân' },
  { term: 'Lignum', meaning: 'Gỗ, lõi gỗ', example: 'Lignum Sappan – Tô mộc', group: 'Hệ gốc & thân' },
  { term: 'Herba', meaning: 'Toàn cây trên mặt đất', example: 'Herba Menthae – Bạc hà', group: 'Hệ tán & sinh sản' },
  { term: 'Folium', meaning: 'Lá', example: 'Folium Sennae – Phan tả diệp', group: 'Hệ tán & sinh sản' },
  { term: 'Flos', meaning: 'Hoa', example: 'Flos Carthami – Hồng hoa', group: 'Hệ tán & sinh sản' },
  { term: 'Fructus', meaning: 'Quả', example: 'Fructus Lycii – Kỷ tử', group: 'Hệ tán & sinh sản' },
  { term: 'Pericarpium', meaning: 'Vỏ quả', example: 'Pericarpium Citri reticulatae – Trần bì', group: 'Hệ tán & sinh sản' },
  { term: 'Semen', meaning: 'Hạt', example: 'Semen Armeniacae amarum – Khổ hạnh nhân', group: 'Hệ tán & sinh sản' },
];

export const BAI13_NOMENCLATURE_EXAMPLES = [
  {
    slide: 'Slide 9',
    herb: 'Bạch Thược',
    latin: 'Radix Paeoniae lactiflorae',
    breakdown: 'Radix (Rễ củ) + Paeoniae (Chi Mẫu đơn/Thược dược) + lactiflorae (Hoa màu trắng sữa)',
    meaning: 'Rễ củ của loài thược dược có hoa màu trắng sữa (Paeonia lactiflora Pall.).',
  },
  {
    slide: 'Slide 10',
    herb: 'Sâm Ngọc Linh',
    latin: 'Radix et Rhizoma Panacis vietnamensis',
    breakdown: 'Radix et Rhizoma (Đa bộ phận: Rễ & thân rễ) + Panacis (Chi Nhân sâm) + vietnamensis (Đặc hữu Việt Nam)',
    meaning: 'Toàn bộ hệ rễ và thân rễ của loài nhân sâm đặc hữu Việt Nam (Panax vietnamensis Ha et Grushv.).',
  },
  {
    slide: 'Slide 11',
    herb: 'Trần Bì',
    latin: 'Pericarpium Citri reticulatae',
    breakdown: 'Pericarpium (Vỏ quả ngoài) + Citri (Chi Cam chanh) + reticulatae (Có vân/cấu trúc dạng mạng lưới)',
    meaning: 'Vỏ ngoài của quả quýt (Citrus reticulata Blanco), nơi chứa các túi tinh dầu cấu trúc mắt lưới.',
  },
  {
    slide: 'Slide 12',
    herb: 'Hoàng Liên (Rút gọn)',
    latin: 'Rhizoma Coptidis',
    breakdown: 'Rhizoma (Thân rễ) + Coptidis (Chi Hoàng liên) + [Không chỉ định tên loài cụ thể]',
    meaning: 'Thân rễ của các loài thuộc chi Coptis — dùng chung nhiều loài cùng chi có dược tính tương đương.',
  },
];

// ============================================================================
// NHÓM 1: KHỨ Ứ CHỈ HUYẾT & CHẾ PHẨM SAO THAN (7 VỊ • SLIDES 16 – 21)
// ============================================================================
export const BAI13_KHU_U_HERBS: Bai13HerbItem[] = [
  {
    id: 'ch-1-tam-that',
    order: 1,
    slideNumber: 'Slide 17',
    group: 'phong-han',
    subGroup: 'khu-u',
    name: 'Tam thất',
    hanzi: '三七',
    scientificName: 'Radix Panacis notoginseng (hoặc Radix et Rhizoma Panacis notoginseng / Panax Pseudo-ginseng)',
    partUsed: 'Rễ hoặc rễ và thân rễ cây Tam thất.',
    natureTaste: 'Vị ngọt, đắng; Tính ấm',
    meridians: 'Can, Vị (Tâm)',
    effects: [
      'Hóa ứ chỉ huyết (Đặc điểm nổi bật nhất: Cầm máu không để lại huyết ứ trệ, hóa ứ không làm tổn thương huyết mới)',
      'Hoạt huyết định thống (Thông mạch, tiêu ứ gây đau)',
      'Bổ huyết, tiêu thũng (Bồi bổ huyết hư khi dùng chín)',
    ],
    indications: [
      'Chữa chảy máu: Ho/nôn ra máu, lỵ, rong kinh, chấn thương (rắc bột).',
      'Đau do sung huyết: Đau dạ dày, thống kinh, ngã sưng đau.',
      'Hung tý (Bệnh mạch vành): Cải thiện tuần hoàn mạch vành, giảm đau thắt ngực (Phối ngũ: Đan sâm, Hồng hoa).',
    ],
    dosage: '1,5 – 6 g/ngày (tán bột)',
    contraindications:
      'Người dị ứng Tam thất. Theo dõi sát chỉ số đông máu nếu đang dùng thuốc chống đông liều cao. Tuyệt đối cấm dạng sống cho phụ nữ có thai (Slide 31).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-13/slide-17.jpg',
    examTip:
      'Tam thất (Ngọt, Đắng, Ấm; Can–Vị–Tâm; 1,5–6 g/ngày tán bột) có tác dụng "hóa ứ, định thống mạnh nhất", cầm máu không lưu ứ; dùng chín bổ huyết; phối Đan sâm + Hồng hoa trị hung tý!',
  },
  {
    id: 'ch-2-bach-cap',
    order: 2,
    slideNumber: 'Slide 18',
    group: 'phong-nhiet',
    subGroup: 'khu-u',
    name: 'Bạch cập',
    hanzi: '白及',
    scientificName: 'Rhizoma Bletillae (Bletilla striata)',
    partUsed: 'Thân rễ (củ) cây Bạch cập.',
    natureTaste: 'Vị đắng, ngọt, sáp; Tính hơi lạnh',
    meridians: 'Can, Phế, Vị',
    effects: [
      'Bổ phế liễm huyết (Chữa xuất huyết hô hấp, tiêu hóa)',
      'Sinh cơ (Kích thích liền da, mọc tổ chức hạt mạnh mẽ)',
      'Tiêu viêm (Chống sung huyết do viêm nhiễm cơ, tuyến vú)',
    ],
    indications: [
      'Hô hấp: Ho ra máu do lao phổi, áp-xe phổi.',
      'Tiêu hóa: Nôn ra máu do loét dạ dày tá tràng.',
      'Ngoại khoa / Làm liền da: Rắc bột Bạch cập độc vị hoặc trộn Thạch cao lên vết thương hở, nhọt vỡ.',
    ],
    dosage: '4 – 20 g/ngày',
    contraindications:
      'Tuyệt đối KHÔNG dùng sống cho phụ nữ có thai (hoạt huyết mạnh gây động thai). Âm hư hỏa vượng, xuất huyết do huyết nhiệt đơn thuần.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-13/slide-18.jpg',
    examTip:
      'Bạch cập (Rhizoma Bletillae; Đắng, Ngọt, Sáp, Hơi lạnh; Can–Phế–Vị; 4–20 g): chuyên trị ho máu lao phổi, nôn máu loét dạ dày và SINH CƠ LIỀN DA cực mạnh (rắc ngoài/trộn Thạch cao)!',
  },
  {
    id: 'ch-3-bo-hoang',
    order: 3,
    slideNumber: 'Slides 19 & 21',
    group: 'phong-han',
    subGroup: 'khu-u',
    name: 'Bồ hoàng',
    hanzi: '蒲黄',
    aliases: 'Cỏ nến',
    scientificName: 'Pollen Typhae',
    partUsed: 'Phấn hoa phơi khô của cây Cỏ nến.',
    natureTaste: 'Vị đắng chát; Tính bình',
    meridians: 'Tâm, Can, Vị',
    effects: [
      'Sao than thì chỉ huyết; Dùng sống thì hành huyết',
      'Lợi niệu thông lâm, trục huyết ứ Bàng quang',
    ],
    indications: [
      'Sở trường Hạ tiêu & Phụ khoa: Băng huyết, rong kinh, đau bụng kinh có máu cục; nôn máu, chảy máu cam.',
      'Phụ khoa / Hung tý: Phối Ngũ linh chi (bài Thất Tiếu Tán) trị rong kinh, huyết cục, đau thắt ngực.',
    ],
    dosage: '6 – 10 g/ngày',
    contraindications:
      'Cấm dùng Sinh bồ hoàng (dạng sống) cho phụ nữ có thai (gây co bóp tử cung sảy thai).',
    preparation: 'Sao than (chỉ huyết) vs Dùng sống (hành huyết).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-13/slide-19.jpg',
    examTip:
      'Bồ hoàng (Pollen Typhae; 6–10 g): "SAO THAN THÌ CHỈ HUYẾT, DÙNG SỐNG THÌ HÀNH HUYẾT"; sở trường Hạ tiêu & Phụ khoa (bài Thất Tiếu Tán phối Ngũ linh chi); CẤM Sinh bồ hoàng cho thai phụ!',
  },
  {
    id: 'ch-4-ngau-tiet',
    order: 4,
    slideNumber: 'Slides 19 & 21',
    group: 'phong-han',
    subGroup: 'khu-u',
    name: 'Ngẫu tiết',
    hanzi: '藕节',
    aliases: 'Ngó sen',
    scientificName: 'Nodus Nelumbinis',
    partUsed: 'Đốt ngó sen (thân rễ sen).',
    natureTaste: 'Vị đắng chát; Tính bình',
    meridians: 'Tâm, Can, Vị',
    effects: [
      'Thu liễm chỉ huyết (cầm máu mạnh diện rộng Thượng – Trung – Hạ tiêu)',
      'Chỉ huyết bất lưu ứ (tuyệt đối không giữ máu ứ; sở trường Thượng/Trung tiêu)',
    ],
    indications: [
      'Khái huyết (ho ra máu do lao phổi), nục huyết (chảy máu cam), ẩu huyết (nôn máu do loét dạ dày), tiểu máu.',
      'Cầm máu đa cơ quan: Phối Bạch cập, Tiểu kế, Trắc bách diệp; phối Bạch mao căn (nếu tiểu ra máu).',
    ],
    dosage: '10 – 30 g/ngày',
    contraindications:
      'Xuất huyết do thực nhiệt mới khởi phát cấm dùng độc vị sao than (phải phối Sinh địa, Hoàng cầm).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-13/slide-21.jpg',
    examTip:
      'Ngẫu tiết (Ngó sen – Nodus Nelumbinis; 10–30 g) sở trường Thượng/Trung tiêu, cầm máu mạnh không lưu ứ; nhiệt bốc mạnh không dùng đơn độc sao than!',
  },
  {
    id: 'ch-5-huyet-du',
    order: 5,
    slideNumber: 'Slide 20',
    group: 'phong-han',
    subGroup: 'khu-u',
    name: 'Huyết dư',
    hanzi: '血余炭',
    aliases: 'Tóc đốt thành than (Nung tồn tính)',
    scientificName: 'Crinis Carbonisatus',
    partUsed: 'Tóc người đã rửa sạch kiềm, đốt thành than tồn tính.',
    natureTaste: 'Vị đắng; Tính bình',
    meridians: 'Can, Vị',
    effects: ['Tán ứ chỉ huyết', 'Lợi niệu', 'Sinh cơ liền da'],
    indications: [
      'Chảy máu ruột, đại tiểu tiện ra máu.',
      'Bí tiểu, hoàng đản nhiễm trùng.',
      'Sinh cơ liền da ngoài da.',
    ],
    dosage: '6 – 12 g/ngày',
    contraindications: 'Tuyệt đối KHÔNG uống tóc sống (gây nôn, tắc ruột).',
    preparation: 'Bắt buộc chế biến thành than (Nung tồn tính).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-13/slide-20.jpg',
    examTip:
      'Huyết dư (Crinis Carbonisatus; Đắng, Bình; Can, Vị; 6–12 g): vừa tán ứ chỉ huyết vừa LỢI NIỆU, sinh cơ; tuyệt đối không uống tóc sống!',
  },
  {
    id: 'ch-6-tong-lu',
    order: 6,
    slideNumber: 'Slide 20',
    group: 'phong-han',
    subGroup: 'khu-u',
    name: 'Tông lư',
    hanzi: '棕榈炭',
    aliases: 'Bẹ móc phơi khô (Sao than)',
    scientificName: 'Petiolus Trachycarpi',
    partUsed: 'Bẹ lá (bẹ móc) của cây Móc phơi khô, sao than.',
    natureTaste: 'Vị đắng, sáp; Tính bình',
    meridians: 'Phế, Can, Đại trường',
    effects: ['Thu liễm chỉ huyết cực mạnh (chuyên biệt Hạ tiêu)'],
    indications: [
      'Chuyên biệt cho Băng lậu hạ huyết, đại/tiểu tiện ra máu.',
      'Tiêu chảy mạn tính, đới hạ.',
    ],
    dosage: '4 – 12 g/ngày',
    contraindications:
      'Cấm dùng khi còn ứ trệ (máu cục, đau bụng cự án) để tránh "bế môn lưu khấu".',
    preparation: 'Sao than tồn tính.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-13/slide-20.jpg',
    examTip:
      'Tông lư (Bẹ móc – Petiolus Trachycarpi; Đắng Sáp, Bình; Phế–Can–Đại trường; 4–12 g): thu liễm cực mạnh Hạ tiêu; CẤM khi còn ứ trệ tránh "BẾ MÔN LƯU KHẤU"!',
  },
  {
    id: 'ch-7-bach-thao-suong',
    order: 7,
    slideNumber: 'Slide 20',
    group: 'phong-han',
    subGroup: 'khu-u',
    name: 'Bách thảo sương',
    hanzi: '百草霜',
    aliases: 'Muội nồi đất rơm rạ (Sao than)',
    scientificName: 'Pulvis Fumi Carbonisatus',
    partUsed: 'Muội than bám dưới đáy nồi đun bằng rơm rạ/cỏ cây.',
    natureTaste: 'Vị cay; Tính ấm',
    meridians: 'Phế, Đại trường',
    effects: ['Tiêu tích tán kết', 'Thanh nhiệt tiêu độc sinh cơ', 'Chỉ huyết'],
    indications: [
      'Nôn ra máu, chảy máu chân răng.',
      'Lỵ, ứ đọng thức ăn.',
    ],
    dosage: '2 – 4 g/ngày',
    contraindications:
      'Cấm dùng mồ hóng từ than bùn / cao su (độc hại hydrocarbon).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-13/slide-20.jpg',
    examTip:
      'Bách thảo sương (Muội nồi đất rơm rạ – Pulvis Fumi Carbonisatus; Cay, Ấm; 2–4 g): tiêu tích tán kết, trị nôn máu, chảy máu chân răng, lỵ — CẤM lấy từ than bùn/cao su!',
  },
];

// ============================================================================
// NHÓM 2: LƯƠNG HUYẾT CHỈ HUYẾT – TRỊ VIÊM NHIỄM / NHIỆT ĐỘC (5 VỊ • SLIDES 22 – 27)
// ============================================================================
export const BAI13_LUONG_HUYET_HERBS: Bai13HerbItem[] = [
  {
    id: 'ch-8-trac-bach-diep',
    order: 8,
    slideNumber: 'Slide 23',
    group: 'phong-nhiet',
    subGroup: 'luong-huyet',
    name: 'Trắc bách diệp',
    hanzi: '侧柏叶',
    scientificName: 'Cacumen Platycladi Carbonisatum',
    partUsed: 'Cành nhỏ mang lá của cây Trắc bách (cầm máu thì sao đen).',
    natureTaste: 'Vị đắng, sáp; Tính lạnh',
    meridians: 'Phế, Can, Đại trường',
    effects: [
      'Lương huyết chỉ huyết (vị thuốc toàn diện cho hầu hết chứng xuất huyết do nhiệt; cầm máu thì sao đen)',
      'Hóa đàm chỉ khái (thanh phế nhiệt, làm loãng đờm nhớt, giảm ho)',
    ],
    indications: [
      'Hô hấp: Ho máu, chảy máu cam do sốt.',
      'Tiêu hóa / Phụ khoa: Trĩ nhiệt, băng lậu do nhiệt, khí hư do nhiễm trùng.',
      'Bài Tứ Sinh Hoàn: Phối Hà diệp, Ngải diệp, Sinh địa (trị xuất huyết cấp do nhiệt).',
    ],
    dosage: '4 – 24 g/ngày',
    contraindications:
      'Cấm dùng dạng sống cho người xuất huyết do Hư hàn (tỳ thận dương hư, máu nhạt màu, chân tay lạnh). Tỳ vị hư yếu, tiêu chảy không dùng liều cao dài ngày.',
    preparation: 'Cầm máu dùng dạng sao đen (Thán).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-13/slide-23.jpg',
    examTip:
      'Trắc bách diệp (Đắng Sáp, Lạnh; Phế–Can–Đại trường; 4–24 g): vừa chỉ huyết toàn diện vừa HÓA ĐÀM CHỈ KHÁI; nhớ bài TỨ SINH HOÀN (Hà diệp, Ngải diệp, Sinh địa, Trắc bách diệp)!',
  },
  {
    id: 'ch-9-hoa-hoe',
    order: 9,
    slideNumber: 'Slide 24',
    group: 'phong-nhiet',
    subGroup: 'luong-huyet',
    name: 'Hoa hòe',
    hanzi: '槐花',
    scientificName: 'Flos Sophorae japonicae',
    partUsed: 'Nụ hoa phơi hoặc sấy khô (Hòe mễ) của cây Hòe.',
    natureTaste: 'Vị đắng; Tính lạnh',
    meridians: 'Can, Đại trường',
    effects: [
      'Lương huyết chỉ huyết (Hạ tiêu: thế mạnh tuyệt đối xuất huyết đại trực tràng, trĩ)',
      'Thanh can tả hỏa (giáng hỏa, mát mắt, hạ huyết áp)',
      'Bảo vệ thành mạch (giàu Rutin, giảm độ giòn mao mạch)',
    ],
    indications: [
      'Hòe Hoa Tán: Phối Trắc bách diệp thán, Kinh giới tuệ thán, Chỉ xác (đặc trị trĩ / đại tiện ra máu đỏ tươi).',
      'Hạ huyết áp & phòng tai biến/xuất huyết võng mạc: Phối Hạ khô thảo, Cúc hoa, Quyết minh tử sao (hãm trà).',
    ],
    dosage: '6 – 12 g/ngày',
    contraindications:
      'Cấm dùng sống cho người Tỳ vị hư hàn, huyết áp thấp. Thận trọng phụ nữ có thai (quả hòe kích thích tử cung).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-13/slide-24.jpg',
    examTip:
      'Hoa hòe (Flos Sophorae japonicae; Đắng, Lạnh; Can–Đại trường; 6–12 g): GIÀU RUTIN bảo vệ thành mạch, thế mạnh tuyệt đối xuất huyết Hạ tiêu (trĩ, đại tiện máu đỏ tươi — Hòe Hoa Tán) & hạ huyết áp!',
  },
  {
    id: 'ch-10-co-nho-noi',
    order: 10,
    slideNumber: 'Slide 25 (Cột 1) & 27',
    group: 'phong-nhiet',
    subGroup: 'luong-huyet',
    name: 'Cỏ nhọ nồi',
    hanzi: '墨旱莲',
    aliases: 'Hạn liên thảo • Vừa thanh vừa bổ',
    scientificName: 'Herba Ecliptae',
    partUsed: 'Toàn cây trên mặt đất của cây Cỏ nhọ nồi.',
    natureTaste: 'Vị ngọt, chua; Tính mát',
    meridians: 'Can, Thận',
    effects: [
      'Lương huyết chỉ huyết (cầm máu nhưng mang tính tư bổ, không gây táo)',
      'Tư bổ Can Thận Âm',
      'Ô phát ích nhãn (đen tóc, sáng mắt)',
    ],
    indications: [
      'Băng lậu / xuất huyết do âm hư huyết nhiệt.',
      'Sốt xuất huyết: Phối Rau má, Cỏ mần trầu (dùng nước cốt tươi).',
    ],
    dosage: '6 – 12 g/ngày',
    contraindications: 'Tỳ thận dương hư, đang cảm mạo phong hàn.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-13/slide-25.jpg',
    examTip:
      'Cỏ nhọ nồi (Herba Ecliptae; Ngọt, Chua, Mát; Can–Thận; 6–12 g): vừa lương huyết vừa TƯ BỔ CAN THẬN ÂM không gây táo + Ô PHÁT ÍCH NHÃN (đen tóc, sáng mắt); sốt xuất huyết dùng tươi phối Rau má, Cỏ mần trầu!',
  },
  {
    id: 'ch-11-tay-thao',
    order: 11,
    slideNumber: 'Slide 25 (Cột 2) & 27',
    group: 'phong-nhiet',
    subGroup: 'luong-huyet',
    name: 'Tây thảo',
    hanzi: '茜草',
    aliases: 'Kèm huyết ứ & Đau nhức',
    scientificName: 'Radix et Rhizoma Rubiae',
    partUsed: 'Rễ và thân rễ cây Tây thảo (Thiến thảo).',
    natureTaste: 'Vị đắng; Tính mát',
    meridians: 'Can',
    effects: [
      'Lương huyết chỉ huyết',
      'Hoạt huyết thông kinh (giải quyết huyết nhiệt kèm ứ trệ mạch máu)',
    ],
    indications: [
      'Băng rong huyết có máu cục.',
      'Huyết ứ chấn thương tụ máu (Ngã đả bầm tím: Phối Đào nhân, Hồng hoa, Nhũ hương, Một dược).',
      'Phong thấp nhiệt tý (khớp sưng nóng đỏ).',
    ],
    dosage: '4 – 12 g/ngày',
    contraindications:
      'Cấm dùng dạng sống liều cao cho phụ nữ có thai. Xuất huyết do hư hàn.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-13/slide-25.jpg',
    examTip:
      'Tây thảo (Radix et Rhizoma Rubiae; Đắng, Mát; Can; 4–12 g): Tác động kép LƯƠNG HUYẾT + HOẠT HUYẾT THÔNG KINH → giải quyết huyết nhiệt kèm ứ trệ (rong huyết có máu cục, khớp sưng đỏ, ngã bầm tím)!',
  },
  {
    id: 'ch-12-bach-mao-can',
    order: 12,
    slideNumber: 'Slides 26 & 27',
    group: 'phong-nhiet',
    subGroup: 'luong-huyet',
    name: 'Rễ cỏ tranh / Bạch mao căn',
    hanzi: '白茅根',
    aliases: 'Kèm Thấp nhiệt & Lợi niệu',
    scientificName: 'Rhizoma Imperatae',
    partUsed: 'Thân rễ phơi khô của cây Cỏ tranh.',
    natureTaste: 'Vị ngọt (Cam); Tính hàn',
    meridians: 'Phế, Vị, Bàng quang',
    effects: [
      'Lương huyết chỉ huyết (huyết nhiệt vọng hành)',
      'Thanh nhiệt sinh tân (trừ nhiệt Phế – Vị, chỉ khát, trị vị nhiệt nấc khan)',
      'Lợi niệu thông lâm (dẫn nhiệt độc xuống đường tiểu, thanh nhiệt Bàng quang)',
    ],
    indications: [
      'Bàng quang thấp nhiệt (tiểu buốt/rắt/máu): Phối Xa tiền tử, Kim tiền thảo, Cù mạch.',
      'Phù thũng (viêm cầu thận): Phối Bạch truật, Phục linh bì, Trạch tả.',
      'Thanh phế chỉ khái (Phối Tang bạch bì, Tỳ bà diệp); Vị nhiệt nấc khan.',
    ],
    dosage: '4 – 12 g/ngày',
    contraindications:
      'Người tỳ vị hư hàn, tiểu đêm nhiều lần, tiểu không tự chủ do hư hàn. Thận trọng phụ nữ có thai khi dùng liều cao dài ngày.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-13/slide-26.jpg',
    examTip:
      'Bạch mao căn / Rễ cỏ tranh (Rhizoma Imperatae; Ngọt, Hàn; Phế–Vị–Bàng quang; 4–12 g): vừa lương huyết chỉ huyết, thanh nhiệt sinh tân (vị nhiệt nấc khan), vừa LỢI NIỆU THÔNG LÂM (tiểu máu, viêm cầu thận)!',
  },
];

// ============================================================================
// NHÓM 3: KIỆN TỲ NHIẾP HUYẾT / ÔN KINH – TRỊ KHÍ HƯ, HƯ HÀN (2 VỊ • SLIDES 28 – 30)
// ============================================================================
export const BAI13_ON_KINH_HERBS: Bai13HerbItem[] = [
  {
    id: 'ch-13-ngai-cuu',
    order: 13,
    slideNumber: 'Slide 29',
    group: 'phong-han',
    subGroup: 'on-kinh',
    name: 'Ngải cứu',
    hanzi: '艾叶',
    scientificName: 'Folium Artemisiae vulgaris (Artemisia vulgaris)',
    partUsed: 'Lá (Ngải diệp) phơi sấy khô của cây Ngải cứu.',
    natureTaste: 'Vị đắng, cay; Tính ấm',
    meridians: 'Can, Tỳ, Thận',
    effects: [
      'Ôn kinh chỉ huyết (làm ấm hạ tiêu, bào cung hư lạnh, cầm máu do hư hàn)',
      'Tán hàn chỉ thống & An thai (dưỡng huyết, an thai khi động thai do lạnh)',
      'Khu hàn táo thấp (xông, cứu ngải trừ phong thấp ngoài da)',
    ],
    indications: [
      'Giao Ngải Thang (đặc trị băng lậu mạn / rong kinh do Xung Nhâm bất cố): Phối A giao, Đương quy, Sinh địa, Bạch thược, Xuyên khung, Cam thảo.',
      'Động thai do lạnh, đau bụng kinh do hàn ngưng.',
    ],
    dosage: '4 – 12 g/ngày',
    contraindications:
      'CẤM TUYỆT ĐỐI: Người âm hư nội nhiệt, huyết nhiệt vọng hành (máu đỏ tươi, nóng bứt rứt, rêu lưỡi vàng khô); Cao huyết áp thể can hỏa vượng. Tránh dùng liều cao kéo dài (độc tính tinh dầu).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-13/slide-29.jpg',
    examTip:
      'Ngải cứu (Folium Artemisiae vulgaris; Đắng Cay, Ấm; Can–Tỳ–Thận; 4–12 g): Ôn kinh chỉ huyết & AN THAI do lạnh (bài GIAO NGẢI THANG); CẤM TUYỆT ĐỐI âm hư nội nhiệt, huyết nhiệt vọng hành & tăng huyết áp can hỏa vượng!',
  },
  {
    id: 'ch-14-o-tac-cot',
    order: 14,
    slideNumber: 'Slide 30',
    group: 'phong-han',
    subGroup: 'on-kinh',
    name: 'Ô tặc cốt',
    hanzi: '海螵蛸 (乌贼骨)',
    aliases: 'Mai mực',
    scientificName: 'Endoconcha Sepiae',
    partUsed: 'Mai của con mực nang đã phơi khô, bỏ lớp vỏ cứng ngoài.',
    natureTaste: 'Vị mặn; Tính ấm',
    meridians: 'Can, Thận',
    effects: [
      'Thu liễm chỉ huyết (gom giữ cầm máu mạnh cho xuất huyết mạn tính, băng lậu)',
      'Chế toan chỉ thống (trung hòa acid dạ dày, giảm đau viêm loét)',
      'Cố tinh chỉ đới & Sinh cơ (trị di tinh, khí hư loãng; rắc ngoài hút mủ sinh cơ)',
    ],
    indications: [
      'Viêm loét dạ dày (ợ chua, nôn máu): Bột Ô bối tán (phối Bối mẫu) hoặc Ô diên cam (phối Diên hồ sách, Cam thảo, Bạch cập).',
      'Di mộng tinh, khí hư: Phối Kim anh tử, Tang phiêu tiêu.',
    ],
    dosage: '6 – 12 g/ngày',
    contraindications:
      'Âm hư nội nhiệt, đại tiện táo bón kéo dài (tính sáp làm táo bón nặng thêm). Nhiệt chứng thực tà. Không dùng liều cao liên tục (gây cặn sỏi / trệ khí tiêu hóa).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-13/slide-30.jpg',
    examTip:
      'Ô tặc cốt (Mai mực – Endoconcha Sepiae; Mặn, Ấm; Can–Thận; 6–12 g): Thu liễm chỉ huyết + CHẾ TOAN CHỈ THỐNG dạ dày (Ô bối tán, Ô diên cam) + Cố tinh chỉ đới; kỵ táo bón kéo dài & nhiệt chứng thực tà!',
  },
];

export const BAI13_ALL_HERBS: Bai13HerbItem[] = [
  ...BAI13_KHU_U_HERBS,
  ...BAI13_LUONG_HUYET_HERBS,
  ...BAI13_ON_KINH_HERBS,
];

// ============================================================================
// 10 THẺ FLASHCARD BÀI 13 (DANH PHÁP & THUỐC CHỈ HUYẾT)
// ============================================================================
export const BAI13_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Danh pháp Dược liệu • Bộ phận dùng (Slides 3–4, 9–12)',
    question:
      'Giải mã 4 từ vựng bộ phận dùng hay ra thi: Pericarpium, Herba, Nodus, Endoconcha & ví dụ Trần bì (Pericarpium Citri reticulatae)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-13/slide-04.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-13/slide-11.jpg',
    imageCaption: 'Slide 4 & Slide 11: Từ vựng giải phẫu & Trần bì',
    answer:
      '• Pericarpium: Vỏ quả (Trần bì = Pericarpium Citri reticulatae = Vỏ quả ngoài quýt có vân mạng lưới).\n• Herba: Toàn cây trên mặt đất (VD: Herba Menthae, Herba Ecliptae).\n• Nodus: Đốt thân rễ (Ngẫu tiết = Nodus Nelumbinis = Ngó sen).\n• Endoconcha: Mai mực bên trong (Ô tặc cốt = Endoconcha Sepiae).\n• Mở rộng: Radix (rễ), Rhizoma (thân rễ), Cortex (vỏ thân/rễ), Lignum (gỗ), Folium (lá), Flos (hoa), Fructus (quả), Semen (hạt).',
  },
  {
    id: 2,
    category: 'Mô hình Khái niệm • Chỉ huyết bất lưu ứ (Slide 14)',
    question:
      'Khác biệt cốt lõi giữa "The Dam" (YHHĐ) và "The River Guide" (YHCT), và nguyên tắc "Chỉ huyết bất lưu ứ" là gì?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-13/slide-14.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-13/slide-14.jpg',
    imageCaption: 'Slide 14: 2 Mô Hình Khái Niệm: Đóng Cửa vs Dẫn Dòng',
    answer:
      '• YHHĐ (The Dam): Bít kín tổn thương thành mạch tạo cục máu đông (Fibrin).\n• YHCT (The River Guide): Lập lại cân bằng tạng phủ (Tỳ, Can, Tâm, Khí), đưa huyết quay về kinh mạch.\n• CHỈ HUYẾT BẤT LƯU Ứ: Dùng thuốc hoạt huyết để chỉ huyết — khứ ứ sinh tân, ứ khứ thì huyết tự quy kinh (mở đường cho huyết mới lưu hành mà tự cầm máu, KHÔNG để lại huyết khối).',
  },
  {
    id: 3,
    category: 'Nhóm 1 • Tam thất (Slide 17)',
    question:
      'Vị thuốc nào được xem có tác dụng "hóa ứ, định thống mạnh nhất", liều tán bột bao nhiêu và phối ngũ gì để trị Hung tý (bệnh mạch vành)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-13/slide-17.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-13/slide-17.jpg',
    imageCaption: 'Slide 17: Tam thất (Radix Panacis notoginseng)',
    answer:
      '• TAM THẤT (Radix Panacis notoginseng / Panax Pseudo-ginseng) – Ngọt, Đắng, Ấm; Can, Vị (Tâm).\n• Liều dùng: 1,5 – 6 g/ngày (tán bột).\n• Điểm nổi bật: Hóa ứ chỉ huyết (cầm máu không lưu ứ, hóa ứ không tổn thương huyết mới); dùng CHÍN bổ huyết tiêu thũng.\n• Hung tý (mạch vành): Phối Đan sâm, Hồng hoa.\n• Kiêng kỵ: Dị ứng, theo dõi đông máu nếu dùng thuốc chống đông liều cao; cấm dạng sống cho thai phụ.',
  },
  {
    id: 4,
    category: 'Nhóm 1 • Bạch cập (Slide 18)',
    question:
      'Vì sao Bạch cập (Rhizoma Bletillae) được dùng trong lao phổi ho máu, loét dạ dày và rắc lên vết thương hở?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-13/slide-18.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-13/slide-18.jpg',
    imageCaption: 'Slide 18: Bạch cập (Rhizoma Bletillae)',
    answer:
      '• BẠCH CẬP (Đắng, Ngọt, Sáp, Hơi lạnh; quy Can, Phế, Vị; liều 4–20 g/ngày) có 3 công năng:\n  1. Bổ phế liễm huyết (ho máu do lao phổi, nôn máu do loét dạ dày);\n  2. SINH CƠ (kích thích liền da, mọc tổ chức hạt mạnh mẽ → rắc bột độc vị hoặc trộn Thạch cao lên vết thương hở);\n  3. Tiêu viêm (chống sung huyết cơ, tuyến vú).\n• Tuyệt đối KHÔNG dùng sống cho phụ nữ có thai!',
  },
  {
    id: 5,
    category: 'So sánh • Ngẫu tiết vs Bồ hoàng (Slides 19 & 21)',
    question:
      'Phân biệt Ngẫu tiết (Ngó sen) và Bồ hoàng (Cỏ nến) về liều lượng, tính hai chiều khi bào chế và sở trường vùng tác dụng?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-13/slide-21.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-13/slide-21.jpg',
    imageCaption: 'Slide 21: Phân biệt Ngẫu tiết & Bồ hoàng',
    answer:
      '• NGẪU TIẾT (10–30 g; Đắng chát, Bình; Tâm–Can–Vị): Cầm máu mạnh không lưu ứ, sở trường THƯỢNG & TRUNG TIÊU (khái huyết, nục huyết, ẩu huyết). Kỵ dùng đơn độc sao than khi nhiệt bốc mạnh.\n• BỒ HOÀNG (6–10 g; Đắng chát, Bình; Tâm–Can–Vị): SAO THAN CHỈ HUYẾT, DÙNG SỐNG HÀNH HUYẾT; sở trường HẠ TIÊU & PHỤ KHOA (bài Thất Tiếu Tán với Ngũ linh chi). Cấm Sinh bồ hoàng cho thai phụ.',
  },
  {
    id: 6,
    category: 'Nhóm Thu liễm Sao than • Huyết dư – Tông lư – Bách thảo sương (Slide 20)',
    question:
      'Nêu tên Latin, bộ phận dùng và kiêng kỵ sống còn của 3 vị chế phẩm Sao than (Nung tồn tính) ở Slide 20?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-13/slide-20.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-13/slide-20.jpg',
    imageCaption: 'Slide 20: Huyết dư, Tông lư, Bách thảo sương',
    answer:
      '1. HUYẾT DƯ (Crinis Carbonisatus – Tóc đốt thành than; 6–12 g): Tán ứ chỉ huyết, lợi niệu, sinh cơ. Kỵ uống tóc sống (gây nôn, tắc ruột).\n2. TÔNG LƯ (Petiolus Trachycarpi – Bẹ móc phơi khô; 4–12 g): Thu liễm cực mạnh Hạ tiêu. CẤM dùng khi còn ứ trệ tránh "BẾ MÔN LƯU KHẤU".\n3. BÁCH THẢO SƯƠNG (Pulvis Fumi Carbonisatus – Muội nồi đất rơm rạ; 2–4 g): Tiêu tích tán kết, sinh cơ. CẤM mồ hóng từ than bùn/cao su.',
  },
  {
    id: 7,
    category: 'Nhóm 2 • Trắc bách diệp vs Hoa hòe (Slides 23–24)',
    question:
      'So sánh thế mạnh lâm sàng và bài thuốc kinh điển của Trắc bách diệp (Tứ Sinh Hoàn) và Hoa hòe (Hòe Hoa Tán)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-13/slide-24.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-13/slide-23.jpg',
    imageCaption: 'Slides 23–24: Trắc bách diệp & Hoa hòe',
    answer:
      '• TRẮC BÁCH DIỆP (Đắng Sáp, Lạnh; Phế–Can–Đại trường; 4–24 g): Lương huyết chỉ huyết toàn diện (sao đen) + HÓA ĐÀM CHỈ KHÁI; bài TỨ SINH HOÀN (Hà diệp, Ngải diệp, Sinh địa, Trắc bách diệp).\n• HOA HÒE (Flos Sophorae japonicae; Đắng, Lạnh; Can–Đại trường; 6–12 g): Thế mạnh tuyệt đối HẠ TIÊU (trĩ, xuất huyết đại trực tràng — HÒE HOA TÁN), thanh can tả hỏa, GIÀU RUTIN bảo vệ thành mạch & hạ huyết áp.',
  },
  {
    id: 8,
    category: 'Nhóm 2 • Cỏ nhọ nồi – Tây thảo – Rễ cỏ tranh (Slides 25–27)',
    question:
      'Phân biệt điểm đặc thù của 3 vị Lương huyết chỉ huyết: Cỏ nhọ nồi, Tây thảo và Rễ cỏ tranh (Bạch mao căn)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-13/slide-27.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-13/slide-27.jpg',
    imageCaption: 'Slide 27: Phân biệt 3 vị Lương huyết đặc thù',
    answer:
      '• CỎ NHỌ NỒI (Herba Ecliptae; 6–12 g): Vừa thanh vừa TƯ BỔ CAN THẬN ÂM không gây táo, ô phát ích nhãn; sốt xuất huyết dùng tươi phối Rau má, Cỏ mần trầu.\n• TÂY THẢO (Radix et Rhizoma Rubiae; 4–12 g): Lương huyết + HOẠT HUYẾT THÔNG KINH (băng rong huyết máu cục, chấn thương tụ máu, phong thấp sưng nóng).\n• RỄ CỎ TRANH (Rhizoma Imperatae; 4–12 g): Kèm THẤP NHIỆT & LỢI NIỆU THÔNG LÂM (tiểu buốt, niệu huyết, viêm cầu thận, vị nhiệt nấc khan).',
  },
  {
    id: 9,
    category: 'Nhóm 3 • Ngải cứu & Ô tặc cốt (Slides 28–30)',
    question:
      'Tại sao Ngải cứu (Giao Ngải Thang) và Ô tặc cốt (Ô bối tán) đều dùng cho thể Hư hàn, nhưng kiêng kỵ gì quan trọng?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-13/slide-29.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-13/slide-30.jpg',
    imageCaption: 'Slides 29–30: Ngải cứu & Ô tặc cốt',
    answer:
      '• NGẢI CỨU (Folium Artemisiae vulgaris; Đắng Cay, Ấm; Can–Tỳ–Thận; 4–12 g): Ôn kinh chỉ huyết, an thai do lạnh (GIAO NGẢI THANG). CẤM TUYỆT ĐỐI âm hư nội nhiệt, huyết nhiệt vọng hành, tăng huyết áp can hỏa vượng.\n• Ô TẶC CỐT (Endoconcha Sepiae – Mai mực; Mặn, Ấm; Can–Thận; 6–12 g): Thu liễm chỉ huyết + CHẾ TOAN CHỈ THỐNG dạ dày (Ô bối tán, Ô diên cam) + cố tinh chỉ đới. Kỵ âm hư nội nhiệt, táo bón kéo dài, nhiệt chứng thực tà.',
  },
  {
    id: 10,
    category: 'Tổng kết lâm sàng • Chiến lược & Đại kỵ (Slide 31)',
    question:
      'Trình bày 3 nguyên tắc cốt lõi trên lâm sàng ở Slide 31: Chiến lược (Tiêu vs Bản), Quan hệ Khí – Huyết và 3 Đại kỵ lâm sàng?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-13/slide-31.jpg',
    backImage: '/assets/lectures/thuoc-yhct/bai-13/slide-31.jpg',
    imageCaption: 'Slide 31: Nguyên Tắc Cốt Lõi Trên Lâm Sàng',
    answer:
      '1. CHIẾN LƯỢC (Tiêu vs Bản): Cấp tắc trị tiêu (thán sao, sao đen, sáp thu liễm cầm máu tức thời) → Hoãn tắc trị bản (Kiện tỳ, Lương huyết, Ôn kinh trị tận gốc).\n2. QUAN HỆ KHÍ – HUYẾT: Khí là soái của huyết — xuất huyết nặng PHẢI phối bổ khí (Sâm, Hoàng kỳ) để cứu thoát dương & nhiếp huyết.\n3. 3 ĐẠI KỴ:\n  • Có thai: Cấm hoạt huyết mạnh dạng sống (Sinh Bồ hoàng, Tam thất);\n  • Nhiệt vs Hàn: Cấm Ôn kinh cho Huyết nhiệt; Cấm Lương huyết sống cho Tỳ Thận Dương hư;\n  • Bế Môn Lưu Khấu: Không dùng thu liễm khi còn ứ huyết.',
  },
];
