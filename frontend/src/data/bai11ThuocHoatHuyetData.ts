import { FlashcardItem, HerbLectureItem } from './bai2ThuocGiaiBieuData';

export interface Bai11HerbItem extends HerbLectureItem {
  subGroup: 'hoat-huyet' | 'pha-huyet';
  aliases?: string;
}

// ============================================================================
// NHÓM 1: THUỐC HOẠT HUYẾT (10 VỊ • SLIDES 6 – 20)
// ============================================================================
export const BAI11_HOAT_HUYET_HERBS: Bai11HerbItem[] = [
  {
    id: 'hh-1-dan-sam',
    order: 1,
    slideNumber: 'Slide 7',
    group: 'phong-nhiet',
    subGroup: 'hoat-huyet',
    name: 'Đan sâm',
    hanzi: '丹参',
    scientificName: 'Salvia miltiorrhiza Bunge (họ Bạc hà - Lamiaceae)',
    partUsed: 'Rễ và thân rễ (căn hành - Rhizoma) phơi khô.',
    natureTaste: 'Vị đắng; Tính lạnh (Hàn)',
    meridians: 'Tâm, Can, Tâm bào',
    effects: [
      'Hoạt huyết khử ứ',
      'Thanh nhiệt lương huyết',
      'Dưỡng tâm an thần',
      'Bổ huyết',
    ],
    indications: [
      'Đau thắt ngực, thống kinh, bế kinh, sang chấn chấn thương.',
      'Đau cơ xương khớp, đau dạ dày, mụn nhọt.',
      'Sốt cao khi nhiệt vào dinh phận gây trằn trọc, mất ngủ, hồi hộp.',
      'Thiếu máu ("Nhất vị Đan sâm, công đồng Tứ vật").',
    ],
    dosage: '9 – 15 g/ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-01-dan-sam.jpeg',
    examTip:
      'Đan sâm (vị đắng, tính LẠNH) nổi bật với bộ tứ công năng: Hoạt huyết khử ứ + Thanh nhiệt lương huyết (nhiệt vào dinh phận) + DƯỠNG TÂM AN THẦN + BỔ HUYẾT!',
  },
  {
    id: 'hh-2-xuyen-khung',
    order: 2,
    slideNumber: 'Slides 8 – 9',
    group: 'phong-han',
    subGroup: 'hoat-huyet',
    name: 'Xuyên khung',
    hanzi: '川芎',
    aliases: 'Yếu dược trị đau đầu',
    scientificName: 'Ligusticum wallichii Franch. (họ Hoa tán - Apiaceae)',
    partUsed: 'Thân rễ phơi khô của cây Xuyên khung.',
    natureTaste: 'Vị cay đắng; Tính ấm',
    meridians: 'Can, Đởm, Tâm bào',
    effects: [
      'Hoạt huyết khử ứ thông kinh',
      'Hành khí giải uất',
      'Khu phong chỉ thống ("thượng hành đầu mục")',
    ],
    indications: [
      'Thống kinh, bế kinh, kinh nguyệt không đều, nhau thai không ra được, ứ sản dịch.',
      'Đau ngực sườn, tình chí uất kết, đau cơ xương khớp, mụn nhọt.',
      'Yếu dược hàng đầu trị mọi chứng ĐAU ĐẦU (phong hàn, phong nhiệt, phong thấp, huyết ứ) nhờ đặc tính thăng tán "thượng hành đầu mục" (Slide 9).',
    ],
    dosage: '6 – 12 g/ngày',
    specialNote:
      'Slide 9 nhấn mạnh Xuyên khung là "Huyết trung khí dược" — vừa hoạt huyết vừa hành khí, tính hay thăng tán ("thượng hành đầu mục"), giỏi khu phong chỉ thống trị đủ 4 thể đau đầu!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-02-xuyen-khung.jpeg',
    examTip:
      'Gặp câu hỏi "Yếu dược trị đau đầu" (Xuyên khung trà điều tán, Xuyên khung tán, Khương hoạt thắng thấp thang, Thông khiếu hoạt huyết thang) → chọn ngay XUYÊN KHUNG!',
  },
  {
    id: 'hh-3-ich-mau',
    order: 3,
    slideNumber: 'Slide 10',
    group: 'phong-nhiet',
    subGroup: 'hoat-huyet',
    name: 'Ích mẫu',
    hanzi: '益母草',
    scientificName: 'Leonurus japonicus Houtt. (họ Bạc hà - Lamiaceae)',
    partUsed: 'Toàn cây bỏ rễ phơi khô của cây Ích mẫu.',
    natureTaste: 'Vị cay đắng; Tính mát',
    meridians: 'Can, Tâm bào',
    effects: [
      'Hoạt huyết thông kinh',
      'Hoạt huyết khử ứ',
      'Lợi niệu tiêu thũng',
    ],
    indications: [
      'Kinh nguyệt không đều, thống kinh, bế kinh, ứ sản dịch, đẻ khó, nhau thai không xuống.',
      'Đau do sung huyết sang chấn, đau bụng.',
      'Phù thận (nhờ lợi niệu tiêu thũng).',
      'Mụn nhọt, viêm tuyến vú.',
    ],
    dosage: '6 – 12 g/ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-03-ich-mau.png',
    examTip:
      'Ích mẫu (cay đắng, tính MÁT): là thánh dược phụ khoa (điều kinh, trừ ứ sản dịch) đồng thời có thêm tác dụng LỢI NIỆU TIÊU THŨNG trị PHÙ THẬN!',
  },
  {
    id: 'hh-4-nguu-tat',
    order: 4,
    slideNumber: 'Slide 11',
    group: 'phong-han',
    subGroup: 'hoat-huyet',
    name: 'Ngưu tất',
    hanzi: '牛膝',
    aliases: 'Trên slide ghi: Ngư tất',
    scientificName: 'Achyranthes bidentata Blume (họ Rau dền - Amaranthaceae)',
    partUsed: 'Rễ cây phơi khô của cây Ngưu tất.',
    natureTaste: 'Vị đắng chua; Tính bình',
    meridians: 'Can, Thận',
    effects: [
      'Hoạt huyết thư cân',
      'Lợi niệu thông lâm',
      'Giải độc',
    ],
    indications: [
      'Thống kinh, bế kinh.',
      'Đau cơ xương khớp (nhờ hoạt huyết thư cân).',
      'Sỏi đường tiểu, tiểu ra máu, tiểu rắt buốt (lợi niệu thông lâm).',
      'Họng sưng đau, loét miệng, răng lợi đau (dẫn hỏa hạ hành).',
    ],
    dosage: '8 – 12 g/ngày',
    specialNote:
      'Trong slide bài giảng có dòng tiêu đề ghi "4. Ngư tất (牛膝)" — thực chất là vị Ngưu tất (Achyranthes bidentata Blume).',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-04-nguu-tat.png',
    examTip:
      'Ngưu tất (đắng chua, tính BÌNH, quy CAN – THẬN): dẫn thuốc đi xuống, trị đau cơ xương khớp chi dưới, sỏi tiết niệu / tiểu buốt rắt (thông lâm) và họng sưng đau / loét miệng!',
  },
  {
    id: 'hh-5-dao-nhan',
    order: 5,
    slideNumber: 'Slides 13 & 20',
    group: 'phong-han',
    subGroup: 'hoat-huyet',
    name: 'Đào nhân',
    hanzi: '桃仁',
    scientificName: 'Prunus persica (L.) Batsch (họ Hoa hồng - Rosaceae)',
    partUsed: 'Hạt ở quả chín phơi hoặc sấy khô của cây Đào nhân hoặc cây Sơn đào.',
    natureTaste: 'Vị đắng ngọt; Tính bình',
    meridians: 'Can, Tâm',
    effects: [
      'Hoạt huyết khử ứ (khổ giáng phá khối ứ trệ)',
      'Nhuận trường thông tiện',
    ],
    indications: [
      'Thống kinh, ứ sản dịch, trưng hà huyết ứ lâu ngày.',
      'Viêm tấy, sang chấn tụ máu.',
      'Táo bón do mất tân dịch (nhiều dầu béo nhuận trường).',
    ],
    dosage: '4,5 – 9 g/ngày',
    contraindications: 'Phụ nữ có thai.',
    specialNote:
      'Là 1 trong 41 dược liệu độc thực vật theo TT 42/2017/TT-BYT ký hiệu (*) — phải chế biến đúng quy định. Phối ngũ kinh điển với Hồng hoa ("Một khổ giáng – Một tân tán").',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-05-dao-nhan.png',
    examTip:
      'Đào nhân (hạt Đào, Đắng ngọt, Bình): vừa HOẠT HUYẾT KHỬ Ứ (khổ giáng phá khối tích tụ) vừa NHUẬN TRƯỜNG THÔNG TIỆN; cấm phụ nữ có thai!',
  },
  {
    id: 'hh-6-tao-giac-thich',
    order: 6,
    slideNumber: 'Slide 14',
    group: 'phong-han',
    subGroup: 'hoat-huyet',
    name: 'Tạo giác thích',
    hanzi: '皂角刺',
    scientificName: 'Gleditsia australis Hemsl. (họ Đậu - Fabaceae)',
    partUsed: 'Gai ở thân và cành đã phơi hoặc sấy khô của cây Bồ kết.',
    natureTaste: 'Vị cay; Tính ấm',
    meridians: 'Can, Vị',
    effects: ['Hoạt huyết khử ứ tiêu viêm'],
    indications: [
      'Mụn nhọt sưng đau (tiêu ung tán kết, thúc vỡ mủ).',
      'Dị ứng nổi ban, lở loét.',
    ],
    dosage: '1 – 1,5 g/ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-06-tao-giac-thich.png',
    examTip:
      'Tạo giác thích (GAI cây Bồ kết, họ Đậu): liều rất nhỏ 1–1,5 g/ngày, công năng chuyên biệt HOẠT HUYẾT KHỬ Ứ TIÊU VIÊM dùng cho mụn nhọt sưng đau, dị ứng nổi ban, lở loét!',
  },
  {
    id: 'hh-7-bo-hoang',
    order: 7,
    slideNumber: 'Slide 15',
    group: 'phong-han',
    subGroup: 'hoat-huyet',
    name: 'Bồ hoàng',
    hanzi: '蒲黄',
    scientificName: 'Typha orientalis G. A. Stuart (họ Hương bồ - Typhaceae)',
    partUsed: 'Phấn hoa phơi khô của cây Cỏ nến.',
    natureTaste: 'Vị ngọt; Tính bình',
    meridians: 'Can, Tâm bào',
    effects: [
      'Hoạt huyết khử ứ',
      'Lương huyết chỉ huyết',
      'Tiêu thũng',
    ],
    indications: [
      'Sang chấn gây tụ máu, thống kinh, bế kinh, đau bụng do huyết ứ.',
      'Xuất huyết (nôn ra máu, chảy máu cam, tiểu ra máu).',
      'Viêm tai giữa, loét miệng, đau sưng họng.',
    ],
    dosage: '4 – 12 g/ngày',
    contraindications: 'Phụ nữ có thai, âm hư.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-07-bo-hoang.jpeg',
    examTip:
      'Bồ hoàng (PHẤN HOA Cỏ nến – vị NGỌT, tính BÌNH) là vị thuốc 2 chiều đặc trưng: vừa HOẠT HUYẾT KHỬ Ứ (sống) vừa LƯƠNG HUYẾT CHỈ HUYẾT (cầm máu: nôn ra máu, chảy máu cam, tiểu máu)!',
  },
  {
    id: 'hh-8-mot-duoc',
    order: 8,
    slideNumber: 'Slides 16 & 18',
    group: 'phong-han',
    subGroup: 'hoat-huyet',
    name: 'Một dược',
    hanzi: '没药',
    scientificName: 'Commiphora myrrha (Nees) Engl. (họ Trám - Burseraceae)',
    partUsed: 'Nhựa phơi khô của cây Một dược.',
    natureTaste: 'Vị cay đắng; Tính bình',
    meridians: 'Can',
    effects: [
      'Hoạt huyết hành khí',
      'Thông kinh chỉ thống',
      'Tiêu thũng sinh cơ',
    ],
    indications: [
      'Xung huyết do sang chấn, đau dây thần kinh.',
      'Chữa bế kinh.',
      'Mụn nhọt đau sưng, lở loét lâu lành (sinh cơ).',
      'Các chứng đau do khí trệ huyết ứ khác.',
    ],
    dosage: '4 – 12 g/ngày',
    contraindications: 'Phụ nữ có thai.',
    specialNote:
      'Slide 18: Một dược tính BÌNH, thiên về HUYẾT PHẬN, chuyên tán huyết hóa ứ với lực hoạt huyết cực mạnh — thường đi đôi với Nhũ hương tạo phép "Khí huyết song hành".',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-08-mot-duoc.png',
    examTip:
      'Một dược (Nhựa cây họ Trám – tính BÌNH, chỉ vào 1 kinh CAN): thiên về HUYẾT PHẬN tán ứ giảm đau & tiêu thũng sinh cơ; cấm phụ nữ có thai!',
  },
  {
    id: 'hh-9-nhu-huong',
    order: 9,
    slideNumber: 'Slides 17 – 18',
    group: 'phong-han',
    subGroup: 'hoat-huyet',
    name: 'Nhũ hương',
    hanzi: '乳香',
    scientificName: 'Boswellia carterii Birdw. (họ Trám - Burseraceae)',
    partUsed: 'Nhựa phơi khô của cây Nhũ hương.',
    natureTaste: 'Vị cay đắng; Tính ấm',
    meridians: 'Tâm, Can, Tỳ',
    effects: [
      'Hoạt huyết hành khí',
      'Thư cân chỉ thống',
      'Tiêu thũng sinh cơ',
    ],
    indications: [
      'Bế kinh, thống kinh, xung huyết do sang chấn, đau dây thần kinh.',
      'Đau bụng do khí trệ, gân cơ co rút (nhờ thư cân).',
      'Mụn nhọt đau sưng, vết thương lở loét lâu lành.',
    ],
    dosage: '3 – 6 g/ngày',
    contraindications: 'Phụ nữ có thai.',
    specialNote:
      'Slide 18: Nhũ hương tính ẤM, vừa vào huyết phận vừa vào KHÍ PHẬN, thiên về hành khí thư cân khai thông kinh lạc bị co rút; phối Một dược thành phép "Khí huyết song hành".',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-09-nhu-huong.jpeg',
    examTip:
      'Phân biệt Nhũ hương vs Một dược (cùng họ Trám, nhựa khô): NHŨ HƯƠNG tính ẤM, quy 3 kinh (Tâm-Can-Tỳ), thiên về HÀNH KHÍ THƯ CÂN (gân cơ co rút) • MỘT DƯỢC tính BÌNH, quy 1 kinh CAN, thiên về TÁN HUYẾT!',
  },
  {
    id: 'hh-10-hong-hoa',
    order: 10,
    slideNumber: 'Slides 19 – 20',
    group: 'phong-han',
    subGroup: 'hoat-huyet',
    name: 'Hồng hoa',
    hanzi: '红花',
    scientificName: 'Carthamus tinctorius L. (họ Cúc - Asteraceae)',
    partUsed: 'Hoa phơi khô.',
    natureTaste: 'Vị cay; Tính ấm',
    meridians: 'Tâm, Can',
    effects: [
      'Hoạt huyết thông kinh',
      'Tán ứ chỉ thống',
      'Nhuận trường',
    ],
    indications: [
      'Thống kinh, bế kinh, ứ sản dịch, thai lưu.',
      'Mụn nhọt sưng đau, sang chấn chấn thương.',
      'Chữa táo bón.',
    ],
    dosage: '4 – 12 g/ngày',
    contraindications: 'Phụ nữ có thai.',
    specialNote:
      'Slide 20: Hồng hoa (TÂN TÁN, thông kinh mạch) phối Đào nhân (KHỔ GIÁNG, phá khối ứ) → "Phá ứ mà không trệ, hành huyết mà không tổn thương huyết".',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-10-hong-hoa.jpeg',
    examTip:
      'Hồng hoa (Carthamus tinctorius L., họ Cúc – CAY, ẤM, quy TÂM – CAN): chuyên hoạt huyết thông kinh, tán ứ, xử trí THAI LƯU, nhuận trường; cấm phụ nữ có thai!',
  },
];

// ============================================================================
// NHÓM 2: THUỐC PHÁ HUYẾT (5 VỊ • SLIDES 21 – 28)
// ============================================================================
export const BAI11_PHA_HUYET_HERBS: Bai11HerbItem[] = [
  {
    id: 'hh-11-uat-kim',
    order: 11,
    slideNumber: 'Slides 22 & 24',
    group: 'phong-nhiet',
    subGroup: 'pha-huyet',
    name: 'Uất kim',
    hanzi: '郁金',
    scientificName: 'Curcuma longa L. (họ Gừng - Zingiberaceae)',
    partUsed: 'Rễ củ phơi khô của cây Nghệ (rễ phụ / củ con).',
    natureTaste: 'Vị cay đắng; Tính lạnh (Hàn)',
    meridians: 'Can, Phế, Tâm',
    effects: [
      'Phá huyết ứ',
      'Hành khí giải uất',
      'Lương huyết chỉ huyết',
      'Hóa ứ lợi đởm',
    ],
    indications: [
      'Đau bụng do bế kinh, thống kinh, căng đau ngực sườn, đau dạ dày.',
      'Ho ra máu, tiểu máu, chảy máu cam (nhờ lương huyết chỉ huyết).',
      'Hoàng đản (vàng da), sỏi mật (nhờ hóa ứ lợi đởm thoái hoàng).',
    ],
    dosage: '6 – 12 g/ngày',
    specialNote:
      'Slide 24 so sánh với Khương hoàng (cùng cây Nghệ): Uất kim là RỄ PHỤ, đắng LẠNH, hành khí lực mạnh → trị HUYẾT NHIỆT ứ trệ, LỢI ĐỞM THOÁI HOÀNG và THANH TÂM KHAI KHIẾU!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-11-uat-kim.jpeg',
    examTip:
      'Uất kim (rễ PHỤ cây Nghệ) khác hoàn toàn Khương hoàng (rễ CHÍNH) ở chỗ: Uất kim TÍNH LẠNH (Can-Phế-Tâm), có công năng LƯƠNG HUYẾT CHỈ HUYẾT + LỢI ĐỞM THOÁI HOÀNG + THANH TÂM KHAI KHIẾU!',
  },
  {
    id: 'hh-12-khuong-hoang',
    order: 12,
    slideNumber: 'Slides 23 – 24',
    group: 'phong-han',
    subGroup: 'pha-huyet',
    name: 'Khương hoàng',
    hanzi: '姜黄',
    scientificName: 'Curcuma longa L. (họ Gừng - Zingiberaceae)',
    partUsed: 'Thân rễ phơi khô của cây Nghệ (rễ chính / củ cái).',
    natureTaste: 'Vị cay đắng; Tính ấm',
    meridians: 'Tâm, Tỳ, Can',
    effects: [
      'Phá huyết thông kinh',
      'Hành khí chỉ thống',
    ],
    indications: [
      'Thống kinh, bế kinh, u bướu, sang chấn chấn thương.',
      'Đau cơ xương khớp, thần kinh (đặc biệt ĐAU VAI CÁNH TAY / CHI TRÊN!).',
      'Đau dạ dày, đau ngực sườn.',
    ],
    dosage: '6 – 12 g/ngày',
    specialNote:
      'Slide 24: Khương hoàng là RỄ CHÍNH cây Nghệ, cay ẤM, lực xua ứ mạnh → trị HÀN NGƯNG gây khí trệ huyết ứ và phong thấp tý thống (đặc hiệu vùng vai cánh tay)!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-12-khuong-hoang.png',
    examTip:
      'Gặp câu hỏi "Thân rễ chính cây Nghệ, cay ấm, chuyên trị phong thấp tý thống ĐAU VAI CÁNH TAY (chi trên)" → chọn KHƯƠNG HOÀNG!',
  },
  {
    id: 'hh-13-tam-lang',
    order: 13,
    slideNumber: 'Slides 25 & 27',
    group: 'phong-han',
    subGroup: 'pha-huyet',
    name: 'Tam lăng',
    hanzi: '三棱',
    scientificName: 'Curcuma zedoaria (Berg.) Roscoe (họ Gừng - Zingiberaceae)',
    partUsed: 'Thân rễ phơi khô của cây Tam lăng.',
    natureTaste: 'Vị cay đắng (Slide 25: tính ấm • Slide 27: tính bình, thiên về phá huyết)',
    meridians: 'Can, Tỳ',
    effects: ['Hành khí phá huyết', 'Tiêu tích chỉ thống'],
    indications: [
      'Đau dạ dày, bế kinh, thống kinh.',
      'Sang chấn, khối u ở bụng (trưng hà).',
      'Bụng đầy trướng, ăn uống tích trệ.',
    ],
    dosage: '6 – 9 g/ngày',
    contraindications: 'Phụ nữ có thai.',
    specialNote:
      'Lưu ý đối chiếu Slide 25 & Slide 27: Slide 25 ghi "Vị cay đắng, tính ấm", còn Slide 27 phần so sánh ghi "Tam lăng: Vị đắng cay, tính bình, thiên về phá huyết" — đi đôi Nga truật tạo phép "Khí huyết song phá".',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-13-tam-lang.jpeg',
    examTip:
      'Tam lăng (thiên về PHÁ HUYẾT) + Nga truật (thiên về PHÁ KHÍ) tạo thành cặp "KHÍ HUYẾT SONG PHÁ" chuyên công phá u bướu, trưng hà, tích trệ! Cấm phụ nữ có thai (cũng kỵ Mang tiêu).',
  },
  {
    id: 'hh-14-nga-truat',
    order: 14,
    slideNumber: 'Slides 26 – 27',
    group: 'phong-han',
    subGroup: 'pha-huyet',
    name: 'Nga truật',
    hanzi: '莪术',
    aliases: 'Nghệ đen / Bồng nga truật',
    scientificName: 'Curcuma zedoaria (Berg.) Roscoe (họ Gừng - Zingiberaceae)',
    partUsed: 'Thân rễ phơi khô của cây Nga truật.',
    natureTaste: 'Vị cay đắng; Tính ấm (thiên về phá khí)',
    meridians: 'Can, Tỳ',
    effects: ['Hành khí phá huyết', 'Tiêu tích chỉ thống'],
    indications: [
      'Đau dạ dày, bế kinh, thống kinh.',
      'Sang chấn, khối u ở bụng (trưng hà).',
      'Bụng đầy trướng, ăn uống tích trệ.',
    ],
    dosage: '6 – 9 g/ngày',
    contraindications: 'Phụ nữ có thai.',
    specialNote:
      'Theo Bảng Thai cấm dược (Bài 1 – Slide 23), Nga truật nằm trong nhóm CẤM DÙNG tuyệt đối trên phụ nữ có thai. Phối Tam lăng tạo phép "Khí huyết song phá".',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-14-nga-truat.jpeg',
    examTip:
      'Nga truật (cay đắng, tính ấm): thiên về PHÁ KHÍ trong cặp "Khí huyết song phá" với Tam lăng; thuộc nhóm CẤM DÙNG cho phụ nữ có thai!',
  },
  {
    id: 'hh-15-to-moc',
    order: 15,
    slideNumber: 'Slide 28',
    group: 'phong-han',
    subGroup: 'pha-huyet',
    name: 'Tô mộc',
    hanzi: '苏木',
    scientificName: 'Caesalpinia sappan L. (họ Đậu - Fabaceae)',
    partUsed: 'Gỗ lõi phơi khô của cây Vang.',
    natureTaste: 'Vị ngọt mặn; Tính bình',
    meridians: 'Tâm, Tỳ, Can',
    effects: ['Hoạt huyết phá ứ', 'Tiêu thũng chỉ thống'],
    indications: [
      'Bế kinh, thống kinh.',
      'Sang chấn chấn thương tụ máu.',
      'Trị mụn nhọt.',
    ],
    dosage: '3 – 9 g/ngày',
    contraindications: 'Phụ nữ có thai.',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-11/herb-15-to-moc.jpeg',
    examTip:
      'Tô mộc (gỗ lõi cây Vang, họ Đậu): vị NGỌT MẶN, tính BÌNH, quy Tâm-Tỳ-Can, chuyên hoạt huyết phá ứ tụ máu sang chấn & bế kinh; cấm phụ nữ có thai!',
  },
];

export const BAI11_ALL_HERBS: Bai11HerbItem[] = [
  ...BAI11_HOAT_HUYET_HERBS,
  ...BAI11_PHA_HUYET_HERBS,
];

// ============================================================================
// CHUYÊN ĐỀ SLIDE 9: XUYÊN KHUNG – YẾU DƯỢC TRỊ ĐAU ĐẦU (4 THỂ BỆNH)
// ============================================================================
export const BAI11_XUYEN_KHUNG_HEADACHE = [
  {
    type: 'Đau đầu do ngoại cảm Phong Hàn',
    herbs: 'Phối hợp Bạch chỉ, Tế tân, Khương hoạt',
    formula: 'Xuyên khung trà điều tán',
  },
  {
    type: 'Đau đầu do Phong Nhiệt',
    herbs: 'Phối hợp Thăng ma, Cáo bản, Hoàng cầm',
    formula: 'Xuyên khung tán',
  },
  {
    type: 'Đau đầu do Phong Thấp',
    herbs: 'Phối hợp Khương hoạt, Cáo bản, Phòng phong',
    formula: 'Khương hoạt thắng thấp thang',
  },
  {
    type: 'Đau đầu do Huyết Ứ',
    herbs: 'Phối hợp Xích thược, Hồng hoa, Xạ hương',
    formula: 'Thông khiếu hoạt huyết thang',
  },
];

// ============================================================================
// 4 CẶP PHỐI NGŨ & SO SÁNH KINH ĐIỂN TỪ SLIDES BÀI 11 (SLIDES 18, 20, 24, 27)
// ============================================================================
export interface Bai11PairComparison {
  id: string;
  slideNumber: string;
  title: string;
  motto: string;
  leftName: string;
  leftDesc: string;
  rightName: string;
  rightDesc: string;
  synergy: string;
}

export const BAI11_PAIRS_COMPARISON: Bai11PairComparison[] = [
  {
    id: 'pair-nhuhuong-motduoc',
    slideNumber: 'Slide 18',
    title: 'Cặp Nhũ hương – Một dược (Cùng họ Trám Burseraceae)',
    motto: 'Phép "Khí huyết song hành"',
    leftName: 'Nhũ hương (乳香)',
    leftDesc:
      'Tính ấm. Vừa vào huyết phận vừa vào khí phận, thiên về HÀNH KHÍ THƯ CÂN. Tác dụng tán phong thấp, khai thông kinh lạc bị co rút, giúp gân cơ thư giãn và giảm đau.',
    rightName: 'Một dược (没药)',
    rightDesc:
      'Tính bình. Thiên về HUYẾT PHẬN, chuyên về tán huyết hóa ứ, lực hoạt huyết bên trong cực kỳ mạnh mẽ.',
    synergy:
      'Nhũ hương hành khí xua trệ ở phía trên/khí phận, Một dược tán huyết tiêu ứ ở phía dưới/huyết phận ("Khí hành thì huyết hành, huyết tản thì đau giảm") → tăng vượt trội hiệu quả hoạt huyết tiêu thũng, định thống sinh cơ.',
  },
  {
    id: 'pair-daonhan-honghoa',
    slideNumber: 'Slide 20',
    title: 'Cặp Đào nhân – Hồng hoa (Cặp Đào Hồng Tứ Vật)',
    motto: '"Một khổ giáng – Một tân tán"',
    leftName: 'Đào nhân (桃仁)',
    leftDesc:
      'Thiên về phá ứ, tiêu tích, giáng hạ. Chất hạt khổ giáng có lực trục ứ trệ bên trong rất mạnh, chuyên phá các khối tích tụ (trưng hà), huyết ứ lâu ngày hay tình trạng súc huyết.',
    rightName: 'Hồng hoa (红花)',
    rightDesc:
      'Thiên về hành huyết, thông kinh, tân tán. Vị cay tán chạy dọc huyết mạch, giúp khai thông kinh lạc bị bế tắc, giảm đau.',
    synergy:
      'Đào nhân khổ giáng để phá tan khối ứ trệ tụ lại, Hồng hoa tân tán để mở đường dẫn huyết lưu thông → tạo hiệu quả "Phá ứ mà không trệ, hành huyết mà không làm tổn thương huyết".',
  },
  {
    id: 'pair-uatkim-khuonghoang',
    slideNumber: 'Slide 24',
    title: 'So sánh Uất kim – Khương hoàng (Cùng cây Nghệ Curcuma longa L.)',
    motto: 'Cùng một cây nhưng Khác bộ phận & Hàn Ấm đối lập',
    leftName: 'Uất kim (郁金 – Rễ phụ)',
    leftDesc:
      'Rễ phụ (củ con), tính vị CAY ĐẮNG LẠNH (Can, Phế, Tâm), hành khí lực mạnh → thiên về trị các chứng HUYẾT NHIỆT ứ trệ, LỢI ĐỞM THOÁI HOÀNG (vàng da, sỏi mật) và THANH TÂM KHAI KHIẾU.',
    rightName: 'Khương hoàng (姜黄 – Rễ chính)',
    rightDesc:
      'Rễ chính (thân rễ), tính vị CAY ĐẮNG ẤM (Tâm, Tỳ, Can), lực xua ứ mạnh → thiên về trị các chứng HÀN NGƯNG gây khí trệ huyết ứ và phong thấp tý thống (đau vai cánh tay).',
    synergy:
      'Tuy cùng loài Curcuma longa L., lâm sàng phân biệt rạch ròi: Nhiệt ứ + vàng da + xuất huyết dùng Uất kim (lạnh); Hàn ngưng + đau vai cánh tay dùng Khương hoàng (ấm)!',
  },
  {
    id: 'pair-tamlang-ngatruat',
    slideNumber: 'Slide 27',
    title: 'Cặp Tam lăng – Nga truật (Nhóm Phá huyết tiêu trưng)',
    motto: 'Phép "Khí Huyết song phá"',
    leftName: 'Tam lăng (三棱)',
    leftDesc:
      'Vị đắng cay, tính bình (Slide 25 ghi tính ấm), quy Can Tỳ → thiên về PHÁ HUYẾT (làm tan khối ứ huyết).',
    rightName: 'Nga truật (莪术)',
    rightDesc:
      'Vị cay đắng, tính ấm, quy Can Tỳ → thiên về PHÁ KHÍ (giải tỏa khí trệ kết tụ).',
    synergy:
      'Khí là soái của huyết, huyết là mẹ của khí. Phối hợp Tam lăng (phá huyết) + Nga truật (phá khí) tạo phép "Khí huyết song phá", trục ứ tiêu tích, khai thông khối báng/u bướu bế trệ cực mạnh!',
  },
];

// ============================================================================
// 10 THẺ FLASHCARD BÀI 11 (8 THẺ HÌNH ẢNH SẠCH KHÔNG CHỮ + 2 THẺ CHUYÊN ĐỀ)
// ============================================================================
export const BAI11_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Nhận diện vị thuốc • Yếu dược đau đầu (Slides 8 – 9)',
    question:
      'Nhìn hình thân rễ sần sùi này: Đây là vị thuốc nào được mệnh danh "Yếu dược trị đau đầu" (thượng hành đầu mục)? Hãy kể tên 4 bài thuốc trị đau đầu theo thể ở Slide 9?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-11/herb-02-xuyen-khung.jpeg',
    backImage: '/assets/lectures/thuoc-yhct/bai-11/herb-02-xuyen-khung.jpeg',
    imageCaption: 'Thân rễ phơi khô (Slide 8 – họ Hoa tán Apiaceae)',
    answer:
      '• XUYÊN KHUNG (川芎 – Ligusticum wallichii Franch., họ Apiaceae, 6–12 g/ngày).\n• Tính vị – Quy kinh: Vị cay đắng, tính ấm • Quy kinh: Can, Đởm, Tâm bào.\n• 4 bài thuốc đau đầu Slide 9:\n  1. Phong hàn → Xuyên khung trà điều tán (cùng Bạch chỉ, Tế tân, Khương hoạt);\n  2. Phong nhiệt → Xuyên khung tán (cùng Thăng ma, Cáo bản, Hoàng cầm);\n  3. Phong thấp → Khương hoạt thắng thấp thang;\n  4. Huyết ứ → Thông khiếu hoạt huyết thang.',
  },
  {
    id: 2,
    category: 'Nhận diện vị thuốc • Hoạt huyết phụ khoa & phù thận (Slide 10)',
    question:
      'Nhìn hình toàn cây bỏ rễ với cụm hoa vòng màu hồng tím: Đây là vị thuốc nào? Tính vị, quy kinh và công năng ngoài phụ khoa là gì?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-11/herb-03-ich-mau.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-11/herb-03-ich-mau.png',
    imageCaption: 'Toàn cây bỏ rễ phơi khô (Slide 10 – họ Bạc hà Lamiaceae)',
    answer:
      '• ÍCH MẪU (益母草 – Leonurus japonicus Houtt., 6–12 g/ngày).\n• Tính vị – Quy kinh: Vị cay đắng, TÍNH MÁT • Quy kinh: Can, Tâm bào.\n• Công năng: Hoạt huyết thông kinh, hoạt huyết khử ứ (kinh không đều, ứ sản dịch, đẻ khó) + LỢI NIỆU TIÊU THŨNG (đặc trị PHÙ THẬN, viêm tuyến vú, mụn nhọt).',
  },
  {
    id: 3,
    category: 'Nhận diện vị thuốc • Hoạt huyết thư cân, thông lâm (Slide 11)',
    question:
      'Nhìn hình rễ phơi khô hình trụ thuôn dài này: Đây là vị thuốc nào quy kinh Can Thận, chữa cả đau khớp, sỏi tiểu lẫn sưng đau họng / loét miệng?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-11/herb-04-nguu-tat.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-11/herb-04-nguu-tat.png',
    imageCaption: 'Rễ cây phơi khô (Slide 11 – họ Rau dền Amaranthaceae)',
    answer:
      '• NGƯU TẤT (牛膝 – slide ghi Ngư tất – Achyranthes bidentata Blume, 8–12 g/ngày).\n• Tính vị – Quy kinh: Vị đắng chua, TÍNH BÌNH • Quy kinh: CAN, THẬN.\n• Công năng: Hoạt huyết thư cân (đau cơ xương khớp), LỢI NIỆU THÔNG LÂM (sỏi đường tiểu, tiểu ra máu, tiểu rắt buốt), giải độc (họng sưng đau, loét miệng, răng lợi đau).',
  },
  {
    id: 4,
    category: 'Nhận diện vị thuốc • Hoạt huyết nhuận trường (Slides 13 & 20)',
    question:
      'Nhìn hình hạt ở quả chín này: Đây là vị thuốc nào vừa hoạt huyết khử ứ vừa NHUẬN TRƯỜNG THÔNG TIỆN, và phối cùng Hồng hoa theo nguyên lý nào?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-11/herb-05-dao-nhan.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-11/herb-05-dao-nhan.png',
    imageCaption: 'Hạt ở quả chín phơi khô (Slide 13 – họ Hoa hồng Rosaceae)',
    answer:
      '• ĐÀO NHÂN (桃仁 – Prunus persica (L.) Batsch, 4,5–9 g/ngày).\n• Tính vị – Quy kinh: Vị đắng ngọt, TÍNH BÌNH • Quy kinh: Can, Tâm.\n• Công năng: Hoạt huyết khử ứ + NHUẬN TRƯỜNG THÔNG TIỆN (táo bón do mất tân dịch). Cấm phụ nữ có thai!\n• Phối cùng Hồng hoa: "Một KHỔ GIÁNG (Đào nhân phá khối ứ) – Một TÂN TÁN (Hồng hoa mở đường thông kinh)".',
  },
  {
    id: 5,
    category: 'Nhận diện vị thuốc • Hoạt huyết tiêu viêm (Slide 14)',
    question:
      'Nhìn hình những chiếc gai nhọn màu nâu sẫm: Đây là vị thuốc nào của cây Bồ kết, bộ phận dùng, liều lượng và chỉ định chính?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-11/herb-06-tao-giac-thich.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-11/herb-06-tao-giac-thich.png',
    imageCaption: 'Gai ở thân và cành phơi sấy khô (Slide 14 – họ Đậu Fabaceae)',
    answer:
      '• TẠO GIÁC THÍCH (皂角刺 – Gai cây Bồ kết Gleditsia australis Hemsl., họ Đậu).\n• Tính vị – Quy kinh: Vị cay, tính ấm • Quy kinh: Can, Vị.\n• Liều lượng đặc biệt nhỏ: CHỈ 1 – 1,5 g/ngày!\n• Công năng & Chủ trị: Hoạt huyết khử ứ tiêu viêm → MỤN NHỌT SƯNG ĐAU, dị ứng nổi ban, lở loét.',
  },
  {
    id: 6,
    category: 'Nhận diện cặp Nhựa Trám • Nhũ hương vs Một dược (Slides 17 – 18)',
    question:
      'Nhìn hình nhựa khô màu vàng hổ phách trên thìa gỗ: Đây là Nhũ hương hay Một dược? Phân biệt cặp "Khí huyết song hành" này?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-11/herb-09-nhu-huong.jpeg',
    backImage: '/assets/lectures/thuoc-yhct/bai-11/herb-09-nhu-huong.jpeg',
    imageCaption: 'Nhựa phơi khô mùi thơm đặc trưng (Slide 17 – họ Trám Burseraceae)',
    answer:
      '• NHŨ HƯƠNG (乳香 – Boswellia carterii Birdw., liều 3–6 g/ngày; cấm thai kỳ).\n• Phân biệt với MỘT DƯỢC (4–12 g/ngày):\n  - NHŨ HƯƠNG: Tính ẤM, quy TÂM – CAN – TỲ → vừa vào huyết phận vừa vào KHÍ PHẬN, thiên về HÀNH KHÍ THƯ CÂN (gân cơ co rút).\n  - MỘT DƯỢC: Tính BÌNH, quy CAN → thiên về HUYẾT PHẬN, chuyên TÁN HUYẾT HÓA Ứ.\n⇒ Kết hợp thành phép "KHÍ HUYẾT SONG HÀNH".',
  },
  {
    id: 7,
    category: 'Nhận diện vị thuốc • Hoạt huyết thông kinh (Slides 19 – 20)',
    question:
      'Nhìn hình những cánh hoa khô màu đỏ cam rực rỡ này: Đây là vị thuốc gì, chỉ định phụ khoa nào đặc biệt và chống chỉ định ra sao?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-11/herb-10-hong-hoa.jpeg',
    backImage: '/assets/lectures/thuoc-yhct/bai-11/herb-10-hong-hoa.jpeg',
    imageCaption: 'Hoa phơi khô màu đỏ cam (Slide 19 – họ Cúc Asteraceae)',
    answer:
      '• HỒNG HOA (红花 – Carthamus tinctorius L., họ Cúc, 4–12 g/ngày).\n• Tính vị – Quy kinh: Vị cay, tính ấm • Quy kinh: Tâm, Can.\n• Công năng: Hoạt huyết thông kinh, tán ứ chỉ thống, nhuận trường.\n• Chỉ định: Thống kinh, bế kinh, ứ sản dịch, THAI LƯU, mụn nhọt sưng đau, sang chấn chấn thương, táo bón.\n• Kiêng kỵ: Phụ nữ có thai!',
  },
  {
    id: 8,
    category: 'Nhận diện cặp Nghệ • Khương hoàng vs Uất kim (Slides 22 – 24)',
    question:
      'Nhìn hình lát thân rễ vàng nghệ này: Đây là Khương hoàng hay Uất kim? Phân biệt cặp vị thuốc cùng nguồn gốc Curcuma longa L. ở Slide 24?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-11/herb-12-khuong-hoang.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-11/herb-12-khuong-hoang.png',
    imageCaption: 'Thân rễ chính phơi khô thái lát (Slide 23 – họ Gừng Zingiberaceae)',
    answer:
      '• KHƯƠNG HOÀNG (姜黄 – Rễ CHÍNH / Thân rễ cây Nghệ Curcuma longa L., 6–12 g/ngày).\n• Phân biệt với UẤT KIM (Slide 24):\n  - KHƯƠNG HOÀNG (rễ chính): Vị cay đắng, tính ẤM (Tâm, Tỳ, Can) → trị HÀN NGƯNG khí trệ huyết ứ và phong thấp tý thống (ĐAU VAI CÁNH TAY – chi trên).\n  - UẤT KIM (rễ phụ): Vị cay đắng, tính LẠNH (Can, Phế, Tâm) → hành khí mạnh trị HUYẾT NHIỆT ứ trệ, LỢI ĐỞM THOÁI HOÀNG (vàng da, sỏi mật) và THANH TÂM KHAI KHIẾU (kiêm chỉ huyết: ho máu, tiểu máu).',
  },
  {
    id: 9,
    category: 'Nhóm Phá huyết • Tam lăng & Nga truật (Slides 25 – 27)',
    question:
      'Vì sao Tam lăng và Nga truật (cùng Curcuma zedoaria) thường dùng chung thành cặp? Gọi tên phép phối ngũ trên Slide 27?',
    answer:
      '• Phép phối ngũ: "KHÍ HUYẾT SONG PHÁ" (Slide 27).\n• Cơ sở lý luận: "Khí là soái của huyết, huyết là mẹ của khí" — khí trệ lâu dẫn đến huyết ứ và ngược lại, gây khối báng/u bướu (trưng hà).\n• Phân công:\n  - TAM LĂNG (đắng cay, tính bình theo slide 27 / ấm theo slide 25): Thiên về PHÁ HUYẾT.\n  - NGA TRUẬT (cay đắng, tính ấm): Thiên về PHÁ KHÍ.\n• Cả 2 cùng liều 6–9 g/ngày, quy Can Tỳ, CẤM phụ nữ có thai.',
  },
  {
    id: 10,
    category: 'Đại cương & Vị đặc biệt • Đan sâm, Bồ hoàng, Tô mộc (Slides 4–7, 15, 28)',
    question:
      'Tổng hợp nhanh 4 điểm nhớ thi về Thuốc Hoạt huyết hóa ứ: Đan sâm (tính hàn), Bồ hoàng (2 chiều), Tô mộc (gỗ vang) và 2 nhóm cấm kỵ chung?',
    answer:
      '• 2 Cấm kỵ chung (Slide 4): HUYẾT HƯ và PHỤ NỮ CÓ THAI.\n• ĐAN SÂM (đắng LẠNH, 9–15 g): Hoạt huyết + thanh nhiệt lương huyết (nhiệt dinh phận) + DƯỠNG TÂM AN THẦN + BỔ HUYẾT.\n• BỒ HOÀNG (ngọt BÌNH, 4–12 g): Phấn hoa Cỏ nến → Hoạt huyết khử ứ + LƯƠNG HUYẾT CHỈ HUYẾT (cầm máu).\n• TÔ MỘC (ngọt mặn BÌNH, 3–9 g): Gỗ lõi cây Vang → Hoạt huyết phá ứ tụ máu sang chấn, bế kinh; cấm thai kỳ.',
  },
];
