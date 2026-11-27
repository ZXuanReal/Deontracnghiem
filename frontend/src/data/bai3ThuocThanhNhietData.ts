import { FlashcardItem } from './bai2ThuocGiaiBieuData';

export type ThanhNhietSubgroup =
  | 'ta-hoa'
  | 'tao-thap'
  | 'giai-doc'
  | 'luong-huyet'
  | 'giai-thu';

export interface ThanhNhietHerbItem {
  id: string;
  order: number;
  slideNumber: string;
  group: ThanhNhietSubgroup;
  groupLabel: string;
  name: string;
  hanzi: string;
  aliases?: string;
  scientificName: string;
  partUsed: string;
  nature: string;
  taste: string;
  meridians: string;
  dosage: string;
  contraindications?: string;
  specialNote?: string;
  keyBadge: string;
  actions: {
    effect: string;
    clinicalApplications: string[];
  }[];
  imageSrc: string;
  examTip: string;
}

export interface ThanhNhietChartItem {
  id: string;
  slideNumber: string;
  title: string;
  src: string;
  rankingSummary: string;
  notes: string[];
  examTip: string;
}

export const BAI3_OVERVIEW_TABLE = [
  {
    group: '1. Thanh nhiệt tả hỏa',
    cause: 'Hỏa tà, Nhiệt tà',
    location: 'Khí phận, kinh Dương minh',
    natureTaste: 'Khổ, cam, tân – Hàn / Đại hàn',
    studiedHerbs: 'Thạch cao, Tri mẫu, Chi tử, Hạ khô thảo, Quyết minh tử',
    otherHerbs: 'Lô căn, Thiên hoa phấn, Trúc diệp, Đạm trúc diệp, Áp chích thảo, Mật mông hoa, Thanh tương tử, Hàn thủy thạch...',
    badgeColor: 'bg-rose-100 text-rose-900 border-rose-300',
  },
  {
    group: '2. Thanh nhiệt táo thấp',
    cause: 'Thấp nhiệt',
    location: 'Tỳ, Vị, Can, Đởm, Đại trường, Bàng quang',
    natureTaste: 'Khổ – Hàn',
    studiedHerbs: 'Hoàng cầm, Hoàng liên, Hoàng bá, Long đởm, Khổ sâm',
    otherHerbs: 'Tần bì, Nha đảm tử, Nhân trần, Bạch tiễn bì...',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  {
    group: '3. Thanh nhiệt giải độc',
    cause: 'Nhiệt độc, Hỏa độc',
    location: 'Toàn thân, Cơ phu',
    natureTaste: 'Khổ, cam – Hàn',
    studiedHerbs: 'Kim ngân hoa, Liên kiều, Xuyên tâm liên, Bồ công anh, Ngư tinh thảo, Xạ can',
    otherHerbs: 'Thanh đại, Quán chúng, Thổ phục linh, Bạch hoa xà thiệt thảo, Mã xỉ hiện, Dã cúc hoa, Bạch đầu ông, Tử hoa địa đinh...',
    badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  },
  {
    group: '4. Thanh nhiệt lương huyết',
    cause: 'Nội nhiệt / Nhiệt nhập dinh huyết',
    location: 'Dinh – Huyết phận',
    natureTaste: 'Khổ, cam (hoặc hàm) – Hàn',
    studiedHerbs: 'Sinh địa hoàng, Huyền sâm, Mẫu đơn bì, Xích thược',
    otherHerbs: 'Bạch mao căn, Địa cốt bì, Tử thảo, Hạn liên thảo, Thủy ngưu giác...',
    badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
  },
  {
    group: '5. Thanh nhiệt giải thử (trừ thử)',
    cause: 'Nhiệt tà, Thử tà (nắng nóng mùa hè)',
    location: 'Lý phận',
    natureTaste: 'Cam, đạm – Hàn, lương, bình (hoặc vi ôn)',
    studiedHerbs: 'Hà diệp, Bạch biển đậu',
    otherHerbs: 'Tây qua (dưa hấu), Hắc đậu...',
    badgeColor: 'bg-sky-100 text-sky-900 border-sky-300',
  },
];

export const BAI3_HERBS: ThanhNhietHerbItem[] = [
  // ==================== NHÓM 1: THANH NHIỆT TẢ HỎA (5 VỊ) ====================
  {
    id: 'tn-1-thach-cao',
    order: 1,
    slideNumber: 'Slides 9 – 10',
    group: 'ta-hoa',
    groupLabel: '1. Thuốc thanh nhiệt tả hỏa',
    name: 'Thạch cao',
    hanzi: '石膏',
    aliases: 'Đại thạch cao, Băng thạch',
    scientificName: 'Gypsum fibrosum',
    partUsed: 'Chất khoáng thiên nhiên có thành phần chủ yếu là CaSO4.2H2O.',
    nature: 'Đại hàn',
    taste: 'Tân, cam',
    meridians: 'Phế, Vị',
    dosage: 'Sinh thạch cao: 10 – 36g (sắc trước) • Đoạn thạch cao (nung): Dùng ngoài, vừa đủ',
    contraindications: 'Tỳ Vị hư hàn',
    keyBadge: '★ Yếu dược thanh tả khí phận thực nhiệt ở 2 kinh Phế Vị',
    actions: [
      {
        effect: '1. Thanh nhiệt tả hỏa (Sinh thạch cao)',
        clinicalApplications: [
          'Yếu dược thanh tả khí phận thực nhiệt ở hai kinh Phế Vị.',
          'Dương minh kinh chứng ("Tứ đại chứng"): Sốt cao (đại nhiệt), khát nhiều (đại khát), bứt rứt, ra nhiều mồ hôi (đại hãn), mạch hồng đại; thân nhiệt bất giương, phát ban chẩn.',
          'Trị thử nhiệt mới phát thương khí hao âm.',
        ],
      },
      {
        effect: '2. Thanh Phế bình suyễn',
        clinicalApplications: ['Trị ho do Phế nhiệt, viêm khí phế quản, viêm họng.'],
      },
      {
        effect: '3. Thanh Vị chỉ khát, trừ phiền',
        clinicalApplications: [
          'Vị hỏa kháng thịnh: đầu thống (đau đầu vùng trán Dương minh), nha thống (đau răng), sưng nướu, nội nhiệt tiêu khát.',
        ],
      },
      {
        effect: '4. Thu thấp, sinh cơ, liễm sang, chỉ huyết (Đoạn thạch cao dùng ngoài)',
        clinicalApplications: [
          'Trị vết thương không thu miệng (lâu lành), ngứa do thấp chẩn (chàm), bỏng nước/lửa, ngoại thương xuất huyết.',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-09.png',
    examTip:
      'Thạch cao là KHOÁNG VẬT (CaSO4.2H2O), tính ĐẠI HÀN nhưng vị TÂN, CAM (không đắng!). Nhớ phân biệt: SINH thạch cao uống trong để thanh nhiệt tả hỏa, trừ phiền chỉ khát (Yếu dược khí phận thực nhiệt Phế Vị); ĐOẠN thạch cao (nung) dùng ngoài để thu thấp, sinh cơ, liễm sang, chỉ huyết!',
  },
  {
    id: 'tn-2-tri-mau',
    order: 2,
    slideNumber: 'Slides 11 – 12',
    group: 'ta-hoa',
    groupLabel: '1. Thuốc thanh nhiệt tả hỏa',
    name: 'Tri mẫu',
    hanzi: '知母',
    scientificName: 'Rhizoma Anemarrhenae',
    partUsed: 'Thân rễ khô.',
    nature: 'Hàn',
    taste: 'Khổ, cam',
    meridians: 'Phế, Vị, Thận',
    dosage: '6 – 12g',
    contraindications: 'Tỳ hư tiện đường (Tỳ hư đi cầu phân lỏng)',
    keyBadge: '★ Vừa tả thực hỏa ở Phế Vị, vừa tư âm thoái chưng ở Thận',
    actions: [
      {
        effect: '1. Thanh nhiệt, tả hỏa',
        clinicalApplications: ['Sốt cao, phiền khát (thường phối tương tu với Thạch cao trong Bạch hổ thang).'],
      },
      {
        effect: '2. Thanh Phế nhiệt (nhuận Phế)',
        clinicalApplications: ['Phế nhiệt ho đờm vàng đặc; Âm hư ho khan ít đàm.'],
      },
      {
        effect: '3. Tư âm thoái chưng (★ Trọng tâm có ngôi sao trên Slide 12)',
        clinicalApplications: [
          'Thận âm hư, âm hư hỏa vượng, cốt chưng triều nhiệt (nóng âm ỉ trong xương, sốt về chiều), di tinh, đạo hãn.',
        ],
      },
      {
        effect: '4. Trừ phiền chỉ khát, nhuận táo',
        clinicalApplications: [
          'Sốt cao, tân dịch hao tổn, Vị táo miệng khát (tiêu khát); Âm hư trường táo tiện bí (táo bón do âm hư).',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-11.png',
    examTip:
      'Tri mẫu quy kinh Phế, Vị, THẬN. Nhờ chất thuốc nhu nhuận nên không làm táo mà còn TƯ ÂM THOÁI CHƯNG (phối Hoàng bá trị âm hư hỏa vượng, cốt chưng triều nhiệt) và nhuận táo hoạt trường (nên kiêng kỵ Tỳ hư tiện đường!).',
  },
  {
    id: 'tn-3-chi-tu',
    order: 3,
    slideNumber: 'Slides 13 – 14',
    group: 'ta-hoa',
    groupLabel: '1. Thuốc thanh nhiệt tả hỏa',
    name: 'Chi tử',
    hanzi: '栀子',
    aliases: 'Dành dành',
    scientificName: 'Fructus Gardeniae',
    partUsed: 'Quả chín khô.',
    nature: 'Hàn',
    taste: 'Khổ',
    meridians: 'Tâm, Phế, Tam tiêu',
    dosage: '6 – 9g',
    contraindications: 'Suy nhược, Tỳ Vị hư hàn, tiêu hóa kém, tiêu chảy',
    keyBadge: '★ Yếu dược thanh Tâm hỏa, trị Tâm phiền bứt rứt & tả hỏa Tam tiêu',
    actions: [
      {
        effect: '1. Thanh Tâm tả hỏa trừ phiền',
        clinicalApplications: [
          'Yếu dược thanh Tâm hỏa, trị Tâm phiền bứt rứt (hư phiền mất ngủ).',
          'Nhiệt độc thịnh gây sốt cao, thần hôn mê sảng.',
        ],
      },
      {
        effect: '2. Thanh nhiệt lợi thấp',
        clinicalApplications: [
          'Thanh lợi Can Đởm thấp nhiệt, thấp nhiệt hoàng đản (vàng da).',
          'Thanh Can Đởm hỏa trị mắt đỏ sưng đau.',
          'Trị lâm chứng sáp thống (tiểu buốt rắt), thanh hạ tiêu thấp nhiệt, lương huyết lợi niệu thông lâm, trị huyết lâm, nhiệt lâm.',
        ],
      },
      {
        effect: '3. Lương huyết giải độc',
        clinicalApplications: [
          'Trị huyết nhiệt vọng hành gây thổ huyết, nục huyết (chảy máu cam).',
          'Trị nhiệt độc sang dưỡng (mụn nhọt).',
        ],
      },
      {
        effect: '4. Tiêu thũng chỉ thống',
        clinicalApplications: ['Trị sưng đau do sang chấn, bong gân (giã đắp dùng ngoài).'],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-13.png',
    examTip:
      'Chi tử (quả Dành dành) quy kinh TÂM, Phế, TAM TIÊU → là YẾU DƯỢC THANH TÂM HỎA TRỊ TÂM PHIỀN BỨT RỨT, đồng thời dẫn nhiệt ở Tam tiêu đi xuống qua đường tiểu (trị hoàng đản, huyết lâm, nhiệt lâm) và đắp ngoài trị sang chấn!',
  },
  {
    id: 'tn-4-ha-kho-thao',
    order: 4,
    slideNumber: 'Slides 15 – 16',
    group: 'ta-hoa',
    groupLabel: '1. Thuốc thanh nhiệt tả hỏa',
    name: 'Hạ khô thảo',
    hanzi: '夏枯草',
    scientificName: 'Spica Prunellae',
    partUsed: 'Cụm quả khô (bông quả khô).',
    nature: 'Hàn',
    taste: 'Tân, khổ',
    meridians: 'Can, Đởm',
    dosage: '9 – 15g',
    contraindications: 'Tỳ Vị hư hàn',
    keyBadge: '★ Thanh Can hỏa trị mục châu dạ thống & Tán kết trị bướu cổ, tràng nhạc, nhũ ung',
    actions: [
      {
        effect: '1. Thanh Can tả hỏa, minh mục',
        clinicalApplications: [
          'Trị Can hỏa thượng viêm, mục xích thũng thống (mắt đỏ sưng đau), đầu thống huyễn vựng (đau đầu chóng mặt, tăng huyết áp).',
          'Trị Can âm hư gây mục châu dạ thống (đau nhức nhãn cầu về ban đêm).',
        ],
      },
      {
        effect: '2. Tán kết tiêu thũng',
        clinicalApplications: [
          'Trị bướu cổ (anh lựu).',
          'Trị loa lịch (tràng nhạc / hạch cổ) do đàm hỏa uất kết.',
          'Trị sưng đau tuyến vú (nhũ ung, nhũ tích, nhũ phòng trướng thống).',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-15.png',
    examTip:
      'Hạ khô thảo dùng CỤM QUẢ KHÔ (Spica Prunellae), vị TÂN KHỔ tính hàn, quy kinh CAN, ĐỞM. Nhớ 2 chỉ định đắt giá nhất: (1) Mục châu dạ thống (đau nhãn cầu về đêm) & (2) Tán kết tiêu thũng trị Anh lựu (bướu cổ), Loa lịch (hạch cổ), Nhũ ung (viêm vú)!',
  },
  {
    id: 'tn-5-quyet-minh-tu',
    order: 5,
    slideNumber: 'Slides 17 – 18',
    group: 'ta-hoa',
    groupLabel: '1. Thuốc thanh nhiệt tả hỏa',
    name: 'Quyết minh tử',
    hanzi: '决明子',
    aliases: 'Thảo quyết minh, Hạt muồng',
    scientificName: 'Semen Sennae torae',
    partUsed: 'Hạt già khô.',
    nature: 'Vi hàn',
    taste: 'Cam, khổ, hàm',
    meridians: 'Can, Đại trường',
    dosage: '9 – 15g',
    contraindications: 'Khí hư đại tiện lỏng',
    keyBadge: '★ Thanh Can minh mục & Nhuận trường thông tiện',
    actions: [
      {
        effect: '1. Thanh Can tả hỏa, minh mục',
        clinicalApplications: [
          'Trị Can hỏa thượng viêm mắt đỏ sưng đau, sợ ánh sáng, chảy nước mắt.',
          'Trị Can Thận âm hư mắt nhìn mờ.',
          'Trị Can dương thượng cang gây đầu thống huyễn vựng (đau đầu, chóng mặt, tăng huyết áp).',
        ],
      },
      {
        effect: '2. Nhuận trường thông tiện',
        clinicalApplications: ['Trị nội nhiệt trường táo tiện bí (táo bón do nhiệt táo ở Đại trường).'],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-17.png',
    examTip:
      'Quyết minh tử (Hạt muồng) có đủ 3 vị CAM, KHỔ, HÀM, tính vi hàn, quy kinh CAN và ĐẠI TRƯỜNG → vào Can để thanh Can minh mục (sáng mắt, hạ áp), vào Đại trường để nhuận trường thông tiện!',
  },

  // ==================== NHÓM 2: THANH NHIỆT TÁO THẤP (5 VỊ) ====================
  {
    id: 'tn-6-hoang-cam',
    order: 6,
    slideNumber: 'Slides 20 – 21',
    group: 'tao-thap',
    groupLabel: '2. Thuốc thanh nhiệt táo thấp',
    name: 'Hoàng cầm',
    hanzi: '黄芩',
    scientificName: 'Radix Scutellariae',
    partUsed: 'Rễ khô cạo vỏ.',
    nature: 'Hàn',
    taste: 'Khổ',
    meridians: 'Tâm, Phế, Can, Đởm, Đại trường, Tiểu trường',
    dosage: '3 – 9g',
    contraindications: 'Tỳ Vị hư hàn, không có thấp nhiệt / thực hỏa',
    keyBadge: '★ Yếu dược trị Phế nhiệt khái thấu (thượng tiêu) & An thai do thai nhiệt',
    actions: [
      {
        effect: '1. Thanh nhiệt táo thấp (Thượng tiêu & Trung tiêu)',
        clinicalApplications: [
          'Thanh thấp nhiệt tốt ở thượng tiêu, trung tiêu: Trị thấp ôn hoặc thử thấp mới phát, thân nhiệt bất giương, ngực bụng bĩ mãn, rêu lưỡi vàng nhờn.',
          'Trị thấp nhiệt tả lỵ, thấp nhiệt hoàng đản.',
        ],
      },
      {
        effect: '2. Thanh Phế chỉ khái',
        clinicalApplications: [
          'Yếu dược trị Phế nhiệt khái thấu (ho do Phế nhiệt).',
          'Trị tà nhập Thiếu dương, hòa giải thoái nhiệt (phối Sài hồ trong Tiểu sài hồ thang).',
        ],
      },
      {
        effect: '3. Tả hỏa giải độc & Chỉ huyết',
        clinicalApplications: [
          'Trị ung thũng sang độc.',
          'Chỉ huyết: Trị chứng nhiệt thịnh bức huyết vọng hành (thổ huyết, nục huyết, băng lậu).',
        ],
      },
      {
        effect: '4. An thai (Đặc điểm nhận diện cực kỳ quan trọng!)',
        clinicalApplications: ['Trị huyết hư gây thai nhiệt, thai động bất an.'],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-20.png',
    examTip:
      'Trong bộ ba Tam Hoàng (Cầm – Liên – Bá), chỉ có HOÀNG CẦM thiên về tả Phế hỏa ở THƯỢNG TIÊU (Yếu dược trị Phế nhiệt khái thấu) và có tác dụng AN THAI (trị thai động bất an do thai nhiệt)! (Bài 2 có Tử tô diệp an thai do khí trệ/hàn, Bài 3 có Hoàng cầm an thai do nhiệt!).',
  },
  {
    id: 'tn-7-hoang-lien',
    order: 7,
    slideNumber: 'Slides 22 – 24',
    group: 'tao-thap',
    groupLabel: '2. Thuốc thanh nhiệt táo thấp',
    name: 'Hoàng liên',
    hanzi: '黄连',
    scientificName: 'Rhizoma Coptidis',
    partUsed: 'Rễ khô (thân rễ khô).',
    nature: 'Hàn',
    taste: 'Khổ',
    meridians: 'Tâm, Tỳ, Vị, Can, Đởm, Đại trường',
    dosage: '2 – 12g • Dùng ngoài vừa đủ',
    contraindications: 'Tỳ Vị hư hàn',
    keyBadge: '★ Yếu dược chữa Tả lỵ (trung tiêu), tả Tâm hỏa & Vị hỏa',
    actions: [
      {
        effect: '1. Thanh nhiệt táo thấp (Trung tiêu)',
        clinicalApplications: [
          'Thanh lợi thấp nhiệt ở trung tiêu Tỳ Vị và Đại trường, là YẾU DƯỢC CHỮA TẢ LỴ: đau bụng, lý cấp hậu trọng (mót rặn), đi ngoài ra mủ máu (thường phối Mộc hương).',
        ],
      },
      {
        effect: '2. Thanh Tâm hỏa',
        clinicalApplications: [
          'Trị nhiệt bệnh nhiễu Tâm, sốt cao phiền táo, thần hôn mê sảng.',
          'Trị Tâm hỏa kháng thịnh, Tâm phiền thất miên; Tâm Thận bất giao gây chính xung thất miên.',
          'Trị tà hỏa nội xí, bức huyết vọng hành dẫn đến nôn ra máu, chảy máu cam.',
        ],
      },
      {
        effect: '3. Thanh Vị hỏa',
        clinicalApplications: [
          'Chữa Vị nhiệt nôn mửa; Can hỏa phạm Vị gây nôn mửa nuốt chua (phối Ngô thù du trong Tả kim hoàn).',
          'Chữa Vị nhiệt thịnh, tiêu cốc thiện cơ (ăn nhiều mau đói), phiền khát uống nhiều trong chứng Tiêu khát.',
          'Chữa Vị hỏa thượng công gây sưng đau lợi răng.',
        ],
      },
      {
        effect: '4. Thanh nhiệt giải độc',
        clinicalApplications: [
          'Chữa ung thũng đinh độc (nhọt độc).',
          'Dùng ngoài: chữa mắt đỏ sưng đau, xích mạch nỗ nhục, lở miệng lưỡi, thấp chẩn, tai chảy mủ.',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-22.png',
    examTip:
      'Hoàng liên đại khổ đại hàn, thiên về TRUNG TIÊU (Tỳ Vị, Đại trường) và TÂM → là YẾU DƯỢC CHỮA TẢ LỴ (đi cầu mủ máu, mót rặn), đồng thời đứng số 1 về Thanh Tâm hỏa, Thanh Vị nhiệt, Thanh thấp nhiệt ở Tỳ và Đại trường!',
  },
  {
    id: 'tn-8-hoang-ba',
    order: 8,
    slideNumber: 'Slides 25 – 26',
    group: 'tao-thap',
    groupLabel: '2. Thuốc thanh nhiệt táo thấp',
    name: 'Hoàng bá',
    hanzi: '黄柏',
    scientificName: 'Cortex Phellodendri',
    partUsed: 'Vỏ thân, vỏ cành cạo bỏ lớp bần.',
    nature: 'Hàn',
    taste: 'Khổ',
    meridians: 'Thận, Bàng quang',
    dosage: '6 – 12g • Dùng ngoài vừa đủ',
    contraindications: 'Tỳ Vị hư hàn',
    keyBadge: '★ Thanh thấp nhiệt ở Hạ tiêu & Tả Tướng hỏa, trừ cốt chưng',
    actions: [
      {
        effect: '1. Thanh nhiệt táo thấp (Hạ tiêu)',
        clinicalApplications: [
          'Thanh thấp nhiệt ở hạ tiêu: Chữa thấp nhiệt tả lỵ, thấp nhiệt hoàng đản nước tiểu đỏ.',
          'Chữa thấp nhiệt hạ trú: (1) Đới hạ vàng đục hôi hám, âm hộ ngứa; (2) Bàng quang thấp nhiệt nước tiểu ngắn đỏ rát đau; (3) Thấp nhiệt dồn xuống quan tiết gây chân tay khớp gối sưng đau, cước khí nuy yếu.',
        ],
      },
      {
        effect: '2. Tả hỏa giải độc',
        clinicalApplications: ['Chữa sang thương sưng độc, thấp chẩn (chàm) ngứa ngáy: uống trong hoặc dùng ngoài.'],
      },
      {
        effect: '3. Trừ cốt chưng (Tả Tướng hỏa)',
        clinicalApplications: [
          'Tả Tướng hỏa (Thận hỏa), thoái cốt chưng: Chữa âm hư hỏa vượng, cốt chưng triều nhiệt, di tinh, đạo hãn (thường phối tương tu với Tri mẫu).',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-25.png',
    examTip:
      'Hoàng bá dùng VỎ THÂN/VỎ CÀNH (Cortex Phellodendri), quy kinh THẬN, BÀNG QUANG → chuyên trị thấp nhiệt ở HẠ TIÊU (đới hạ vàng hôi, tiểu buốt đỏ, sưng khớp gối/cước khí) và TẢ TƯỚNG HỎA TRỪ CỐT CHƯNG (di tinh, đạo hãn).',
  },
  {
    id: 'tn-9-long-dom',
    order: 9,
    slideNumber: 'Slides 28 – 29',
    group: 'tao-thap',
    groupLabel: '2. Thuốc thanh nhiệt táo thấp',
    name: 'Long đởm',
    hanzi: '龙胆',
    aliases: 'Long đởm thảo',
    scientificName: 'Radix et Rhizoma Gentianae',
    partUsed: 'Rễ và thân rễ khô.',
    nature: 'Hàn',
    taste: 'Khổ',
    meridians: 'Can, Đởm',
    dosage: '6 – 12g • Dùng ngoài vừa đủ',
    contraindications: 'Tỳ Vị hư hàn',
    keyBadge: '★ Tả thực hỏa Can Đởm & Thanh thấp nhiệt hạ tiêu (can kinh)',
    actions: [
      {
        effect: '1. Thanh nhiệt táo thấp (Hạ tiêu / kinh Can Đởm)',
        clinicalApplications: [
          'Thanh thấp nhiệt ở hạ tiêu; chữa thấp nhiệt hoàng đản (vàng da).',
          'Chữa thấp nhiệt hạ trú gây đới hạ vàng hôi, âm hộ sưng ngứa, thấp chẩn ngứa ngáy vùng sinh dục.',
        ],
      },
      {
        effect: '2. Tả Can Đởm hỏa (Mạnh nhất nhóm!)',
        clinicalApplications: [
          'Chữa Can hỏa đầu thống (đau đầu), mắt đỏ sưng đau, nhĩ minh (ù tai, điếc tai đột ngột), cường trung (dương vật cương đau), hiếp thống khẩu khổ (đau mạn sườn, miệng đắng).',
          'Chữa Can kinh nhiệt thịnh, nhiệt cực sinh phong dẫn đến sốt cao kinh phong co giật.',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-28.png',
    examTip:
      'Long đởm (đắng như mật rồng!) quy kinh CAN, ĐỞM → đứng SỐ 1 trong biểu đồ Thanh Can hỏa (trị mắt đỏ, ù tai điếc tai, đau mạn sườn miệng đắng, sốt cao co giật và viêm ngứa âm hộ/bìu do thấp nhiệt kinh Can).',
  },
  {
    id: 'tn-10-kho-sam',
    order: 10,
    slideNumber: 'Slides 30 – 31',
    group: 'tao-thap',
    groupLabel: '2. Thuốc thanh nhiệt táo thấp',
    name: 'Khổ sâm',
    hanzi: '苦参',
    aliases: 'Khổ sâm Bắc, Khổ cốt, Dã hòe',
    scientificName: 'Radix Sophorae',
    partUsed: 'Rễ khô.',
    nature: 'Hàn',
    taste: 'Khổ',
    meridians: 'Tâm, Can, Vị, Đại trường, Bàng quang',
    dosage: '4.5 – 9g • Dùng ngoài vừa đủ',
    contraindications: 'Tỳ Vị hư hàn, âm hư tân thương • LÊ LÔ PHẢN KHỔ SÂM (Thập bát phản!)',
    specialNote: 'Chú ý trên Slide 30: Phân biệt Khổ sâm Bắc (Radix Sophorae) với Cây khổ sâm cho lá ở VN (Folium et Ramulus Crotonis tonkinensis)!',
    keyBadge: '★ Thanh nhiệt táo thấp, Sát trùng chỉ ngứa (trùng roi, ghẻ lở) & Lợi niệu',
    actions: [
      {
        effect: '1. Thanh nhiệt táo thấp',
        clinicalApplications: [
          'Chữa thấp nhiệt uẩn kết vị trường, đau bụng tiêu chảy hoặc đi ngoài ra mủ máu (lỵ), trĩ rò xuất huyết.',
          'Chữa thấp nhiệt hoàng đản, thấp nhiệt đới hạ, âm hộ sưng ngứa.',
        ],
      },
      {
        effect: '2. Sát trùng chỉ ngứa (Đặc trưng nhất!)',
        clinicalApplications: [
          'Chữa thấp chẩn, thấp sang, phong chẩn ngứa ngáy, ghẻ lở.',
          'Chữa viêm âm đạo do trùng roi (Trichomonas).',
        ],
      },
      {
        effect: '3. Lợi niệu',
        clinicalApplications: [
          'Chữa thấp nhiệt uẩn kết dẫn đến tiểu tiện bế tắc không thông lợi, nóng rát sáp thống.',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-30.png',
    examTip:
      '3 điểm phải nhớ về Khổ sâm: (1) SÁT TRÙNG CHỈ NGỨA + LỢI NIỆU (trị ghẻ lở, viêm âm đạo do trùng roi); (2) Nằm trong bài ca Thập bát phản: LÊ LÔ PHẢN KHỔ SÂM; (3) Phân biệt Radix Sophorae với Khổ sâm cho lá (Croton tonkinensis).',
  },

  // ==================== NHÓM 3: THANH NHIỆT GIẢI ĐỘC (6 VỊ) ====================
  {
    id: 'tn-11-kim-ngan-hoa',
    order: 11,
    slideNumber: 'Slides 33 – 35',
    group: 'giai-doc',
    groupLabel: '3. Thuốc thanh nhiệt giải độc',
    name: 'Kim ngân hoa',
    hanzi: '金银花',
    aliases: 'Nhẫn đông hoa',
    scientificName: 'Flos Lonicerae',
    partUsed: 'Nụ hoa lẫn hoa.',
    nature: 'Hàn',
    taste: 'Cam, khổ',
    meridians: 'Phế, Tâm, Vị',
    dosage: '12 – 16g',
    contraindications: 'Tỳ Vị hư hàn tiêu chảy; Vết thương, mụn nhọt có mủ loãng do khí hư; Mụn nhọt đã có mủ, vỡ loét.',
    keyBadge: '★ Yếu dược trị nhiệt độc sang ung (mụn nhọt) & Sơ tán phong nhiệt',
    actions: [
      {
        effect: '1. Thanh nhiệt giải độc',
        clinicalApplications: [
          'Yếu dược trị nhiệt độc sang ung: trị sang ung mới phát đỏ sưng nóng đau, đinh độc.',
          'Trị trường ung phúc thống (viêm ruột thừa), Phế ung ho khạc ra mủ máu (áp xe phổi), yết hầu sưng đau, đan độc đỏ sưng.',
        ],
      },
      {
        effect: '2. Sơ tán phong nhiệt (Phương hương sơ phong)',
        clinicalApplications: [
          'Trị ôn bệnh sơ khởi, thân nhiệt đầu thống, yết hầu thống khát.',
          'Dùng xuyên suốt 4 giai đoạn Vệ – Khí – Dinh – Huyết của ôn bệnh (thấu dinh điều khí) và ngoại cảm thử nhiệt.',
        ],
      },
      {
        effect: '3. Lương huyết chỉ huyết (Sao cháy / thán)',
        clinicalApplications: ['Trị nhiệt độc lỵ tật, đi lỵ ra mủ máu.'],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-33.png',
    examTip:
      'Kim ngân hoa (Nhẫn đông hoa) vị CAM KHỔ tính hàn, quy kinh Phế, Tâm, Vị → là "YẾU DƯỢC TRỊ NHIỆT ĐỘC SANG UNG" (nhọt độc mọi giai đoạn đầu) kiêm phương hương sơ tán phong nhiệt và trị nhiệt độc huyết lỵ!',
  },
  {
    id: 'tn-12-lien-kieu',
    order: 12,
    slideNumber: 'Slides 36 – 37',
    group: 'giai-doc',
    groupLabel: '3. Thuốc thanh nhiệt giải độc',
    name: 'Liên kiều',
    hanzi: '连翘',
    scientificName: 'Fructus Forsythiae suspensae',
    partUsed: 'Quả chín khô.',
    nature: 'Vi hàn',
    taste: 'Khổ',
    meridians: 'Tâm, Phế, Tiểu trường',
    dosage: '6 – 15g',
    contraindications: 'Người Tỳ Vị hư hàn, khí hư mủ trong',
    keyBadge: '★ "Thánh dược trị sang ung" (tiêu thũng tán kết) & Thanh Tâm lợi niệu',
    actions: [
      {
        effect: '1. Thanh nhiệt giải độc, tiêu thũng tán kết (★ Ngôi sao trên Slide 37)',
        clinicalApplications: [
          'Được mệnh danh là "THÁNH DƯỢC TRỊ SANG UNG" (Sàng gia chi thánh dược): Trị sang ung đỏ sưng chưa vỡ hoặc mưng mủ vỡ loét.',
          'Trị đàm hỏa uẩn kết gây tràng nhạc đàm hạt (hạch cổ), nhũ ung sưng đau, đan độc đỏ sưng.',
        ],
      },
      {
        effect: '2. Sơ tán phong nhiệt & Thanh Tâm hỏa',
        clinicalApplications: [
          'Trị ngoại cảm phong nhiệt hoặc ôn bệnh sơ khởi (cặp đôi tương tu với Kim ngân hoa trong Ngân kiều tán).',
          'Thanh tả Tâm hỏa, trị nhiệt tà hãm sâu Tâm bào gây sốt cao, phiền táo, thần hôn.',
        ],
      },
      {
        effect: '3. Thanh nhiệt lợi niệu',
        clinicalApplications: [
          'Quy kinh Tiểu trường → Trị thấp nhiệt uẩn trệ gây tiểu tiện không lợi hoặc tiểu rắt đau buốt.',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-36.png',
    examTip:
      'Phân biệt danh hiệu trên slide: Kim ngân hoa là "Yếu dược trị nhiệt độc sang ung", còn LIÊN KIỀU là "THÁNH DƯỢC TRỊ SANG UNG" vì mạnh hơn về TIÊU THŨNG TÁN KẾT (tràng nhạc, hạch cổ) và quy kinh Tâm, Phế, TIỂU TRƯỜNG nên có thêm tác dụng THANH TÂM & LỢI NIỆU!',
  },
  {
    id: 'tn-13-xuyen-tam-lien',
    order: 13,
    slideNumber: 'Slides 38 – 39',
    group: 'giai-doc',
    groupLabel: '3. Thuốc thanh nhiệt giải độc',
    name: 'Xuyên tâm liên',
    hanzi: '穿心莲',
    scientificName: 'Herba Andrographii',
    partUsed: 'Bộ phận trên mặt đất.',
    nature: 'Hàn',
    taste: 'Khổ',
    meridians: 'Tâm, Phế, Đại trường, Bàng quang',
    dosage: 'Khô: 4 – 16g • Tươi: 20 – 40g',
    contraindications: 'Tỳ Vị hư hàn; bất quá phục (không dùng quá lâu vì rất đắng lạnh làm tổn thương vị khí)',
    keyBadge: '★ Vừa Thanh nhiệt giải độc (hô hấp, rắn cắn) vừa Thanh nhiệt táo thấp (lỵ, lâm)',
    actions: [
      {
        effect: '1. Thanh nhiệt giải độc, lương huyết tiêu thũng',
        clinicalApplications: [
          'Trị phong nhiệt cảm mạo hoặc ôn bệnh sơ khởi, phát nhiệt đầu thống.',
          'Trị nhiệt độc thượng công gây yết hầu thũng thống, miệng lưỡi lở loét.',
          'Trị đàm nhiệt uẩn Phế, thở gấp bồn chồn, đốn khái (ho gà), lao khái, Phế ung ho khạc mủ máu.',
          'Trị nhiệt độc uẩn tụ, ung sưng sang độc, rắn và côn trùng cắn.',
        ],
      },
      {
        effect: '2. Thanh nhiệt táo thấp',
        clinicalApplications: [
          'Trị Vị trường thấp nhiệt: đau bụng tiêu chảy, đi lỵ ra mủ máu.',
          'Trị Bàng quang thấp nhiệt: tiểu tiện rắt đau buốt.',
          'Trị thấp chẩn tấy ngứa, thấp nhiệt hoàng đản, thấp nhiệt đới hạ.',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-38.png',
    examTip:
      'Xuyên tâm liên vị rất ĐẮNG (Khổ), tính Hàn, quy kinh Tâm, Phế, Đại trường, Bàng quang → là vị thuốc trong nhóm Giải độc nhưng có luôn công năng THANH NHIỆT TÁO THẤP (trị cả viêm họng/ho đàm nhiệt lẫn kiết lỵ/tiểu buốt!). Lưu ý: "Bất quá phục" (không uống dài ngày).',
  },
  {
    id: 'tn-14-bo-cong-anh',
    order: 14,
    slideNumber: 'Slides 40 – 41',
    group: 'giai-doc',
    groupLabel: '3. Thuốc thanh nhiệt giải độc',
    name: 'Bồ công anh',
    hanzi: '蒲公英',
    scientificName: 'Herba Lactucae indicae',
    partUsed: 'Toàn thân mang lá khô.',
    nature: 'Hàn',
    taste: 'Cam, khổ',
    meridians: 'Can, Vị',
    dosage: '8 – 30g • Dùng ngoài vừa đủ',
    contraindications: 'Dùng liều quá lớn có thể gây tiêu chảy nhẹ',
    keyBadge: '★ Yếu dược trị Nhũ ung thũng thống (viêm tuyến vú, tắc tia sữa)',
    actions: [
      {
        effect: '1. Thanh nhiệt giải độc, tiêu thũng tán kết',
        clinicalApplications: [
          'Chủ quy kinh Can, Vị, kiêm năng thông sữa ⇒ là YẾU DƯỢC TRỊ NHŨ UNG THŨNG THỐNG (viêm sưng tuyến vú, áp xe vú).',
          'Trị ung sưng nhọt độc, trường ung phúc thống, Phế ung thổ nùng, tràng nhạc, yết hầu sưng đau.',
          'Giã tươi đắp trị rắn độc cắn.',
        ],
      },
      {
        effect: '2. Lợi thấp thông lâm',
        clinicalApplications: ['Trị thấp nhiệt hoàng đản, nhiệt lâm sáp thống.'],
      },
      {
        effect: '3. Thanh Can minh mục',
        clinicalApplications: ['Trị mắt đỏ sưng đau do Can hỏa thượng viêm.'],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-40.png',
    examTip:
      'Câu hỏi kinh điển: Vị thuốc nào chủ quy kinh CAN, VỊ, kiêm thông sữa, là YẾU DƯỢC TRỊ NHŨ UNG THŨNG THỐNG? → Đáp án chắc chắn là BỒ CÔNG ANH (Herba Lactucae indicae)! Dùng liều quá lớn có thể gây tiêu chảy nhẹ.',
  },
  {
    id: 'tn-15-ngu-tinh-thao',
    order: 15,
    slideNumber: 'Slides 42 – 43',
    group: 'giai-doc',
    groupLabel: '3. Thuốc thanh nhiệt giải độc',
    name: 'Ngư tinh thảo',
    hanzi: '鱼腥草',
    aliases: 'Diếp cá',
    scientificName: 'Herba Houttuyniae cordatae',
    partUsed: 'Bộ phận trên mặt đất.',
    nature: 'Lương (Mát)',
    taste: 'Tân, toan (Cay, chua)',
    meridians: 'Phế (duy nhất 1 kinh!)',
    dosage: 'Khô: 15 – 25g • Tươi: 30 – 50g',
    contraindications: 'Chứng hư hàn và sang dưỡng thuộc âm không dùng',
    keyBadge: '★ Yếu dược trị Phế ung (áp xe phổi ho khạc mủ máu mùi tanh hôi)',
    actions: [
      {
        effect: '1. Thanh nhiệt giải độc, tiêu ung bài nùng',
        clinicalApplications: [
          'Thanh Phế nhiệt, tiêu ung bài nùng ⇒ là YẾU DƯỢC TRỊ PHẾ UNG (áp xe phổi): trị ho ra mủ máu mùi hôi, ho đàm vàng thở gấp.',
          'Trị sang ung sưng độc.',
        ],
      },
      {
        effect: '2. Lợi niệu thông lâm, chỉ lỵ',
        clinicalApplications: ['Trị nhiệt lâm (tiểu buốt rắt), thấp nhiệt lỵ.'],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-42.png',
    examTip:
      'Ngư tinh thảo (cây Diếp cá – mùi tanh cá) có tính LƯƠNG, vị TÂN TOAN (cay, chua), chỉ quy duy nhất vào kinh PHẾ → là YẾU DƯỢC TRỊ PHẾ UNG (ho ra mủ máu mùi hôi)!',
  },
  {
    id: 'tn-16-xa-can',
    order: 16,
    slideNumber: 'Slides 44 – 45',
    group: 'giai-doc',
    groupLabel: '3. Thuốc thanh nhiệt giải độc',
    name: 'Xạ can',
    hanzi: '射干',
    aliases: 'Cây Rẻ quạt',
    scientificName: 'Rhizoma Belamcandae chinensis',
    partUsed: 'Thân rễ khô.',
    nature: 'Hàn',
    taste: 'Khổ',
    meridians: 'Phế',
    dosage: '3 – 6g',
    contraindications: 'Tỳ hư đi ngoài phân lỏng; Phụ nữ có thai thận trọng',
    keyBadge: '★ Yếu dược trị yết họng sưng đau do đàm hỏa uẩn kết & Tiêu đàm bình suyễn',
    actions: [
      {
        effect: '1. Thanh nhiệt giải độc, tiêu đàm, lợi yết',
        clinicalApplications: [
          'Thanh tả Phế hỏa ⇒ là YẾU DƯỢC TRỊ YẾT HỌNG SƯNG ĐAU DO ĐÀM HỎA UẨN KẾT.',
          'Ngoại cảm phong nhiệt gây viêm họng, sưng amidan.',
          'Giáng khí trừ đàm chỉ ho bình suyễn: trị Phế nhiệt ho đàm vàng đặc, hoặc hàn đàm khái suyễn đàm nhiều trong loãng (phối Ma hoàng, Tế tân).',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-44.png',
    examTip:
      'Bộ 3 "Yếu dược" trong nhóm Giải độc cực dễ phân biệt: (1) Bồ công anh = Yếu dược trị NHŨ UNG; (2) Ngư tinh thảo = Yếu dược trị PHẾ UNG; (3) XẠ CAN (Rẻ quạt, liều nhỏ 3–6g) = Yếu dược trị YẾT HỌNG SƯNG ĐAU do đàm hỏa uẩn kết!',
  },

  // ==================== NHÓM 4: THANH NHIỆT LƯƠNG HUYẾT (4 VỊ) ====================
  {
    id: 'tn-17-sinh-dia-hoang',
    order: 17,
    slideNumber: 'Slides 47 – 48',
    group: 'luong-huyet',
    groupLabel: '4. Thuốc thanh nhiệt lương huyết',
    name: 'Sinh địa hoàng',
    hanzi: '生地黄',
    scientificName: 'Radix Rehmanniae glutinosae',
    partUsed: 'Rễ củ khô.',
    nature: 'Hàn',
    taste: 'Cam (và khổ)',
    meridians: 'Tâm, Can, Thận',
    dosage: '12 – 24g',
    contraindications: 'Tỳ hư thấp trệ, bụng đầy, đại tiện lỏng',
    keyBadge: '★ Thanh nhiệt lương huyết (dinh huyết phận) & Dưỡng âm sinh tân',
    actions: [
      {
        effect: '1. Thanh nhiệt lương huyết',
        clinicalApplications: [
          'Trị ôn bệnh nhiệt nhập dinh phận (sốt cao phiền khát, thần hôn, chất lưỡi đỏ thẫm/giáng) và nhiệt nhập huyết phận (phát ban chẩn sắc tía tối, thần hôn chiêm ngữ).',
          'Trị các chứng xuất huyết do huyết nhiệt vọng hành: thổ huyết, nục huyết, tiện huyết, niệu huyết, băng lậu hoặc xuất huyết sau sinh.',
        ],
      },
      {
        effect: '2. Dưỡng âm sinh tân',
        clinicalApplications: [
          'Trị nhiệt bệnh thương âm, phiền khát đa ẩm, thiệt giáng (lưỡi đỏ thẫm khô).',
          'Trị âm hư nội nhiệt gây tiêu khát, cốt chưng triều nhiệt.',
          'Trị giai đoạn sau của bệnh ôn nhiệt, dư nhiệt chưa hết, tà phục ở âm phận (đêm sốt sáng nguội, lưỡi đỏ mạch sác).',
          'Trị âm hư tân thương gây trường táo tiện bí (táo bón do thiếu tân dịch).',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-47.png',
    examTip:
      'Sinh địa hoàng quy kinh Tâm, Can, Thận, đứng SỐ 1 cả về LƯƠNG HUYẾT lẫn THANH NHIỆT SINH TÂN (trên biểu đồ Slide 63 & 64). Vì chất thuốc béo trơn nê trệ nên kiêng kỵ Tỳ hư thấp trệ, bụng đầy tiêu chảy.',
  },
  {
    id: 'tn-18-huyen-sam',
    order: 18,
    slideNumber: 'Slides 49 – 51',
    group: 'luong-huyet',
    groupLabel: '4. Thuốc thanh nhiệt lương huyết',
    name: 'Huyền sâm',
    hanzi: '玄参',
    scientificName: 'Radix Scrophulariae',
    partUsed: 'Rễ khô.',
    nature: 'Vi hàn',
    taste: 'Cam, khổ, HÀM (Mặn)',
    meridians: 'Phế, Vị, Thận',
    dosage: '8 – 15g',
    contraindications: 'Tỳ Vị hư hàn, thực thiểu tiện đường • KHÔNG DÙNG CÙNG LÊ LÔ (Thập bát phản!)',
    keyBadge: '★ Lương huyết tư âm giáng hỏa & Giải độc tán kết (hầu họng, loa lịch, thoát thư)',
    actions: [
      {
        effect: '1. Thanh nhiệt lương huyết',
        clinicalApplications: [
          'Trị ôn bệnh nhiệt nhập dinh phận (thân nhiệt dạ thậm, tâm phiền khẩu khát, lưỡi giáng), nhiệt hãm Tâm bào (thần hôn chiêm ngữ), khí huyết lưỡng phần phát ban chẩn.',
        ],
      },
      {
        effect: '2. Tư âm giáng hỏa',
        clinicalApplications: [
          'Trị nhiệt bệnh thương âm, âm hư tân thương gây trường táo tiện bí.',
          'Trị âm hư hỏa vượng gây hầu họng đau đớn, Phế Thận âm khuy gây cốt chưng lao khái.',
        ],
      },
      {
        effect: '3. Giải độc tán kết (Nhờ vị HÀM tính hàn nhuyễn kiên tán kết)',
        clinicalApplications: [
          'Trị nhiệt độc nội thịnh gây hầu họng sưng đau, bạch hầu.',
          'Trị loa lịch (tràng nhạc / hạch cổ) do đàm hỏa uất kết.',
          'Trị thoát thư (viêm tắc động mạch hoại tử đầu chi) do nhiệt độc thịnh, ung thũng sang độc, mắt đỏ sưng đau.',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-49.png',
    examTip:
      'Huyền sâm khác Sinh địa ở 3 điểm: (1) Quy kinh PHẾ, VỊ, THẬN; (2) Có vị HÀM (mặn) nên mạnh về GIẢI ĐỘC TÁN KẾT (trị sưng đau hầu họng/bạch hầu, loa lịch tràng nhạc, thoát thư); (3) Phản LÊ LÔ trong Thập bát phản!',
  },
  {
    id: 'tn-19-mau-don-bi',
    order: 19,
    slideNumber: 'Slides 52 – 53',
    group: 'luong-huyet',
    groupLabel: '4. Thuốc thanh nhiệt lương huyết',
    name: 'Mẫu đơn bì',
    hanzi: '牡丹皮',
    scientificName: 'Cortex Radicis Paeoniae suffruticosae',
    partUsed: 'Vỏ rễ khô.',
    nature: 'Vi hàn',
    taste: 'Khổ, tân (Đắng, cay)',
    meridians: 'Tâm, Can, Thận',
    dosage: '6 – 12g',
    contraindications: 'Huyết hư có hàn, kinh nguyệt ra quá nhiều; Phụ nữ có thai thận trọng',
    keyBadge: '★ Yếu dược trị chứng VÔ HÃN CỐT CHƯNG & Lương huyết hoạt huyết hóa ứ',
    actions: [
      {
        effect: '1. Thanh nhiệt lương huyết (Thoái hư nhiệt)',
        clinicalApplications: [
          'Trị ôn bệnh nhiệt nhập dinh huyết gây phát ban, thổ huyết, nục huyết.',
          'YẾU DƯỢC TRỊ CHỨNG VÔ HÃN CỐT CHƯNG (cốt chưng triều nhiệt KHÔNG có mồ hôi; hoặc giai đoạn sau ôn bệnh tà phục âm phận đêm sốt sáng nguội, sốt lui không ra mồ hôi).',
        ],
      },
      {
        effect: '2. Hoạt huyết hóa ứ',
        clinicalApplications: [
          'Trị huyết trệ kinh bế, thống kinh, trật đả chấn thương sưng đau.',
          'Trị nhiệt độc ung thũng sang độc, đặc biệt là ứ nhiệt hỗ kết gây TRƯỜNG UNG mới phát (viêm ruột thừa cấp – Đại hoàng mẫu đơn thang).',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-52.png',
    examTip:
      'Câu khẩu quyết vàng: "Mẫu đơn bì trị VÔ HÃN CỐT CHƯNG (cốt chưng không mồ hôi), Địa cốt bì trị HỮU HÃN CỐT CHƯNG (cốt chưng có mồ hôi)". Mẫu đơn bì vừa lương huyết vừa HOẠT HUYẾT HÓA Ứ nên lương huyết mà không lưu ứ!',
  },
  {
    id: 'tn-20-xich-thuoc',
    order: 20,
    slideNumber: 'Slides 54 – 55',
    group: 'luong-huyet',
    groupLabel: '4. Thuốc thanh nhiệt lương huyết',
    name: 'Xích thược',
    hanzi: '赤芍',
    scientificName: 'Radix Paeoniae',
    partUsed: 'Rễ khô.',
    nature: 'Vi hàn',
    taste: 'Khổ',
    meridians: 'Can (duy nhất 1 kinh!)',
    dosage: '6 – 12g',
    contraindications: 'Huyết hàn kinh bế; Phụ nữ có thai thận trọng • KHÔNG ĐƯỢC DÙNG CHUNG VỚI LÊ LÔ (Thập bát phản!)',
    keyBadge: '★ Thanh nhiệt lương huyết, Tán ứ chỉ thống & Thanh Can hỏa',
    actions: [
      {
        effect: '1. Thanh nhiệt lương huyết, tán ứ chỉ thống',
        clinicalApplications: [
          'Trị ôn bệnh nhiệt nhập dinh huyết gây thổ huyết, nục huyết, ban chẩn sắc tía tối / tía đen.',
          'Trị Can kinh phong nhiệt làm mắt đỏ sưng đau, sợ ánh sáng, nhiều gỉ mắt.',
          'Trị nhiệt độc ủng thịnh gây ung thũng sang dưỡng.',
          'Trị Can uất huyết trệ gây đau mạn sườn; huyết trệ kinh bế, thống kinh, trưng hà phúc thống (khối u bụng), trật đả chấn thương ứ thũng.',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-54.png',
    examTip:
      'So sánh Mẫu đơn bì & Xích thược: Cả hai đều Thanh nhiệt lương huyết + Hoạt huyết tán ứ; nhưng MẪU ĐƠN BÌ thanh thoái hư nhiệt (trị vô hãn cốt chưng), còn XÍCH THƯỢC chỉ quy kinh CAN, chuyên thanh thực nhiệt, giảm đau (tán ứ chỉ thống) mạnh hơn và PHẢN LÊ LÔ!',
  },

  // ==================== NHÓM 5: THANH NHIỆT GIẢI THỬ (2 VỊ) ====================
  {
    id: 'tn-21-ha-diep',
    order: 21,
    slideNumber: 'Slides 57 – 58',
    group: 'giai-thu',
    groupLabel: '5. Thuốc thanh nhiệt giải thử (trừ thử)',
    name: 'Hà diệp',
    hanzi: '荷叶',
    aliases: 'Liên diệp, Lá sen',
    scientificName: 'Folium Nelumbinis nuciferae',
    partUsed: 'Lá bánh tẻ bỏ cuống khô.',
    nature: 'Lương (Mát)',
    taste: 'Khổ',
    meridians: 'Can, Tỳ, Vị',
    dosage: 'Khô: 3 – 9g • Tươi: 15 – 30g • Thán sao (sao cháy): 3 – 6g',
    keyBadge: '★ Thanh thử hóa thấp, Thăng phát thanh dương & Lương huyết chỉ huyết',
    actions: [
      {
        effect: '1. Thanh thử hóa thấp',
        clinicalApplications: [
          'Trị thử nhiệt phiền khát (say nắng nóng): phát nhiệt, phiền khát, ra mồ hôi nhiều, tiểu vàng ít, đầu thống, tức ngực.',
          'Trị thử thấp tiết tả (tiêu chảy mùa hè do nắng thấp).',
        ],
      },
      {
        effect: '2. Thăng phát thanh dương',
        clinicalApplications: ['Trị Tỳ hư tiết tả (tiêu chảy do thanh dương của Tỳ không thăng lên được).'],
      },
      {
        effect: '3. Lương huyết chỉ huyết (Hà diệp thán)',
        clinicalApplications: [
          'Trị huyết nhiệt thổ nục, tiện huyết, băng lậu.',
          'Hà diệp thán (sao cháy): thu sáp hóa ứ chỉ huyết, trị các chứng xuất huyết và sản hậu huyết vận (choáng váng sau sinh do mất máu).',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-57.png',
    examTip:
      'Hà diệp (Lá sen) có 3 công năng rất đặc trưng: (1) Thanh thử hóa thấp; (2) THĂNG PHÁT THANH DƯƠNG trị Tỳ hư tiết tả; (3) HÀ DIỆP THÁN (3–6g) thu sáp hóa ứ chỉ huyết, trị xuất huyết & sản hậu huyết vận!',
  },
  {
    id: 'tn-22-bach-bien-dau',
    order: 22,
    slideNumber: 'Slides 59 – 60',
    group: 'giai-thu',
    groupLabel: '5. Thuốc thanh nhiệt giải thử (trừ thử)',
    name: 'Bạch biển đậu',
    hanzi: '白扁豆',
    aliases: 'Đậu ván trắng',
    scientificName: 'Semen Lablab',
    partUsed: 'Hạt già khô.',
    nature: 'Vi ôn (Hơi ấm – Ngoại lệ đặc biệt trong bài Thuốc thanh nhiệt!)',
    taste: 'Cam',
    meridians: 'Tỳ, Vị',
    dosage: '9 – 15g',
    keyBadge: '★ Tính VI ÔN duy nhất trong bài: Kiện Tỳ hóa thấp & Hòa trung tiêu thử',
    actions: [
      {
        effect: '1. Kiện Tỳ hóa thấp',
        clinicalApplications: [
          'Trị Tỳ hư thấp trệ: ăn ít, đại tiện lỏng nát hoặc tiêu chảy.',
          'Trị Tỳ hư thấp trọc hạ trú dẫn đến bạch đới quá nhiều (khí hư huyết trắng ở phụ nữ).',
          'Lưu ý kinh điển trên Slide 60: “Vị nhẹ khí mỏng, dùng đơn độc không sinh công hiệu, bắt buộc phải dùng chung với các thuốc bổ khí mới tốt”.',
        ],
      },
      {
        effect: '2. Hòa trung tiêu thử',
        clinicalApplications: [
          'Trị thử thấp mùa hè gây nôn mửa, tiêu chảy (thường phối Hương nhu, Hậu phác trong Hương nhu ẩm).',
        ],
      },
    ],
    imageSrc: '/assets/lectures/thuoc-yhct/bai-3/page-59.png',
    examTip:
      'Bẫy trắc nghiệm số 1 của bài Thuốc thanh nhiệt: BẠCH BIỂN ĐẬU (Đậu ván trắng) xếp trong nhóm Thanh nhiệt giải thử nhưng có tính VI ÔN (hơi ấm), vị Cam, quy kinh Tỳ Vị → chuyên KIỆN TỲ HÓA THẤP & HÒA TRUNG TIÊU THỬ (trị nôn mửa tiêu chảy mùa hè và bạch đới do Tỳ hư)!',
  },
];

export const BAI3_CHARTS: ThanhNhietChartItem[] = [
  {
    id: 'chart-62-thanh-nhiet',
    slideNumber: 'Slide 62',
    title: 'Biểu đồ 1: So sánh cường độ Thanh nhiệt chung (Thạch cao đứng đầu 100 điểm)',
    src: '/assets/lectures/thuoc-yhct/bai-3/page-62.png',
    rankingSummary:
      'Thạch cao (100) > Kim ngân hoa, Liên kiều (80) > Mẫu đơn bì, Hạ khô thảo, Xạ can (60) > Mã勃 (Mã bộ), Thanh hao, Ngân sài hồ, Bạc hà (40) > Tang diệp, Thăng ma (20).',
    notes: [
      'Thạch cao (Shi Gao) có lực thanh nhiệt tả hỏa ở khí phận mạnh nhất (100/100).',
      'Kim ngân hoa và Liên kiều đạt 80/100, vừa thanh nhiệt giải độc mạnh vừa sơ tán phong nhiệt.',
      'Các vị thuốc giải biểu phong nhiệt như Bạc hà (40), Tang diệp (20), Thăng ma (20) có lực thanh lý nhiệt yếu hơn hẳn thuốc thanh nhiệt chính danh.',
    ],
    examTip: 'Nhớ vị trí số 1 về cường độ Thanh nhiệt chung trên biểu đồ Yang Yifan (Slide 62): THẠCH CAO (100 điểm).',
  },
  {
    id: 'chart-63-luong-huyet',
    slideNumber: 'Slide 63',
    title: 'Biểu đồ 2: So sánh cường độ Lương huyết (Đại thanh diệp, Sinh địa, Tử thảo, Thanh đại đạt 100)',
    src: '/assets/lectures/thuoc-yhct/bai-3/page-63.png',
    rankingSummary:
      'Đại thanh diệp, Sinh địa hoàng, Tử thảo, Thanh đại (100) > Xích thược, Đan sâm (80) > Mẫu đơn bì (60) > Bạch vy (40).',
    notes: [
      '4 vị đạt điểm tối đa 100 về Lương huyết (làm mát máu, trị phát ban xuất huyết): Đại thanh diệp, Sinh địa hoàng, Tử thảo, Thanh đại.',
      'Xích thược và Đan sâm đạt 80 điểm (lương huyết kiêm hoạt huyết tán ứ).',
      'Mẫu đơn bì đạt 60 điểm, thiên về thoái hư nhiệt (vô hãn cốt chưng) và hoạt huyết hóa ứ.',
    ],
    examTip: 'Trong các vị học chi tiết của bài, SINH ĐỊA HOÀNG đứng đầu về lực Lương huyết (100 điểm), tiếp theo là Xích thược (80) và Mẫu đơn bì (60).',
  },
  {
    id: 'chart-64-sinh-tan',
    slideNumber: 'Slide 64',
    title: 'Biểu đồ 3: So sánh cường độ Thanh nhiệt, Sinh tân (Sinh địa hoàng & Thạch cao đạt 100)',
    src: '/assets/lectures/thuoc-yhct/bai-3/page-64.png',
    rankingSummary:
      'Sinh địa hoàng, Thạch cao (100) > Thiên hoa phấn, Mạch môn đông, Bắc sa sâm (80) > Lô căn, Bạch mao căn (60).',
    notes: [
      'Sinh địa hoàng (dưỡng âm sinh tân ở dinh huyết) và Thạch cao (thanh nhiệt sinh tân chỉ khát ở khí phận Phế Vị) cùng đạt 100/100.',
      'Thiên hoa phấn, Mạch môn đông, Bắc sa sâm đạt 80/100.',
    ],
    examTip: 'Hai vị thuốc đạt đỉnh 100 điểm về Thanh nhiệt sinh tân chỉ khát trên Slide 64 là SINH ĐỊA HOÀNG và THẠCH CAO.',
  },
  {
    id: 'chart-65-phe-nhiet',
    slideNumber: 'Slide 65',
    title: 'Biểu đồ 4: So sánh cường độ Thanh Phế nhiệt (Thạch cao 100 > Hoàng cầm 90)',
    src: '/assets/lectures/thuoc-yhct/bai-3/page-65.png',
    rankingSummary:
      'Thạch cao (100) > Hoàng cầm (90) > Tang bạch bì, Sơn đậu căn, Ngư tinh thảo (80) > Xạ can (60) > Tang diệp, Lô căn (40) > Bạc hà, Mã bộ (20).',
    notes: [
      'Thạch cao (100) và Hoàng cầm (90) là hai vị dẫn đầu về thanh tả Phế nhiệt (Phế nhiệt khái thấu, suyễn).',
      'Ngư tinh thảo (80) chuyên thanh Phế nhiệt tiêu ung bài nùng (Phế ung); Xạ can (60) chuyên thanh Phế lợi yết tiêu đàm.',
    ],
    examTip: 'Thanh Phế nhiệt mạnh nhất: THẠCH CAO (100), thứ hai là HOÀNG CẦM (90 – yếu dược trị Phế nhiệt khái thấu), thứ ba là Ngư tinh thảo (80 – yếu dược trị Phế ung).',
  },
  {
    id: 'chart-66-tam-hoa',
    slideNumber: 'Slide 66',
    title: 'Biểu đồ 5: So sánh cường độ Thanh Tâm hỏa (Hoàng liên & Đại thanh diệp đạt 100)',
    src: '/assets/lectures/thuoc-yhct/bai-3/page-66.png',
    rankingSummary:
      'Hoàng liên, Đại thanh diệp (100) > Chi tử, Kim ngân hoa, Liên kiều, Bản lam căn (80) > Khổ trúc diệp, Huyền sâm, Đan sâm, Liên tử tâm (60) > Lục đậu (20).',
    notes: [
      'Hoàng liên đạt 100/100 về lực Thanh Tâm hỏa (trị Tâm hỏa kháng thịnh, sốt cao mê sảng, mất ngủ).',
      'Chi tử (Yếu dược thanh Tâm trừ phiền), Kim ngân hoa, Liên kiều (thanh Tâm giải độc) cùng đạt 80/100.',
    ],
    examTip: 'Thanh Tâm hỏa mạnh nhất trên biểu đồ là HOÀNG LIÊN (100), kế đến là CHI TỬ, KIM NGÂN HOA, LIÊN KIỀU (80).',
  },
  {
    id: 'chart-67-can-hoa',
    slideNumber: 'Slide 67',
    title: 'Biểu đồ 6: So sánh cường độ Thanh Can hỏa (Long đởm thảo & Xuyên luyện tử đạt 100)',
    src: '/assets/lectures/thuoc-yhct/bai-3/page-67.png',
    rankingSummary:
      'Long đởm thảo, Xuyên luyện tử (100) > Thanh đại, Chi tử, Hoàng liên, Tử thảo (80) > Xích thược, Mẫu đơn bì, Bồ công anh, Hạ khô thảo (60) > Kim ngân hoa (40).',
    notes: [
      'Long đởm thảo đứng đầu (100/100) về tả thực hỏa ở kinh Can Đởm.',
      'Chi tử, Hoàng liên đạt 80/100; Xích thược, Mẫu đơn bì, Bồ công anh, Hạ khô thảo đạt 60/100.',
    ],
    examTip: 'Thanh Can Đởm thực hỏa mạnh nhất là LONG ĐỞM THẢO (100 điểm).',
  },
  {
    id: 'chart-68-than-hoa',
    slideNumber: 'Slide 68',
    title: 'Biểu đồ 7: So sánh cường độ Thanh Thận hỏa / Tướng hỏa (Hoàng bá & Tri mẫu đạt 100)',
    src: '/assets/lectures/thuoc-yhct/bai-3/page-68.png',
    rankingSummary:
      'Hoàng bá, Tri mẫu (100) > Sinh địa hoàng, Huyền sâm (80) > Địa cốt bì (70) > Mẫu đơn bì (60) > Ngân sài hồ, Khổ sâm (40).',
    notes: [
      'Cặp đôi tương tu Hoàng bá và Tri mẫu cùng đạt 100/100 về Thanh Thận hỏa (tả Tướng hỏa, tư âm thoái cốt chưng).',
      'Sinh địa hoàng và Huyền sâm đạt 80/100 (tư bổ Thận âm, giáng hư hỏa).',
    ],
    examTip: 'Nhắc tới Thanh Thận hỏa (Tả Tướng hỏa, trừ cốt chưng triều nhiệt) là nhớ ngay cặp đôi quán quân 100 điểm: HOÀNG BÁ + TRI MẪU!',
  },
  {
    id: 'chart-69-vi-nhiet',
    slideNumber: 'Slide 69',
    title: 'Biểu đồ 8: So sánh cường độ Thanh Vị nhiệt (Thạch cao, Hoàng liên, Đại thanh diệp đạt 100)',
    src: '/assets/lectures/thuoc-yhct/bai-3/page-69.png',
    rankingSummary:
      'Thạch cao, Hoàng liên, Đại thanh diệp (100) > Bồ công anh, Kim ngân hoa (80) > Thiên hoa phấn (60) > Lô căn (40) > Bạch vy, Hồ hoàng liên (20).',
    notes: [
      'Thạch cao (thanh Dương minh Vị nhiệt) và Hoàng liên (tả Vị hỏa trung tiêu, trị tiêu cốc thiện cơ, nôn mửa, đau răng) cùng đạt 100/100.',
      'Bồ công anh và Kim ngân hoa đạt 80/100.',
    ],
    examTip: 'Thanh Vị nhiệt mạnh nhất: THẠCH CAO và HOÀNG LIÊN (100 điểm), tiếp theo là Bồ công anh & Kim ngân hoa (80 điểm).',
  },
  {
    id: 'chart-70-thap-nhiet-ty',
    slideNumber: 'Slide 70',
    title: 'Biểu đồ 9: So sánh cường độ Thanh thấp nhiệt ở Tỳ (Hoàng liên đứng đầu 100 điểm)',
    src: '/assets/lectures/thuoc-yhct/bai-3/page-70.png',
    rankingSummary:
      'Hoàng liên (100) > Ý dĩ nhân, Khổ sâm, Bạch tiễn bì (60) > Hồ hoàng liên, Hà diệp, Lục đậu (40).',
    notes: [
      'Hoàng liên đạt 100/100, vượt trội hoàn toàn trong điều trị thấp nhiệt ở trung tiêu Tỳ Vị.',
      'Khổ sâm đạt 60/100, Hà diệp đạt 40/100.',
    ],
    examTip: 'Thanh thấp nhiệt ở Tỳ (trung tiêu) mạnh nhất tuyệt đối là HOÀNG LIÊN (100 điểm).',
  },
  {
    id: 'chart-71-thap-nhiet-dai-truong',
    slideNumber: 'Slide 71',
    title: 'Biểu đồ 10: So sánh cường độ Thanh thấp nhiệt Đại trường (Hoàng liên 100 > Hoàng cầm, Bạch đầu ông, Mã xỉ hiện 80)',
    src: '/assets/lectures/thuoc-yhct/bai-3/page-71.png',
    rankingSummary:
      'Hoàng liên (100) > Hoàng cầm, Bạch đầu ông, Mã xỉ hiện (80) > Tần bì (60) > Đông qua tử (40).',
    notes: [
      'Hoàng liên (100/100) là yếu dược chữa thấp nhiệt tả lỵ ở Đại trường.',
      'Hoàng cầm, Bạch đầu ông, Mã xỉ hiện đạt 80/100.',
    ],
    examTip: 'Thanh thấp nhiệt Đại trường (chữa tả lỵ) số 1 là HOÀNG LIÊN (100), kế đến là Hoàng cầm, Bạch đầu ông, Mã xỉ hiện (80).',
  },
  {
    id: 'chart-72-thap-nhiet-tieu-truong',
    slideNumber: 'Slide 72',
    title: 'Biểu đồ 11: So sánh cường độ Thanh thấp nhiệt Tiểu trường (Chi tử & Mộc thông đạt 100)',
    src: '/assets/lectures/thuoc-yhct/bai-3/page-72.png',
    rankingSummary:
      'Chi tử, Mộc thông (100) > Liên kiều (80) > Đạm trúc diệp, Bạch mao căn (60) > Tây qua thúy y, Lục đậu (40).',
    notes: [
      'Chi tử và Mộc thông đạt 100/100 trong dẫn Tâm hỏa / thấp nhiệt ở Tiểu trường xuống Bàng quang ra ngoài qua nước tiểu.',
      'Liên kiều (quy kinh Tâm, Phế, Tiểu trường) đạt 80/100 về thanh nhiệt lợi niệu ở Tiểu trường.',
    ],
    examTip: 'Thanh thấp nhiệt Tiểu trường mạnh nhất trong bài là CHI TỬ (100 điểm) và LIÊN KIỀU (80 điểm)!',
  },
];

export const BAI3_FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Đại cương Thuốc thanh nhiệt',
    question: 'Thuốc thanh nhiệt thuộc pháp nào trong Bát pháp? Khẩu quyết kinh điển, Tính vị, Xu hướng tác dụng và 5 tác dụng chung là gì?',
    answer:
      '• Thuộc pháp THANH trong Bát pháp (Hãn, Thổ, Hạ, Hòa, Ôn, Thanh, Tiêu, Bổ) → Thanh giải LÝ NHIỆT.\n• Kinh điển: "Nhiệt giả hàn chi", "Liệu nhiệt dĩ hàn dược".\n• Tính vị & Xu hướng: Tính Hàn – Lương; Vị Khổ – Cam; Xu hướng Trầm – Giáng.\n• 5 tác dụng chung: Hạ sốt, Giải độc, Dưỡng âm sinh tân, An thần, Lương huyết.',
  },
  {
    id: 2,
    category: '5 Phân nhóm Thuốc thanh nhiệt',
    question: 'Phân biệt Vị trí bệnh và Tính vị đặc trưng của 5 nhóm Thuốc thanh nhiệt (Slide 5)?',
    answer:
      '1. Thanh nhiệt tả hỏa: Hỏa/nhiệt tà ở Khí phận, kinh Dương minh (Khổ, cam, tân – Hàn/Đại hàn).\n2. Thanh nhiệt táo thấp: Thấp nhiệt ở Tỳ, Vị, Can, Đởm, Đại trường, Bàng quang (Khổ – Hàn).\n3. Thanh nhiệt giải độc: Nhiệt độc, Hỏa độc ở Toàn thân, Cơ phu (Khổ, cam – Hàn).\n4. Thanh nhiệt lương huyết: Nhiệt nhập Dinh – Huyết phận (Khổ, cam/hàm – Hàn).\n5. Thanh nhiệt giải thử: Nhiệt tà, Thử tà ở Lý phận (Cam, đạm – Hàn, lương, bình).',
  },
  {
    id: 3,
    category: 'Chú ý & Kiêng kỵ (Slides 7 – 8)',
    question: 'Nguyên tắc "Trúng bệnh tức chỉ, bất khả quá phục" là gì và những trường hợp nào KIÊNG KỴ dùng thuốc thanh nhiệt?',
    answer:
      '• "Trúng bệnh tức chỉ, bất khả quá phục": Thuốc tính hàn lương/khổ hàn dễ làm tổn thương dương khí Tỳ Vị và hóa táo thương âm → khi khỏi bệnh phải DỪNG NGAY, không được uống quá lâu.\n• Kiêng kỵ: (1) Không dùng quá sớm khi bệnh còn ở biểu (nếu có cả biểu và lý thì "biểu lý đồng trị"); (2) Thận trọng khi Tỳ Vị hư nhược, ăn ít phân lỏng (thực thiểu tiện đường); (3) Cấm dùng cho người mất máu sau sinh, xuất huyết do dương hư, âm thịnh cách dương, chân hàn giả nhiệt.',
  },
  {
    id: 4,
    category: 'Nhóm 1: Thạch cao vs Tri mẫu',
    question: 'So sánh điểm khác biệt cốt lõi giữa Thạch cao và Tri mẫu trong nhóm Thanh nhiệt tả hỏa?',
    answer:
      '• Thạch cao (CaSO4.2H2O, Đại hàn, Tân Cam, Phế/Vị, 10–36g): YẾU DƯỢC thanh tả khí phận thực nhiệt ở Phế Vị (sốt cao, khát nhiều, mồ hôi nhiều, mạch hồng đại), thanh Phế bình suyễn, thanh Vị chỉ khát. Đoạn thạch cao dùng ngoài thu thấp sinh cơ liễm sang.\n• Tri mẫu (Hàn, Khổ Cam, Phế/Vị/THẬN, 6–12g): Ngoài tả thực hỏa Phế Vị còn vào Thận để TƯ ÂM THOÁI CHƯNG (trị âm hư hỏa vượng, cốt chưng triều nhiệt, di tinh, đạo hãn) và nhuận táo thông tiện.',
  },
  {
    id: 5,
    category: 'Nhóm 1: Chi tử – Hạ khô thảo – Quyết minh tử',
    question: 'Phân biệt công năng mũi nhọn của Chi tử, Hạ khô thảo và Quyết minh tử?',
    answer:
      '• Chi tử (Quả Dành dành, Tâm/Phế/Tam tiêu): YẾU DƯỢC thanh Tâm hỏa trị Tâm phiền bứt rứt; thanh lợi thấp nhiệt Tam tiêu (hoàng đản, huyết lâm); lương huyết chỉ huyết; đắp ngoài tiêu thũng.\n• Hạ khô thảo (Cụm quả khô, Tân Khổ Hàn, Can/Đởm): Thanh Can hỏa trị MỤC CHÂU DẠ THỐNG (đau nhãn cầu về đêm) & Tán kết tiêu thũng trị BƯỚU CỔ (anh lựu), TRÀNG NHẠC (loa lịch), NHŨ UNG.\n• Quyết minh tử (Hạt muồng, Cam Khổ Hàm Vi hàn, Can/Đại trường): Thanh Can minh mục & NHUẬN TRƯỜNG THÔNG TIỆN.',
  },
  {
    id: 6,
    category: 'Nhóm 2: Bộ ba Hoàng cầm – Hoàng liên – Hoàng bá',
    question: 'So sánh vị trí tác dụng đặc hiệu ở Tam tiêu của bộ ba tương tu: Hoàng cầm – Hoàng liên – Hoàng bá (Slide 27)?',
    answer:
      '• Điểm chung: Đều vị Khổ tính Hàn, thanh nhiệt táo thấp, tả hỏa giải độc, tương tu với nhau.\n• Hoàng cầm (Thượng tiêu): Tả Phế hỏa → Yếu dược trị PHẾ NHIỆT KHÁI THẤU + Chỉ huyết + AN THAI (thai nhiệt).\n• Hoàng liên (Trung tiêu & Tâm): Tả Vị hỏa, Tâm hỏa → Yếu dược chữa TẢ LỴ (đau bụng mót rặn, đi ngoài mủ máu) + Tâm hỏa kháng thịnh, Vị nhiệt tiêu khát.\n• Hoàng bá (Hạ tiêu): Quy kinh Thận/Bàng quang → Trị THẤP NHIỆT HẠ TRÚ (đới hạ vàng hôi, tiểu buốt, sưng khớp gối/cước khí) + TẢ TƯỚNG HỎA TRỪ CỐT CHƯNG.',
  },
  {
    id: 7,
    category: 'Nhóm 2: Long đởm vs Khổ sâm',
    question: 'Điểm nhận diện đặc trưng của Long đởm và Khổ sâm trong nhóm Thanh nhiệt táo thấp là gì?',
    answer:
      '• Long đởm (Can, Đởm): Đứng số 1 về TẢ CAN ĐỞM THỰC HỎA (đau đầu, mắt đỏ, ù/điếc tai, đau mạn sườn miệng đắng, sốt cao kinh phong co giật) và thấp nhiệt hạ tiêu kinh Can (âm hộ sưng ngứa).\n• Khổ sâm (Radix Sophorae): Thanh nhiệt táo thấp + SÁT TRÙNG CHỈ NGỨA (ghẻ lở, thấp chẩn, viêm âm đạo do TRÙNG ROI) + LỢI NIỆU. Lưu ý: LÊ LÔ PHẢN KHỔ SÂM!',
  },
  {
    id: 8,
    category: 'Nhóm 3: Kim ngân hoa – Liên kiều – Xuyên tâm liên',
    question: 'Phân biệt danh hiệu và công năng của Kim ngân hoa, Liên kiều và Xuyên tâm liên?',
    answer:
      '• Kim ngân hoa (Flos Lonicerae, Cam Khổ Hàn, Phế/Tâm/Vị): "Yếu dược trị nhiệt độc sang ung", sơ tán phong nhiệt (dùng cả ở Vệ, Khí, Dinh, Huyết), sao thán trị nhiệt độc huyết lỵ.\n• Liên kiều (Fructus Forsythiae, Khổ Vi hàn, Tâm/Phế/Tiểu trường): "Thánh dược trị sang ung" (mạnh về tiêu thũng tán kết trị tràng nhạc, nhũ ung), thanh Tâm hỏa, lợi niệu.\n• Xuyên tâm liên (Khổ Hàn, Tâm/Phế/Đại trường/Bàng quang): Vừa Thanh nhiệt giải độc (viêm họng, ho đàm nhiệt, rắn cắn) vừa Thanh nhiệt táo thấp (lỵ, tiểu buốt). Không dùng quá lâu (bất quá phục).',
  },
  {
    id: 9,
    category: 'Nhóm 3: Bộ ba Yếu dược Bồ công anh – Ngư tinh thảo – Xạ can',
    question: 'Ghép cặp chính xác 3 "Yếu dược" của nhóm Thanh nhiệt giải độc: Bồ công anh, Ngư tinh thảo và Xạ can?',
    answer:
      '1. Bồ công anh (Can, Vị; Cam Khổ Hàn; 8–30g): Kiêm thông sữa → YẾU DƯỢC TRỊ NHŨ UNG THŨNG THỐNG (viêm tuyến vú).\n2. Ngư tinh thảo (Diếp cá; chỉ vào kinh Phế; Tân Toan Lương): Tiêu ung bài nùng → YẾU DƯỢC TRỊ PHẾ UNG (áp xe phổi ho ra mủ máu mùi hôi).\n3. Xạ can (Cây Rẻ quạt; chỉ vào kinh Phế; Khổ Hàn; 3–6g): Tiêu đàm lợi yết → YẾU DƯỢC TRỊ YẾT HỌNG SƯNG ĐAU DO ĐÀM HỎA UẨN KẾT.',
  },
  {
    id: 10,
    category: 'Nhóm 4: Sinh địa hoàng vs Huyền sâm',
    question: 'So sánh Sinh địa hoàng và Huyền sâm trong nhóm Thanh nhiệt lương huyết?',
    answer:
      '• Sinh địa hoàng (Cam Hàn; Tâm, Can, Thận; 12–24g): Đứng số 1 về Thanh nhiệt lương huyết (nhiệt nhập dinh huyết, xuất huyết) và Dưỡng âm sinh tân (tiêu khát, táo bón âm hư).\n• Huyền sâm (Cam Khổ HÀM Vi hàn; Phế, Vị, Thận; 8–15g): Lương huyết, Tư âm giáng hỏa và nhờ vị HÀM (mặn) nên mạnh về GIẢI ĐỘC TÁN KẾT (trị hầu họng sưng đau/bạch hầu, loa lịch tràng nhạc, thoát thư). Lưu ý: Không dùng cùng LÊ LÔ!',
  },
  {
    id: 11,
    category: 'Nhóm 4: Mẫu đơn bì vs Xích thược',
    question: 'Mẫu đơn bì và Xích thược đều "Lương huyết + Hoạt huyết tán ứ", vậy khác nhau ở điểm cốt tử nào?',
    answer:
      '• Mẫu đơn bì (Vỏ rễ; Khổ Tân Vi hàn; Tâm, Can, Thận): Vừa thanh thực nhiệt vừa thoái hư nhiệt → là YẾU DƯỢC TRỊ CHỨNG VÔ HÃN CỐT CHƯNG (sốt âm ỉ trong xương không ra mồ hôi) và trị trường ung mới phát.\n• Xích thược (Rễ; Khổ Vi hàn; chỉ vào kinh CAN): Thiên về thanh thực nhiệt ở huyết phận, TÁN Ứ CHỈ THỐNG mạnh hơn (đau mạn sườn, thống kinh, chấn thương, mắt đỏ) và KHÔNG DÙNG CHUNG VỚI LÊ LÔ!',
  },
  {
    id: 12,
    category: 'Nhóm 5: Hà diệp vs Bạch biển đậu',
    question: 'Phân biệt công năng và tính vị đặc biệt của Hà diệp (Lá sen) và Bạch biển đậu (Đậu ván trắng)?',
    answer:
      '• Hà diệp (Lá sen; Khổ Lương; Can, Tỳ, Vị): Thanh thử hóa thấp, THĂNG PHÁT THANH DƯƠNG (trị Tỳ hư tiết tả), Lương huyết chỉ huyết (Hà diệp thán trị xuất huyết & sản hậu huyết vận).\n• Bạch biển đậu (Hạt đậu ván trắng; Cam VI ÔN; Tỳ, Vị): Vị thuốc duy nhất trong bài có tính VI ÔN! Công năng: Kiện Tỳ hóa thấp (trị Tỳ hư tiêu chảy, bạch đới) & Hòa trung tiêu thử (nôn mửa tiêu chảy mùa hè). Vị nhẹ khí mỏng nên phải phối thuốc bổ khí!',
  },
];
