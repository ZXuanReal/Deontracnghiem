import { FlashcardItem, HerbLectureItem } from './bai2ThuocGiaiBieuData';

export interface CaseStudyQuestionItem {
  id: number;
  slideNumber: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

// ============================================================================
// BÀI 4: THUỐC KHỨ PHONG THẤP (11 VỊ THUỐC TRỪ PHONG THẤP • SLIDES 1 – 24)
// ============================================================================
export const BAI4_KHU_PHONG_THAP_HERBS: HerbLectureItem[] = [
  {
    id: 'kpt-1-hy-thiem',
    order: 1,
    slideNumber: 'Slides 6 – 7',
    group: 'phong-nhiet', // Hàn/Bình -> dùng tone mát
    name: 'Hy thiêm',
    hanzi: '豨莶草',
    scientificName: 'Siegesbeckia orientalis L. (Họ Cúc – Asteraceae)',
    partUsed: 'Thân, lá, hoa phơi khô của cây Hy thiêm.',
    natureTaste: 'Vị đắng; Tính hàn',
    meridians: 'Can, Thận',
    effects: [
      'Trừ phong thấp (thông kinh lạc)',
      'Bình can tiềm dương (hạ huyết áp)',
      'An thần',
      'Sát khuẩn giải độc',
    ],
    indications: [
      'Phong tê thấp đau, thấp khớp, chân tay tê mỏi.',
      'Cao huyết áp (Can dương vượng).',
      'Mất ngủ.',
      'Mụn nhọt, dị ứng, lở ngứa ngoài da.',
    ],
    dosage: '9 – 12g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-4/herb-01-hy-thiem.png',
    examTip:
      'Hy thiêm có vị ĐẮNG, tính HÀN, quy kinh Can Thận → ngoài trừ phong thấp còn có bộ 3 công năng rất hay hỏi thi: BÌNH CAN TIỀM DƯƠNG (trị cao huyết áp) + AN THẦN (trị mất ngủ) + SÁT KHUẨN GIẢI ĐỘC (mụn nhọt)!',
  },
  {
    id: 'kpt-2-tang-chi',
    order: 2,
    slideNumber: 'Slides 8 – 9',
    group: 'phong-nhiet',
    name: 'Tang chi',
    hanzi: '桑枝',
    scientificName: 'Morus alba L. (Họ Dâu tằm – Moraceae)',
    partUsed: 'Cành non phơi khô của cây Dâu tằm.',
    natureTaste: 'Vị đắng; Tính bình',
    meridians: 'Can, Thận',
    effects: ['Trừ phong thấp', 'Thông kinh lạc (đặc biệt ở chi trên)', 'Lợi thủy (tiêu phù)'],
    indications: [
      'Đau nhức ở tay chân, đặc biệt là TAY BỊ CO RÚT, đau khớp vai và cánh tay.',
      'Tiểu tiện bí, đái dắt, phù thũng.',
    ],
    dosage: '9 – 15g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-4/herb-02-tang-chi.png',
    examTip:
      'Tang chi (cành dâu tằm) vị đắng tính BÌNH, quy kinh Can Thận → nổi tiếng với khả năng thông kinh lạc ở CHI TRÊN (đau nhức tay chân, tay bị co rút) kèm tác dụng LỢI THỦY trị bí tiểu, đái dắt, phù thũng.',
  },
  {
    id: 'kpt-3-tang-ky-sinh',
    order: 3,
    slideNumber: 'Slides 10 – 11',
    group: 'phong-nhiet',
    name: 'Tang ký sinh',
    hanzi: '桑寄生',
    scientificName: 'Loranthus parasiticus (L.) Merr (Họ Tầm gửi – Loranthaceae)',
    partUsed: 'Toàn thân cây Tầm gửi (ký sinh trên cây dâu).',
    natureTaste: 'Vị đắng; Tính bình',
    meridians: 'Can, Thận',
    effects: [
      'Trừ phong thấp',
      'Mạnh gân cốt (bổ Can Thận)',
      'Dưỡng huyết, AN THAI',
      'Hạ áp (hạ huyết áp)',
    ],
    indications: [
      'Can thận hư gây đau lưng mỏi gối, gân xương yếu.',
      'Huyết hư gây động thai, chảy máu thai kỳ.',
      'Cao huyết áp.',
    ],
    dosage: '12 – 20g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-4/herb-03-tang-ky-sinh.png',
    examTip:
      'Câu hỏi lượng giá trực tiếp của Cô Diệu Hằng (Slide 38): "Vị thuốc nào vừa có tác dụng trừ phong thấp, vừa có tác dụng AN THAI và HẠ HUYẾT ÁP?" → Đáp án chắc chắn là TANG KÝ SINH!',
  },
  {
    id: 'kpt-4-phong-ky',
    order: 4,
    slideNumber: 'Slides 12 – 13',
    group: 'phong-nhiet',
    name: 'Phòng kỷ',
    hanzi: '防己',
    scientificName: 'Stephania tetrandra S. Moore (Phấn phòng kỷ – Họ Tiết dê)',
    partUsed: 'Rễ phơi khô của cây Phấn phòng kỷ (mặt cắt ngang có vân hình bánh xe đặc trưng).',
    natureTaste: 'Vị đắng; Tính hàn',
    meridians: 'Bàng quang, Thận, Tỳ',
    effects: ['Trừ phong thấp', 'Giảm đau (chỉ thống)', 'Lợi niệu, tiêu phù'],
    indications: [
      'Phong thấp tê dại, đau lưng, đau cơ xương khớp (nhất là phong thấp nhiệt tý sưng nóng khớp).',
      'Tỳ hư gây phù nề, thủy thũng, tiểu tiện bất lợi.',
    ],
    dosage: '6 – 10g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-4/herb-04-phong-ky.png',
    examTip:
      'Phòng kỷ (Phấn phòng kỷ – Stephania tetrandra) vị đắng tính HÀN, quy kinh Bàng quang, Thận, TỲ → vừa trừ phong thấp giảm đau vừa LỢI NIỆU TIÊU PHÙ (trị Tỳ hư gây phù nề)!',
  },
  {
    id: 'kpt-5-ke-dau-ngua',
    order: 5,
    slideNumber: 'Slides 14 – 15',
    group: 'phong-han',
    name: 'Ké đầu ngựa (Thương nhĩ tử)',
    hanzi: '苍耳子',
    scientificName: 'Xanthium strumarium L. (Họ Cúc – Asteraceae)',
    partUsed: 'Quả già phơi khô của cây Ké đầu ngựa.',
    natureTaste: 'Vị cay, đắng; Tính ấm',
    meridians: 'Phế',
    effects: [
      'Khử phong thấp, giảm đau',
      'Tán phong thông khiếu (thông tỵ khiếu)',
      'Tiêu độc sát trùng',
    ],
    indications: [
      'Đau khớp, chân tay co quắp, phong hàn thấp tý.',
      'Viêm mũi, viêm xoang (tỵ uyên).',
      'Mụn nhọt, bướu cổ, dị ứng mẩn ngứa ngoài da.',
    ],
    dosage: '6 – 12g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-4/herb-05-ke-dau-ngua.png',
    examTip:
      'Ké đầu ngựa (Xanthium strumarium) xuất hiện ở cả Bài 2 và Bài 4: vị cay đắng tính ấm, quy kinh PHẾ → vừa khử phong thấp trị đau khớp co quắp, vừa thông khiếu trị VIÊM MŨI XOANG và trị BƯỚU CỔ, mụn nhọt, dị ứng!',
  },
  {
    id: 'kpt-6-ngu-gia-bi',
    order: 6,
    slideNumber: 'Slides 16 – 17',
    group: 'phong-han',
    name: 'Ngũ gia bì',
    hanzi: '五加皮',
    scientificName: 'Schefflera heptaphylla (Họ Nhân sâm – Araliaceae)',
    partUsed: 'Vỏ thân phơi khô của cây Ngũ gia bì.',
    natureTaste: 'Vị cay, đắng; Tính ấm',
    meridians: 'Can, Thận',
    effects: [
      'Khử phong chỉ thống (trừ phong thấp)',
      'Bổ dưỡng khí huyết, kiện tỳ cố thận (mạnh gân cốt)',
      'Lợi niệu tiêu phù',
      'Giảm đau, giải độc',
    ],
    indications: [
      'Đau lưng mỏi gối, đau khớp, sưng khớp hoặc gân co quắp.',
      'Cơ thể suy nhược, bại liệt, TRẺ EM CHẬM BIẾT ĐI.',
      'Liệt dương, di tinh trong thận dương hư.',
      'Tiểu tiện khó khăn, cơ thể bị phù nề; sang chấn gãy xương; mụn nhọt, sang lở.',
    ],
    dosage: '6 – 12g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-4/herb-06-ngu-gia-bi.png',
    examTip:
      'Ngũ gia bì thuộc họ NHÂN SÂM (Araliaceae), vị cay đắng tính ấm, vào Can Thận → vừa trừ phong thấp mạnh gân cốt, vừa bổ khí huyết cố thận, đặc trị TRẺ EM CHẬM BIẾT ĐI, người già suy nhược bại liệt và lợi niệu tiêu phù!',
  },
  {
    id: 'kpt-7-uy-linh-tien',
    order: 7,
    slideNumber: 'Slides 18 & 20',
    group: 'phong-han',
    name: 'Uy linh tiên',
    hanzi: '威灵仙',
    scientificName: 'Clematis chinensis (Họ Hoàng liên – Ranunculaceae)',
    partUsed: 'Rễ phơi khô của cây Uy linh tiên.',
    natureTaste: 'Vị cay, mặn; Tính ấm',
    meridians: 'Bàng quang',
    effects: [
      'Khử phong thấp, giảm đau (thông kinh lạc cực mạnh)',
      'Thanh thấp nhiệt Can Đởm',
      'Trừ trùng (tiêu hóc xương)',
    ],
    indications: [
      'Tê thấp, khớp sưng đau, đau nhức trong xương.',
      'Đau răng, viêm họng (hóc xương cá nhờ vị mặn nhuyễn kiên).',
      'Bệnh giun chỉ.',
    ],
    dosage: '6 – 9g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-4/herb-07-uy-linh-tien.png',
    examTip:
      'Uy linh tiên (Clematis chinensis) có vị CAY, MẶN, tính ấm, quy kinh BÀNG QUANG → tính chất chạy nhanh thông kinh lạc mạnh, giảm đau khớp, đau nhức trong xương, đau răng, viêm họng và trị GIUN CHỈ.',
  },
  {
    id: 'kpt-8-ma-tien-tu',
    order: 8,
    slideNumber: 'Slides 19 – 20',
    group: 'phong-nhiet',
    name: 'Mã tiền tử',
    hanzi: '马钱子',
    scientificName: 'Strychnos nux-vomica (Họ Mã tiền – Loganiaceae)',
    partUsed: 'Hạt chín phơi khô của cây Mã tiền (hình đĩa tròn dẹt như cúc áo, có lông mượt ánh bạc).',
    natureTaste: 'Vị đắng; Tính hàn • ĐỘC BẢNG A (Dược liệu độc tính rất cao!)',
    meridians: 'Can, Tỳ',
    effects: [
      'Trừ phong thấp',
      'Thông kinh lạc, chỉ thống mạnh',
      'Mạnh gân cốt, chỉ kinh',
    ],
    indications: [
      'Phong thấp cấp và mạn tính, đau nhức xương khớp dữ dội.',
      'Tê liệt, bại liệt, đau dây thần kinh ngoại biên.',
    ],
    dosage: '0,05g / lần • TỐI ĐA 0,10g / 24 giờ (Cực kỳ quan trọng!)',
    contraindications: 'Độc bảng A (chứa Strychnin) – Phải chế biến kỹ trước khi dùng, cấm quá liều, cấm dùng cho phụ nữ có thai.',
    specialNote: 'Câu hỏi lượng giá số 3 (Slide 39): Mã tiền tử là thuốc Độc bảng A, liều dùng: 0,05g/lần, tối đa 0,10g/24h!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-4/herb-08-ma-tien-tu.png',
    examTip:
      'Học thuộc lòng con số trong Câu hỏi lượng giá Slide 39: MÃ TIỀN TỬ (Strychnos nux-vomica) vị đắng tính hàn, ĐỘC BẢNG A → Liều dùng 0,05g/lần, TỐI ĐA 0,10g (0,1g) trong 24 giờ cho người lớn!',
  },
  {
    id: 'kpt-9-doc-hoat',
    order: 9,
    slideNumber: 'Slides 21 & 23',
    group: 'phong-han',
    name: 'Độc hoạt',
    hanzi: '独活',
    scientificName: 'Angelica pubescens (Họ Hoa tán – Apiaceae)',
    partUsed: 'Rễ phơi khô của cây Độc hoạt.',
    natureTaste: 'Vị cay, đắng; Tính ấm',
    meridians: 'Can, Thận, Bàng quang',
    effects: ['Khử phong thấp', 'Chỉ thống (giảm đau, đặc biệt từ lưng xuống chi dưới)', 'Giải biểu tán hàn'],
    indications: [
      'Phong hàn thấp tý, tê liệt cơ thể.',
      'Chữa bệnh đau nhức xương khớp (nhất là đau lưng, khớp gối, cổ chân – nửa người dưới).',
    ],
    dosage: '3 – 9g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-4/herb-09-doc-hoat.png',
    examTip:
      'So sánh cặp đôi kinh điển: Khương hoạt (Bài 2) chuyên trị phong hàn thấp tý ở NỬA NGƯỜI TRÊN (cổ gáy, vai); còn ĐỘC HOẠT (Angelica pubescens, quy kinh Can, Thận, Bàng quang, liều 3–9g) chuyên trị đau nhức xương khớp ở NỬA NGƯỜI DƯỚI (thắt lưng, khớp gối, cổ chân – xem Case Study Slide 37)!',
  },
  {
    id: 'kpt-10-tan-giao',
    order: 10,
    slideNumber: 'Slides 22 – 23',
    group: 'phong-nhiet',
    name: 'Tần giao',
    hanzi: '秦艽',
    scientificName: 'Gentiana macrophylla (Họ Long đởm – Gentianaceae)',
    partUsed: 'Rễ phơi khô của cây Tần giao.',
    natureTaste: 'Vị đắng (và cay); Tính bình',
    meridians: 'Can, Đởm, Vị, Đại trường',
    effects: [
      'Khử phong thấp (thư cân thông lạc)',
      'Thanh thấp nhiệt (thoái hoàng)',
      'Thanh hư nhiệt (trừ cốt chưng)',
      'Trừ phiền',
    ],
    indications: [
      'Phong thấp nhiệt tý (đau khớp sưng nóng, co quắp chân tay).',
      'Âm hư nội nhiệt, cốt chưng triều nhiệt.',
      'Đau đầu, hàn nhiệt vãng lai.',
    ],
    dosage: '6 – 9g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-4/herb-10-tan-giao.png',
    examTip:
      'Tần giao (Gentiana macrophylla – họ Long đởm) là "Phong dược trung chi nhuận dược" (thuốc trừ phong nhưng tính BÌNH, chất nhuận không gây khô táo!), quy kinh Can, Đởm, Vị, Đại trường → vừa trị PHONG THẤP NHIỆT TÝ vừa THANH THẤP NHIỆT & THANH HƯ NHIỆT (âm hư nội nhiệt, hàn nhiệt vãng lai).',
  },
  {
    id: 'kpt-11-thien-nien-kien',
    order: 11,
    slideNumber: 'Slide 24',
    group: 'phong-han',
    name: 'Thiên niên kiện',
    hanzi: '千年健',
    scientificName: 'Homalomena occulta (Họ Ráy – Araceae)',
    partUsed: 'Thân rễ phơi khô của cây Thiên niên kiện.',
    natureTaste: 'Vị cay, đắng, ngọt; Tính ôn (ấm)',
    meridians: 'Can, Thận',
    effects: [
      'Khử phong thấp, chỉ thống',
      'Thông kinh hoạt lạc, mạnh gân cốt',
      'Kích thích tiêu hóa',
    ],
    indications: [
      'Phong hàn thấp tý, tê liệt cơ thể, đau nhức xương khớp, đau dây thần kinh.',
      'Tỳ vị hư hàn (giúp kích thích tiêu hóa).',
    ],
    dosage: '4,5 – 9g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-4/herb-11-thien-nien-kien.png',
    examTip:
      'Thiên niên kiện ("Ngàn năm tráng kiện" – Homalomena occulta, họ Ráy) có đủ 3 vị CAY, ĐẮNG, NGỌT, tính ÔN, vào Can Thận → vừa khử phong thấp mạnh gân cốt trị đau xương khớp/đau dây TK, vừa KÍCH THÍCH TIÊU HÓA trị Tỳ vị hư hàn!',
  },
];

// ============================================================================
// BÀI 5: THUỐC HÓA THẤP (5 VỊ THUỐC PHƯƠNG HƯƠNG HÓA THẤP • SLIDES 25 – 44)
// ============================================================================
export const BAI5_HOA_THAP_HERBS: HerbLectureItem[] = [
  {
    id: 'ht-1-hoac-huong',
    order: 1,
    slideNumber: 'Slides 26 – 27',
    group: 'phong-han',
    name: 'Hoắc hương',
    hanzi: '藿香',
    scientificName: 'Pogostemon cablin (Họ Bạc hà – Lamiaceae)',
    partUsed: 'Cành, lá phơi khô của cây Hoắc hương.',
    natureTaste: 'Vị cay; Tính hơi ấm',
    meridians: 'Tỳ, Vị, Phế',
    effects: [
      'Giải cảm nắng (giải thử phát biểu)',
      'Hóa thấp (phương hương hóa thấp)',
      'Hòa vị chỉ nôn (cầm nôn)',
    ],
    indications: [
      'Trị cảm nắng (ngoại cảm phong hàn nội thương thấp trệ mùa hè).',
      'Đầy bụng, tiêu chảy, nôn mửa do thấp trệ Tỳ Vị.',
    ],
    dosage: '3 – 9g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-5/herb-01-hoac-huong.png',
    examTip:
      'Hoắc hương quy kinh Tỳ, Vị, PHẾ → nhờ vào cả Phế và Tỳ Vị nên vừa HÓA THẤP HÒA VỊ CHỈ NÔN ở trong (trị đầy bụng, nôn mửa, tiêu chảy), vừa GIẢI CẢM NẮNG ở ngoài biểu!',
  },
  {
    id: 'ht-2-sa-nhan',
    order: 2,
    slideNumber: 'Slides 28 – 29',
    group: 'phong-han',
    name: 'Sa nhân',
    hanzi: '砂仁',
    scientificName: 'Amomum villosum (Họ Gừng – Zingiberaceae)',
    partUsed: 'Quả gần chín đã bóc vỏ, phơi khô của cây Sa nhân.',
    natureTaste: 'Vị cay; Tính ấm',
    meridians: 'Tỳ, Vị, Thận',
    effects: [
      'Lý khí hóa thấp (hành khí hòa vị)',
      'Giảm đau (ôn trung chỉ thống)',
      'An thai (trị thai động bất an do khí trệ)',
    ],
    indications: [
      'Trị đau bụng, tiêu chảy, nôn mửa do hàn thấp khốn Tỳ hoặc Tỳ Vị khí trệ.',
      'Thai động bất an (động thai, nghén nôn ói).',
      'Đau dây thần kinh liên sườn, đau vai gáy, đau cơ bắp.',
    ],
    dosage: '3 – 6g / ngày (cho vào sau khi sắc gần được)',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-5/herb-02-sa-nhan.png',
    examTip:
      'Sa nhân (họ Gừng, quy kinh Tỳ, Vị, THẬN, liều 3–6g) là vị thuốc duy nhất trong nhóm Hóa thấp có tác dụng AN THAI (trị thai động bất an)! Tổng kết 3 vị thuốc An thai đã học từ Bài 2 đến Bài 5: Tử tô diệp (Giải biểu) – Hoàng cầm (Thanh nhiệt) – Tang ký sinh (Khứ phong thấp) – Sa nhân (Hóa thấp)!',
  },
  {
    id: 'ht-3-thuong-truat',
    order: 3,
    slideNumber: 'Slides 30 – 31',
    group: 'phong-han',
    name: 'Thương truật',
    hanzi: '苍术',
    scientificName: 'Atractylodes lancea (Họ Cúc – Asteraceae)',
    partUsed: 'Thân rễ phơi khô của cây Thương truật.',
    natureTaste: 'Vị đắng, cay; Tính ấm (tính ôn táo rất mạnh!)',
    meridians: 'Tỳ, Vị',
    effects: [
      'Hóa thấp kiện tỳ (táo thấp kiện tỳ – mạnh nhất nhóm!)',
      'Trừ phong thấp (khu phong tán hàn)',
    ],
    indications: [
      'Trị Tỳ vị bị thấp trở (thấp tà trở trệ trung tiêu): bụng đầy trướng, ăn kém, buồn nôn, tiêu chảy, rêu lưỡi trắng dày nhớt.',
      'Đau khớp, phong thấp tê dại (khi thấp thắng gây khớp sưng nặng nề).',
    ],
    dosage: '3 – 9g / ngày',
    contraindications: 'Âm hư nội nhiệt, tân dịch hao tổn (khô miệng, táo bón, lưỡi đỏ ít tân dịch), biểu hư đa hãn.',
    specialNote:
      'Câu hỏi lượng giá số 5 & số 7 (Slides 40 & 42): Thương truật chủ trị thấp tà trở trệ trung tiêu, nhưng vì tính ÔN TÁO mạnh nên dùng lâu có thể làm tổn thương tân dịch gây khô miệng, táo bón, lưỡi đỏ ít tân dịch!',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-5/herb-03-thuong-truat.png',
    examTip:
      'Thương truật (vị đắng cay tính ấm, Tỳ Vị) là vị thuốc giao thoa giữa Bài 4 và Bài 5: vừa TÁO THẤP KIỆN TỲ ở trung tiêu (mạnh nhất), vừa TRỪ PHONG THẤP ở kinh lạc. Đặc biệt nhớ Câu 7 lượng giá: tính táo của Thương truật dễ làm hao tổn tân dịch (khô miệng, táo bón, lưỡi đỏ)!',
  },
  {
    id: 'ht-4-dai-phuc-bi',
    order: 4,
    slideNumber: 'Slides 32 – 33',
    group: 'phong-han',
    name: 'Đại phúc bì',
    hanzi: '大腹皮',
    scientificName: 'Areca catechu L. (Họ Cau – Arecaceae)',
    partUsed: 'Vỏ quả đã bỏ vỏ ngoài phơi khô của cây Cau.',
    natureTaste: 'Vị cay; Tính hơi ấm',
    meridians: 'Tỳ, Vị, Đại trường, Tiểu trường',
    effects: [
      'Hóa thấp',
      'Hạ khí (hành khí khoan trung)',
      'Lợi niệu (hành thủy tiêu thũng)',
    ],
    indications: [
      'Trị bụng đầy trướng (thấp trệ khí uất ở trường vị).',
      'Bụng báng (cổ trướng), phù thũng, tiểu tiện không thông.',
    ],
    dosage: '5 – 10g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-5/herb-04-dai-phuc-bi.png',
    examTip:
      'Đại phúc bì là VỎ QUẢ CAU, quy kinh Tỳ, Vị, Đại trường, Tiểu trường → nổi bật với công năng HÓA THẤP + HẠ KHÍ + LỢI NIỆU, chuyên trị BỤNG ĐẦY TRƯỚNG, BỤNG BÁNG (cổ trướng) và tiểu tiện không thông!',
  },
  {
    id: 'ht-5-thao-qua',
    order: 5,
    slideNumber: 'Slides 34 – 35',
    group: 'phong-han',
    name: 'Thảo quả',
    hanzi: '草果',
    scientificName: 'Amomum aromaticum / Amomum tsao-ko (Họ Gừng – Zingiberaceae)',
    partUsed: 'Quả chín phơi khô của cây Thảo quả.',
    natureTaste: 'Vị cay; Tính hơi ấm (ôn táo mạnh)',
    meridians: 'Tỳ, Phế, Thận (theo Slide 35)',
    effects: [
      'Ôn trung chỉ thống (táo thấp trừ hàn)',
      'Kiện tỳ tiêu thực',
      'Chỉ ẩu (cầm nôn), trừ đàm',
      'Cắt cơn sốt rét (triệt ngược)',
    ],
    indications: [
      'Đau bụng, ỉa chảy, đau dạ dày do hàn thấp.',
      'Chán ăn, ăn không tiêu, bụng đầy nôn mửa do lạnh.',
      'Sốt rét (hàn thấp trở trệ).',
    ],
    dosage: '3 – 6g / ngày',
    imageSrc: '/assets/lectures/thuoc-yhct/bai-5/herb-05-thao-qua.png',
    examTip:
      'Nhắc tới vị thuốc Hóa thấp có công năng CẮT CƠN SỐT RÉT (triệt ngược) kèm ôn trung chỉ thống, kiện tỳ tiêu thực (liều 3–6g, quy kinh Tỳ, Phế, Thận trên slide) → chọn ngay THẢO QUẢ!',
  },
];

export const BAI45_CASE_STUDY = {
  slideNumber: 'Slides 36 – 37',
  patient: 'Bệnh nhân Nam, 52 tuổi, tiền sử viêm khớp mạn tính 5 năm.',
  symptoms:
    'Sưng đau khớp gối và cổ chân hai bên, đau tăng khi trời lạnh ẩm, chân tay tê dại, nặng nề. Ăn uống kém, bụng trướng nhẹ, rêu lưỡi trắng dày mờ.',
  diagnosis: 'Phong hàn thấp tý kèm Tỳ hư thấp trệ.',
  treatmentPrinciple: 'Khu phong tán hàn trừ thấp + Kiện tỳ hóa thấp.',
  prescriptionGroups: [
    {
      role: '1. Nhóm vị thuốc Trừ Phong Thấp (Trị khớp chi dưới & mạnh gân cốt)',
      herbs: [
        'Độc hoạt (chủ trị phong hàn thấp tý ở khớp chi dưới: gối, cổ chân)',
        'Uy linh tiên (thông kinh lạc, giảm đau khớp mạnh)',
        'Ngũ gia bì (trừ phong thấp, bổ Can Thận mạnh gân cốt)',
      ],
    },
    {
      role: '2. Nhóm vị thuốc Hóa Thấp / Kiện Tỳ (Trị bụng trướng, ăn kém, rêu lưỡi trắng dày)',
      herbs: [
        'Thương truật (táo thấp kiện tỳ, trừ phong thấp)',
        'Sa nhân (lý khí hóa thấp, hòa vị tiêu trướng)',
      ],
    },
    {
      role: '3. Nhóm vị thuốc Phối hợp Lợi Thấp (Mở đường thoát cho thấp tà)',
      herbs: [
        'Bạch phục linh (lợi thủy thẩm thấp, kiện tỳ, dẫn thấp ra ngoài qua đường tiểu tiện)',
      ],
    },
  ],
};

export const BAI45_QUIZ_QUESTIONS: CaseStudyQuestionItem[] = [
  {
    id: 1,
    slideNumber: 'Slide 38 – Câu 1',
    question: 'Câu 1: Thuốc trừ thấp có tính năng cơ bản nào sau đây?',
    options: [
      'A. Thanh nhiệt tả hỏa',
      'B. Thanh nhiệt táo thấp',
      'C. Phát tán phong nhiệt',
      'D. Phát tán phong thấp',
    ],
    correctAnswer: 'D. Phát tán phong thấp',
    explanation:
      'Theo Slide 3: Thuốc trừ thấp phân làm 3 loại gồm (1) Thuốc phát tán phong thấp (khứ phong thấp), (2) Thuốc hóa thấp và (3) Thuốc lợi thấp.',
  },
  {
    id: 2,
    slideNumber: 'Slide 38 – Câu 2',
    question: 'Câu 2: Vị thuốc nào vừa có tác dụng trừ phong thấp, vừa có tác dụng an thai và hạ huyết áp?',
    options: ['A. Hy thiêm', 'B. Tang ký sinh', 'C. Độc hoạt', 'D. Tần giao'],
    correctAnswer: 'B. Tang ký sinh',
    explanation:
      'Theo Slide 11: Tang ký sinh (vị đắng, tính bình, quy kinh Can Thận) có công năng: Trừ phong thấp, mạnh gân cốt, dưỡng huyết, AN THAI, HẠ ÁP.',
  },
  {
    id: 3,
    slideNumber: 'Slide 39 – Câu 3',
    question:
      'Câu 3: Vị thuốc Mã tiền tử có độc tính cao (Độc bảng A), liều dùng tối đa trong 24 giờ cho người lớn là bao nhiêu?',
    options: ['A. 0,05 g', 'B. 0,10 g', 'C. 0,50 g', 'D. 1,00 g'],
    correctAnswer: 'B. 0,10 g',
    explanation:
      'Theo Slide 20 & 39: Mã tiền tử (Strychnos nux-vomica) thuộc Độc bảng A, liều dùng 0,05g/lần và tối đa là 0,10g (0,1g)/24 giờ.',
  },
  {
    id: 4,
    slideNumber: 'Slide 39 – Câu 4',
    question: 'Câu 4: Vị thuốc nào sau đây thuộc nhóm thuốc khu phong thấp?',
    options: ['A. Độc hoạt', 'B. Hoàng kỳ', 'C. Sinh địa', 'D. Bạch thược'],
    correctAnswer: 'A. Độc hoạt',
    explanation:
      'Độc hoạt (Angelica pubescens) thuộc nhóm thuốc khứ (khu) phong thấp; Hoàng kỳ là thuốc bổ khí; Sinh địa là thuốc thanh nhiệt lương huyết; Bạch thược là thuốc bổ huyết.',
  },
  {
    id: 5,
    slideNumber: 'Slide 40 – Câu 5',
    question: 'Câu 5: Đặc điểm nào sau đây phù hợp nhất với Thương truật?',
    options: [
      'A. Táo thấp, kiện tỳ, dùng khi thấp tà trở trệ trung tiêu',
      'B. Bổ khí, cố biểu, dùng khi khí hư tự hãn',
      'C. Thanh nhiệt, giải độc, dùng khi nhiệt độc',
      'D. Bổ huyết, hoạt huyết, dùng khi huyết hư',
    ],
    correctAnswer: 'A. Táo thấp, kiện tỳ, dùng khi thấp tà trở trệ trung tiêu',
    explanation:
      'Theo Slide 31 & 40: Thương truật (vị đắng cay, tính ấm, vào Tỳ Vị) có công năng chính là hóa thấp (táo thấp) kiện tỳ, trừ phong thấp, chủ trị Tỳ vị bị thấp trở ở trung tiêu.',
  },
  {
    id: 6,
    slideNumber: 'Slide 41 – Câu 6',
    question:
      'Câu 6: Hai bệnh nhân đều có biểu hiện “thấp”. Bệnh nhân A đầy bụng, ăn kém, buồn nôn, rêu trắng nhớt. Bệnh nhân B đau lưng, đau khớp gối, đau tăng khi trời lạnh ẩm. Lựa chọn nào phù hợp nhất?',
    options: [
      'A. A dùng thuốc hóa thấp; B dùng thuốc khu phong thấp',
      'B. A dùng thuốc khu phong thấp; B dùng thuốc hóa thấp',
      'C. Cả hai đều ưu tiên thuốc bổ khí',
      'D. Cả hai đều ưu tiên thuốc thanh nhiệt',
    ],
    correctAnswer: 'A. A dùng thuốc hóa thấp; B dùng thuốc khu phong thấp',
    explanation:
      'Bệnh nhân A là thấp tà trở trệ ở trung tiêu Tỳ Vị → dùng Thuốc hóa thấp (phương hương hóa thấp). Bệnh nhân B là phong hàn thấp xâm nhập gân xương, cơ nhục, kinh lạc gây chứng Tý → dùng Thuốc khu phong thấp.',
  },
  {
    id: 7,
    slideNumber: 'Slide 42 – Câu 7',
    question:
      'Câu 7: Một bệnh nhân đau khớp do phong thấp được kê Thương truật với mục đích chính là khu phong trừ thấp. Sau một thời gian dùng thuốc, bệnh nhân xuất hiện khô miệng, táo bón và lưỡi đỏ ít tân dịch. Nhận định nào phù hợp nhất?',
    options: [
      'A. Cần đánh giá lại việc sử dụng Thương truật vì tính táo có thể làm tổn thương tân dịch',
      'B. Tăng liều Thương truật để tăng tác dụng trừ thấp',
      'C. Phối hợp thêm nhiều thuốc táo thấp để tăng hiệu quả',
      'D. Tiếp tục dùng thuốc không cần theo dõi vì đây là biểu hiện bình thường',
    ],
    correctAnswer:
      'A. Cần đánh giá lại việc sử dụng Thương truật vì tính táo có thể làm tổn thương tân dịch',
    explanation:
      'Các thuốc hóa thấp / táo thấp như Thương truật có tính chất cay ấm, ôn táo mạnh; dùng lâu ngày hoặc quá liều dễ làm hao thương âm dịch dẫn đến khô miệng, táo bón, lưỡi đỏ ít tân dịch.',
  },
];

export const BAI4_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Phân loại Thuốc trừ thấp',
    question: 'Thuốc trừ thấp được phân làm 3 loại nào và vị trí tác dụng của từng loại là gì (Slide 3)?',
    answer:
      '1. Thuốc Phát tán phong thấp (Khứ phong thấp): Thường có vị cay, đắng → trừ thấp ở gân xương, cơ nhục, kinh lạc.\n2. Thuốc Hóa thấp (Phương hương hóa thấp): Đa số có mùi thơm, tính ấm → trừ thấp tà ở Tỳ Vị.\n3. Thuốc Lợi thấp: Thanh nhiệt, lợi tiểu → đưa thủy thấp ra ngoài qua đường tiểu.',
  },
  {
    id: 2,
    category: 'Đại cương Thuốc khứ phong thấp',
    question: 'Khái niệm chứng Tý, biểu hiện lâm sàng, tác dụng chính và tác dụng bổ trợ của nhóm Thuốc khứ phong thấp (Slide 4)?',
    answer:
      '• Khái niệm: Chữa các chứng bệnh do Phong – Hàn – Thấp xâm nhập gây ra (chứng Tý): viêm khớp dạng thấp (VKDT), thoái hóa khớp (THK), đau dây TK ngoại biên, dị ứng nổi ban.\n• Biểu hiện: Đau nhức xương khớp, cơ bắp tê dại, gân co quắp, vận động khó khăn, vai gáy đau mỏi.\n• Tác dụng chính: Trừ phong thấp, giảm đau (chỉ thống), thông kinh hoạt lạc, mạnh gân cốt.\n• Bổ trợ: Bổ can thận, an thần, hạ huyết áp, giải độc sát khuẩn.',
  },
  {
    id: 3,
    category: '8 Nguyên tắc phối ngũ lâm sàng',
    question: 'Trình bày 8 nguyên tắc phối ngũ lâm sàng khi dùng thuốc khứ phong thấp và câu khẩu quyết về thuốc hoạt huyết (Slide 5)?',
    answer:
      '1. Phân biệt tính hàn – nhiệt của chứng Tý.\n2. Phối thuốc HOẠT HUYẾT để chống sưng đau theo nguyên tắc: "Trị phong tiên trị huyết, huyết hành phong tất diệt".\n3. Phối thuốc LỢI NIỆU: giảm sưng phù tại chỗ.\n4. Phối thuốc KIỆN TỲ (vì Tỳ chủ cơ nhục, sinh thấp).\n5. Phối thuốc BỔ CAN HUYẾT (Can chủ cân).\n6. Phối thuốc BỔ THẬN (Thận chủ cốt tủy).\n7. Phối thuốc THÔNG KINH HOẠT LẠC (Đan sâm, Ngưu tất...).\n8. Ngâm RƯỢU để dẫn thuốc nhanh vào kinh lạc.',
  },
  {
    id: 4,
    category: 'Hy thiêm – Tang chi – Tang ký sinh',
    question: 'So sánh điểm đặc trưng của 3 vị thuốc có tính Hàn/Bình quy kinh Can Thận: Hy thiêm, Tang chi và Tang ký sinh?',
    answer:
      '• Hy thiêm (Đắng, Hàn; Can, Thận; 9–12g): Trừ phong thấp + BÌNH CAN TIỀM DƯƠNG (hạ huyết áp) + AN THẦN (mất ngủ) + Sát khuẩn giải độc.\n• Tang chi (Cành dâu; Đắng, Bình; Can, Thận; 9–15g): Trừ phong thấp, thông kinh lạc (đặc biệt đau nhức tay chân, TAY CO RÚT) + LỢI THỦY (phù thũng, đái dắt).\n• Tang ký sinh (Tầm gửi; Đắng, Bình; Can, Thận; 12–20g): Trừ phong thấp, mạnh gân cốt + DƯỠNG HUYẾT AN THAI + HẠ ÁP.',
  },
  {
    id: 5,
    category: 'Phòng kỷ & Ké đầu ngựa',
    question: 'Phân biệt tính vị, quy kinh và chỉ định đặc hiệu của Phòng kỷ và Ké đầu ngựa?',
    answer:
      '• Phòng kỷ (Phấn phòng kỷ – Stephania tetrandra; Đắng, Hàn; Bàng quang, Thận, Tỳ; 6–10g): Trừ phong thấp, giảm đau + LỢI NIỆU TIÊU PHÙ (trị Tỳ hư gây phù nề).\n• Ké đầu ngựa (Xanthium strumarium; Cay đắng, Ấm; Phế; 6–12g): Khử phong thấp giảm đau + TÁN PHONG THÔNG KHIẾU (viêm mũi, viêm xoang) + Tiêu độc sát trùng (mụn nhọt, BƯỚU CỔ, dị ứng).',
  },
  {
    id: 6,
    category: 'Ngũ gia bì & Thiên niên kiện',
    question: 'So sánh 2 vị thuốc tính ấm vừa trừ phong thấp vừa mạnh gân cốt: Ngũ gia bì và Thiên niên kiện?',
    answer:
      '• Ngũ gia bì (Schefflera heptaphylla – họ Nhân sâm; Cay đắng, Ấm; Can, Thận; 6–12g): Khử phong chỉ thống, bổ dưỡng khí huyết, kiện tỳ cố thận (trị TRẺ EM CHẬM BIẾT ĐI, bại liệt, liệt dương di tinh), lợi niệu tiêu phù.\n• Thiên niên kiện (Homalomena occulta – họ Ráy; Cay, đắng, NGỌT, Ôn; Can, Thận; 4,5–9g): Khử phong thấp, chỉ thống, thông kinh hoạt lạc + KÍCH THÍCH TIÊU HÓA (trị Tỳ vị hư hàn).',
  },
  {
    id: 7,
    category: 'Uy linh tiên & Mã tiền tử',
    question: 'Đặc điểm nổi bật về tính vị, công năng của Uy linh tiên và liều dùng tối đa bắt buộc nhớ của Mã tiền tử (Độc bảng A)?',
    answer:
      '• Uy linh tiên (Clematis chinensis; Cay, MẶN, Ấm; Bàng quang; 6–9g): Khử phong thấp giảm đau trong xương, thanh thấp nhiệt Can Đởm, trừ trùng (trị đau răng, viêm họng, GIUN CHỈ).\n• Mã tiền tử (Strychnos nux-vomica; Đắng, Hàn; ĐỘC BẢNG A): Trừ phong thấp, thông kinh, mạnh gân cốt, chỉ kinh (trị tê liệt, đau thần kinh). Liều dùng: 0,05g/lần – TỐI ĐA 0,10g (0,1g)/24 giờ!',
  },
  {
    id: 8,
    category: 'Độc hoạt & Tần giao',
    question: 'So sánh Độc hoạt và Tần giao về tính vị, quy kinh và chứng Tý chủ trị?',
    answer:
      '• Độc hoạt (Angelica pubescens; Cay đắng, Ấm; Can, Thận, Bàng quang; 3–9g): Khử phong thấp, chỉ thống → chủ trị PHONG HÀN THẤP TÝ, đặc biệt đau lưng và khớp CHI DƯỚI.\n• Tần giao (Gentiana macrophylla; Đắng, Bình; Can, Đởm, Vị, Đại trường; 6–9g): Khử phong thấp, thanh thấp nhiệt, THANH HƯ NHIỆT, trừ phiền → chủ trị PHONG THẤP NHIỆT TÝ, âm hư nội nhiệt, hàn nhiệt vãng lai.',
  },
];

export const BAI5_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Đại cương Thuốc hóa thấp',
    question: 'Đặc điểm tính vị, công năng chính và 5 nguyên tắc phối ngũ của nhóm Thuốc hóa thấp là gì (Slide 25)?',
    answer:
      '• Đặc điểm: Vị cay, mùi thơm (phương hương), tính ôn táo → giải tỏa nội thấp ở Tỳ Vị.\n• Công năng chính: Kiện tỳ hòa vị, hóa thấp (chữa ăn kém, mệt mỏi, đầy trướng bụng, nôn ói, tiêu chảy do thấp trệ).\n• 5 lưu ý phối ngũ:\n  1. Hàn thấp → Phối thuốc ôn trung tán hàn.\n  2. Thấp nhiệt → Phối thuốc thanh nhiệt táo thấp.\n  3. Khí trệ → Phối thuốc hành khí.\n  4. Tỳ vị hư → Phối thuốc bổ ích Tỳ Vị.\n  5. Luôn phối hợp Thuốc Lợi Thủy Thẩm Thấp (như Bạch phục linh) để đưa thấp ra ngoài qua đường tiểu.',
  },
  {
    id: 2,
    category: 'Hoắc hương (Pogostemon cablin)',
    question: 'Bộ phận dùng, tính vị quy kinh, công năng và chủ trị của Hoắc hương (Slide 27)?',
    answer:
      '• Bộ phận dùng: Cành, lá phơi khô của cây Hoắc hương (họ Bạc hà).\n• Tính vị, quy kinh: Vị cay, tính hơi ấm • Quy kinh: Tỳ, Vị, Phế.\n• Công năng: Giải cảm nắng, hóa thấp, hòa vị chỉ nôn.\n• Chủ trị: Cảm nắng, đầy bụng, tiêu chảy, nôn mửa. Liều: 3–9g.',
  },
  {
    id: 3,
    category: 'Sa nhân (Amomum villosum)',
    question: 'Bộ phận dùng, tính vị quy kinh, công năng và chủ trị đặc trưng của Sa nhân (Slide 29)?',
    answer:
      '• Bộ phận dùng: Quả gần chín đã bóc vỏ, phơi khô của cây Sa nhân (họ Gừng).\n• Tính vị, quy kinh: Vị cay, tính ấm • Quy kinh: Tỳ, Vị, Thận.\n• Công năng: Lý khí hóa thấp, giảm đau, AN THAI.\n• Chủ trị: Đau bụng, tiêu chảy, nôn mửa, THAI ĐỘNG BẤT AN, đau dây TK liên sườn, đau vai gáy, đau cơ bắp. Liều: 3–6g.',
  },
  {
    id: 4,
    category: 'Thương truật (Atractylodes lancea)',
    question: 'Tại sao Thương truật vừa dùng cho bệnh tiêu hóa vừa dùng cho bệnh xương khớp, và tác dụng phụ nào cần lưu ý khi dùng lâu (Slides 31 & 42)?',
    answer:
      '• Tính vị, quy kinh: Vị đắng cay, tính ấm • Quy kinh: Tỳ, Vị. Liều: 3–9g.\n• Công năng kép: (1) Hóa thấp (táo thấp) kiện tỳ → trị Tỳ vị bị thấp trở, bụng đầy trướng; (2) Trừ phong thấp → trị đau khớp, phong thấp tê dại.\n• Lưu ý quan trọng (Câu 7 lượng giá): Vì Thương truật có tính ÔN TÁO mạnh nên dùng lâu dễ làm tổn thương tân dịch gây khô miệng, táo bón, lưỡi đỏ ít tân dịch!',
  },
  {
    id: 5,
    category: 'Đại phúc bì (Vỏ quả cau)',
    question: 'Bộ phận dùng, tính vị quy kinh, công năng và chủ trị của Đại phúc bì (Slide 33)?',
    answer:
      '• Bộ phận dùng: Vỏ quả đã bỏ vỏ ngoài phơi khô của cây Cau (họ Cau).\n• Tính vị, quy kinh: Vị cay, tính hơi ấm • Quy kinh: Tỳ, Vị, Đại trường, Tiểu trường.\n• Công năng: Hóa thấp, HẠ KHÍ, LỢI NIỆU.\n• Chủ trị: Bụng đầy trướng, BỤNG BÁNG (cổ trướng), tiểu tiện không thông. Liều: 5–10g.',
  },
  {
    id: 6,
    category: 'Thảo quả (Họ Gừng)',
    question: 'Bộ phận dùng, tính vị quy kinh, công năng và chỉ định đặc biệt nhất của Thảo quả (Slide 35)?',
    answer:
      '• Bộ phận dùng: Quả chín phơi khô của cây Thảo quả (họ Gừng).\n• Tính vị, quy kinh: Vị cay, tính hơi ấm • Quy kinh: Tỳ, Phế, Thận.\n• Công năng: Ôn trung chỉ thống, kiện tỳ tiêu thực, chỉ ẩu, trừ đàm, CẮT CƠN SỐT RÉT (triệt ngược).\n• Chủ trị: Đau bụng, ỉa chảy, đau dạ dày, chán ăn, ăn không tiêu, bụng đầy nôn mửa do lạnh, SỐT RÉT. Liều: 3–6g.',
  },
  {
    id: 7,
    category: 'Tình huống lâm sàng (Case Study)',
    question: 'Bệnh nhân nam 52 tuổi sưng đau khớp gối & cổ chân tăng khi lạnh ẩm + ăn kém, bụng trướng nhẹ, rêu trắng dày. Chẩn đoán, pháp trị và cách chọn thuốc (Slides 36–37)?',
    answer:
      '• Chẩn đoán: Phong hàn thấp tý kèm Tỳ hư thấp trệ.\n• Pháp trị: Khu phong tán hàn trừ thấp + Kiện tỳ hóa thấp.\n• Phối phương:\n  1. Trừ phong thấp: Độc hoạt (khớp chi dưới), Uy linh tiên (giảm đau, thông kinh lạc), Ngũ gia bì (mạnh gân cốt).\n  2. Hóa thấp / Kiện tỳ: Thương truật (hóa thấp kiện tỳ), Sa nhân (lý khí hòa vị).\n  3. Phối hợp Lợi thấp: Bạch phục linh (thẩm thấp kiện tỳ, dẫn thấp ra ngoài qua tiểu tiện).',
  },
];
