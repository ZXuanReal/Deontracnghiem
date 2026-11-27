import { FlashcardItem, HerbLectureItem } from './bai2ThuocGiaiBieuData';

export interface Bai10HerbItem extends HerbLectureItem {
  subGroup: 'hanh-khi' | 'pha-khi';
  aliases?: string;
}

// ============================================================================
// NHÓM 1: THUỐC HÀNH KHÍ GIẢI UẤT (7 VỊ • SLIDES 7 – 19)
// ============================================================================
export const BAI10_HANH_KHI_HERBS: Bai10HerbItem[] = [
  {
    id: 'lk-1-huong-phu',
    order: 1,
    slideNumber: 'Slides 8 – 9',
    group: 'phong-han',
    subGroup: 'hanh-khi',
    name: 'Hương phụ',
    hanzi: '香附',
    aliases: 'Củ Gấu (Hương phụ tứ chế)',
    scientificName: 'Cyperus rotundus L. / Cyperus stoloniferus Retz.',
    partUsed: 'Thân rễ đã loại bỏ rễ con và lông, phơi khô của cây Hương phụ.',
    natureTaste: 'Vị hơi cay, hơi đắng; Tính bình',
    meridians: 'Can, Tỳ, Tam tiêu',
    effects: [
      'Sơ can, điều khí giải uất',
      'Hoạt huyết điều kinh chỉ thống',
      'Kiện vị tiêu thực',
    ],
    indications: [
      'Cơn đau do khí trệ (dạ dày, cơ, thần kinh).',
      'Can khí uất trệ gây ngực sườn đầy tức, tình chí uất ức.',
      'Rong huyết, kinh nguyệt không đều, thống kinh ("khí bệnh chi tổng ty, nữ khoa chi chủ soái").',
      'Kích thích tiêu hóa, ăn không ngon.',
      'Ứ sữa, viêm tuyến vú, nhọt sưng đau.',
    ],
    dosage: '6 – 9 g/ngày',
    contraindications: 'Âm hư, huyết nhiệt.',
    specialNote:
      'Slide 9 nhấn mạnh "Hương phụ tứ chế" (bào chế chia 4 phần với giấm, muối, rượu, nước gừng/đồng tiện) để dẫn thuốc vào các kinh và điều hòa khí huyết toàn thân mượt mà hơn.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-10/herb-01-huong-phu.png',
    examTip:
      'Hương phụ tính BÌNH (hiếm gặp trong nhóm Lý khí vốn đa số tính ấm!), quy kinh Can – Tỳ – Tam tiêu. Nhớ 2 cặp chủ chốt: Sơ can điều kinh (thống kinh, ứ sữa) + kiêng kỵ ÂM HƯ, HUYẾT NHIỆT!',
  },
  {
    id: 'lk-2-sa-nhan',
    order: 2,
    slideNumber: 'Slides 10 – 11',
    group: 'phong-han',
    subGroup: 'hanh-khi',
    name: 'Sa nhân',
    hanzi: '砂仁',
    scientificName: 'Amomum villosum Lour. và Amomum longiligulare T. L. Wu',
    partUsed: 'Quả hạt gần chín bỏ vỏ phơi khô của cây Sa nhân.',
    natureTaste: 'Vị cay; Tính ấm',
    meridians: 'Tỳ, Vị, Thận',
    effects: [
      'Hành khí hóa thấp, kiện tỳ',
      'Điều trung chỉ thống',
      'Chỉ tả, chỉ ẩu',
      'An thai',
    ],
    indications: [
      'Khí trệ gây ứ đọng thức ăn, ngực bụng đầy tức, chướng đau do khí trệ.',
      'Tỳ vị hư hàn, tiêu hóa kém, nôn mửa.',
      'Cầm tiêu chảy mạn tính do tỳ hư.',
      'An thai do khí trệ gây động thai.',
    ],
    dosage: '4,5 – 9 g/ngày',
    contraindications: 'Hư nhiệt.',
    specialNote:
      'Slide 11 nhấn mạnh cặp phối ngũ kinh điển "THỤC ĐỊA – SA NHÂN": Trong bổ có hành, tư âm mà không nê trệ (giúp Tỳ vị vận hóa được vị Thục địa vốn nê trệ, khó tiêu).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-10/herb-02-sa-nhan.png',
    examTip:
      'Sa nhân thiên về TRUNG – HẠ TIÊU (lực hóa thấp hành khí mạnh, ôn trung trọng ở Tỳ, giỏi CHỈ TẢ) và có thêm công năng AN THAI; phối hợp Thục địa giúp "tư âm mà không nê trệ"!',
  },
  {
    id: 'lk-3-o-duoc',
    order: 3,
    slideNumber: 'Slide 12',
    group: 'phong-han',
    subGroup: 'hanh-khi',
    name: 'Ô dược',
    hanzi: '乌药',
    scientificName: 'Lindera aggregata (Sims) Kosterm.',
    partUsed: 'Rễ phơi khô của cây Ô dược.',
    natureTaste: 'Vị cay; Tính ấm',
    meridians: 'Tỳ, Vị, Phế, Thận',
    effects: [
      'Thuận khí tiêu thực',
      'Ôn thận sáp niệu',
      'Hành khí chỉ thống',
      'Kiện vị tiêu thực',
    ],
    indications: [
      'Cơn đau do khí trệ (dạ dày, co thắt đại tràng), ăn không tiêu, bụng đầy trướng, ợ chua, ợ hơi, vị bị hàn.',
      'Chữa hen khó thở, tức ngực.',
      'Chữa tiểu tiện nhiều lần, đái dầm do Thận dương hư không khí hóa Bàng quang (nhờ Ôn thận sáp niệu).',
      'Thống kinh.',
    ],
    dosage: '4,5 – 9 g/ngày',
    contraindications: 'Khí hư, nội nhiệt.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-10/herb-03-o-duoc.png',
    examTip:
      'Từ khóa độc đáo của Ô dược trong nhóm Hành khí giải uất: ÔN THẬN SÁP NIỆU → trị tiểu nhiều lần, đái dầm do Thận dương hư không khí hóa được Bàng quang (bài Súc tuyền hoàn)!',
  },
  {
    id: 'lk-4-tran-bi',
    order: 4,
    slideNumber: 'Slides 13 – 14 & 16',
    group: 'phong-han',
    subGroup: 'hanh-khi',
    name: 'Trần bì',
    hanzi: '陈皮',
    aliases: 'Quảng Trần bì (lâu năm càng quý)',
    scientificName: 'Citrus deliciosa Tenore',
    partUsed: 'Vỏ quả chín phơi khô của cây Quýt.',
    natureTaste: 'Vị cay, đắng; Tính ấm',
    meridians: 'Tỳ, Phế',
    effects: [
      'Hành khí kiện tỳ',
      'Táo thấp hóa đờm',
      'Ôn vị chỉ ẩu',
      'Lý khí điều trung',
    ],
    indications: [
      'Đau do khí trệ Tỳ Vị bị lạnh gây đau bụng, táo bón, bí tiểu tiện.',
      'Kích thích tiêu hóa do Tỳ Vị hư ăn kém, nhạt miệng, đầy bụng chậm tiêu.',
      'Chữa nôn mửa do lạnh, tiêu chảy do tỳ hư.',
      'Ho long đờm do đàm thấp.',
    ],
    dosage: '3 – 9 g/ngày',
    contraindications: 'Thực nhiệt, khí hư, âm hư ho khan, thổ huyết.',
    specialNote:
      'Slide 14: Quảng Trần bì — "Nhất lạng trần bì nhất lạng kim, bách niên trần bì thắng hoàng kim" (để lâu năm tính táo liệt giảm bớt, hương vị ôn hòa mà công hiệu lý khí hóa đờm tăng cao).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-10/herb-04-tran-bi.jpeg',
    examTip:
      'Trần bì (vỏ quả quýt CHÍN) quy kinh Tỳ – Phế, tính ÔN HÒA: giỏi lý khí điều trung, TÁO THẤP HÓA ĐÀM (vị chủ lực trị ho đàm thấp và Tỳ vị hư trệ)!',
  },
  {
    id: 'lk-5-thanh-bi',
    order: 5,
    slideNumber: 'Slides 15 – 16',
    group: 'phong-han',
    subGroup: 'hanh-khi',
    name: 'Thanh bì',
    hanzi: '青皮',
    scientificName: 'Citrus deliciosa Tenore',
    partUsed: 'Vỏ quả non phơi khô của cây Quýt.',
    natureTaste: 'Vị đắng, cay; Tính ấm',
    meridians: 'Can, Đởm',
    effects: [
      'Phá khí tán kết',
      'Kích thích tiêu hóa',
      'Tiêu đờm',
    ],
    indications: [
      'Chữa nôn mửa do khí nghịch.',
      'Chứng Can khí uất trệ gây vú sưng đau, đau tinh hoàn, lách to do sốt rét.',
      'Không muốn ăn, ăn không tiêu, ợ hơi, ợ chua.',
    ],
    dosage: '6 – 9 g/ngày',
    specialNote:
      'Cùng cây Quýt (Citrus deliciosa) với Trần bì nhưng là VỎ QUẢ NON, vị đắng trội hơn, quy Can – Đởm với tính mãnh liệt (phá khí tán kết)!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-10/herb-05-thanh-bi.png',
    examTip:
      'Phân biệt ngay với Trần bì: Thanh bì (vỏ quýt NON) quy CAN – ĐỞM, tính MÃNH LIỆT, chuyên SƠ CAN PHÁ KHÍ – TIÊU TÍCH HÓA TRỆ (sưng đau tuyến vú, đau tinh hoàn, lách to sốt rét)!',
  },
  {
    id: 'lk-6-bach-dau-khau',
    order: 6,
    slideNumber: 'Slides 17 – 18',
    group: 'phong-han',
    subGroup: 'hanh-khi',
    name: 'Bạch đậu khấu',
    hanzi: '白豆蔻',
    scientificName: 'Amomum krervanh Pierre ex Gagnep. hoặc Amomum compactum Soland. ex Maton',
    partUsed: 'Quả gần chín phơi khô của cây Bạch đậu khấu.',
    natureTaste: 'Vị cay; Tính ấm',
    meridians: 'Tỳ, Vị',
    effects: [
      'Tiêu thấp hành khí',
      'Ôn trung chỉ ẩu',
    ],
    indications: [
      'Chữa tức ngực, khó thở, ho hen.',
      'Nôn mửa do lạnh.',
      'Chữa ngộ độc rượu (hoặc phối hợp với hoa sắn dây).',
    ],
    dosage: '3 – 6 g/ngày',
    specialNote:
      'Slide 17: Có tác dụng giải rượu / chữa ngộ độc rượu (có thể phối hợp với hoa sắn dây – Cát hoa).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-10/herb-06-bach-dau-khau.png',
    examTip:
      'So với Sa nhân: Bạch đậu khấu tác dụng thiên về TRUNG – THƯỢNG TIÊU (ôn trung thiên về VỊ, giỏi CHỈ ẨU — nôn mửa do lạnh, tức ngực, giải độc rượu với hoa sắn dây)!',
  },
  {
    id: 'lk-7-moc-huong',
    order: 7,
    slideNumber: 'Slide 19',
    group: 'phong-han',
    subGroup: 'hanh-khi',
    name: 'Mộc hương',
    hanzi: '木香',
    scientificName: 'Saussurea lappa (DC) C. B. Clarke',
    partUsed: 'Rễ phơi hay sấy khô của cây Mộc hương.',
    natureTaste: 'Vị cay, đắng; Tính ấm',
    meridians: 'Phế, Can, Tỳ',
    effects: [
      'Hành khí chỉ thống',
      'Bình can giảm áp',
      'Kiện tỳ',
    ],
    indications: [
      'Chữa các cơn đau do khí trệ: đau dạ dày, co thắt đại tràng do lạnh, đau các cơ.',
      'Can khí uất kết gây đau mạn sườn, đau bụng.',
      'Cầm tiêu chảy mạn tính, lỵ mạn tính do tỳ hư.',
    ],
    dosage: '6 – 12 g/ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-10/herb-07-moc-huong.png',
    examTip:
      'Mộc hương (Saussurea lappa) quy Phế – Can – Tỳ, đặc biệt vừa HÀNH KHÍ CHỈ THỐNG (đau dạ dày, co thắt đại tràng, lỵ mạn, mót rặn), vừa có tác dụng BÌNH CAN GIẢM ÁP!',
  },
];

// ============================================================================
// NHÓM 2: THUỐC PHÁ KHÍ GIÁNG NGHỊCH (6 VỊ • SLIDES 20 – 28)
// ============================================================================
export const BAI10_PHA_KHI_HERBS: Bai10HerbItem[] = [
  {
    id: 'lk-8-chi-thuc',
    order: 8,
    slideNumber: 'Slides 21, 23 & 25',
    group: 'phong-nhiet',
    subGroup: 'pha-khi',
    name: 'Chỉ thực',
    hanzi: '枳实',
    scientificName: 'Citrus aurantium L.',
    partUsed: 'Quả non phơi khô của cây Cam chua.',
    natureTaste: 'Vị đắng; Tính lạnh (Hàn)',
    meridians: 'Tỳ, Vị',
    effects: [
      'Phá khí, tiêu tích',
      'Chỉ thống',
      'Hóa đàm (tán bĩ)',
    ],
    indications: [
      'Chứng ứ trệ thức ăn, ăn không tiêu, bụng đầy trướng, đại tiện lỏng.',
      'Đầy bụng do sa dạ dày.',
      'Chữa đờm nhiều tức ngực.',
      'Đau do khí trệ dạ dày, ngực, co thắt tử cung sau đẻ, co thắt đại trường do lạnh.',
    ],
    dosage: '6 – 12 g/ngày',
    contraindications: 'Phụ nữ có thai, cơ thể yếu.',
    specialNote:
      'Chữ "BĨ" & "HÌNH": Chuyên trị bế tắc, cứng đau cục bộ (Bĩ) và vật chất hữu hình (thực tích, phân cứng, đàm kết) với lực đâm xuyên, công phạt mạnh hơn Chỉ xác và khác Hậu phác (chuyên chữ Mãn/Khí).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-10/herb-08-chi-thuc.png',
    examTip:
      'Chỉ thực (quả NON cam chua – Đắng, LẠNH): Lực MÃNH LIỆT nhất, chuyên trị chữ "BĨ" & "HÌNH" (tích trệ nặng, táo bón nhiệt kết, sa dạ dày); cấm phụ nữ có thai!',
  },
  {
    id: 'lk-9-chi-xac',
    order: 9,
    slideNumber: 'Slides 22 – 23',
    group: 'phong-nhiet',
    subGroup: 'pha-khi',
    name: 'Chỉ xác',
    hanzi: '枳壳',
    scientificName: 'Citrus aurantium L.',
    partUsed: 'Quả chưa chín phơi khô của cây Cam chua.',
    natureTaste: 'Vị chua; Tính lạnh (Hàn)',
    meridians: 'Phế, Vị',
    effects: [
      'Phá khí, giáng đàm',
      'Kiện vị, tiêu thực',
      'Giải độc, trừ phong',
    ],
    indications: [
      'Đàm ẩm ngưng trệ gây tức ngực, khó thở.',
      'Thực tích gây trướng bụng, buồn nôn hoặc táo kết đại tràng.',
      'Phong ngứa do tuần hoàn huyết dịch ứ trệ.',
      'Tiểu tiện khó cầm.',
    ],
    dosage: '3 – 9 g/ngày',
    specialNote:
      'Cùng cây Cam chua (Citrus aurantium L.) như Chỉ thực nhưng thu hái lúc quả lớn hơn (chưa chín), tác dụng hòa hoãn hơn, lý khí khoan trung ở ngực sườn mà ít tổn thương chính khí.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-10/herb-09-chi-xac.png',
    examTip:
      'Chỉ xác (quả CHƯA CHÍN cam chua – Chua, LẠNH, quy PHẾ – VỊ): Tác dụng HÒA HOÃN hơn Chỉ thực, thiên về LÝ KHÍ KHOAN TRUNG vùng ngực sườn mà không làm tổn thương chính khí!',
  },
  {
    id: 'lk-10-hau-phac',
    order: 10,
    slideNumber: 'Slides 24 – 25',
    group: 'phong-nhiet',
    subGroup: 'pha-khi',
    name: 'Hậu phác',
    hanzi: '厚朴',
    scientificName: 'Magnolia officinalis Rehd. et Wils.',
    partUsed: 'Vỏ thân, vỏ rễ, vỏ cành phơi khô của cây Hậu phác.',
    natureTaste: 'Vị cay, đắng; Tính ấm',
    meridians: 'Tỳ, Vị, Đại trường',
    effects: [
      'Hạ khí tán mãn',
      'Ôn trung táo thấp',
    ],
    indications: [
      'Khí trệ gây đầy bụng, trướng tức ngực, khó thở.',
      'Điều hòa đại tiện (táo bón do giảm trương lực cơ hoặc tiêu chảy do lỵ).',
      'Chữa đau dạ dày do tỳ vị hư hàn (đau liên miên, xoa bóp ấm dễ chịu).',
      'Trừ đờm thấp ho.',
    ],
    dosage: '3 – 9 g/ngày',
    specialNote:
      'Chữ "MÃN" & "KHÍ": Chuyên trị trướng đầy, tức bụng lan tỏa xoa bóp thấy mềm (Mãn) và khí nghịch vô hình, thấp tà đình lưu (Khí) bằng lực ôn thông, táo thấp.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-10/herb-10-hau-phac.png',
    examTip:
      'Phân biệt cặp kinh điển trong Đại thừa khí thang: CHỈ THỰC (đắng lạnh → phá khí khai BĨ, đánh vào HÌNH), HẬU PHÁC (cay đắng ấm → hạ khí trừ MÃN, táo thấp, đánh vào KHÍ)!',
  },
  {
    id: 'lk-11-dai-phuc-bi',
    order: 11,
    slideNumber: 'Slide 26',
    group: 'phong-nhiet',
    subGroup: 'pha-khi',
    name: 'Đại phúc bì',
    hanzi: '大腹皮',
    scientificName: 'Areca catechu L.',
    partUsed: 'Vỏ quả đã bỏ vỏ ngoài (lớp vỏ màu xanh) phơi hay sấy khô của cây Cau.',
    natureTaste: 'Vị cay; Tính hơi ấm',
    meridians: 'Tỳ, Vị, Đại trường',
    effects: [
      'Giáng khí khoan hung',
      'Lợi niệu',
    ],
    indications: [
      'Chữa khí trệ, kích thích tiêu hóa, chậm tiêu, đầy bụng.',
      'Chữa phù thũng.',
      'Cầm tiêu chảy.',
    ],
    dosage: '5 – 10 g/ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-10/herb-11-dai-phuc-bi.png',
    examTip:
      'Đại phúc bì (vỏ quả Cau – Areca catechu L.) nổi bật ở 2 tác dụng song hành: GIÁNG KHÍ KHOAN HUNG (đầy bụng chậm tiêu) + LỢI NIỆU (chữa phù thũng)!',
  },
  {
    id: 'lk-12-thi-de',
    order: 12,
    slideNumber: 'Slide 27',
    group: 'phong-nhiet',
    subGroup: 'pha-khi',
    name: 'Thị đế',
    hanzi: '柿蒂',
    scientificName: 'Diospyros kaki L. f.',
    partUsed: 'Tai hồng chín phơi khô của cây Hồng.',
    natureTaste: 'Vị đắng, chát; Tính bình',
    meridians: 'Tỳ, Vị',
    effects: [
      'Giáng khí chỉ ẩu',
      'Ôn trung, tán hàn',
      'Chỉ thống',
    ],
    indications: [
      'Chữa NẤC (yếu dược hàng đầu trị nấc!).',
      'Đái ra máu, trung tiện khó, nôn do thai nghẹn.',
      'Dùng mài với sữa cho trẻ sơ sinh bị nấc, trớ rất hiệu quả.',
      'Lưu ý thêm từ slide: Quả hồng non ép lấy nước chữa cao huyết áp.',
    ],
    dosage: '4,5 – 9 g/ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-10/herb-12-thi-de.png',
    examTip:
      'Thị đế (tai quả Hồng – vị Đắng, Chát, tính Bình): Vị thuốc ĐẦU BẢNG chữa NẤC (giáng Vị khí nghịch) — trẻ sơ sinh nấc/trớ mài với sữa rất hiệu quả; quả hồng non ép nước trị cao huyết áp!',
  },
  {
    id: 'lk-13-tram-huong',
    order: 13,
    slideNumber: 'Slide 28',
    group: 'phong-nhiet',
    subGroup: 'pha-khi',
    name: 'Trầm hương',
    hanzi: '沉香',
    scientificName: 'Aquilaria agallocha Roxb.',
    partUsed: 'Thân gỗ của cây Trầm hương.',
    natureTaste: 'Vị cay, đắng; Tính ấm',
    meridians: 'Tỳ, Vị, Thận',
    effects: [
      'Giáng khí, bình suyễn',
      'Ôn thận nạp khí',
      'Hành khí chỉ thống',
    ],
    indications: [
      'Hen suyễn do Thận hư không nạp được Phế khí.',
      'Đau do khí trệ, đau mạng sườn, đau thượng vị, ho gà đờm nhiều.',
      'Lợi niệu, nhuận trường do tân dịch giảm gây táo bón, nôn do tỳ vị hư hàn.',
    ],
    dosage: '1 – 4 g/ngày',
    contraindications: 'Khí hư và âm hư hỏa vượng.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-10/herb-13-tram-huong.png',
    examTip:
      'Trầm hương (liều rất nhỏ 1–4 g/ngày) quy Tỳ – Vị – THẬN: tính giáng trầm trọng → chuyên GIÁNG KHÍ BÌNH SUYỄN & ÔN THẬN NẠP KHÍ trị hen suyễn do Thận hư không nạp khí!',
  },
];

export const BAI10_ALL_HERBS: Bai10HerbItem[] = [
  ...BAI10_HANH_KHI_HERBS,
  ...BAI10_PHA_KHI_HERBS,
];

// ============================================================================
// 4 BẢNG SO SÁNH CỐT LÕI TỪ SLIDES BÀI 10 (SLIDES 16, 18, 23, 25)
// ============================================================================
export interface Bai10ComparisonPair {
  id: string;
  slideNumber: string;
  title: string;
  similarity: string;
  leftName: string;
  leftPoints: string[];
  rightName: string;
  rightPoints: string[];
}

export const BAI10_COMPARISONS: Bai10ComparisonPair[] = [
  {
    id: 'cmp-tranbi-thanhbi',
    slideNumber: 'Slide 16',
    title: 'So sánh Trần bì và Thanh bì (Cùng cây Quýt Citrus deliciosa Tenore)',
    similarity:
      'Cả hai đều điều lý khí ở trung tiêu để trừ trướng, trị Tỳ vị khí trệ gây bụng trướng đau, ăn uống không tiêu.',
    leftName: 'Trần bì (Vỏ quả chín)',
    leftPoints: [
      'Tính chất: Tính ôn hòa (hòa hoãn), càng lâu năm càng dịu quý.',
      'Quy kinh: Thiên về quy kinh Tỳ, Phế.',
      'Sở trường: Trọng ở lý khí Tỳ Phế, đặc biệt giỏi lý khí điều trung, táo thấp hóa đàm.',
    ],
    rightName: 'Thanh bì (Vỏ quả non)',
    rightPoints: [
      'Tính chất: Tính mãnh liệt (tính liệt).',
      'Quy kinh: Thiên về quy kinh Can, Đởm.',
      'Sở trường: Giỏi sơ can phá khí, tiêu tích hóa trệ (vú sưng đau, đau tinh hoàn, lách to sốt rét).',
    ],
  },
  {
    id: 'cmp-daukhau-sanhan',
    slideNumber: 'Slide 18',
    title: 'So sánh Bạch đậu khấu và Sa nhân (Cùng họ Gừng / nhóm Hóa thấp hành khí)',
    similarity:
      'Đậu khấu và Sa nhân đều thuộc nhóm thuốc hóa thấp, có tác dụng hóa thấp hành khí, ôn trung.',
    leftName: 'Bạch đậu khấu (Quả gần chín)',
    leftPoints: [
      'Vị trí tác động: Thiên về TRUNG – THƯỢNG TIÊU.',
      'Trọng tâm ôn trung: Ôn trung thiên về VỊ.',
      'Sở trường: Giỏi CHỈ ẨU (chữa nôn mửa do lạnh, tức ngực, ho hen, giải ngộ độc rượu).',
    ],
    rightName: 'Sa nhân (Quả hạt gần chín bỏ vỏ)',
    rightPoints: [
      'Vị trí tác động: Thiên về TRUNG – HẠ TIÊU.',
      'Lực dược & trọng tâm: Lực hóa thấp hành khí mạnh hơn; ôn trung trọng ở TỲ.',
      'Sở trường: Giỏi CHỈ TẢ (tiêu chảy mạn do tỳ hư) và có công năng AN THAI.',
    ],
  },
  {
    id: 'cmp-chithuc-chixac',
    slideNumber: 'Slide 23',
    title: 'So sánh Chỉ thực và Chỉ xác (Cùng cây Cam chua Citrus aurantium L.)',
    similarity:
      'Đều có nguồn gốc từ quả cây Cam chua (Citrus aurantium L.), có tác dụng lý khí tiêu tích trệ.',
    leftName: 'Chỉ thực (Quả non)',
    leftPoints: [
      'Khí vị & Quy kinh: Vị đắng, tính lạnh • Quy kinh Tỳ, Vị.',
      'Cường độ: Lực dược mãnh liệt, thiên về phá khí tiêu tích (phá khí tiêu tích, hóa đàm tán bĩ).',
      'Chỉ định ưu tiên: Chứng tích trệ nặng, táo bón nhiệt kết, sa dạ dày.',
    ],
    rightName: 'Chỉ xác (Quả chưa chín)',
    rightPoints: [
      'Khí vị & Quy kinh: Vị chua, tính lạnh • Quy kinh Phế, Vị.',
      'Cường độ: Tác dụng hòa hoãn hơn, thiên về lý khí khoan trung, hành trệ tiêu trướng.',
      'Chỉ định ưu tiên: Khí trệ chướng đầy bế tắc ở ngực sườn & trung tiêu mà không tổn thương chính khí.',
    ],
  },
  {
    id: 'cmp-hauphac-chithuc',
    slideNumber: 'Slide 25',
    title: 'So sánh Hậu phác và Chỉ thực (Cặp đôi chủ lực ở Trung – Hạ tiêu)',
    similarity:
      'Giống nhau: Lực hạ khí tán mãn, tiêu tích trệ, khai bĩ kết rất mạnh ở Trung tiêu và Hạ tiêu.',
    leftName: 'Chỉ thực (Phá khí khai bĩ)',
    leftPoints: [
      'Mục tiêu chữ "BĨ": Bế tắc, cứng đau cục bộ.',
      'Đánh vào "HÌNH": Vật chất hữu hình (thực tích, phân cứng, đàm kết).',
      'Tính chất lực tác động: Đâm xuyên, công phạt và giáng hạ trực diện để tống xuất khối ách tắc (Đắng, Lạnh).',
    ],
    rightName: 'Hậu phác (Hạ khí trừ trướng)',
    rightPoints: [
      'Mục tiêu chữ "MÃN": Trướng đầy, tức bụng lan tỏa, xoa bóp thấy mềm.',
      'Đánh vào "KHÍ": Khí nghịch vô hình, thấp tà đình lưu.',
      'Tính chất lực tác động: Ôn thông, táo thấp (Cay, Đắng, Ấm).',
    ],
  },
];

// ============================================================================
// GHI CHÚ PHỐI NGŨ & BÀO CHẾ ĐẶC BIỆT (SLIDES 9, 11, 14)
// ============================================================================
export const BAI10_SPECIAL_NOTES = [
  {
    slideNumber: 'Slide 9',
    title: 'Hương phụ tứ chế',
    subtitle: 'Pháp bào chế dẫn kinh kinh điển của Hương phụ',
    content:
      'Hương phụ chế biến 4 cách (giấm vào Can, muối vào Thận, rượu hành huyết, đồng tiện/gừng điều trung) giúp giảm tính táo, dẫn thuốc thấm khắp Tam tiêu để tăng tác dụng sơ can giải uất và điều kinh.',
  },
  {
    slideNumber: 'Slide 11',
    title: 'Cặp phối ngũ Thục địa – Sa nhân',
    subtitle: '"Trong bổ có hành, tư âm mà không nê trệ"',
    content:
      'Thục địa tính nê trệ dễ làm đình trệ Tỳ Vị; phối hợp cùng Sa nhân (vị cay ấm, hành khí kiện Tỳ hóa thấp) giúp đẩy khí cơ lưu thông, hấp thu tinh chất bổ huyết mà không gây đầy bụng chậm tiêu.',
  },
  {
    slideNumber: 'Slide 14',
    title: 'Quảng Trần bì',
    subtitle: '"Nhất lạng trần bì nhất lạng kim, bách niên trần bì thắng hoàng kim"',
    content:
      'Trần bì để càng lâu năm ("trần") thì tinh dầu táo liệt bay bớt, mùi thơm dịu lại, công năng lý khí điều trung và táo thấp hóa đàm càng phát huy mạnh mẽ mà không gây ráo tổn âm.',
  },
];

// ============================================================================
// 10 THẺ FLASHCARD BÀI 10 (8 THẺ HÌNH ẢNH NHẬN DIỆN DƯỢC LIỆU + 2 THẺ SO SÁNH)
// ============================================================================
export const BAI10_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Nhận diện vị thuốc • Hành khí giải uất (Slides 8 – 9)',
    question:
      'Nhìn hình thân rễ phơi khô này: Đây là vị thuốc nào có tính BÌNH trong nhóm Lý khí? Tên khoa học, quy kinh và phép bào chế nổi tiếng trên Slide 9?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-10/herb-01-huong-phu.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-10/herb-01-huong-phu.png',
    imageCaption: 'Thân rễ đã loại bỏ rễ con và lông (Slide 8)',
    answer:
      '• HƯƠNG PHỤ (香附 – Cyperus rotundus L. / C. stoloniferus Retz.).\n• Tính vị – Quy kinh: Vị hơi cay, hơi đắng, TÍNH BÌNH • Quy kinh: CAN, TỲ, TAM TIÊU.\n• Công năng: Sơ can, điều khí giải uất, hoạt huyết điều kinh chỉ thống, kiện vị tiêu thực (6–9 g/ngày).\n• Kiêng kỵ: Âm hư, huyết nhiệt.\n• Bào chế nổi tiếng: HƯƠNG PHỤ TỨ CHẾ (Slide 9).',
  },
  {
    id: 2,
    category: 'Nhận diện vị thuốc • Hành khí giải uất (Slides 10 – 11)',
    question:
      'Nhìn hình quả hạt gần chín bỏ vỏ: Đây là vị thuốc nào thường phối ngũ với THỤC ĐỊA theo câu "Trong bổ có hành, tư âm mà không nê trệ"?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-10/herb-02-sa-nhan.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-10/herb-02-sa-nhan.png',
    imageCaption: 'Quả hạt gần chín bỏ vỏ phơi khô (Slide 10)',
    answer:
      '• SA NHÂN (砂仁 – Amomum villosum Lour. & Amomum longiligulare T. L. Wu).\n• Tính vị – Quy kinh: Vị cay, tính ấm • Quy kinh: TỲ, VỊ, THẬN (4,5–9 g/ngày).\n• Công năng: Hành khí hóa thấp, kiện tỳ, điều trung chỉ thống, CHỈ TẢ, chỉ ẩu, AN THAI (động thai do khí trệ).\n• Kiêng kỵ: Hư nhiệt.\n• Phối ngũ kinh điển: Thục địa – Sa nhân.',
  },
  {
    id: 3,
    category: 'Nhận diện vị thuốc • Hành khí giải uất (Slide 12)',
    question:
      'Nhìn hình rễ thái lát này: Đây là vị thuốc nào ngoài hành khí chỉ thống còn có tác dụng ÔN THẬN SÁP NIỆU chữa tiểu nhiều lần, đái dầm?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-10/herb-03-o-duoc.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-10/herb-03-o-duoc.png',
    imageCaption: 'Rễ phơi khô thái lát (Slide 12)',
    answer:
      '• Ô DƯỢC (乌药 – Lindera aggregata (Sims) Kosterm.).\n• Tính vị – Quy kinh: Vị cay, tính ấm • Quy kinh: Tỳ, Vị, Phế, THẬN (4,5–9 g/ngày).\n• Công năng: Thuận khí tiêu thực, ÔN THẬN SÁP NIỆU (trị đái dầm, tiểu nhiều do Thận dương hư không khí hóa Bàng quang), hành khí chỉ thống, kiện vị tiêu thực.\n• Kiêng kỵ: Khí hư, nội nhiệt.',
  },
  {
    id: 4,
    category: 'Nhận diện cặp Quýt • Trần bì vs Thanh bì (Slides 13 – 16)',
    question:
      'Nhìn hình vỏ quả 3 múi phơi khô: Đây là vị thuốc nào ứng với câu "Nhất lạng ... nhất lạng kim, bách niên ... thắng hoàng kim", và khác gì với vỏ quả non của cùng loài?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-10/herb-04-tran-bi.jpeg',
    backImage: '/assets/lectures/thuoc-yhct/bai-10/herb-04-tran-bi.jpeg',
    imageCaption: 'Vỏ quả chín phơi khô để lâu năm (Slide 14 – Quảng Trần bì)',
    answer:
      '• TRẦN BÌ (陈皮 – vỏ quả CHÍN cây Quýt Citrus deliciosa Tenore, 3–9 g/ngày).\n• Khác biệt cốt lõi với THANH BÌ (vỏ quả NON cùng loài):\n  - TRẦN BÌ: Quy TỲ – PHẾ, tính ÔN HÒA → trọng lý khí điều trung, TÁO THẤP HÓA ĐÀM.\n  - THANH BÌ (6–9 g/ngày): Quy CAN – ĐỞM, tính MÃNH LIỆT → giỏi SƠ CAN PHÁ KHÍ, tiêu tích hóa trệ (vú sưng đau, đau tinh hoàn, lách to sốt rét).',
  },
  {
    id: 5,
    category: 'Nhận diện vị thuốc • Bạch đậu khấu vs Sa nhân (Slides 17 – 18)',
    question:
      'Nhìn hình quả xanh gần chín: Vị thuốc này là gì, có chỉ định đặc biệt gì với ngộ độc rượu và tác dụng khác Sa nhân ở tầng Tiêu nào?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-10/herb-06-bach-dau-khau.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-10/herb-06-bach-dau-khau.png',
    imageCaption: 'Quả gần chín phơi khô thuộc nhóm Hành khí giải uất (Slide 17)',
    answer:
      '• BẠCH ĐẬU KHẤU (白豆蔻 – Amomum krervanh / Amomum compactum, 3–6 g/ngày).\n• Tính vị – Quy kinh: Vị cay, tính ấm • Quy kinh: Tỳ, Vị.\n• Công năng: Tiêu thấp hành khí, ôn trung chỉ ẩu; chữa tức ngực khó thở, nôn do lạnh và NGỘ ĐỘC RƯỢU (phối hoa sắn dây).\n• Phân biệt Sa nhân: Đậu khấu thiên về TRUNG – THƯỢNG TIÊU (ôn trung về VỊ, giỏi CHỈ ẨU) vs Sa nhân thiên về TRUNG – HẠ TIÊU (ôn trung về TỲ, giỏi CHỈ TẢ).',
  },
  {
    id: 6,
    category: 'Nhận diện cặp Cam chua • Chỉ thực vs Chỉ xác (Slides 21 – 23)',
    question:
      'Nhìn hình lát quả non đen đặc này: Đây là Chỉ thực hay Chỉ xác? Nêu khác biệt về bộ phận dùng, vị và cường độ phá khí của hai vị cùng cây Cam chua?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-10/herb-08-chi-thuc.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-10/herb-08-chi-thuc.png',
    imageCaption: 'Lát cắt quả non nhỏ cây Cam chua Citrus aurantium L. (Slide 21)',
    answer:
      '• CHỈ THỰC (枳实 – Quả NON cây Cam chua Citrus aurantium L., 6–12 g/ngày).\n• Khác biệt với CHỈ XÁC (3–9 g/ngày):\n  - CHỈ THỰC (quả non): Vị ĐẮNG, tính LẠNH, quy TỲ – VỊ → lực MÃNH LIỆT (phá khí tiêu tích, hóa đàm tán bĩ, trị sa dạ dày, tích trệ nặng; cấm thai kỳ).\n  - CHỈ XÁC (quả chưa chín): Vị CHUA, tính LẠNH, quy PHẾ – VỊ → tác dụng HÒA HOÃN hơn, lý khí khoan trung ngực sườn ít tổn thương chính khí.',
  },
  {
    id: 7,
    category: 'Nhận diện vị thuốc • Phá khí giáng nghịch (Slide 27)',
    question:
      'Nhìn hình tai quả phơi khô cực kỳ đặc trưng này: Đây là vị thuốc nào, vị thuốc đầu bảng chữa triệu chứng gì và mẹo dùng ở trẻ sơ sinh?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-10/herb-12-thi-de.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-10/herb-12-thi-de.png',
    imageCaption: 'Tai quả phơi khô rất dễ nhận diện (Slide 27)',
    answer:
      '• THỊ ĐẾ (柿蒂 – Tai hồng chín phơi khô của cây Hồng Diospyros kaki L. f., 4,5–9 g/ngày).\n• Tính vị – Quy kinh: Vị đắng, chát, tính bình • Quy kinh: Tỳ, Vị.\n• Công năng & Chủ trị: Giáng khí chỉ ẩu, ôn trung tán hàn chỉ thống → ĐẶC HIỆU CHỮA NẤC; mài với sữa cho trẻ sơ sinh bị nấc, trớ rất hiệu quả (quả hồng non ép nước chữa cao huyết áp).',
  },
  {
    id: 8,
    category: 'Nhận diện vị thuốc • Phá khí giáng nghịch (Slide 28)',
    question:
      'Nhìn hình mảnh gỗ đen giàu nhựa thơm: Đây là vị thuốc nào có liều nhỏ nhất nhóm (1–4 g/ngày) và tác dụng đặc trưng đối với hen suyễn?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-10/herb-13-tram-huong.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-10/herb-13-tram-huong.png',
    imageCaption: 'Thân gỗ chứa nhựa thơm màu sẫm (Slide 28)',
    answer:
      '• TRẦM HƯƠNG (沉香 – Aquilaria agallocha Roxb., 1–4 g/ngày).\n• Tính vị – Quy kinh: Vị cay, đắng, tính ấm • Quy kinh: Tỳ, Vị, THẬN.\n• Công năng: Giáng khí bình suyễn, ÔN THẬN NẠP KHÍ (hen suyễn do Thận hư không nạp được Phế khí), hành khí chỉ thống.\n• Kiêng kỵ: Khí hư và âm hư hỏa vượng.',
  },
  {
    id: 9,
    category: 'So sánh kinh điển • Hậu phác vs Chỉ thực (Slide 25)',
    question:
      'Phân biệt cặp "Hậu phác" và "Chỉ thực" qua cặp từ khóa chữ "Bĩ / Hình" và chữ "Mãn / Khí"?',
    answer:
      '• Giống: Đều hạ khí tán mãn, tiêu tích trệ, khai bĩ kết mạnh ở Trung – Hạ tiêu.\n• CHỈ THỰC (Đắng, Lạnh – Phá khí khai bĩ): Chuyên trị chữ "BĨ" (bế tắc, cứng đau cục bộ) và nhắm vào "HÌNH" (vật chất hữu hình: thực tích, phân cứng, đàm kết) bằng lực đâm xuyên, công phạt.\n• HẬU PHÁC (Cay đắng, Ấm – Hạ khí trừ trướng): Chuyên trị chữ "MÃN" (trướng đầy lan tỏa, xoa bóp thấy mềm) và nhắm vào "KHÍ" (khí nghịch vô hình, thấp tà đình lưu) bằng lực ôn thông, táo thấp.',
  },
  {
    id: 10,
    category: 'Đại cương Lý khí • 6 Tác dụng chung & Cấm kỵ (Slides 4 – 6)',
    question:
      'Nêu tính vị quy kinh chung của Thuốc Lý khí, vì sao thường phối với Thuốc Hoạt huyết và 2 nhóm đối tượng cấm kỵ?',
    answer:
      '• Tính vị – Quy kinh chung: Vị cay, đắng • Tính ấm • Mùi thơm • Quy kinh: Tỳ, Vị, Can, Phế.\n• Phối hợp hoạt huyết theo nguyên lý: "Khí là soái của huyết, khí hành thì huyết hành".\n• 6 tác dụng chung: (1) Vận tỳ hành trệ; (2) Hành khí; (3) Sơ can giải uất; (4) Giảm đau; (5) Tăng cường thuốc hoạt huyết; (6) Phối hợp hóa đờm, trừ hàn, tiêu thực, bổ.\n• Cấm kỵ (Slide 4): (1) Khí âm bất túc (vì cay ấm thơm dễ hao khí tổn âm); (2) Phụ nữ có thai (cấm/tránh nhóm phá khí giáng nghịch).',
  },
];
