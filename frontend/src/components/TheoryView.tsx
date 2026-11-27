import React, { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  Sparkles,
  Search,
  ZoomIn,
  X,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Play,
  Compass,
  Award,
  Flame,
  ShieldAlert,
  Scale,
  History,
  FileText,
  Image as ImageIcon,
  RotateCw,
  ChevronRight,
} from 'lucide-react';
import { Chapter, Subject } from '../types/quiz';
import { fetchChapters } from '../services/api';
import { HappyAvatarImg, HappyBadgeIcon } from './KittyDecorations';
import { happySound } from '../utils/happySound';
import {
  BAI2_PHONG_HAN_HERBS,
  BAI2_PHONG_NHIET_HERBS,
  BAI2_FLASHCARDS,
  HerbLectureItem,
} from '../data/bai2ThuocGiaiBieuData';
import {
  BAI3_OVERVIEW_TABLE,
  BAI3_HERBS,
  BAI3_CHARTS,
  BAI3_FLASHCARDS,
  ThanhNhietHerbItem,
} from '../data/bai3ThuocThanhNhietData';
import {
  BAI4_KHU_PHONG_THAP_HERBS,
  BAI5_HOA_THAP_HERBS,
  BAI45_CASE_STUDY,
  BAI45_QUIZ_QUESTIONS,
  BAI4_FLASHCARDS,
  BAI5_FLASHCARDS,
} from '../data/bai45ThuocTruThapData';
import {
  BAI6_ALL_HERBS,
  BAI6_FLASHCARDS,
} from '../data/bai6ThuocLoiThuyTruThapData';
import { Bai6LoiThuyLecture } from './Bai6LoiThuyLecture';
import {
  BAI7_ALL_HERBS,
  BAI7_FLASHCARDS,
} from '../data/bai7ThuocTaHaData';
import { Bai7TaHaLecture } from './Bai7TaHaLecture';
import {
  BAI10_ALL_HERBS,
  BAI10_FLASHCARDS,
} from '../data/bai10ThuocLyKhiData';
import { Bai10LyKhiLecture } from './Bai10LyKhiLecture';
import {
  BAI11_ALL_HERBS,
  BAI11_FLASHCARDS,
} from '../data/bai11ThuocHoatHuyetData';
import { Bai11HoatHuyetLecture } from './Bai11HoatHuyetLecture';
import {
  BAI12_ALL_HERBS,
  BAI12_FLASHCARDS,
} from '../data/bai12ThuocBinhCanData';
import { Bai12BinhCanLecture } from './Bai12BinhCanLecture';
import {
  BAI13_ALL_HERBS,
  BAI13_FLASHCARDS,
} from '../data/bai13ThuocChiHuyetData';
import { Bai13ChiHuyetLecture } from './Bai13ChiHuyetLecture';
import {
  BAI14_ALL_HERBS,
  BAI14_FLASHCARDS,
} from '../data/bai14ThuocTieuThucData';
import { Bai14TieuThucLecture } from './Bai14TieuThucLecture';
import {
  BAI15_ALL_HERBS,
  BAI15_FLASHCARDS,
} from '../data/bai15ThuocHoaDamData';
import { Bai15HoaDamLecture } from './Bai15HoaDamLecture';
import {
  BAI16_ALL_HERBS,
  BAI16_FLASHCARDS,
} from '../data/bai16ThuocKhaiKhieuData';
import { Bai16KhaiKhieuLecture } from './Bai16KhaiKhieuLecture';
import {
  BAI17_ALL_HERBS,
  BAI17_FLASHCARDS,
} from '../data/bai17ThuocAnThanData';
import { Bai17AnThanLecture } from './Bai17AnThanLecture';

interface TheoryViewProps {
  subjects: Subject[];
  currentSubject: Subject | null;
  chapters: Chapter[];
  onSelectSubject: (sub: Subject) => void;
  onStartChapterExam: (chapterId: number, subjectOverride?: Subject) => void;
  onGoToExamSetup: () => void;
}

interface SlideImageItem {
  id: string;
  slideNumber: string;
  title: string;
  src: string;
  section: string;
  notes: string[];
  examTip?: string;
}

const LECTURE_IMAGES: SlideImageItem[] = [
  {
    id: 'img-cover',
    slideNumber: 'Slide 1',
    title: 'Minh họa các vị thuốc Đông y & dụng cụ bào chế cổ truyền',
    src: '/assets/lectures/thuoc-yhct/bai-1/slide1_image2.jpeg',
    section: 'Phần 1: Khái niệm & Nguồn gốc',
    notes: [
      'Dược liệu YHCT có nguồn gốc tự nhiên đa dạng từ thực vật (rễ, thân, lá, hoa, quả, hạt), động vật và khoáng vật.',
      'Trước khi đưa vào sử dụng hoặc phối ngũ thành phương tễ, dược liệu phải đạt tiêu chuẩn làm thuốc và qua chế biến (pháo chế) đúng quy định.',
    ],
  },
  {
    id: 'img-origin',
    slideNumber: 'Slide 5',
    title: 'Nguồn gốc Thuốc YHCT: Từ lao động và sinh tồn',
    src: '/assets/lectures/thuoc-yhct/bai-1/slide5_image4.png',
    section: 'Phần 1: Khái niệm & Nguồn gốc',
    notes: [
      '(1) Tổ tiên tìm kiếm thức ăn: Qua thực tiễn ăn thử thực vật đã phân biệt được loại gây ngộ độc (nôn mửa, tiêu chảy, hôn mê, tử vong) và loại giúp giảm nhẹ bệnh tật → gắn liền với truyền thuyết "Thần Nông nếm bách thảo".',
      '(2) Thời kỳ săn bắn và đánh cá: Phát hiện thêm tác dụng chữa bệnh của các bộ phận động vật (xương, mật, sừng, mai...).',
      '(3) Nông nghiệp và chăn nuôi phát triển: Chủ động trồng cây thuốc và thuần dưỡng vật nuôi, giúp tri thức dùng thuốc ngày càng phong phú.',
      '(4) Phương thức truyền bá: Khởi đầu bằng "khẩu nhĩ tương truyền" (truyền miệng từ đời này sang đời khác), sau đó khi có chữ viết thì được đúc kết thành y thư, bản thảo.',
    ],
    examTip: 'Nhớ câu khóa: Nguồn gốc thuốc YHCT bắt nguồn từ quá trình LAO ĐỘNG và SINH TỒN (tích lũy kinh nghiệm thực phẩm & dược vật).',
  },
  {
    id: 'img-history-cn-1',
    slideNumber: 'Slide 6 (Phần A)',
    title: 'Lịch sử phát triển Thuốc YHCT Trung Quốc: Tần Hán – Kim Nguyên – Nhà Minh',
    src: '/assets/lectures/thuoc-yhct/bai-1/slide6_image6.png',
    section: 'Phần 1: Lịch sử phát triển',
    notes: [
      '1. Thời kỳ Tần Hán (Đặt nền móng): "Thần Nông Bản Thảo Kinh" ghi chép hệ thống Tứ khí Ngũ vị, phối ngũ "Thất tình", kỹ thuật pháo chế sơ khai; "Hoàng Đế Nội Kinh" định hình nguyên lý vận động vị thuốc theo hướng thăng giáng xuất nhập.',
      '2. Thời kỳ Kim Nguyên (Phát triển chuyên sâu): Thuyết "Thăng giáng phù trầm" được nâng tầm thành hệ thống lý luận lâm sàng hoàn chỉnh nhờ công lao của Trương Nguyên Tố và sự bổ sung của Lý Đông Viên, Vương Hảo Cổ.',
      '3. Thời kỳ Nhà Minh (Đỉnh cao cổ đại): Danh y Lý Thời Trân biên soạn kiệt tác "Bản Thảo Cương Mục", tổng kết và hoàn thiện toàn bộ hệ thống lý luận cốt lõi (dược tính, khí vị, thăng giáng, phối ngũ thuốc).',
    ],
    examTip: 'Hay hỏi trắc nghiệm: Thần Nông Bản Thảo Kinh (Tần Hán) vs Trương Nguyên Tố (Kim Nguyên - Thăng giáng phù trầm) vs Lý Thời Trân (Nhà Minh - Bản Thảo Cương Mục).',
  },
  {
    id: 'img-history-cn-2',
    slideNumber: 'Slide 6 (Phần B)',
    title: 'Lịch sử phát triển Thuốc YHCT Trung Quốc: Thời kỳ Cận đại và Hiện đại',
    src: '/assets/lectures/thuoc-yhct/bai-1/slide6_image5.png',
    section: 'Phần 1: Lịch sử phát triển',
    notes: [
      'Thời kỳ Dân quốc: Đặc trưng bởi sự cùng tồn tại của Đông và Tây y với khẩu hiệu "Trung dược khoa học hóa", "Cải lương Trung y dược". Xuất bản "Trung Quốc Dược Học Đại Từ Điển" (Trần Tồn Nhân chủ biên) và sự ra đời của các trường học Trung y với giáo trình "Bản Thảo Chính Nghĩa", "Thực Nghiệm Dược Vật Học".',
      'Thời kỳ Hiện đại – Các công trình đồ sộ: (1) Dược điển CHND Trung Hoa (văn bản quy phạm pháp luật cao nhất); (2) Trung Dược Đại Từ Điển (thu lục 6.008 loại Trung dược); (3) Trung Hoa Bản Thảo (34 quyển, thu lục 8.980 vị thuốc chính, bổ sung toàn diện hóa học, dược lý, lâm sàng).',
      'Đột phá khoa học thế giới: Nhà khoa học Đỗ U U (屠呦呦) ứng dụng phương pháp hiện đại chiết xuất thành công hoạt chất Artemisinin (Thanh hao tố) từ cây Thanh hao hoa vàng, đạt giải thưởng Nobel Y học năm 2015.',
    ],
    examTip: 'Nhớ con số: Trung Dược Đại Từ Điển = 6.008 vị; Trung Hoa Bản Thảo = 34 quyển, 8.980 vị; Đỗ U U = Artemisinin (Nobel Y học 2015).',
  },
  {
    id: 'img-history-vn',
    slideNumber: 'Slide 7',
    title: 'Lịch sử phát triển Thuốc YHCT Việt Nam qua 4 thời kỳ',
    src: '/assets/lectures/thuoc-yhct/bai-1/slide7_image7.png',
    section: 'Phần 1: Lịch sử phát triển',
    notes: [
      '1. Thời kỳ Tiền sử (Hồng Bàng & Hùng Vương): Tích lũy kinh nghiệm dùng cây, con, khoáng vật làm thuốc. Phong tục bảo vệ sức khỏe: nhuộm răng đen (vỏ lựu, ngũ bội tử, cánh kiến), ăn trầu (trầu, cau, vôi), uống trà vối (dễ tiêu), dùng gừng - hành - tỏi làm gia vị & phòng chữa bệnh; biết ngâm rượu thuốc.',
      '2. Thời kỳ Sơ sử: Dân tộc ở Nam Việt, Giao Chỉ phát hiện nhiều vị thuốc nhưng chưa có chứng cứ về hệ thống lý luận y học cụ thể.',
      '3. Thời kỳ Trung đại: Bắc thuộc giao lưu y học Trung Hoa. Thời Ngô - Đinh - Tiền Lê - Lý thành lập Ty Thái Y (danh y Từ Đạo Hạnh, Nguyễn Minh Không). Thời Trần thành lập Viện Thái Y, thi tuyển lương y; Danh y Tuệ Tĩnh soạn "Hồng Nghĩa giác tự y thư" và "Nam dược thần hiệu" (499 vị thuốc Nam). Thời Hậu Lê: Đại danh y Hải Thượng Lãn Ông (Lê Hữu Trác, 1720–1791) biên soạn "Hải Thượng Y tông tâm lĩnh" (28 tập, 66 quyển).',
      '4. Thời kỳ Cận đại & Hiện đại: Giai đoạn thuộc địa bị hạn chế phát triển chậm; sau hai cuộc chiến tranh thế giới phát triển mạnh mẽ theo hướng hiện đại hóa, kết hợp Đông - Tây y. Công trình tiêu biểu: "Trung Việt dược tính hợp biên" (Đinh Nho Chấn, Phạm Văn Thái), "Từ điển cây thuốc Việt Nam" (Võ Văn Chi), "Những cây thuốc và vị thuốc Việt Nam" (GS. Đỗ Tất Lợi).',
    ],
    examTip: 'Phân biệt rõ: Tuệ Tĩnh (Thời Trần - Nam dược thần hiệu 499 vị thuốc Nam) vs Hải Thượng Lãn Ông Lê Hữu Trác (Thời Hậu Lê - Hải Thượng Y tông tâm lĩnh 28 tập, 66 quyển).',
  },
  {
    id: 'img-tu-khi',
    slideNumber: 'Slide 9',
    title: 'Biểu đồ Tứ khí: Hàn (Lạnh) – Nhiệt (Nóng) – Ôn (Ấm) – Lương (Mát)',
    src: '/assets/lectures/thuoc-yhct/bai-1/slide9_image8.png',
    section: 'Phần 2: Tính năng của Thuốc YHCT',
    notes: [
      'Tứ khí phản ánh xu hướng tác động của vị thuốc đối với trạng thái Âm Dương và sự biến đổi hàn nhiệt của cơ thể.',
      'Hàn (Lạnh) và Lương (Mát) cùng thuộc Âm dược (Hàn mạnh hơn Lương) → dùng trị chứng Nhiệt, Dương chứng.',
      'Nhiệt (Nóng) và Ôn (Ấm) cùng thuộc Dương dược (Nhiệt mạnh hơn Ôn) → dùng trị chứng Hàn, Âm chứng.',
      'Ngoài Tứ khí còn có tính Bình (hàn nhiệt không rõ rệt, tác dụng hòa hoãn như lợi thấp, lợi tiểu, bổ tỳ vị).',
    ],
  },
  {
    id: 'img-kieng-ky',
    slideNumber: 'Slide 23',
    title: 'Kiêng kỵ trong khi dùng thuốc YHCT (3 nhóm kiêng kỵ cốt lõi)',
    src: '/assets/lectures/thuoc-yhct/bai-1/slide23_image9.png',
    section: 'Phần 3: Phối ngũ, Kiêng kỵ, Liều dùng, Độc tính',
    notes: [
      '1. Những vị thuốc cấm kỵ khi có thai (Thai cấm dược): Chia làm 2 mức độ: (a) Loại CẤM DÙNG tuyệt đối: Ba đậu (tả hạ), Đại kích (trục thủy), Tam thất (hoạt huyết), Xạ hương (phá khí), Nga truật (phá huyết); (b) Loại DÙNG THẬN TRỌNG: Đào nhân, Hồng hoa (hoạt huyết), Bán hạ, Đại hoàng (tả hạ), Chỉ thực (phá khí), Phụ tử, Can khương, Nhục quế (đại nhiệt).',
      '2. Các vị thuốc tương phản lẫn nhau (Thập bát phản + Ba đậu phản Khiên ngưu): Cam thảo phản (Cam toại, Nguyên hoa, Hải tảo, Đại kích); Ô đầu phản (Bối mẫu, Bán hạ, Bạch cập, Bạch liễm, Qua lâu); Lê lô phản (các loại Sâm, Tế tân, Bạch thược).',
      '3. Cấm kỵ trong chế độ ăn uống khi uống thuốc: (a) Theo vị thuốc: Cam thảo, Hoàng liên, Cát cánh, Ô mai kiêng ăn THỊT LỢN; Bạc hà kiêng ăn BA BA; Phục linh kiêng ăn GIẤM. (b) Theo nguyên tắc điều trị: Thuốc ôn trung trừ hàn kiêng đồ sống lạnh; Thuốc kiện tỳ tiêu đạo kiêng chất béo khó tiêu; Thuốc an thần kiêng chất kích thích.',
    ],
    examTip: 'Cực kỳ hay ra thi: Phân biệt nhóm CẤM DÙNG (Ba đậu, Đại kích, Tam thất, Xạ hương, Nga truật) với nhóm THẬN TRỌNG (Đào nhân, Hồng hoa, Bán hạ, Đại hoàng, Chỉ thực, Phụ tử, Can khương, Nhục quế) trên phụ nữ có thai!',
  },
  {
    id: 'img-lieu-dung',
    slideNumber: 'Slide 24',
    title: 'Liều dùng trong YHCT: Ý nghĩa lâm sàng, Đơn vị đo lường & 4 yếu tố quyết định',
    src: '/assets/lectures/thuoc-yhct/bai-1/slide24_image10.png',
    section: 'Phần 3: Phối ngũ, Kiêng kỵ, Liều dùng, Độc tính',
    notes: [
      '1. Khái niệm: Liều lượng là phân lượng thuốc được sử dụng trong lâm sàng.',
      '2. Ý nghĩa lâm sàng: Liều quá nhỏ → không đủ nồng độ hoạt chất phát huy tác dụng, làm chậm trễ kéo dài bệnh; Liều quá lớn → tổn thương chính khí, gây phản ứng phụ/ngộ độc và lãng phí dược liệu.',
      '3. Đơn vị đo lường cổ truyền quy đổi chuẩn: 1 Lạng = 30 gam (g); 1 Tiền = 3 gam (g); 1 Phân = 0,3 gam (g); 1 Ly = 0,03 gam (g).',
      '4. Bốn nhóm yếu tố quyết định liều lượng: (1) Tính chất vị thuốc (độc mạnh dùng liều cực nhỏ; khoáng vật/vỏ sò dùng liều lớn; thảo mộc nhẹ dùng vừa phải); (2) Dạng bào chế, phối ngũ & mục đích dùng (thuốc sắc > hoàn tán; công tà trục thủy > bồi bổ); (3) Nhân tố người bệnh (người già, trẻ nhỏ, thể yếu < thanh niên; cấp tính thực chứng > mạn tính); (4) Nhân tố tự nhiên (mùa hè phát hãn dùng liều nhẹ hơn mùa đông; phương Bắc lạnh dùng liều lớn hơn phương Nam ấm áp).',
    ],
    examTip: 'Công thức quy đổi hệ thập phân cực dễ nhớ: 1 Lạng = 30g → 1 Tiền = 3g → 1 Phân = 0,3g → 1 Ly = 0,03g.',
  },
  {
    id: 'img-doc-tv-1',
    slideNumber: 'Slide 26 (Bảng 1)',
    title: 'Danh mục Dược liệu độc nguồn gốc Thực vật (STT 1 – 12) theo Thông tư 42/2017/TT-BYT',
    src: '/assets/lectures/thuoc-yhct/bai-1/slide26_image11.png',
    section: 'Phần 3: Danh mục Dược liệu độc',
    notes: [
      'Gồm: (1) Ba đậu (*)-Hạt; (2) Ba đậu nam (*)-Hạt; (3) Bạch hoa xà-Rễ, lá; (4) Bán hạ nam (*)-Thân rễ (Củ chóc); (5) Bán hạ bắc (*)-Rễ, thân; (6) Belladon-Lá, rễ, quả hạt; (7) Cà độc dược-Hoa, lá (Mạn đà la); (8) Cam thảo dây (***)-Hạt (Tương tư tử); (9) Cam toại (*)-Rễ; (10) Cây bã thuốc-Toàn cây; (11) Cây dầu giun-Tinh dầu; (12) Dừa cạn-Lá (Trường xuân hoa).',
      'Lưu ý đặc biệt vị số 8: Cam thảo dây có ký hiệu (***) vì chỉ có HẠT chứa độc tính, còn thân/lá dùng làm thuốc thanh nhiệt không nằm trong bộ phận gây độc này.',
    ],
  },
  {
    id: 'img-doc-tv-2',
    slideNumber: 'Slide 26 (Bảng 2)',
    title: 'Danh mục Dược liệu độc nguồn gốc Thực vật (STT 13 – 24) theo Thông tư 42/2017/TT-BYT',
    src: '/assets/lectures/thuoc-yhct/bai-1/slide26_image12.png',
    section: 'Phần 3: Danh mục Dược liệu độc',
    notes: [
      'Gồm: (13) Dương địa hoàng-Lá; (14) Đại kích-Rễ; (15) Đào nhân (*)-Hạt; (16) Giam đẹp-Lá, vỏ, rễ; (17) Khổ Hạnh nhân (*)-Hạt; (18) Hoàng nàn (*)-Vỏ thân, vỏ cành; (19) Trúc đào-Lá; (20) Lô bê li-Toàn cây; (21) Lu lu đực-Toàn cây; (22) Ma hoàng-Phần trên mặt đất; (23) Mã đậu linh-Rễ, quả, phần trên mặt đất; (24) Mã tiền (*)-Hạt.',
    ],
  },
  {
    id: 'img-doc-tv-3',
    slideNumber: 'Slide 27 (Bảng 3)',
    title: 'Danh mục Dược liệu độc nguồn gốc Thực vật (STT 25 – 37) theo Thông tư 42/2017/TT-BYT',
    src: '/assets/lectures/thuoc-yhct/bai-1/slide27_image13.png',
    section: 'Phần 3: Danh mục Dược liệu độc',
    notes: [
      'Gồm: (25) Quảng Mộc thông-Thân leo; (26) Nguyên hoa-Hoa; (27) Nha đảm tử-Hạt (Sầu đâu cứt chuột); (28) Phụ tử (*)-Rễ củ nhánh; (29) Ô đầu (**)-Rễ củ chính; (30) Pilocarpus-Lá; (31) Quảng Phòng kỷ-Rễ; (32) Thạch xương bồ (*)-Thân rễ; (33) Thầu dầu-Hạt; (34) Thiên nam tinh (*)-Thân rễ; (35) Thiên tiên tử sống-Lá, hạt; (36) Thông thiên-Hạt; (37) Thương lục (*)-Rễ.',
      'Chú ý phân biệt vị 28 và 29 (cùng chi Aconitum họ Mao lương): Phụ tử (*) là RỄ CỦ NHÁNH (phải chế biến đúng quy định rồi dùng uống được), còn Ô đầu (**) là RỄ CỦ CHÍNH (chỉ dùng ngoài, KHÔNG dùng đường uống!).',
    ],
    examTip: 'Câu hỏi phân loại kinh điển: Phụ tử (*) = rễ củ nhánh (phải chế biến); Ô đầu (**) = rễ củ chính (chỉ dùng ngoài).',
  },
  {
    id: 'img-doc-tv-4',
    slideNumber: 'Slide 27 (Bảng 4)',
    title: 'Danh mục Dược liệu độc nguồn gốc Thực vật (STT 38 – 41) & Giải thích ký hiệu (*), (**), (***)',
    src: '/assets/lectures/thuoc-yhct/bai-1/slide27_image14.png',
    section: 'Phần 3: Danh mục Dược liệu độc',
    notes: [
      'Gồm: (38) Tỏi độc-Hạt; (39) Vạn tuế-Hạt, lá, nón, rễ; (40) Vòi voi-Toàn cây (Cẩu vĩ trùng); (41) Xoan-Vỏ thân, vỏ cành to, vỏ rễ.',
      'Giải thích 3 ký hiệu pháp lý theo Thông tư 42/2017/TT-BYT:',
      '• (*) Là dược liệu phải được chế biến theo đúng phương pháp chế biến do Bộ trưởng Bộ Y tế quy định trước khi dùng làm thuốc.',
      '• (**) Là dược liệu chỉ dùng ngoài (không dùng đường uống).',
      '• (***) Là dược liệu ngoài bộ phận dùng chứa độc tính đã nêu trong Danh mục, các bộ phận dùng làm thuốc khác không chứa độc tính.',
    ],
  },
  {
    id: 'img-doc-dv',
    slideNumber: 'Slide 28',
    title: 'Danh mục Dược liệu độc nguồn gốc Động vật (5 vị) theo Thông tư 42/2017/TT-BYT',
    src: '/assets/lectures/thuoc-yhct/bai-1/slide28_image15.png',
    section: 'Phần 3: Danh mục Dược liệu độc',
    notes: [
      'Cả 5 dược liệu độc nguồn gốc động vật đều mang ký hiệu (*) (bắt buộc chế biến đúng quy định trước khi dùng):',
      '1. Bọ hung (*) – Catharsius molossus (Tên khác: Khương lang) – Bộ phận: Thân bỏ đầu, chân, cánh.',
      '2. Ngô công (*) – Scolopendra morsitans (Tên khác: Con Rết, Thiên long, Bách túc trùng) – Bộ phận: Cả con rút ruột, bỏ đầu, chần, sao vàng.',
      '3. Sâu ban miêu (*) – Mylabris cichorii / M. phalerata (Tên khác: Ban miêu, Nguyên thanh, Sâu đậu) – Bộ phận: Cả con sâu.',
      '4. Thiềm tô (*) – Bufo melanostictus / B. gargarizans (Tên khác: Nhựa/mủ Cóc) – Bộ phận: Nhựa lấy từ tuyến sau tai và tuyến trên da con Cóc.',
      '5. Toàn yết (*) – Buthus martensii (Tên khác: Bọ cạp, Toàn trùng, Yết tử) – Bộ phận: Cả con.',
    ],
  },
  {
    id: 'img-doc-kv',
    slideNumber: 'Slide 29',
    title: 'Danh mục Dược liệu độc nguồn gốc Khoáng vật (8 vị) theo Thông tư 42/2017/TT-BYT',
    src: '/assets/lectures/thuoc-yhct/bai-1/slide29_image16.png',
    section: 'Phần 3: Danh mục Dược liệu độc',
    notes: [
      'Cả 8 dược liệu độc nguồn gốc khoáng vật đều mang ký hiệu (*) (bắt buộc chế biến đúng quy định):',
      '1. Bàng sa (*) – Borax: Natri tetraborat (Na2B4O7.10H2O) – Tên khác: Hàn the, Bồng sa, Nguyệt thạch.',
      '2. Duyên đơn (*) – Minium: Chì oxyt (Pb3O4) – Tên khác: Hồng đơn, Hoàng đơn, Châu đơn.',
      '3. Duyên phấn (*) – Ceru-situm: Chì carbonat – Tên khác: Bạch phấn.',
      '4. Hùng hoàng (*) – Realgar: Arsenic disulfide (As2S2) – Tên khác: Thạch hoàng, Hùng tín, Hoàng kim thạch.',
      '5. Khinh phấn (*) – Calomelas: Muối thủy ngân chlorid chế bằng phương pháp thăng hoa – Tên khác: Hồng phấn, Thủy ngân phấn, Cam phấn.',
      '6. Lưu hoàng (*) – Sulfur: Sulfur nguyên chất – Tên khác: Diêm sinh, Hoàng nha.',
      '7. Mật đà tăng (*) – Lithargyrum: Chì oxyt (PbO) lẫn tạp chất – Tên khác: Đà tăng, Kim đà tăng.',
      '8. Thần sa (*) – Cinnabaris: Thủy ngân sulfid (HgS) – Tên khác: Chu sa, Đan sa, Xích đan.',
    ],
    examTip: 'Nhớ nhanh thành phần hóa học khoáng vật độc: Chì (Duyên đơn Pb3O4, Mật đà tăng PbO, Duyên phấn PbCO3); Thủy ngân (Thần sa/Chu sa HgS, Khinh phấn Hg2Cl2); Arsen (Hùng hoàng As2S2); Borat (Bàng sa/Hàn the).',
  },
];

interface FlashcardItem {
  id: number;
  category: string;
  question: string;
  answer: string;
  frontImage?: string;
  backImage?: string;
  imageCaption?: string;
}

const FLASHCARDS: FlashcardItem[] = [
  {
    id: 1,
    category: 'Nhận diện vị thuốc • Tân Ôn (Cay – Ấm)',
    question: 'Nhìn hình dược liệu: Đây là 4 vị thuốc tiêu biểu nào mang tính vị TÂN ÔN (Cay – Ấm) được nhắc đến trong phần Tứ khí & Ngũ vị Bài 1?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-01-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-01-ans.png',
    imageCaption: '4 vị thuốc tiêu biểu mang vị Cay (Tân – Năng tán, năng hành) và tính Ấm (Ôn – Dương dược)',
    answer:
      '• Vị #1 – MA HOÀNG (Herba Ephedrae): Vị cay, đắng, tính ấm → Phát hãn giải biểu mạnh nhất, tuyên phế bình suyễn, lợi thủy.\n• Vị #2 – QUẾ CHI (Ramulus Cinnamomi): Vị cay, ngọt, tính ấm → Phát hãn giải cơ, ôn thông kinh mạch, trợ dương hóa khí.\n• Vị #3 – TỬ TÔ DIỆP (Lá Tía tô): Vị cay, tính ấm → Giải biểu tán hàn, hành khí khoan trung, an thai, giải độc cá cua.\n• Vị #4 – SINH KHƯƠNG (Gừng tươi): Vị cay, tính ấm → Giải biểu tán hàn, ôn trung cầm nôn, chế độc Bán hạ (Tương úy – Tương sát).',
  },
  {
    id: 2,
    category: 'Nhận diện vị thuốc • Tân Lương (Cay – Mát)',
    question: 'Nhìn hình dược liệu: Đây là 4 vị thuốc nào thuộc nhóm TÂN LƯƠNG (Cay – Mát), và vị số #1 kiêng ăn thực phẩm gì khi uống thuốc?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-02-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-02-ans.png',
    imageCaption: 'Nhóm thuốc vị Cay tính Mát/Hàn (Tân lương giải biểu) & quy tắc kiêng kỵ ăn uống Slide 23',
    answer:
      '• Vị #1 – BẠC HÀ (Herba Menthae): Vị cay, tính mát → Phát tán phong nhiệt, thanh lợi đầu mục, sơ can. ⚠️ Lưu ý Slide 23: Uống thuốc có Bạc hà KIÊNG ĂN BA BA!\n• Vị #2 – CÁT CĂN (Sắn dây): Vị ngọt, cay, tính mát/bình → Giải cơ thoái nhiệt, sinh tân chỉ khát, thăng dương chỉ tả.\n• Vị #3 – CÚC HOA (Flos Chrysanthemi): Vị ngọt, đắng, tính mát → Tán phong thanh nhiệt, bình can minh mục.\n• Vị #4 – TANG DIỆP (Lá dâu): Vị đắng, ngọt, tính hàn → Sơ tán phong nhiệt, thanh phế nhuận táo, thanh can minh mục.',
  },
  {
    id: 3,
    category: 'Nhận diện vị thuốc • Vị Đắng (Khổ Hàn vs Khổ Ôn)',
    question: 'Nhìn hình 4 vị thuốc có vị ĐẮNG (Khổ – "Năng tiết, năng táo, năng kiên"): Đây là 4 vị thuốc gì? Phân biệt 3 vị Khổ Hàn và 1 vị Khổ Ôn?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-03-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-03-ans.png',
    imageCaption: 'Slide 9 & Slide 14: Phân biệt nhóm Khổ Hàn (thanh nhiệt táo thấp) và Khổ Ôn (khứ hàn thấp)',
    answer:
      '• Vị #1 – HOÀNG CẦM (Khổ hàn): Thanh nhiệt táo thấp ở Thượng tiêu (Phế), tả hỏa giải độc, chỉ huyết, an thai (Sinh khương ố Hoàng cầm).\n• Vị #2 – HOÀNG LIÊN (Khổ hàn): Thanh nhiệt táo thấp Trung tiêu (Tỳ Vị), tả Tâm hỏa. ⚠️ Uống Hoàng liên KIÊNG ĂN THỊT LỢN!\n• Vị #3 – HOÀNG BÁ (Khổ hàn): Thanh nhiệt táo thấp Hạ tiêu, tả Tướng hỏa (sao muối / Diêm trích giúp dẫn thuốc giáng xuống Thận).\n• Vị #4 – THƯƠNG TRUẬT (Khổ ôn – Đắng, cay, tính Ấm): Ví dụ kinh điển Slide 14 về vị Đắng tính Ấm → Ôn táo hàn thấp, kiện tỳ!',
  },
  {
    id: 4,
    category: 'Nhận diện vị thuốc • Độc tính & Phối ngũ Bài 1',
    question: 'Nhìn hình 4 vị thuốc có đặc điểm nhận diện rất riêng: Đây là 4 vị thuốc gì và lưu ý độc tính / phối ngũ của chúng trong Bài 1 là gì?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-04-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-04-ans.png',
    imageCaption: 'Nhận diện dược liệu độc bảng A, thuốc phản Lê lô, khoáng vật Tiên sắc & vị thuốc vân bánh xe',
    answer:
      '• Vị #1 – MÃ TIỀN TỬ (*): Hạt hình đĩa dẹt như cúc áo (Strychnos nux-vomica) → Dược liệu độc TT 42/2017 (*), phải chế biến kỹ, liều 0,05g/lần, tối đa 0,10g/24h.\n• Vị #2 – TẾ TÂN (Radix Asari): Vị cay tính ấm, có độc ít (liều nhỏ 1–4g/ngày) → PHẢN LÊ LÔ trong Thập bát phản!\n• Vị #3 – THẠCH CAO (Gypsum fibrosum): Khoáng vật CaSO4.2H2O tính Đại hàn → Khi sắc phải sắc trước (Tiên sắc), phối ngũ Tương tu với Tri mẫu.\n• Vị #4 – PHÒNG KỶ (Phấn phòng kỷ): Lát cắt có vân bánh xe → Cần phân biệt với Quảng phòng kỷ (chi Aristolochia thuộc Danh mục độc TT 42/2017).',
  },
  {
    id: 5,
    category: 'Thai cấm dược • Loại CẤM DÙNG (Slide 23)',
    question: 'Nhìn sơ đồ Thai cấm dược (Loại cấm dùng tuyệt đối khi có thai): Hãy đọc tên 5 vị thuốc bị che từ Thuốc #1 đến Thuốc #5?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-05-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-05-ans.png',
    imageCaption: 'Slide 23: 5 vị thuốc tuyệt đối không sử dụng cho phụ nữ mang thai (xếp theo cơ chế gây sẩy thai)',
    answer:
      '• Thuốc #1 (Tác dụng tả hạ mãnh liệt): BA ĐẬU\n• Thuốc #2 (Tác dụng trục thủy): ĐẠI KÍCH\n• Thuốc #3 (Tác dụng hoạt huyết): TAM THẤT\n• Thuốc #4 (Tác dụng phá khí, khai khiếu): XẠ HƯƠNG\n• Thuốc #5 (Tác dụng phá huyết hành khí): NGA TRUẬT',
  },
  {
    id: 6,
    category: 'Thai cấm dược • Loại DÙNG THẬN TRỌNG (Slide 23)',
    question: 'Nhìn sơ đồ Thai cấm dược (Loại dùng thận trọng): Kể tên 8 vị thuốc bị che thuộc 4 nhóm (2 vị Hoạt huyết, 2 vị Tả hạ, 1 vị Phá khí, 3 vị Đại nhiệt)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-06-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-06-ans.png',
    imageCaption: 'Slide 23: 8 vị thuốc phải cực kỳ cẩn thận khi dùng cho phụ nữ có thai',
    answer:
      '• 2 vị thuốc nhóm Hoạt huyết: ĐÀO NHÂN, HỒNG HOA\n• 2 vị thuốc nhóm Tả hạ: BÁN HẠ, ĐẠI HOÀNG\n• 1 vị thuốc nhóm Phá khí: CHỈ THỰC\n• 3 vị thuốc nhóm Đại nhiệt (Ôn lý): PHỤ TỬ, CAN KHƯƠNG, NHỤC QUẾ',
  },
  {
    id: 7,
    category: 'Phối ngũ cấm kỵ • Thập bát phản (Slide 18 & 23)',
    question: 'Nhìn sơ đồ Tương phản (Slide 23): Hãy đọc tên các vị thuốc tương phản với (1) Cam thảo, (2) Ô đầu/Phụ tử, và (3) Lê lô?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-07-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-07-ans.png',
    imageCaption: 'Slide 18 & 23: Bài ca Thập bát phản & cặp tương phản Ba đậu – Khiên ngưu',
    answer:
      '1. CAM THẢO tương phản với (4 vị): Cam toại, Nguyên hoa, Hải tảo, Đại kích.\n2. Ô ĐẦU / PHỤ TỬ tương phản với (5 vị): Bối mẫu, Bán hạ, Bạch cập, Bạch liễm, Qua lâu.\n3. LÊ LÔ tương phản với (các loại Sâm + 2 vị): Nhân sâm, Đan sâm, Đảng sâm, Khổ sâm, Sa sâm, Huyền sâm, Tế tân, Bạch thược (Thược dược).\n*(Ghi chú thêm trên Slide 16 & 23: Ba đậu tương phản với Khiên ngưu).*',
  },
  {
    id: 8,
    category: 'Kiêng kỵ ăn uống khi uống thuốc (Slide 23)',
    question: 'Nhìn sơ đồ Cấm kỵ ăn uống (Slide 23): Những vị thuốc nào kiêng ăn Thịt lợn, vị nào kiêng ăn Ba ba, vị nào kiêng ăn Giấm (Dấm)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-08-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-08-ans.png',
    imageCaption: 'Slide 23: 3 quy tắc kiêng kỵ thực phẩm theo từng vị thuốc cụ thể rất hay hỏi thi trắc nghiệm',
    answer:
      '• Uống thuốc có 4 vị [CAM THẢO, HOÀNG LIÊN, CÁT CÁNH, Ô MAI] ⇒ Kiêng ăn THỊT LỢN.\n• Uống thuốc có [BẠC HÀ] ⇒ Kiêng ăn BA BA.\n• Uống thuốc có [PHỤC LINH] ⇒ Kiêng ăn GIẤM (DẤM).\n*(Ngoài ra kiêng theo bệnh chứng: Thuốc giải biểu kiêng đồ chua/lạnh; Thuốc ôn trung kiêng đồ sống lạnh; Dương vượng kiêng đồ cay nóng).*',
  },
  {
    id: 9,
    category: 'Dược liệu độc ĐỘNG VẬT • TT 42/2017/TT-BYT (Slide 28)',
    question: 'Nhìn bảng Danh mục Dược liệu độc nguồn gốc Động vật (Slide 28): Hãy cho biết tên 5 vị thuốc Động vật độc từ #1 đến #5?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-09-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-09-ans.png',
    imageCaption: 'Slide 28: Cả 5 dược liệu độc nguồn gốc động vật đều có dấu (*) – phải chế biến đúng quy định',
    answer:
      '• Động vật #1: BỌ HUNG (*) – Catharsius molossus (Khương lang) – Thân bỏ đầu, chân, cánh.\n• Động vật #2: NGÔ CÔNG (*) – Scolopendra morsitans (Con Rết, Thiên long, Bách túc trùng) – Cả con rút ruột, bỏ đầu, chần, sao vàng.\n• Động vật #3: SÂU BAN MIÊU (*) – Mylabris cichorii / M. phalerata (Ban miêu, Sâu đậu) – Cả con sâu.\n• Động vật #4: THIỀM TÔ (*) – Bufo melanostictus (Nhựa/mủ Cóc) – Nhựa lấy từ tuyến sau tai và tuyến trên da Cóc.\n• Động vật #5: TOÀN YẾT (*) – Buthus martensii (Bọ cạp, Toàn trùng) – Cả con.',
  },
  {
    id: 10,
    category: 'Dược liệu độc KHOÁNG VẬT • TT 42/2017/TT-BYT (Slide 29)',
    question: 'Nhìn bảng Danh mục Dược liệu độc nguồn gốc Khoáng vật (Slide 29): Hãy đọc tên 8 vị thuốc Khoáng vật độc từ Khoáng #1 đến Khoáng #8?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-10-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-10-ans.png',
    imageCaption: 'Slide 29: Dựa vào tên khoa học, thành phần hóa học và tên gọi khác để nhận diện 8 khoáng vật độc (*)',
    answer:
      '• Khoáng #1: BÀNG SA (*) – Borax (Natri tetraborat / Hàn the)\n• Khoáng #2: DUYÊN ĐƠN (*) – Minium (Chì oxyt Pb3O4 / Hồng đơn, Hoàng đơn)\n• Khoáng #3: DUYÊN PHẤN (*) – Ceru-situm (Chì carbonat / Bạch phấn)\n• Khoáng #4: HÙNG HOÀNG (*) – Realgar (Arsenic disulfide As2S2 / Thạch hoàng, Hùng tín)\n• Khoáng #5: KHINH PHẤN (*) – Calomelas (Muối thủy ngân chlorid thăng hoa / Hồng phấn)\n• Khoáng #6: LƯU HOÀNG (*) – Sulfur (Diêm sinh, Hoàng nha)\n• Khoáng #7: MẬT ĐÀ TĂNG (*) – Lithargyrum (Chì oxyt PbO lẫn tạp chất / Đà tăng)\n• Khoáng #8: THẦN SA (*) – Cinnabaris (Thủy ngân sulfid HgS / Chu sa, Đan sa)',
  },
  {
    id: 11,
    category: 'Dược liệu độc THỰC VẬT • Phân biệt Phụ tử (*) & Ô đầu (**)',
    question: 'Nhìn bảng Dược liệu độc Thực vật (STT 25–31, Slide 27): Cho biết tên các vị thuốc từ #25 đến #31, đặc biệt phân biệt Vị #28 (*) và Vị #29 (**)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-11-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-11-ans.png',
    imageCaption: 'Slide 27: Trọng tâm phân biệt bộ phận dùng và ký hiệu pháp lý của Phụ tử (*) với Ô đầu (**)',
    answer:
      '• Vị #25: QUẢNG MỘC THÔNG (Aristolochia spp. – Thân leo)\n• Vị #26: NGUYÊN HOA (Daphne genkwa – Hoa)\n• Vị #27: NHA ĐẢM TỬ (Brucea sumatrana – Hạt / Sầu đâu cứt chuột)\n• Vị #28 (*): PHỤ TỬ (*) – RỄ CỦ NHÁNH của Aconitum spp. (Phải chế biến đúng quy định trước khi dùng uống)\n• Vị #29 (**): Ô ĐẦU (**) – RỄ CỦ CHÍNH của Aconitum spp. (Ký hiệu ** = CHỈ DÙNG NGOÀI, không dùng đường uống!)\n• Vị #30: PILOCARPUS (Lá)\n• Vị #31: QUẢNG PHÒNG KỶ (Aristolochia spp. – Rễ)',
  },
  {
    id: 12,
    category: 'Dược liệu độc THỰC VẬT (STT 38–41) & Ký hiệu (*), (**), (***)',
    question: 'Nhìn bảng cuối Danh mục Thực vật độc (Slide 27): Cho biết tên 4 vị thuốc từ #38 đến #41 và giải thích 3 ký hiệu (*), (**), (***)?',
    frontImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-12-q.png',
    backImage: '/assets/lectures/thuoc-yhct/bai-1/flashcards/fc-12-ans.png',
    imageCaption: 'Slide 27 & 30: Ý nghĩa pháp lý của (*), (**), (***) và quy tắc kê đơn thuốc độc ngoại trú',
    answer:
      '• Vị #38: TỎI ĐỘC (Colchicum autumnale – Hạt)\n• Vị #39: VẠN TUẾ (Cycas revoluta – Hạt, lá, nón, rễ)\n• Vị #40: VÒI VOI (Heliotropium indicum – Toàn cây / Cẩu vĩ trùng)\n• Vị #41: XOAN (Melia azedarach – Vỏ thân, vỏ cành to, vỏ rễ)\n• Ký hiệu (*): Phải chế biến đúng quy định của Bộ trưởng Bộ Y tế trước khi dùng.\n• Ký hiệu (**): Chỉ dùng ngoài, không dùng đường uống (VD: Ô đầu).\n• Ký hiệu (***): Ngoài bộ phận dùng chứa độc tính nêu trong Danh mục, các bộ phận khác không chứa độc tính (VD: Hạt Cam thảo dây).',
  },
];

const NGUVI_TABLE = [
  {
    vi: 'Cam (Ngọt – 甘)',
    amDuong: 'Dương',
    nguHanh: 'Thổ (Tỳ)',
    khauQuyet: '“Năng bổ, năng hòa, năng hoãn”',
    congNang: 'Bổ ích, hòa trung, điều hòa dược tính, hoãn cấp chỉ thống, giải độc',
    chuTri: 'Chính khí hư nhược, thực tích bất hóa, chứng co thắt đau đớn, ngộ độc thuốc/thức ăn',
    viDu: 'Nhân sâm, Di đường, Thục địa, Cam thảo',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  {
    vi: 'Tân (Cay – 辛)',
    amDuong: 'Dương',
    nguHanh: 'Kim (Phế)',
    khauQuyet: '“Năng tán, năng hành”',
    congNang: 'Phát tán giải biểu, khu phong thấp, hành khí, hoạt huyết',
    chuTri: 'Biểu chứng, phong thấp tê thống, khí trệ, huyết ứ',
    viDu: 'Tử tô diệp, Mộc hương, Xuyên khung',
    badgeColor: 'bg-orange-100 text-orange-900 border-orange-300',
  },
  {
    vi: 'Toan (Chua – 酸)',
    amDuong: 'Âm',
    nguHanh: 'Mộc (Can)',
    khauQuyet: '“Năng thu, năng sáp”',
    congNang: 'Thu liễm, cố sáp (giữ lại tinh khí, tân dịch bị thất thoát)',
    chuTri: 'Ra mồ hôi trộm, ho lâu ngày do phế hư, tiêu chảy lâu ngày, di tinh, di niệu, băng lậu, đới hạ',
    viDu: 'Sơn tra, Ô mai, Ngũ vị tử',
    badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  },
  {
    vi: 'Khổ (Đắng – 苦)',
    amDuong: 'Âm',
    nguHanh: 'Hỏa (Tâm)',
    khauQuyet: '“Năng tiết, năng táo, năng kiên”',
    congNang:
      'Tả hạ (tiết: thanh tiết hỏa nhiệt, giáng khí nghịch, thông đại tiện); Táo thấp (thanh nhiệt táo thấp, ôn táo hàn thấp); Kiên âm (tả hỏa tồn âm)',
    chuTri: 'Nhiệt kết táo bón, khí nghịch ho nôn, thấp nhiệt/hàn thấp, âm hư hỏa vượng',
    viDu: 'Hoàng cầm, Thương truật, Tri mẫu, Hoàng bá',
    badgeColor: 'bg-rose-100 text-rose-900 border-rose-300',
  },
  {
    vi: 'Hàm (Mặn – 咸)',
    amDuong: 'Âm',
    nguHanh: 'Thủy (Thận)',
    khauQuyet: '“Năng hạ, năng nhuyễn”',
    congNang: 'Tả hạ thông tiện, nhuyễn kiên tán kết (làm mềm khối rắn kết tụ)',
    chuTri: 'Táo bón do đại tiện táo kết, đờm hạch, tràng nhạc, u bướu',
    viDu: 'Mang tiêu, Hải tảo, Mẫu lệ',
    badgeColor: 'bg-sky-100 text-sky-900 border-sky-300',
  },
  {
    vi: 'Đạm (Nhạt – 淡)',
    amDuong: 'Dương (Chất thừa vị Ngọt)',
    nguHanh: 'Phụ thuộc Thổ',
    khauQuyet: '“Năng thẩm, năng lợi”',
    congNang: 'Lợi thủy thẩm thấp (đưa thủy thấp ra ngoài qua đường tiểu)',
    chuTri: 'Thủy thũng, cước khí, tiểu tiện bất lợi',
    viDu: 'Ý dĩ, Thông thảo, Đăng tâm thảo',
    badgeColor: 'bg-yellow-100 text-yellow-900 border-yellow-300',
  },
  {
    vi: 'Sáp (Chát – 涩)',
    amDuong: 'Âm (Chất thừa vị Chua)',
    nguHanh: 'Phụ thuộc Mộc',
    khauQuyet: '“Năng thu, năng liễm”',
    congNang: 'Tương tự vị chua: thu liễm, cố sáp, chỉ huyết, sáp trường chỉ tả',
    chuTri: 'Tiêu chảy mạn, di tinh, đới hạ, xuất huyết',
    viDu: 'Liên tử, Hải phiêu tiêu',
    badgeColor: 'bg-teal-100 text-teal-900 border-teal-300',
  },
];

const THAT_TINH_LIST = [
  {
    name: '1. Đơn hành (单行)',
    meaning: 'Dùng một vị thuốc duy nhất để điều trị bệnh (bệnh đơn thuần hoặc vị thuốc có công năng chuyên biệt mạnh).',
    example: 'Độc sâm thang (chỉ dùng một vị Nhân sâm sắc uống để đại bổ nguyên khí, cứu thoát).',
    status: 'Nền tảng',
    color: 'border-amber-300 bg-[#FFFDF4]',
  },
  {
    name: '2. Tương tu (相须)',
    meaning: 'Phối hợp các vị thuốc có CÙNG tính vị và công năng tương đồng để hỗ trợ nhau, tạo hiệu quả điều trị vượt trội (hiệp đồng tăng cường).',
    example: 'Đại hoàng tương tu với Mang tiêu → tăng cường tả hạ, làm mềm phân trị nhiệt kết tiện bí.',
    status: 'Nên dùng (Tăng hiệu lực)',
    color: 'border-emerald-300 bg-emerald-50/60',
  },
  {
    name: '3. Tương sử (相使)',
    meaning: 'Một vị thuốc đóng vai trò CHỦ ĐẠO kết hợp với vị thuốc khác có tính năng KHÁC BIỆT nhưng có khả năng hỗ trợ, nâng cao hiệu quả của vị chủ đạo.',
    example: 'Liên kiều (vị đắng tính hàn) phối với Ngô thù du (vị cay tính ấm) → nâng cao hiệu quả trừ nôn.',
    status: 'Nên dùng (Chính – Phụ hiệp lực)',
    color: 'border-emerald-300 bg-emerald-50/60',
  },
  {
    name: '4. Tương úy (相畏)',
    meaning: 'Độc tính hoặc tác dụng phụ của vị thuốc này BỊ vị thuốc kia làm giảm đi hoặc tiêu trừ ("A sợ B").',
    example: 'Bán hạ úy Sinh khương: Bán hạ sống gây ngứa rát cổ họng, đau họng, mất tiếng; khi bào chế chung với Sinh khương (thành Khương bán hạ) thì độc tính bị khắc chế hoàn toàn.',
    status: 'Ứng dụng giải độc / Pháo chế',
    color: 'border-sky-300 bg-sky-50/60',
  },
  {
    name: '5. Tương sát (相杀)',
    meaning: 'Vị thuốc này CHỦ ĐỘNG tiêu trừ hoặc làm giảm độc tính và tác dụng phụ của vị thuốc kia ("B tiêu diệt độc của A").',
    example: 'Kim tiền thảo sát độc của Lôi công đằng (hoặc Sinh khương sát độc của Bán hạ, Nam tinh).',
    status: 'Ứng dụng cứu chữa ngộ độc',
    color: 'border-sky-300 bg-sky-50/60',
  },
  {
    name: '6. Tương ố (相恶)',
    meaning: 'Hai vị thuốc dùng chung làm cho công hiệu ban đầu của một vị thuốc bị GIẢM BỚT, thậm chí bị MẤT HOÀN TOÀN.',
    example: 'Sinh khương ố Hoàng cầm: Hoàng cầm (tính hàn) làm suy giảm tác dụng ôn ấm dạ dày và cầm nôn của Sinh khương.',
    status: 'Tránh phối hợp (Giảm tác dụng)',
    color: 'border-orange-300 bg-orange-50/70',
  },
  {
    name: '7. Tương phản (相反)',
    meaning: 'Hai vị thuốc dùng chung với nhau sẽ SẢN SINH RA hoặc LÀM TĂNG MẠNH độc tính, tác dụng phụ nguy hại cho cơ thể người bệnh.',
    example: 'Cam thảo phản Cam toại (nằm trong Bài ca Thập bát phản).',
    status: 'CẤM KỴ TUYỆT ĐỐI',
    color: 'border-rose-400 bg-rose-50/80',
  },
];

export const TheoryView: React.FC<TheoryViewProps> = ({
  subjects,
  currentSubject,
  chapters,
  onSelectSubject,
  onStartChapterExam,
  onGoToExamSetup,
}) => {
  const [selectedLesson, setSelectedLesson] = useState<
    | 'bai-1'
    | 'bai-2'
    | 'bai-3'
    | 'bai-4'
    | 'bai-5'
    | 'bai-6'
    | 'bai-7'
    | 'bai-10'
    | 'bai-11'
    | 'bai-12'
    | 'bai-13'
    | 'bai-14'
    | 'bai-15'
    | 'bai-16'
    | 'bai-17'
  >('bai-16');
  const [viewMode, setViewMode] = useState<'lecture' | 'gallery' | 'flashcards'>('lecture');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [lightboxImage, setLightboxImage] = useState<SlideImageItem | null>(null);
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [completedSections, setCompletedSections] = useState<Record<string, boolean>>({});
  const [revealedQuizIds, setRevealedQuizIds] = useState<Record<number, boolean>>({});

  // Tìm môn Thuốc YHCT và các Chương Bài 1, Bài 2, Bài 3, Bài 4 & Bài 5 để nút "Thi ngay" kết nối trực tiếp
  const thuocSubject = useMemo(
    () => subjects.find((s) => s.code === 'thuoc') || currentSubject,
    [subjects, currentSubject]
  );

  const [thuocChapters, setThuocChapters] = useState<Chapter[]>(chapters);

  useEffect(() => {
    if (thuocSubject) {
      if (currentSubject?.id === thuocSubject.id && chapters.length > 0) {
        setThuocChapters(chapters);
      } else {
        fetchChapters(thuocSubject.id)
          .then((list) => setThuocChapters(list))
          .catch(() => {});
      }
    }
  }, [thuocSubject, currentSubject?.id, chapters]);

  const bai1Chapter = useMemo(() => {
    const source = thuocChapters.length > 0 ? thuocChapters : chapters;
    return (
      source.find(
        (c) =>
          c.name.toLowerCase().includes('đại cương về thuốc yhct') ||
          c.name.toLowerCase().includes('bài 1.')
      ) || source[9] || source[0] || null
    );
  }, [thuocChapters, chapters]);

  const bai2Chapter = useMemo(() => {
    const source = thuocChapters.length > 0 ? thuocChapters : chapters;
    return (
      source.find(
        (c) =>
          c.name.toLowerCase().includes('thuốc giải biểu') ||
          c.name.toLowerCase().includes('bài 2.')
      ) || source[8] || source[0] || null
    );
  }, [thuocChapters, chapters]);

  const bai3Chapter = useMemo(() => {
    const source = thuocChapters.length > 0 ? thuocChapters : chapters;
    return (
      source.find((c) => c.name.toLowerCase().includes('thuốc thanh nhiệt')) ||
      source[2] ||
      source[0] ||
      null
    );
  }, [thuocChapters, chapters]);

  const bai45Chapter = useMemo(() => {
    const source = thuocChapters.length > 0 ? thuocChapters : chapters;
    return (
      source.find(
        (c) =>
          c.name.toLowerCase().includes('khứ phong thấp') ||
          c.name.toLowerCase().includes('hoá thấp') ||
          c.name.toLowerCase().includes('hóa thấp')
      ) || source[5] || source[0] || null
    );
  }, [thuocChapters, chapters]);

  const bai6Chapter = useMemo(() => {
    const source = thuocChapters.length > 0 ? thuocChapters : chapters;
    return (
      source.find(
        (c) =>
          c.name.toLowerCase().includes('lợi thủy') ||
          c.name.toLowerCase().includes('lợi thấp') ||
          c.name.toLowerCase().includes('bài 6')
      ) || source[6] || source[0] || null
    );
  }, [thuocChapters, chapters]);

  const bai7Chapter = useMemo(() => {
    const source = thuocChapters.length > 0 ? thuocChapters : chapters;
    return (
      source.find(
        (c) =>
          c.name.toLowerCase().includes('tả hạ') ||
          c.name.toLowerCase().includes('bài 7')
      ) || source[7] || source[0] || null
    );
  }, [thuocChapters, chapters]);

  const bai10Chapter = useMemo(() => {
    const source = thuocChapters.length > 0 ? thuocChapters : chapters;
    return (
      source.find(
        (c) =>
          c.name.toLowerCase().includes('lý khí') ||
          c.name.toLowerCase().includes('hành khí') ||
          c.name.toLowerCase().includes('bài 10')
      ) || source[0] || null
    );
  }, [thuocChapters, chapters]);

  const bai11Chapter = useMemo(() => {
    const source = thuocChapters.length > 0 ? thuocChapters : chapters;
    return (
      source.find(
        (c) =>
          c.name.toLowerCase().includes('hoạt huyết') ||
          c.name.toLowerCase().includes('bài 11')
      ) || source[0] || null
    );
  }, [thuocChapters, chapters]);

  const bai12Chapter = useMemo(() => {
    const source = thuocChapters.length > 0 ? thuocChapters : chapters;
    return (
      source.find(
        (c) =>
          c.name.toLowerCase().includes('bình can') ||
          c.name.toLowerCase().includes('bài 12')
      ) || source[0] || null
    );
  }, [thuocChapters, chapters]);

  const bai13Chapter = useMemo(() => {
    const source = thuocChapters.length > 0 ? thuocChapters : chapters;
    return (
      source.find(
        (c) =>
          c.name.toLowerCase().includes('chỉ huyết') ||
          c.name.toLowerCase().includes('bài 13')
      ) || source[0] || null
    );
  }, [thuocChapters, chapters]);

  const bai1415Chapter = useMemo(() => {
    const source = thuocChapters.length > 0 ? thuocChapters : chapters;
    return (
      source.find(
        (c) =>
          c.name.toLowerCase().includes('tiêu thực') ||
          c.name.toLowerCase().includes('hóa đàm') ||
          c.name.toLowerCase().includes('hoá đàm') ||
          c.name.toLowerCase().includes('bài 14') ||
          c.name.toLowerCase().includes('bài 15')
      ) || source[0] || null
    );
  }, [thuocChapters, chapters]);

  const bai16Chapter = useMemo(() => {
    const source = thuocChapters.length > 0 ? thuocChapters : chapters;
    return (
      source.find(
        (c) =>
          c.name.toLowerCase().includes('khai khiếu') ||
          c.name.toLowerCase().includes('khai khieu')
      ) || source[0] || null
    );
  }, [thuocChapters, chapters]);

  const bai17Chapter = useMemo(() => {
    const source = thuocChapters.length > 0 ? thuocChapters : chapters;
    return (
      source.find(
        (c) =>
          c.name.toLowerCase().includes('an thần') ||
          c.name.toLowerCase().includes('an than')
      ) || source[0] || null
    );
  }, [thuocChapters, chapters]);

  // Chuyển hóa 24 vị thuốc Bài 2 thành danh sách SlideImageItem cho Chế độ Gallery & Lightbox
  const bai2GalleryImages: SlideImageItem[] = useMemo(() => {
    const coverItem: SlideImageItem = {
      id: 'bai2-cover',
      slideNumber: 'Slide 1',
      title: 'Minh họa Bài 2: Thuốc Giải Biểu (Phát tán phong hàn & Phát tán phong nhiệt)',
      src: '/assets/lectures/thuoc-yhct/bai-2/slide-01-img-2.jpeg',
      section: 'Phần 1: Đại cương Thuốc giải biểu',
      notes: [
        'Thuốc giải biểu (解表药) là thuốc có tác dụng phát tán, phát hãn, đưa ngoại tà (phong, hàn, thấp, nhiệt) ra ngoài bằng đường mồ hôi, chữa bệnh còn ở biểu không cho xâm nhập vào lý.',
        'Chia làm 2 nhóm chính: Thuốc phát tán phong hàn (14 vị) và Thuốc phát tán phong nhiệt (10 vị).',
      ],
      examTip: 'Hoàng Đế Nội Kinh: "Kỳ tại bì giả, hãn nhi phát chi" — đa số vị cay, tính khinh thanh thăng phù, quy kinh Phế & Bàng quang, chứa tinh dầu nên KHÔNG ĐƯỢC SẮC QUÁ LÂU.',
    };

    const herbItems: SlideImageItem[] = [...BAI2_PHONG_HAN_HERBS, ...BAI2_PHONG_NHIET_HERBS].map((h) => ({
      id: h.id,
      slideNumber: h.slideNumber,
      title: `${h.order}. ${h.name} (${h.hanzi}) – ${h.scientificName}`,
      src: h.imageSrc,
      section: h.group === 'phong-han' ? 'Phần 2: Thuốc phát tán phong hàn' : 'Phần 3: Thuốc phát tán phong nhiệt',
      notes: [
        `Bộ phận dùng: ${h.partUsed}`,
        `Tính vị & Quy kinh: ${h.natureTaste} • Quy kinh: ${h.meridians}.`,
        `Tác dụng: ${h.effects.join('; ')}.`,
        `Chỉ định: ${h.indications.join(' ')}`,
        `Liều lượng: ${h.dosage}${h.contraindications ? ` • Kiêng kỵ: ${h.contraindications}` : ''}.`,
        ...(h.specialNote ? [`⚠️ ${h.specialNote}`] : []),
      ],
      examTip: h.examTip,
    }));

    return [coverItem, ...herbItems];
  }, []);

  // Chuyển hóa 22 vị thuốc + 1 ảnh minh họa trúng thử + 11 biểu đồ Bài 3 thành SlideImageItem cho Gallery & Lightbox
  const bai3GalleryImages: SlideImageItem[] = useMemo(() => {
    const herbItems: SlideImageItem[] = BAI3_HERBS.map((h) => ({
      id: h.id,
      slideNumber: h.slideNumber,
      title: `${h.order}. ${h.name} (${h.hanzi})${h.aliases ? ` [${h.aliases}]` : ''} – ${h.scientificName}`,
      src: h.imageSrc,
      section: h.groupLabel,
      notes: [
        `${h.keyBadge}`,
        `Bộ phận dùng: ${h.partUsed}`,
        `Tính vị & Quy kinh: Tính ${h.nature}; Vị ${h.taste} • Quy kinh: ${h.meridians}.`,
        ...h.actions.map((a) => `${a.effect}: ${a.clinicalApplications.join(' ')}`),
        `Liều dùng: ${h.dosage}${h.contraindications ? ` • Kiêng kỵ: ${h.contraindications}` : ''}.`,
        ...(h.specialNote ? [`⚠️ ${h.specialNote}`] : []),
      ],
      examTip: h.examTip,
    }));

    const summerStrokeImg: SlideImageItem = {
      id: 'bai3-trung-thu',
      slideNumber: 'Slide 61',
      title: 'Tổng kết nhóm Thuốc thanh nhiệt giải thử (Trúng thử, say nắng, say nóng)',
      src: '/assets/lectures/thuoc-yhct/bai-3/page-61.png',
      section: '5. Thuốc thanh nhiệt giải thử',
      notes: [
        'Biểu hiện trúng thử, say nắng, say nóng: sốt, đầu thống huyễn vựng (đau đầu chóng mặt), nặng có thể bất tỉnh, mặt đỏ, vã mồ hôi.',
        'Đa số thuốc thanh nhiệt giải thử có vị cam đạm (ngọt nhạt), tính bình hoặc hàn, có tác dụng thanh thử, sinh tân chỉ khát.',
        'Thường dùng ở dạng dược liệu tươi (như lá sen tươi, vỏ dưa hấu tươi...).',
      ],
      examTip: 'Nhớ 3 đặc điểm chung của nhóm Thanh nhiệt giải thử trên Slide 61: Vị cam đạm – Tính bình hoặc hàn (riêng Bạch biển đậu tính vi ôn!) – Thường dùng ở dạng DƯỢC LIỆU TƯƠI.',
    };

    const chartItems: SlideImageItem[] = BAI3_CHARTS.map((c) => ({
      id: c.id,
      slideNumber: c.slideNumber,
      title: c.title,
      src: c.src,
      section: 'Biểu đồ so sánh cường độ tác dụng (Slides 62 – 72)',
      notes: [`Thứ tự cường độ: ${c.rankingSummary}`, ...c.notes],
      examTip: c.examTip,
    }));

    return [...herbItems, summerStrokeImg, ...chartItems];
  }, []);

  // Chuyển hóa 11 vị thuốc Bài 4 (Khứ phong thấp) thành SlideImageItem cho Gallery & Lightbox
  const bai4GalleryImages: SlideImageItem[] = useMemo(() => {
    const coverItem: SlideImageItem = {
      id: 'bai4-cover',
      slideNumber: 'Slide 1',
      title: 'Minh họa Bài 4: Nhóm Thuốc Khứ Phong Thấp (Phát tán phong thấp)',
      src: '/assets/lectures/thuoc-yhct/bai-4/slide-01-img-1.jpeg',
      section: 'Phần 1: Đại cương Thuốc trừ thấp & Thuốc khứ phong thấp',
      notes: [
        'Thuốc trừ thấp phân làm 3 loại: (1) Thuốc phát tán phong thấp (khứ phong thấp), (2) Thuốc hóa thấp, (3) Thuốc lợi thấp.',
        'Thuốc khứ phong thấp chữa các chứng bệnh do Phong - Hàn - Thấp xâm nhập vào cơ thể gây ra (chứng Tý): VKDT, THK, đau dây TK ngoại biên, dị ứng nổi ban.',
      ],
      examTip: 'Nhớ khẩu quyết phối ngũ thuốc hoạt huyết khi trị phong thấp: "Trị phong tiên trị huyết, huyết hành phong tất diệt".',
    };

    const herbItems: SlideImageItem[] = BAI4_KHU_PHONG_THAP_HERBS.map((h) => ({
      id: h.id,
      slideNumber: h.slideNumber,
      title: `${h.order}. ${h.name} (${h.hanzi}) – ${h.scientificName}`,
      src: h.imageSrc,
      section: 'Phần 2: 11 Vị thuốc Trừ phong thấp thường dùng',
      notes: [
        `Bộ phận dùng: ${h.partUsed}`,
        `Tính vị & Quy kinh: ${h.natureTaste} • Quy kinh: ${h.meridians}.`,
        `Công năng: ${h.effects.join('; ')}.`,
        `Chủ trị: ${h.indications.join(' ')}`,
        `Liều lượng: ${h.dosage}${h.contraindications ? ` • Kiêng kỵ: ${h.contraindications}` : ''}.`,
        ...(h.specialNote ? [`⚠️ ${h.specialNote}`] : []),
      ],
      examTip: h.examTip,
    }));

    return [coverItem, ...herbItems];
  }, []);

  // Chuyển hóa 5 vị thuốc Bài 5 (Hóa thấp) thành SlideImageItem cho Gallery & Lightbox
  const bai5GalleryImages: SlideImageItem[] = useMemo(() => {
    const coverItem: SlideImageItem = {
      id: 'bai5-cover',
      slideNumber: 'Slide 25',
      title: 'Minh họa Bài 5: Nhóm Thuốc Hóa Thấp (Phương hương hóa thấp)',
      src: '/assets/lectures/thuoc-yhct/bai-5/slide-01-img-1.jpeg',
      section: 'Phần 1: Đại cương Thuốc hóa thấp',
      notes: [
        'Thuốc hóa thấp là những vị thuốc cay, thơm, tính ôn táo dùng để giải tỏa nội thấp ở Tỳ Vị.',
        'Công năng chính: Kiện tỳ hòa vị, hóa thấp, chữa các chứng ăn kém, mệt mỏi, đầy trướng bụng, nôn ói, tiêu chảy do thấp trệ.',
      ],
      examTip: 'Khi dùng thuốc hóa thấp luôn phối hợp Thuốc Lợi Thủy Thẩm Thấp (như Bạch phục linh) để đưa thấp ra ngoài qua đường tiểu.',
    };

    const herbItems: SlideImageItem[] = BAI5_HOA_THAP_HERBS.map((h) => ({
      id: h.id,
      slideNumber: h.slideNumber,
      title: `${h.order}. ${h.name} (${h.hanzi}) – ${h.scientificName}`,
      src: h.imageSrc,
      section: 'Phần 2: 5 Vị thuốc Hóa thấp tiêu biểu',
      notes: [
        `Bộ phận dùng: ${h.partUsed}`,
        `Tính vị & Quy kinh: ${h.natureTaste} • Quy kinh: ${h.meridians}.`,
        `Công năng: ${h.effects.join('; ')}.`,
        `Chủ trị: ${h.indications.join(' ')}`,
        `Liều lượng: ${h.dosage}${h.contraindications ? ` • Kiêng kỵ: ${h.contraindications}` : ''}.`,
        ...(h.specialNote ? [`⚠️ ${h.specialNote}`] : []),
      ],
      examTip: h.examTip,
    }));

    return [coverItem, ...herbItems];
  }, []);

  // Chuyển hóa 11 vị thuốc + 2 hình nhận diện Bài 6 (Lợi thủy trừ thấp) thành SlideImageItem cho Gallery & Lightbox
  const bai6GalleryImages: SlideImageItem[] = useMemo(() => {
    const herbItems: SlideImageItem[] = BAI6_ALL_HERBS.map((h) => ({
      id: h.id,
      slideNumber: h.slideNumber,
      title: `${h.order}. ${h.name} (${h.hanzi} – ${h.pinyin})`,
      src: h.imageSrc,
      section:
        h.subGroup === 'tieu-thung'
          ? 'Phần 2: Thuốc Lợi thủy tiêu thũng'
          : h.subGroup === 'thong-lam'
          ? 'Phần 3: Thuốc Lợi thủy thông lâm'
          : 'Phần 4: Thuốc Lợi thấp thoái hoàng',
      notes: [
        `Tên khoa học: ${h.scientificName}`,
        `Bộ phận dùng: ${h.partUsed}`,
        `Tính vị & Quy kinh: ${h.natureTaste} • Quy kinh: ${h.meridians}.`,
        `Công năng: ${h.effects.join('; ')}.`,
        `Ứng dụng chính: ${h.indications.join(' ')}`,
        `Liều dùng: ${h.dosage}${h.contraindications ? ` • Kiêng kỵ: ${h.contraindications}` : ''}.`,
      ],
      examTip: h.examTip,
    }));

    const extraItems: SlideImageItem[] = [
      {
        id: 'b6-slide12-compare',
        slideNumber: 'Slides 11 – 12',
        title: 'Phân biệt trực quan Bạch Phục Linh (Trái) vs Thổ Phục Linh (Phải)',
        src: '/assets/lectures/thuoc-yhct/bai-6/slide-12-phuc-linh-vs-tho-phuc-linh.png',
        section: 'Phần 2: Thuốc Lợi thủy tiêu thũng',
        notes: [
          'Bạch phục linh (bên trái): Nấm Poria cocos trắng xốp → Thuộc nhóm LỢI THỦY TRỪ THẤP (kiện Tỳ, an thần).',
          'Xích phục linh: Cùng nấm Poria cocos nhưng lớp thịt hồng/nâu đỏ sát vỏ → Thiên thanh lợi thấp nhiệt.',
          'Thổ phục linh (bên phải): Rễ cây Smilax glabra (họ Bách hợp) màu nâu đỏ → KHÁC HOÀN TOÀN nguồn gốc, thuộc nhóm THANH NHIỆT GIẢI ĐỘC (nhiệt tý, giang mai, ghẻ lở)!',
        ],
      },
      {
        id: 'b6-slide22-nuocsam',
        slideNumber: 'Slide 22',
        title: 'Hoạt động nhận diện Slide 22: Kể tên các vị thuốc trong hình (Mâm nước sâm)',
        src: '/assets/lectures/thuoc-yhct/bai-6/slide-22-ke-ten-vi-thuoc.png',
        section: 'Phần 3: Thuốc Lợi thủy thông lâm',
        notes: [
          'Ngọc mễ tu (Râu ngô) ở chính giữa • Xa tiền thảo (Mã đề) bó lá xanh phía dưới giữa • Bạch mao căn (Rễ tranh) góc dưới phải.',
          'Các vị đi kèm: Mía lau, Lá dứa, La hán quả, Hải tảo (Rong biển), Lá thuốc dòi, Đường phèn.',
        ],
      },
    ];

    return [...herbItems, ...extraItems];
  }, []);

  // Chuyển hóa 9 hình dược liệu gốc Bài 7 (Thuốc Tả Hạ) thành SlideImageItem cho Gallery & Lightbox
  const bai7GalleryImages: SlideImageItem[] = useMemo(() => {
    return BAI7_ALL_HERBS.filter((h) => Boolean(h.imageSrc)).map((h) => ({
      id: h.id,
      slideNumber: h.slideNumber,
      title: `${h.order}. ${h.name} (${h.hanzi} – ${h.pinyin})`,
      src: h.imageSrc!,
      section:
        h.subGroup === 'cong-ha'
          ? 'Phần II: Thuốc Công hạ'
          : h.subGroup === 'nhuan-ha'
          ? 'Phần III: Thuốc Nhuận hạ'
          : 'Phần IV: Thuốc Trục thủy',
      notes: [
        `Tên khoa học: ${h.scientificName}`,
        `Bộ phận dùng: ${h.partUsed}`,
        `Tính vị & Quy kinh: ${h.natureTaste} • Quy kinh: ${h.meridians}.`,
        `Công năng: ${h.effects.join('; ')}.`,
        `Liều dùng: ${h.dosage}${h.contraindications ? ` • Kiêng kỵ: ${h.contraindications}` : ''}.`,
      ],
      examTip: h.examTip,
    }));
  }, []);

  // Chuyển hóa Ảnh bìa + 13 vị thuốc Bài 10 (Thuốc Lý Khí) thành SlideImageItem cho Gallery & Lightbox
  const bai10GalleryImages: SlideImageItem[] = useMemo(() => {
    const coverItem: SlideImageItem = {
      id: 'bai10-cover',
      slideNumber: 'Slide 1',
      title: 'Minh họa Bài 10: Thuốc Lý Khí (Hành khí giải uất & Phá khí giáng nghịch)',
      src: '/assets/lectures/thuoc-yhct/bai-10/cover.jpeg',
      section: 'Phần I: Đại cương Thuốc Lý khí',
      notes: [
        'Thuốc Lý khí (理气药) có tác dụng chính là sơ thông và điều hòa khí cơ.',
        'Tính vị & quy kinh chung: Vị cay, đắng; tính ấm; mùi thơm; quy kinh Tỳ, Vị, Can, Phế.',
        'Phân nhóm gồm: Thuốc hành khí giải uất (7 vị) và Thuốc phá khí giáng nghịch (6 vị).',
      ],
      examTip: 'Nhớ câu kinh điển: "Khí là soái của huyết, khí hành thì huyết hành".',
    };
    const herbItems: SlideImageItem[] = BAI10_ALL_HERBS.map((h) => ({
      id: h.id,
      slideNumber: h.slideNumber,
      title: `${h.order}. ${h.name} (${h.hanzi})`,
      src: h.imageSrc,
      section: h.subGroup === 'hanh-khi' ? 'Phần II: Thuốc Hành khí giải uất' : 'Phần III: Thuốc Phá khí giáng nghịch',
      notes: [
        `Tên khoa học: ${h.scientificName}`,
        `Bộ phận dùng: ${h.partUsed}`,
        `Tính vị & Quy kinh: ${h.natureTaste} • Quy kinh: ${h.meridians}.`,
        `Tác dụng: ${h.effects.join('; ')}.`,
        `Chỉ định: ${h.indications.join(' ')}`,
        `Liều lượng: ${h.dosage}${h.contraindications ? ` • Kiêng kỵ: ${h.contraindications}` : ''}.`,
      ],
      examTip: h.examTip,
    }));
    return [coverItem, ...herbItems];
  }, []);

  // Chuyển hóa Ảnh bìa + 15 vị thuốc Bài 11 (Thuốc Hoạt Huyết Hóa Ứ) thành SlideImageItem cho Gallery & Lightbox
  const bai11GalleryImages: SlideImageItem[] = useMemo(() => {
    const coverItem: SlideImageItem = {
      id: 'bai11-cover',
      slideNumber: 'Slide 1',
      title: 'Minh họa Bài 11: Thuốc Hoạt Huyết Hóa Ứ (Hoạt huyết & Phá huyết)',
      src: '/assets/lectures/thuoc-yhct/bai-11/cover.jpeg',
      section: 'Phần I: Đại cương Thuốc Hoạt huyết hóa ứ',
      notes: [
        'Thuốc hoạt huyết hóa ứ (活血化瘀药) thông lợi huyết mạch, tiêu tán huyết ứ; nhóm lực đặc biệt mạnh gọi là phá huyết / trục ứ.',
        'Tính vị & quy kinh chung: Vị cay, đắng; tính ấm; quy kinh Tâm, Can.',
        'Cấm kỵ: (1) Huyết hư; (2) Phụ nữ có thai.',
      ],
      examTip: 'Phối ngũ cốt lõi (Slide 5): "Khí hành thì Huyết hành, Khí trệ thì Huyết ứ" ⇒ luôn phối cùng thuốc hành khí.',
    };
    const herbItems: SlideImageItem[] = BAI11_ALL_HERBS.map((h) => ({
      id: h.id,
      slideNumber: h.slideNumber,
      title: `${h.order}. ${h.name} (${h.hanzi})`,
      src: h.imageSrc,
      section: h.subGroup === 'hoat-huyet' ? 'Phần II: Thuốc Hoạt huyết' : 'Phần III: Thuốc Phá huyết',
      notes: [
        `Tên khoa học: ${h.scientificName}`,
        `Bộ phận dùng: ${h.partUsed}`,
        `Tính vị & Quy kinh: ${h.natureTaste} • Quy kinh: ${h.meridians}.`,
        `Tác dụng: ${h.effects.join('; ')}.`,
        `Chỉ định: ${h.indications.join(' ')}`,
        `Liều lượng: ${h.dosage}${h.contraindications ? ` • Kiêng kỵ: ${h.contraindications}` : ''}.`,
      ],
      examTip: h.examTip,
    }));
    return [coverItem, ...herbItems];
  }, []);

  const bai12GalleryImages: SlideImageItem[] = useMemo(() => {
    const herbBySlide: Record<number, (typeof BAI12_ALL_HERBS)[number]> = {
      6: BAI12_ALL_HERBS[0],
      7: BAI12_ALL_HERBS[1],
      8: BAI12_ALL_HERBS[3],
      9: BAI12_ALL_HERBS[4],
      10: BAI12_ALL_HERBS[2],
      11: BAI12_ALL_HERBS[7],
      12: BAI12_ALL_HERBS[5],
      13: BAI12_ALL_HERBS[6],
      14: BAI12_ALL_HERBS[8],
    };
    const metaBySlide: Record<number, { title: string; section: string; notes: string[]; examTip?: string }> = {
      1: {
        title: 'Thuốc Bình Can Tức Phong (GV: ThS.BS.CK2 Trần Minh Quang)',
        section: 'Phần I: Đại cương Thuốc Bình Can Tức Phong',
        notes: [
          'BM Bệnh học điều trị Đông Tây Y kết hợp – Khoa Y Dược Cổ truyền, ĐH Y khoa Phạm Ngọc Thạch.',
          'Nhóm dược liệu trị "Nội phong" (Can phong) với tác dụng chính: Trấn kinh, Tiềm dương.',
        ],
      },
      2: {
        title: 'Bản chất của Bình Can Tức Phong: Trấn Kinh & Tiềm Dương',
        section: 'Phần I: Đại cương Thuốc Bình Can Tức Phong',
        notes: [
          '3 cơ chế sinh Nội phong: (1) Nhiệt cực sinh phong → Sốt cao, co giật cấp; (2) Thận âm hư → Can dương vượng (nhức đầu, chóng mặt, tiền mãn kinh); (3) Huyết hư → Tay chân run rẩy, co giật mạn tính.',
        ],
        examTip: 'Ngoại phong (Phong hàn, Phong nhiệt) TUYỆT ĐỐI KHÔNG dùng nhóm này đơn độc — phải dùng thuốc Giải biểu.',
      },
      3: {
        title: 'Ma trận lâm sàng: Phân loại theo Tính vị (Hàn lương – Bình – Ôn nhiệt)',
        section: 'Phần I: Đại cương Thuốc Bình Can Tức Phong',
        notes: [
          'Tính Hàn Lương (Chứng Nhiệt): Câu đằng, Thuyền thoái, Địa long.',
          'Tính Bình (Cả Hàn & Nhiệt): Cương tàm, Thiên ma, Toàn yết, Tang ký sinh.',
          'Tính Ôn Nhiệt (Chứng Hàn): Ngô công, Bạch tật lê (sao đen).',
        ],
      },
      4: {
        title: 'Phân nhóm: Bình Can Tiềm Dương vs Tức Phong Chỉ Kinh',
        section: 'Phần I: Đại cương Thuốc Bình Can Tức Phong',
        notes: [
          'Bình Can Tiềm Dương: Thận âm hư → Can dương thượng cang; dược liệu khoáng vật, vỏ động vật (tính nặng – trọng trấn giáng khí).',
          'Tức Phong Chỉ Kinh: Nhiệt cực / Huyết hư sinh phong; côn trùng, động vật quy kinh Can (thông kinh hoạt lạc, trấn kinh).',
        ],
      },
      5: {
        title: 'Nguyên tắc Phối ngũ Kinh điển',
        section: 'Phần I: Đại cương Thuốc Bình Can Tức Phong',
        notes: [
          '+ Nhiệt cực → Thanh nhiệt tả hỏa (Thạch cao, Trúc lịch); + Huyết hư → Bổ huyết (Thục địa, Bạch thược, Đương quy).',
          '+ Âm hư → Bổ âm (Kỷ tử, Miết giáp); + Động kinh/Mất ngủ → An thần trọng trấn (Mẫu lệ, Long cốt); + Đau khớp/Thần kinh → Thông kinh hoạt lạc (Tế tân, Uy linh tiên, Tần giao).',
        ],
      },
      15: {
        title: 'Phân tích Cặp Vị Thuốc Lâm Sàng: Ngô Công vs. Toàn Yết',
        section: 'Phần III: So sánh & Phối ngũ Trị bản',
        notes: [
          'Ngô công (Tính ấm): Lực tẩu tán, thông lạc MẠNH HƠN (bệnh mạn tính, phong thấp ngoan tê, bế tắc kinh lạc sâu).',
          'Toàn yết (Tính bình): Lực tức phong, trấn kinh, trừ ngoan phong TRỘI HƠN (cấp tính, co giật cấp, trúng phong đàm nhiệt).',
        ],
        examTip: 'Bài thuốc phối hợp cả hai vị: CHỈ KINH TÁN — tăng tối đa hiệu quả chống co giật, thông lạc giảm đau.',
      },
      16: {
        title: 'Nghệ thuật Phối ngũ: Trị Tiêu Tắc Phải Trị Bản',
        section: 'Phần III: So sánh & Phối ngũ Trị bản',
        notes: [
          'Can phong nội động chỉ là NGỌN. Tùy gốc bệnh: Âm hư/Can dương kháng → Bổ âm tiềm dương; Nhiệt cực → Thanh nhiệt tả hỏa; Đàm nhiệt tắc nghẽn → Hóa đàm khai khiếu (Trúc nhự, Bán hạ chế); Động kinh/Mất ngủ → An thần trọng trấn.',
        ],
      },
      17: {
        title: 'Nguyên tắc Bào chế & Kiêng kỵ Lâm sàng',
        section: 'Phần IV: Bào chế & An toàn Lâm sàng',
        notes: [
          'Tiên sắc 15–20p: Khoáng vật, vỏ giáp xác nặng (Mẫu lệ, Thạch quyết minh đập vụn).',
          'Hậu hạ 5–10p cuối: Vị nhạy nhiệt (Câu đằng). Giảm độc: Ngô công, Cương tàm sao tẩm đúng quy trình.',
        ],
        examTip: 'Thận trọng tân dịch khô kiệt (hạn chế Ôn Nhiệt đơn độc) và phụ nữ có thai (cấm Toàn yết, Ngô công, Thuyền thoái, thận trọng Địa long).',
      },
      18: {
        title: 'Tổng kết An toàn & Quản lý Rủi ro Lâm sàng (3 Protocols)',
        section: 'Phần IV: Bào chế & An toàn Lâm sàng',
        notes: [
          'Protocol 1: Phụ nữ có thai tuyệt đối cấm Ngô công, Toàn yết, Thuyền thoái, Bạch tật lê.',
          'Protocol 2: Thể Âm hư / Huyết hư sinh phong tránh dùng đơn độc Ôn/Nhiệt, phải phối Bổ Âm/Huyết.',
          'Protocol 3: Ngô công max 6g/ngày (bỏ đầu đuôi); Toàn yết max 4 con/8 đuôi (ngâm xả sạch muối).',
        ],
      },
    };
    return Array.from({ length: 18 }, (_, i) => {
      const n = i + 1;
      const file = `/assets/lectures/thuoc-yhct/bai-12/slide-${String(n).padStart(2, '0')}.jpg`;
      const herb = herbBySlide[n];
      if (herb) {
        return {
          id: herb.id,
          slideNumber: `Slide ${n}`,
          title: `${herb.order}. ${herb.name} (${herb.hanzi})`,
          src: file,
          section: 'Phần II: 9 Vị Thuốc Bình Can Tức Phong',
          notes: [
            `Tên khoa học: ${herb.scientificName}`,
            `Tính vị & Quy kinh: ${herb.natureTaste} • Quy kinh: ${herb.meridians}.`,
            `Công năng: ${herb.effects.join('; ')}.`,
            `Chỉ định: ${herb.indications.join(' ')}`,
            `Liều dùng: ${herb.dosage}${herb.contraindications ? ` • Kiêng kỵ: ${herb.contraindications}` : ''}`,
          ],
          examTip: herb.examTip,
        };
      }
      const meta = metaBySlide[n];
      return {
        id: `b12-slide-${n}`,
        slideNumber: `Slide ${n}`,
        title: meta.title,
        src: file,
        section: meta.section,
        notes: meta.notes,
        examTip: meta.examTip,
      };
    });
  }, []);

  const bai13GalleryImages: SlideImageItem[] = useMemo(() => {
    const herbBySlide: Record<number, (typeof BAI13_ALL_HERBS)[number]> = {
      17: BAI13_ALL_HERBS[0],
      18: BAI13_ALL_HERBS[1],
      19: BAI13_ALL_HERBS[2],
      21: BAI13_ALL_HERBS[3],
      23: BAI13_ALL_HERBS[7],
      24: BAI13_ALL_HERBS[8],
      25: BAI13_ALL_HERBS[9],
      26: BAI13_ALL_HERBS[11],
      29: BAI13_ALL_HERBS[12],
      30: BAI13_ALL_HERBS[13],
    };
    const metaBySlide: Record<number, { title: string; section: string; notes: string[]; examTip?: string }> = {
      1: {
        title: 'Thuốc Cầm Máu (Chỉ Huyết) – GV: ThS.BS.CK2 Trần Minh Quang',
        section: 'Phần I: Danh pháp & Đại cương Chỉ huyết',
        notes: ['Bộ môn Bệnh học và Điều trị Đông - Tây y kết hợp, Khoa Y Dược Cổ truyền, ĐH Y khoa Phạm Ngọc Thạch.'],
      },
      2: {
        title: 'Phương Trình Danh Pháp Tổng Quát Dược Liệu',
        section: 'Phần I: Danh pháp Dược liệu',
        notes: ['Tên Dược Liệu = [BỘ PHẬN DÙNG] + [CHI] + [LOÀI] + [TÁC GIẢ] + [PHÂN LOÀI].'],
      },
      3: {
        title: 'Từ Vựng Giải Phẫu: Hệ Gốc & Thân',
        section: 'Phần I: Danh pháp Dược liệu',
        notes: ['Radix (Rễ), Rhizoma (Thân rễ, củ), Cortex (Vỏ thân/rễ), Lignum (Gỗ, lõi gỗ).'],
      },
      4: {
        title: 'Từ Vựng Giải Phẫu: Hệ Tán & Cơ Quan Sinh Sản',
        section: 'Phần I: Danh pháp Dược liệu',
        notes: ['Herba (Toàn cây trên mặt đất), Folium (Lá), Flos (Hoa), Fructus (Quả), Pericarpium (Vỏ quả), Semen (Hạt).'],
      },
      5: {
        title: 'Tên Chi (Genus): Cội Nguồn Huyết Thống',
        section: 'Phần I: Danh pháp Dược liệu',
        notes: ['Chữ cái đầu VIẾT HOA, in nghiêng. VD: Panax (pan + akos = chữa bách bệnh), Glycyrrhiza (glykys + rhiza = rễ ngọt).'],
      },
      6: {
        title: 'Biểu Định Loài (Species): Ma Trận Đặc Tính',
        section: 'Phần I: Danh pháp Dược liệu',
        notes: ['Viết thường, in nghiêng: Màu sắc (alba, rubra, nigra, lutea), Hình thái (grandiflorus, microphylla), Địa lý (vietnamensis), Công dụng (somnifera, officinalis).'],
      },
      7: {
        title: 'Dấu Ấn Pháp Lý: Tác Giả & Phân Loài',
        section: 'Phần I: Danh pháp Dược liệu',
        notes: ['Tác giả viết hoa chữ đầu, KHÔNG in nghiêng (L. = Carl Linnaeus). Ký hiệu subsp., var., f. không nghiêng + tên biến thể in nghiêng.'],
      },
      8: {
        title: 'Từ Công Thức Nguyên Lý đến Dược Điển Thực Tế',
        section: 'Phần I: Danh pháp Dược liệu',
        notes: ['Áp dụng hệ thống mã hóa màu sắc để giải phẫu 4 vị thuốc tiêu biểu trong YHCT.'],
      },
      9: {
        title: 'Ví dụ 01: Vị thuốc Bạch Thược (Radix Paeoniae lactiflorae)',
        section: 'Phần I: Danh pháp Dược liệu',
        notes: ['Radix (Rễ củ) + Paeoniae (Chi Mẫu đơn/Thược dược) + lactiflorae (Hoa màu trắng sữa — Paeonia lactiflora Pall.).'],
      },
      10: {
        title: 'Ví dụ 02: Vị thuốc Sâm Ngọc Linh (Radix et Rhizoma Panacis vietnamensis)',
        section: 'Phần I: Danh pháp Dược liệu',
        notes: ['Đa bộ phận (Rễ và thân rễ) + Chi Nhân sâm + Đặc hữu Việt Nam (Panax vietnamensis Ha et Grushv.).'],
      },
      11: {
        title: 'Ví dụ 03: Vị thuốc Trần Bì (Pericarpium Citri reticulatae)',
        section: 'Phần I: Danh pháp Dược liệu',
        notes: ['Vỏ quả ngoài của quả quýt (Citrus reticulata Blanco) nơi chứa túi tinh dầu cấu trúc mắt lưới.'],
      },
      12: {
        title: 'Ví dụ 04: Vị thuốc Hoàng Liên – Danh pháp rút gọn (Rhizoma Coptidis)',
        section: 'Phần I: Danh pháp Dược liệu',
        notes: ['Thân rễ của các loài thuộc chi Coptis — không chỉ định tên loài cụ thể khi dùng chung nhiều loài cùng chi.'],
      },
      13: {
        title: 'Ý Nghĩa Thực Tiễn của Hệ Thống Danh Pháp',
        section: 'Phần I: Danh pháp Dược liệu',
        notes: ['Đồng nhất nguồn gốc (tránh đồng danh dị vật / đồng vật dị danh), Pháp lý & Kiểm nghiệm Dược điển, Cầu nối Hiện đại (PubMed, Cochrane).'],
      },
      14: {
        title: '2 Mô Hình Khái Niệm: Đóng Cửa (YHHĐ) vs Dẫn Dòng (YHCT)',
        section: 'Phần I: Đại cương Chỉ huyết',
        notes: ['YHHĐ (The Dam): Bít kín tổn thương thành mạch (Hemostasis). YHCT (The River Guide): Lập lại cân bằng tạng phủ, đưa huyết về kinh mạch.'],
        examTip: 'Đặc thù YHCT: "Chỉ huyết bất lưu ứ" — dùng thuốc hoạt huyết để chỉ huyết, khứ ứ sinh tân, không để lại huyết khối.',
      },
      15: {
        title: 'Đại cương: Chảy máu do máu thoát quản (3 thể bệnh)',
        section: 'Phần I: Đại cương Chỉ huyết',
        notes: [
          'Sung huyết (Huyết ứ) → Khứ ứ chỉ huyết (bắt buộc phối Hoạt huyết); Viêm nhiễm (Huyết nhiệt) → Thanh nhiệt / Lương huyết chỉ huyết; Tỳ hư (Khí hư) → Kiện tỳ nhiếp huyết (thoát dương cấp cứu Bổ khí huyết như Sâm).',
        ],
      },
      16: {
        title: 'Nhóm 1: Khứ Ứ Chỉ Huyết (Thuốc Trị Sung Huyết)',
        section: 'Phần II: Khứ ứ chỉ huyết & Sao than',
        notes: ['Tam thất, Bạch cập, Ngẫu tiết, Bồ hoàng, Bách thảo sương (sao than), Tông lư (sao than), Huyết dư (sao than).'],
      },
      20: {
        title: 'Nhóm Thu Liễm & Chế Phẩm "Sao Than" (Huyết dư, Tông lư, Bách thảo sương)',
        section: 'Phần II: Khứ ứ chỉ huyết & Sao than',
        notes: [
          'Huyết dư (Crinis Carbonisatus – 6–12g): kỵ tóc sống. Tông lư (Petiolus Trachycarpi – 4–12g): cấm khi còn ứ trệ tránh "bế môn lưu khấu". Bách thảo sương (Pulvis Fumi Carbonisatus – 2–4g): cấm than bùn/cao su.',
        ],
      },
      22: {
        title: 'Nhóm 2: Lương Huyết Chỉ Huyết (Thuốc Trị Viêm Nhiễm / Nhiệt Độc)',
        section: 'Phần III: Lương huyết chỉ huyết',
        notes: ['Nguyên lý Bức Huyết Vọng Hành: làm mát huyết để cầm máu. Gồm Trắc bách diệp, Hoa hòe, Bạch mao căn, Tây thảo, Cỏ nhọ nồi.'],
      },
      27: {
        title: 'Phân biệt 3 vị Lương Huyết đặc thù: Cỏ nhọ nồi – Tây thảo – Rễ cỏ tranh',
        section: 'Phần III: Lương huyết chỉ huyết',
        notes: [
          'Cỏ nhọ nồi: vừa thanh vừa bổ Can Thận âm; Tây thảo: kèm huyết ứ & đau nhức; Rễ cỏ tranh: kèm thấp nhiệt & lợi niệu thông lâm.',
        ],
      },
      28: {
        title: 'Nhóm 3: Kiện Tỳ Nhiếp Huyết / Ôn Kinh (Thuốc Trị Khí Hư, Hư Hàn)',
        section: 'Phần IV: Kiện tỳ nhiếp huyết / Ôn kinh',
        notes: ['Tỳ hư không thống huyết: tuyệt đối không dùng lương huyết hay khứ ứ. Phối thuốc Bổ Khí (Bổ Trung Ích Khí) + Ô tặc cốt, Ngải cứu.'],
      },
      31: {
        title: 'Nguyên Tắc Cốt Lõi Trên Lâm Sàng (Tiêu vs Bản, Khí – Huyết, 3 Đại Kỵ)',
        section: 'Phần V: Nguyên tắc lâm sàng',
        notes: [
          'Cấp tắc trị tiêu, hoãn tắc trị bản. Khí là soái của huyết (xuất huyết nặng phối Sâm, Hoàng kỳ). Đại kỵ: Có thai (cấm Sinh Bồ hoàng, Tam thất), Nhiệt vs Hàn, Bế môn lưu khấu.',
        ],
      },
    };
    return Array.from({ length: 31 }, (_, i) => {
      const n = i + 1;
      const file = `/assets/lectures/thuoc-yhct/bai-13/slide-${String(n).padStart(2, '0')}.jpg`;
      const herb = herbBySlide[n];
      if (herb) {
        return {
          id: `b13-slide-${n}-${herb.id}`,
          slideNumber: `Slide ${n}`,
          title: `${herb.order}. ${herb.name} (${herb.hanzi})`,
          src: file,
          section:
            herb.subGroup === 'khu-u'
              ? 'Phần II: Khứ ứ chỉ huyết & Sao than'
              : herb.subGroup === 'luong-huyet'
              ? 'Phần III: Lương huyết chỉ huyết'
              : 'Phần IV: Kiện tỳ nhiếp huyết / Ôn kinh',
          notes: [
            `Danh pháp khoa học: ${herb.scientificName}`,
            `Tính vị & Quy kinh: ${herb.natureTaste} • Quy kinh: ${herb.meridians}.`,
            `Tác dụng: ${herb.effects.join('; ')}.`,
            `Liều dùng: ${herb.dosage}${herb.contraindications ? ` • Kiêng kỵ: ${herb.contraindications}` : ''}`,
          ],
          examTip: herb.examTip,
        };
      }
      const meta = metaBySlide[n];
      return {
        id: `b13-slide-${n}`,
        slideNumber: `Slide ${n}`,
        title: meta.title,
        src: file,
        section: meta.section,
        notes: meta.notes,
        examTip: meta.examTip,
      };
    });
  }, []);

  const bai14GalleryImages: SlideImageItem[] = useMemo(() => {
    const slideTitles: Record<number, { title: string; section: string; notes: string[]; examTip?: string }> = {
      1: {
        title: 'Thuốc Y Học Cổ Truyền – GV: TS.DS. Khưu Mỹ Lệ',
        section: 'Phần I: Đại cương Thuốc Tiêu Thực',
        notes: ['Trường ĐH Y khoa Phạm Ngọc Thạch – Khoa Y Dược Cổ Truyền.'],
      },
      2: {
        title: 'Bài 14: Thuốc Tiêu Thực',
        section: 'Phần I: Đại cương Thuốc Tiêu Thực',
        notes: ['6 vị thuốc chính: Đạo nha, Kê nội kim, Mạch nha, Sơn tra, Thần khúc, La bặc tử.'],
      },
      3: {
        title: 'Mục tiêu học tập Thuốc Tiêu Thực',
        section: 'Phần I: Đại cương Thuốc Tiêu Thực',
        notes: ['Định nghĩa, tác dụng, lưu ý sử dụng và chi tiết nguồn gốc, tính vị, quy kinh, liều dùng, kiêng kỵ của 6 vị thuốc.'],
      },
      4: {
        title: 'Định nghĩa Thuốc Tiêu Thực',
        section: 'Phần I: Đại cương Thuốc Tiêu Thực',
        notes: ['Giúp tiêu hóa thức ăn bị ứ trệ (thuộc thực chứng); nếu tỳ vị hư (hư chứng) dùng thuốc kiện tỳ.'],
      },
      5: {
        title: 'Tác dụng & Triệu chứng lâm sàng',
        section: 'Phần I: Đại cương Thuốc Tiêu Thực',
        notes: ['Tiêu hóa thức ăn ứ trệ + Khai vị ăn ngon; trị bụng đầy trướng, chướng hơi, buồn nôn, ợ chua, đau bụng, tiêu chảy.'],
      },
      6: {
        title: 'Chú ý khi sử dụng & 3 Thể phối ngũ lâm sàng',
        section: 'Phần I: Đại cương Thuốc Tiêu Thực',
        notes: [
          'Nhóm thuốc trị triệu chứng (phần ngọn), phải kết hợp thuốc trị nguyên nhân: kèm khí trệ phối Hành khí; táo bón phối Tả hạ; tỳ vị hư phối Bổ khí kiện tỳ.',
        ],
      },
      7: {
        title: 'Đặc điểm chung của các vị thuốc Tiêu thực',
        section: 'Phần I: Đại cương Thuốc Tiêu Thực',
        notes: ['Vị chua, mặn hoặc ngọt; Tính ấm (ôn) hoặc bình (không có tính lạnh); Quy kinh Tỳ và Vị; Công năng tiêu thực hóa tích, khai vị.'],
      },
      8: {
        title: '1. Đạo nha (Fructus Oryzae germinatus)',
        section: 'Phần II: 6 Vị Thuốc Tiêu Thực',
        notes: ['Hạt lúa tẻ nảy mầm 0,5 cm; Ngọt, ấm; Tỳ, Vị; 12–16 g/ngày; tiêu thực hóa tích & khai vị.'],
        examTip: BAI14_ALL_HERBS[0].examTip,
      },
      9: {
        title: '2. Mạch nha (Fructus Hordei germinatus)',
        section: 'Phần II: 6 Vị Thuốc Tiêu Thực',
        notes: ['Hạt lúa mạch nảy mầm; Mặn, bình; Tỳ, Vị; 12–16 g/ngày; tiêu miến/sữa/hoa quả, cai sữa, thúc đẻ; kiêng thai phụ/đang cho con bú.'],
        examTip: BAI14_ALL_HERBS[1].examTip,
      },
      10: {
        title: 'So sánh Mạch nha và Đạo nha',
        section: 'Phần II: 6 Vị Thuốc Tiêu Thực',
        notes: ['Mạch nha tiêu thực mạnh hơn (nhập khẩu); Đạo nha kiện vị dưỡng tỳ ưu việt cho người tỳ vị hư yếu (thuốc Nam sẵn có).'],
      },
      11: {
        title: '3. Kê nội kim – Nguồn gốc, Tính vị, Công năng',
        section: 'Phần II: 6 Vị Thuốc Tiêu Thực',
        notes: ['Màng mề gà (Corium Stomachicum Galli); Ngọt, bình; Tỳ, Vị; tiêu thực hóa tích, kiện vị, cầm tiêu chảy, sáp niệu.'],
      },
      12: {
        title: '3. Kê nội kim – Chủ trị & Liều dùng (8–12 g/ngày)',
        section: 'Phần II: 6 Vị Thuốc Tiêu Thực',
        notes: ['Tích trệ thực vật (rau củ), đái dầm, sỏi bàng quang, đốt than rắc mụn nhọt, phối Kim tiền thảo chữa sỏi mật.'],
        examTip: BAI14_ALL_HERBS[2].examTip,
      },
      13: {
        title: '4. Sơn tra – Nguồn gốc, Tính vị, Liều dùng (8–20 g/ngày)',
        section: 'Phần II: 6 Vị Thuốc Tiêu Thực',
        notes: ['Quả chín Sơn tra TQ / VN; Chua, ngọt, ấm; Tỳ, Vị, Can; kỵ người tỳ vị hư nhược không tích trệ.'],
      },
      14: {
        title: '4. Sơn tra – 4 Nhóm chủ trị',
        section: 'Phần II: 6 Vị Thuốc Tiêu Thực',
        notes: ['Tiêu thịt/dầu/sữa (phối Thanh bì, Mộc hương), khử ứ thông kinh, bình can hạ áp (mạch vành), bổ khí tăng đề kháng.'],
        examTip: BAI14_ALL_HERBS[3].examTip,
      },
      15: {
        title: '5. Thần khúc – Bản chất, Lục Thần Khúc & Tính vị',
        section: 'Phần II: 6 Vị Thuốc Tiêu Thực',
        notes: ['Bánh thuốc lên men (Lục Thần Khúc 6 vị); Cay, ngọt, ấm; Tỳ, Vị; tiêu hóa thức ăn, kiện tỳ, thông sữa.'],
      },
      16: {
        title: '5. Thần khúc – Chủ trị, Liều dùng & Bào chế mùa hè',
        section: 'Phần II: 6 Vị Thuốc Tiêu Thực',
        notes: ['12–16 g/ngày; tiêu ứ sữa sau sinh; chế biến tốt nhất vào mùa hè để dễ lên men, giàu men thủy phân & tinh dầu.'],
        examTip: BAI14_ALL_HERBS[4].examTip,
      },
      17: {
        title: '6. La bặc tử (Semen Raphani sativi)',
        section: 'Phần II: 6 Vị Thuốc Tiêu Thực',
        notes: ['Hạt cải củ; Ngọt, bình; Phế, Tỳ; 6–12 g/ngày sao đập vỡ nhỏ; hóa đàm giáng khí, tiêu thịt (phối Chỉ xác), lợi niệu.'],
        examTip: BAI14_ALL_HERBS[5].examTip,
      },
    };
    return Array.from({ length: 17 }, (_, i) => {
      const n = i + 1;
      const meta = slideTitles[n];
      return {
        id: `b14-slide-${n}`,
        slideNumber: `Slide ${n}`,
        title: meta.title,
        src: `/assets/lectures/thuoc-yhct/bai-14/slide-${String(n).padStart(2, '0')}.jpg`,
        section: meta.section,
        notes: meta.notes,
        examTip: meta.examTip,
      };
    });
  }, []);

  const bai15GalleryImages: SlideImageItem[] = useMemo(() => {
    const herbSlides: Record<number, (typeof BAI15_ALL_HERBS)[number]> = {
      24: BAI15_ALL_HERBS[0],
      25: BAI15_ALL_HERBS[0],
      26: BAI15_ALL_HERBS[1],
      27: BAI15_ALL_HERBS[1],
      28: BAI15_ALL_HERBS[2],
      29: BAI15_ALL_HERBS[3],
      30: BAI15_ALL_HERBS[4],
      31: BAI15_ALL_HERBS[5],
      32: BAI15_ALL_HERBS[5],
      33: BAI15_ALL_HERBS[6],
      34: BAI15_ALL_HERBS[6],
      36: BAI15_ALL_HERBS[7],
      37: BAI15_ALL_HERBS[7],
      38: BAI15_ALL_HERBS[8],
      39: BAI15_ALL_HERBS[8],
      40: BAI15_ALL_HERBS[9],
      41: BAI15_ALL_HERBS[9],
      42: BAI15_ALL_HERBS[10],
      43: BAI15_ALL_HERBS[10],
      51: BAI15_ALL_HERBS[11],
      52: BAI15_ALL_HERBS[11],
      53: BAI15_ALL_HERBS[12],
      54: BAI15_ALL_HERBS[12],
      55: BAI15_ALL_HERBS[13],
      56: BAI15_ALL_HERBS[13],
      57: BAI15_ALL_HERBS[14],
      58: BAI15_ALL_HERBS[14],
      59: BAI15_ALL_HERBS[15],
      60: BAI15_ALL_HERBS[16],
      62: BAI15_ALL_HERBS[17],
      63: BAI15_ALL_HERBS[18],
    };
    const introTitles: Record<number, { title: string; section: string; notes: string[]; examTip?: string }> = {
      18: { title: 'Bài 15: Thuốc Hoá Đàm (Ôn hoá hàn đàm, Thanh hoá nhiệt đàm)', section: 'Phần I: Đại cương', notes: ['GV: TS.DS. Khưu Mỹ Lệ.'] },
      19: { title: 'Mục tiêu Thuốc Hoá Đàm', section: 'Phần I: Đại cương', notes: ['Định nghĩa, tác dụng, lưu ý và 2 nhóm Thanh hoá nhiệt đàm – Ôn hoá hàn đàm.'] },
      20: { title: 'Định nghĩa Thuốc Hoá Đàm', section: 'Phần I: Đại cương', notes: ['Chữa các chứng bệnh do đàm trọc; phối thuốc theo nguyên nhân, vị trí và tính chất bệnh.'] },
      21: { title: '3 Tác dụng của Thuốc Hoá Đàm', section: 'Phần I: Đại cương', notes: ['Trừ đàm chữa ho; Chữa hôn mê do đàm mê tâm khiếu (thoát đàm); Chữa hạch lao cổ, nách, bẹn (hoá đàm nhuyễn kiên).'] },
      22: { title: 'Phân loại & Kiêng kỵ Thuốc Hoá Đàm', section: 'Phần I: Đại cương', notes: ['Thanh hoá nhiệt đàm (mát/lạnh) không dùng cho người dương hư; Ôn hoá hàn đàm (ấm/nóng) không dùng Bán hạ, Nam tinh, Tạo giác cho người âm hư.'] },
      23: { title: 'Đại cương: Thuốc Thanh Hoá Nhiệt Đàm', section: 'Phần II: Thanh hoá nhiệt đàm', notes: ['Sốt cao hôn mê co giật; đờm vàng đặc khó khạc, mắt đỏ, miệng họng khô, rêu vàng, mạch hoạt sác.'] },
      35: { title: 'Đại cương: Thuốc Ôn Hoá Hàn Đàm', section: 'Phần III: Ôn hoá hàn đàm', notes: ['Tỳ vị dương hư sinh đàm; ở phế gây ho suyễn; ở kinh lạc gây sưng đau khớp; ở thịt gây bệnh âm trở.'] },
      44: { title: 'Thuốc Chỉ Khái Bình Suyễn', section: 'Phần I: Đại cương Chỉ khái', notes: ['Nhóm thuốc giảm/hết cơn ho và bình suyễn.'] },
      45: { title: 'Mục tiêu Thuốc Chỉ Khái Bình Suyễn', section: 'Phần I: Đại cương Chỉ khái', notes: ['Phân biệt Thanh phế chỉ khái và Ôn phế chỉ khái.'] },
      46: { title: 'Định nghĩa Thuốc Chỉ Khái', section: 'Phần I: Đại cương Chỉ khái', notes: ['Thuộc phế là chính; ho và đàm có quan hệ mật thiết.'] },
      47: { title: 'Tác dụng chung Thuốc Chỉ Khái Bình Suyễn', section: 'Phần I: Đại cương Chỉ khái', notes: ['Chữa ho, hen suyễn khó thở, trừ đờm.'] },
      48: { title: 'Chú ý khi sử dụng & Cách sắc', section: 'Phần I: Đại cương Chỉ khái', notes: ['Thuốc hạt (Hạnh nhân, Tô tử, La bặc tử) giã nhỏ khi sắc; loại có lông (Tỳ bà diệp) bọc vải sắc.'] },
      49: { title: 'Cấm kỵ Thuốc Chỉ Khái Bình Suyễn', section: 'Phần I: Đại cương Chỉ khái', notes: ['Người tiêu chảy không dùng Hạnh nhân; Bệnh sởi lúc bắt đầu mọc hay đang mọc ban KHÔNG dùng thuốc chữa ho.'] },
      50: { title: 'Đại cương: Thuốc Ôn Phế Chỉ Khái', section: 'Phần IV: Chỉ khái bình suyễn', notes: ['Ho đờm lỏng dễ khạc, mặt hơi nề, sợ gió, rêu lưỡi trắng trơn; ho ngày nặng đêm nhẹ.'] },
      61: { title: 'Đại cương: Thuốc Thanh Phế Chỉ Khái', section: 'Phần IV: Chỉ khái bình suyễn', notes: ['Táo nhiệt tổn thương phế khí: ho khan, đờm dính, mặt đỏ, miệng khát, đại tiện táo, lưỡi vàng dày.'] },
      64: { title: 'Kết luận toàn bài', section: 'Phần V: Tổng kết', notes: ['Thuốc tiêu thực; Thuốc hoá đàm (Ôn hoá hàn đàm, Thanh hoá nhiệt đàm); Thuốc chỉ khái bình suyễn (Ôn phế, Thanh phế).'] },
      65: { title: 'Tài liệu tham khảo', section: 'Phần V: Tổng kết', notes: ['Nguyễn Nhược Kim & Hoàng Minh Chung (2009); Dược điển VN V (2017); Đỗ Tất Lợi (2004).'] },
      66: { title: 'Cảm ơn – TS.DS. Khưu Mỹ Lệ', section: 'Phần V: Tổng kết', notes: ['Khoa Y Dược Cổ Truyền – ĐH Y khoa Phạm Ngọc Thạch.'] },
    };
    return Array.from({ length: 49 }, (_, i) => {
      const n = 18 + i;
      const file = `/assets/lectures/thuoc-yhct/bai-15/slide-${String(n).padStart(2, '0')}.jpg`;
      const herb = herbSlides[n];
      if (herb) {
        return {
          id: `b15-slide-${n}-${herb.id}`,
          slideNumber: `Slide ${n}`,
          title: `${herb.order}. ${herb.name} (${herb.hanzi})`,
          src: file,
          section:
            herb.subGroup === 'thanh-hoa-nhiet-dam'
              ? 'Phần II: Thanh hoá nhiệt đàm'
              : herb.subGroup === 'on-hoa-han-dam'
              ? 'Phần III: Ôn hoá hàn đàm'
              : herb.subGroup === 'on-phe-chi-khai'
              ? 'Phần IV.A: Ôn phế chỉ khái'
              : 'Phần IV.B: Thanh phế chỉ khái',
          notes: [
            `Nguồn gốc: ${herb.scientificName}`,
            `Tính vị & Quy kinh: ${herb.natureTaste} • Quy kinh: ${herb.meridians}.`,
            `Công năng: ${herb.effects.join('; ')}.`,
            `Liều dùng: ${herb.dosage}${herb.contraindications ? ` • Kiêng kỵ: ${herb.contraindications}` : ''}`,
          ],
          examTip: herb.examTip,
        };
      }
      const meta = introTitles[n];
      return {
        id: `b15-slide-${n}`,
        slideNumber: `Slide ${n}`,
        title: meta.title,
        src: file,
        section: meta.section,
        notes: meta.notes,
        examTip: meta.examTip,
      };
    });
  }, []);

  const bai16GalleryImages = useMemo<SlideImageItem[]>(() => {
    const herbSlides: Record<number, (typeof BAI16_ALL_HERBS)[number]> = {
      14: BAI16_ALL_HERBS[0],
      15: BAI16_ALL_HERBS[1],
      16: BAI16_ALL_HERBS[2],
      17: BAI16_ALL_HERBS[3],
    };
    const slideMeta: Record<number, { title: string; section: string; notes: string[]; examTip?: string }> = {
      1: {
        title: 'Thuốc Khai Khiếu: Đại cương & Ứng dụng Lâm sàng',
        section: 'Phần I: Đại cương',
        notes: ['GV: ThS.BS.CK2 Trần Minh Quang • Phục hồi Thần minh – Khai thông Bế chứng.'],
      },
      2: {
        title: 'Cơ sở Lý luận: Cơ chế Bế trở Thanh khiếu',
        section: 'Phần I: Đại cương',
        notes: [
          'Tà khí (Đàm, Nhiệt, Hàn, Uế tà, Trọc) xâm nhập bế trở thanh khiếu khiến Thần minh nội bế; thuốc khai khiếu dùng tính phương thơm để xuyên thấu tà khí, giải phóng Tâm khiếu.',
          'Lưu ý: Khai khiếu tỉnh thần phải luôn đồng thời phối hợp xử lý nguyên nhân gây bế (thanh nhiệt, hóa đàm, ôn lý...).',
        ],
      },
      3: {
        title: 'Bản chất & Định vị Thuốc Khai Khiếu',
        section: 'Phần I: Đại cương',
        notes: [
          'Giao thoa 3 trục: Tân hương (vị cay, mùi thơm) + Phát tán (lan tỏa, hướng thượng) + Tỉnh thần (đánh thức Thần minh) → Thông quan – Khai bế.',
          'Chỉ định cốt lõi: Chứng bế thần hôn (bệnh nhân mê man, bất tỉnh do tà khí che lấp thanh khiếu).',
        ],
      },
      4: {
        title: 'Cảnh báo Lâm sàng: Mấu chốt Sinh Tử (Bế chứng vs Thoát chứng)',
        section: 'Phần I: Đại cương',
        notes: [
          'BẾ CHỨNG (tà thực bế trở): ĐƯỢC PHÉP dùng thuốc Khai khiếu để thông quan, tỉnh thần.',
          'THOÁT CHỨNG (chính khí suy thoát): KHÔNG DÙNG thuốc Khai khiếu — dùng nhầm sẽ làm gia tăng hao tán chính khí, đẩy bệnh nhân vào nguy hiểm.',
        ],
        examTip: 'Điểm sinh tử: Không phải mọi trường hợp hôn mê đều dùng Khai khiếu — Thoát chứng tuyệt đối chống chỉ định!',
      },
      5: {
        title: 'Bảng Chẩn đoán Phân biệt BẾ – THOÁT',
        section: 'Phần I: Đại cương',
        notes: [
          'BẾ CHỨNG: Bản chất Tà thực • Miệng cắn chặt, hai tay nắm chặt, đàm khò khè, mạch thực → Thông quan, khai khiếu.',
          'THOÁT CHỨNG: Bản chất Chính suy • Miệng há, tay xòe, tiểu tiện không tự chủ, đổ mồ hôi hột, mạch vi tuyệt → Ích khí, hồi dương, cố thoát.',
        ],
        examTip: 'Miệng cắn + tay nắm = Bế; Miệng há + tay xòe + tiểu không tự chủ + vã mồ hôi hột = Thoát.',
      },
      6: {
        title: 'So sánh Nhiệt Bế và Hàn Bế',
        section: 'Phần I: Đại cương',
        notes: [
          'NHIỆT BẾ: Người nóng, mặt đỏ, rêu lưỡi vàng, mạch sác.',
          'HÀN BẾ: Người lạnh, mặt xanh/nhợt, rêu lưỡi trắng, mạch trì.',
        ],
      },
      7: {
        title: 'Nguyên tắc Lựa chọn Phép trị: Lương Khai vs Ôn Khai',
        section: 'Phần I: Đại cương',
        notes: [
          'Nhiệt bế / Đàm nhiệt → Phép LƯƠNG KHAI: Thuốc Khai khiếu + Thuốc Thanh nhiệt giải độc.',
          'Hàn bế / Đàm trọc → Phép ÔN KHAI: Thuốc Khai khiếu + Thuốc Ôn lý, trừ hàn, hóa đàm.',
        ],
      },
      8: {
        title: 'Phối ngũ theo Bệnh cơ',
        section: 'Phần I: Đại cương',
        notes: [
          '+ Thuốc Bình can tức phong, chỉ kinh (khi bế chứng kèm co giật, kinh quyết).',
          '+ Thuốc Hóa đàm (khi đàm trọc / đàm nhiệt bế khiếu rõ ràng).',
          '+ Thuốc Hành khí, Hóa trọc (khi có khí uất, uế trọc rành rọt). Luôn lấy biện chứng nguyên nhân làm cơ sở.',
        ],
      },
      9: {
        title: 'Đặc điểm Sử dụng & Thận trọng Lâm sàng',
        section: 'Phần I: Đại cương',
        notes: [
          'Bản chất dễ hao chính khí (tính tân tán, mùi thơm mạnh).',
          'Bào chế: KHÔNG sắc lâu (chứa tinh dầu/thành phần thơm dễ bay hơi → dùng dạng hoàn, tán hoặc cho vào nước sắc sau cùng).',
          'Thời gian: Tác dụng nhanh, dùng ngắn ngày trong tình huống cấp bách; tỉnh thần thì dừng.',
        ],
      },
      10: {
        title: 'Cẩm nang Lâm sàng: 4 Vị Thuốc Khai Khiếu',
        section: 'Phần II: 4 Vị Thuốc Khai Khiếu',
        notes: ['Xạ hương • Băng phiến • Thạch xương bồ • Tô hợp hương.'],
      },
      11: {
        title: 'Sơ đồ cơ chế Khai khiếu – Tỉnh thần',
        section: 'Phần I: Đại cương',
        notes: ['Mùi thơm mạnh + Tính tân tán → Giải quyết tình trạng tà khí, đàm, nhiệt, hàn hoặc uế trọc bế trở thanh khiếu.'],
      },
      12: {
        title: 'Lưu đồ phân nhánh Thần hôn / Rối loạn ý thức',
        section: 'Phần I: Đại cương',
        notes: [
          'Thoát chứng → TUYỆT ĐỐI KHÔNG DÙNG khai khiếu.',
          'Bế chứng → Nhiệt bế (Thiên về Lương khai) | Hàn bế/Đàm trọc (Thiên về Ôn khai).',
        ],
      },
      13: {
        title: 'Y Học Hiện Đại (Cấp cứu gốc) vs Y Học Cổ Truyền (Trị liệu hỗ trợ)',
        section: 'Phần IV: YHHĐ & Lưu đồ Thần hôn',
        notes: [
          'YHHĐ: Đánh giá Đường thở (A) – Hô hấp (B) – Tuần hoàn (C) và xử trí nguyên nhân trước tiên.',
          'YHCT: Các vị thuốc Khai khiếu là trị liệu hỗ trợ, KHÔNG thay thế hồi sức/cấp cứu YHHĐ.',
        ],
      },
      18: {
        title: 'Bảng Tổng Hợp So Sánh 4 Vị Thuốc Khai Khiếu',
        section: 'Phần II: 4 Vị Thuốc Khai Khiếu',
        notes: [
          'Xạ hương: Khai khiếu cực mạnh | Hoạt huyết, chỉ thống | Hoàn/tán (Liều RẤT nhỏ 0,03–0,1 g).',
          'Băng phiến: Lương khai | Thanh nhiệt, chỉ thống | Hoàn/tán (Không sắc lâu).',
          'Thạch xương bồ: Khai khiếu + Hóa đàm | Hóa thấp, ích trí | Sắc uống (Phối phương, 3–9 g).',
          'Tô hợp hương: Ôn khai | Tịch uế, hành khí | Hoàn/tán (Không sắc lâu, 0,3–1 g).',
        ],
      },
      19: {
        title: 'Biểu đồ Tọa độ: Độ mạnh Khai khiếu vs Tính Hàn/Nhiệt',
        section: 'Phần II: 4 Vị Thuốc Khai Khiếu',
        notes: [
          'Băng phiến: Khai khiếu mạnh, Mát – chuyên Lương khai.',
          'Xạ hương: Khai khiếu mạnh nhất, Ôn/Bình.',
          'Thạch xương bồ: Khai khiếu vừa, chuyên hóa thấp đàm.',
          'Tô hợp hương: Khai khiếu mạnh, Ấm – chuyên Ôn khai.',
        ],
        examTip: 'Câu hỏi biểu đồ Slide 19: Góc "Khai khiếu mạnh, Mát – chuyên Lương khai" = Băng phiến; Đỉnh cao nhất = Xạ hương!',
      },
      20: {
        title: 'Phân loại Bào chế: Hoàn/Tán (Dễ bay hơi) vs Sắc uống (Thạch xương bồ)',
        section: 'Phần III: Bào chế, Dược điển & So sánh An thần',
        notes: [
          'Dễ bay hơi / Hoạt tính mạnh (Xạ hương, Băng phiến, Tô hợp hương): Dạng Hoàn/Tán, không sắc lâu hoặc không sắc trực tiếp, liều nhỏ đến rất nhỏ.',
          'Chứa tinh dầu nhưng cấu trúc nền cần chiết xuất (Thạch xương bồ): Dạng Sắc uống, cho vào sau hoặc không sắc quá lâu, liều bằng gram (3–9 g).',
        ],
      },
      21: {
        title: 'Hướng dẫn Thực hành, Đạo đức Bảo tồn & Tuân thủ Dược điển',
        section: 'Phần III: Bào chế, Dược điển & So sánh An thần',
        notes: [
          'Xạ hương: Bảo tồn động vật hoang dã → ưu tiên xạ hương nhân tạo đạt chuẩn.',
          'Băng phiến & Tô hợp hương: Phân biệt borneol tự nhiên và tổng hợp theo tiêu chuẩn kiểm nghiệm.',
          'Thạch xương bồ: Lưu ý nguy cơ thành phần β-asarone; luôn đối chiếu Dược điển Việt Nam.',
        ],
      },
      22: {
        title: 'Phân biệt Nhóm An Thần vs Nhóm Khai Khiếu',
        section: 'Phần III: Bào chế, Dược điển & So sánh An thần',
        notes: [
          'Nhóm An Thần: Tâm thần bất an, hồi hộp, mất ngủ (bệnh nhân TỈNH TÁO nhưng rối loạn) → Mục tiêu: Làm THẦN YÊN.',
          'Nhóm Khai Khiếu: Thần minh bị bế, mê man, ý thức suy giảm (bệnh nhân MẤT NHẬN THỨC) → Mục tiêu: Làm khiếu thông, THẦN TỈNH.',
        ],
        examTip: 'Trọng tâm Câu 15: Khai khiếu = Thần Tỉnh (mất nhận thức); An thần = Thần Yên (tỉnh táo nhưng rối loạn)!',
      },
      23: {
        title: 'Góc nhìn Y học Hiện đại & Cấp cứu Nội khoa',
        section: 'Phần IV: YHHĐ & Lưu đồ Thần hôn',
        notes: [
          '1. Hôn mê / Rối loạn ý thức luôn là Cấp cứu nội khoa hệ trọng.',
          '2. Đảm bảo Đường thở – Hô hấp – Tuần hoàn (ABCs) trước tiên; YHCT là phương pháp hỗ trợ hiệu quả khi kết hợp và biện chứng chính xác.',
        ],
      },
      24: {
        title: 'Lưu đồ YHCT Xử trí Chứng Thần Hôn (Đông – Tây y Kết hợp)',
        section: 'Phần IV: YHHĐ & Lưu đồ Thần hôn',
        notes: [
          'Bước 1: Đảm bảo Cấp cứu YHHĐ (Kiểm soát ABCs). Bước 2: Biện chứng YHCT (Đánh giá Chính khí & Tà khí).',
          'Thoát chứng → Chống chỉ định Khai khiếu (Ích khí, Hồi dương cố thoát).',
          'Bế chứng → Nhiệt bế (Phép Lương khai: Băng phiến... + Thanh nhiệt giải độc) | Hàn bế (Phép Ôn khai: Tô hợp hương... + Ôn lý hóa đàm).',
        ],
      },
    };
    return Array.from({ length: 24 }, (_, i) => {
      const n = i + 1;
      const file = `/assets/lectures/thuoc-yhct/bai-16/slide-${String(n).padStart(2, '0')}.jpg`;
      const herb = herbSlides[n];
      if (herb) {
        return {
          id: `b16-slide-${n}-${herb.id}`,
          slideNumber: herb.slideNumber,
          title: `${herb.order}. ${herb.name} (${herb.scientificName})`,
          src: file,
          section: `Phần II: 4 Vị Thuốc Khai Khiếu (${herb.tendency})`,
          notes: [
            `Thiên hướng & Dạng dùng: ${herb.tendency} • ${herb.dosageForm}`,
            `Công năng: ${herb.effects.join('; ')}.`,
            `Chủ trị: ${herb.indications.join('; ')}.`,
            `Liều dùng: ${herb.dosage}${herb.contraindications ? ` • Lưu ý: ${herb.contraindications}` : ''}`,
          ],
          examTip: herb.examTip,
        };
      }
      const meta = slideMeta[n];
      return {
        id: `b16-slide-${n}`,
        slideNumber: `Slide ${n}`,
        title: meta.title,
        src: file,
        section: meta.section,
        notes: meta.notes,
        examTip: meta.examTip,
      };
    });
  }, []);

  const bai17GalleryImages = useMemo<SlideImageItem[]>(() => {
    const herbItems: SlideImageItem[] = BAI17_ALL_HERBS.map((h) => ({
      id: `b17-herb-${h.id}`,
      slideNumber: h.slideNumber,
      title: `${h.order}. ${h.name}${h.aliases ? ` (${h.aliases})` : ''}`,
      src: h.imageSrc,
      section:
        h.subGroup === 'trong-tran'
          ? 'Phần II: Trọng Trấn An Thần (Thực chứng / Thực nhiệt)'
          : 'Phần III: Dưỡng Tâm An Thần (Hư chứng)',
      notes: [
        `Tính vị – Quy kinh: ${h.natureTaste} • Quy kinh: ${h.meridians}.`,
        `Công năng: ${h.effects.join('; ')}.`,
        `Chủ trị: ${h.indications.join('; ')}.`,
        `Liều dùng: ${h.dosage}${h.preparation ? ` • Bào chế: ${h.preparation}` : ''}`,
        ...(h.contraindications ? [`Chú ý / Kiêng kỵ: ${h.contraindications}`] : []),
      ],
      examTip: h.examTip,
    }));

    const infographicMeta: Record<number, { title: string; notes: string[]; examTip?: string }> = {
      37: {
        title: 'Điểm giao thoa: Trọng trấn an thần ↔ Bình can tiềm dương',
        notes: ['Can dương thượng cang (đau đầu + chóng mặt + ù tai) trực tiếp dẫn đến Thần bất an (mất ngủ + hồi hộp + phiền táo).'],
      },
      38: {
        title: 'Chìa khóa cơ chế: Sự Trầm Giáng (Cơ chế vật lý trị liệu)',
        notes: ['Khoáng vật & vỏ sò có tính nặng, chìm kéo Dương phù việt đi xuống (Bình Can) đồng thời giữ cho Thần được yên vị (Trấn Thần).'],
      },
      39: {
        title: 'Bản đồ 4 Nhóm Công Năng (Nhóm I → IV)',
        notes: ['Nhóm I: Bình can tiềm dương | Nhóm II: Giao thoa Bình can + Trọng trấn | Nhóm III: Trọng trấn an thần | Nhóm IV: Dưỡng tâm an thần.'],
      },
      40: {
        title: 'Nhóm I – Bình Can Tiềm Dương (Thạch quyết minh, Trân châu mẫu, Mẫu lệ, Đại giả thạch)',
        notes: ['Điều trị Can dương thượng cang với đau đầu, chóng mặt, ù tai, mặt đỏ, mắt đỏ, dễ cáu, mất ngủ.'],
      },
      41: {
        title: 'Bảng So Sánh Giao Thoa: Bình Can Tiềm Dương vs An Thần',
        notes: [
          'Thạch quyết minh (+++ | +/-); Trân châu mẫu (+++ | ++); Mẫu lệ (+++ | +++); Đại giả thạch (++ | +); Từ thạch (++ | +++).',
          '3 vị xuất sắc nhất vừa Bình can tiềm dương vừa An thần: Mẫu lệ, Trân châu mẫu, Từ thạch.',
        ],
        examTip: 'Nhớ 3 vị xuất sắc nhất Slide 41: Mẫu lệ, Trân châu mẫu, Từ thạch!',
      },
      42: {
        title: 'Nhóm II – 3 Cầu Nối Quan Trọng Nhất (Từ thạch – Mẫu lệ – Trân châu mẫu)',
        notes: ['Từ thạch (Tâm–Can–Thận, nạp khí bình suyễn); Mẫu lệ (giao thoa điển hình +++/+++); Trân châu mẫu (Thanh can minh mục + định kinh).'],
      },
      43: {
        title: 'Nhóm III – Cán Cân Trọng Trấn An Thần (Hỏa/Tâm vs Mộc/Can & Trục Từ thạch)',
        notes: ['Hỏa/Tâm: Chu sa • Mộc/Can: Mẫu lệ & Trân châu mẫu • Trục nối Tâm – Can – Thận hoàn hảo nhất: Từ thạch.'],
      },
      44: {
        title: 'Nhóm IV – Dưỡng Tâm An Thần (Cơ chế Dưỡng/Bổ thay vì Trấn/Đè)',
        notes: ['Dùng thảo mộc Dưỡng huyết / Tư âm / Bổ Tâm để Thần có nơi trú ngụ và tự an định trong Hư chứng.'],
      },
      45: {
        title: 'Phân Nhóm Chuyên Sâu: Cơ Chế Dưỡng (Botanical Sedatives)',
        notes: [
          'Toan táo nhân (Dưỡng Can huyết – Tâm); Bá tử nhân (Dưỡng Tâm âm, nhuận tràng); Dạ giao đằng (thông lạc); Viễn chí (giao thông Tâm Thận); Hợp hoan bì (giải uất); Linh chi (bổ hư).',
        ],
        examTip: 'Bẫy Slide 45: Toan táo nhân hoàn toàn thuộc nhóm Dưỡng, KHÔNG phải thuốc Bình can tiềm dương trầm giáng!',
      },
      46: {
        title: 'Trục Cơ Chế Bệnh Sinh Lâm Sàng (Tâm – Can – Thận)',
        notes: ['Can dương thuần túy → Thạch quyết minh/Đại giả thạch | Can dương + Thần bất an → Mẫu lệ/Trân châu mẫu/Từ thạch | Thực chứng → Chu sa/Từ thạch/Trân châu | Hư chứng → Toan táo nhân/Bá tử nhân/Dạ giao đằng.'],
      },
      47: {
        title: 'Đại Tổng Hợp: 5 Tầng Công Năng Liên Tục',
        notes: ['Dưỡng tâm an thần (Key: Toan táo nhân) → Trọng trấn an thần → Bình can tiềm dương + Trọng trấn an thần (Key hinges: Từ thạch – Mẫu lệ – Trân châu mẫu) → Bình can tiềm dương → Bình can tức phong / Tức phong chỉ kinh.'],
      },
    };

    const infographicSlides: SlideImageItem[] = Array.from({ length: 11 }, (_, idx) => {
      const n = 37 + idx;
      const meta = infographicMeta[n];
      return {
        id: `b17-slide-${n}`,
        slideNumber: `Slide ${n}`,
        title: meta.title,
        src: `/assets/lectures/thuoc-yhct/bai-17/slide-${n}.jpg`,
        section: 'Phần IV: Giao thoa An Thần ↔ Bình Can & 5 Tầng Công Năng',
        notes: meta.notes,
        examTip: meta.examTip,
      };
    });

    return [...herbItems, ...infographicSlides];
  }, []);

  const activeImages =
    selectedLesson === 'bai-1'
      ? LECTURE_IMAGES
      : selectedLesson === 'bai-2'
      ? bai2GalleryImages
      : selectedLesson === 'bai-3'
      ? bai3GalleryImages
      : selectedLesson === 'bai-4'
      ? bai4GalleryImages
      : selectedLesson === 'bai-5'
      ? bai5GalleryImages
      : selectedLesson === 'bai-6'
      ? bai6GalleryImages
      : selectedLesson === 'bai-7'
      ? bai7GalleryImages
      : selectedLesson === 'bai-10'
      ? bai10GalleryImages
      : selectedLesson === 'bai-11'
      ? bai11GalleryImages
      : selectedLesson === 'bai-12'
      ? bai12GalleryImages
      : selectedLesson === 'bai-13'
      ? bai13GalleryImages
      : selectedLesson === 'bai-14'
      ? bai14GalleryImages
      : selectedLesson === 'bai-15'
      ? bai15GalleryImages
      : selectedLesson === 'bai-16'
      ? bai16GalleryImages
      : bai17GalleryImages;

  const activeFlashcards =
    selectedLesson === 'bai-1'
      ? FLASHCARDS
      : selectedLesson === 'bai-2'
      ? BAI2_FLASHCARDS
      : selectedLesson === 'bai-3'
      ? BAI3_FLASHCARDS
      : selectedLesson === 'bai-4'
      ? BAI4_FLASHCARDS
      : selectedLesson === 'bai-5'
      ? BAI5_FLASHCARDS
      : selectedLesson === 'bai-6'
      ? BAI6_FLASHCARDS
      : selectedLesson === 'bai-7'
      ? BAI7_FLASHCARDS
      : selectedLesson === 'bai-10'
      ? BAI10_FLASHCARDS
      : selectedLesson === 'bai-11'
      ? BAI11_FLASHCARDS
      : selectedLesson === 'bai-12'
      ? BAI12_FLASHCARDS
      : selectedLesson === 'bai-13'
      ? BAI13_FLASHCARDS
      : selectedLesson === 'bai-14'
      ? BAI14_FLASHCARDS
      : selectedLesson === 'bai-15'
      ? BAI15_FLASHCARDS
      : selectedLesson === 'bai-16'
      ? BAI16_FLASHCARDS
      : BAI17_FLASHCARDS;

  const toggleSectionDone = (secId: string) => {
    happySound.playSoftTapChirp();
    setCompletedSections((prev) => ({ ...prev, [secId]: !prev[secId] }));
  };

  const toggleFlashcard = (id: number) => {
    happySound.playSoftTapChirp();
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openImageModal = (item: SlideImageItem) => {
    happySound.playSoftTapChirp();
    setLightboxImage(item);
  };

  const scrollToSection = (id: string) => {
    happySound.playSoftTapChirp();
    setViewMode('lecture');
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const filteredImages = useMemo(() => {
    if (!searchQuery.trim()) return activeImages;
    const q = searchQuery.toLowerCase();
    return activeImages.filter(
      (img) =>
        img.title.toLowerCase().includes(q) ||
        img.slideNumber.toLowerCase().includes(q) ||
        img.notes.some((n) => n.toLowerCase().includes(q)) ||
        (img.examTip && img.examTip.toLowerCase().includes(q))
    );
  }, [searchQuery, activeImages]);

  const filteredFlashcards = useMemo(() => {
    if (!searchQuery.trim()) return activeFlashcards;
    const q = searchQuery.toLowerCase();
    return activeFlashcards.filter(
      (f) =>
        f.category.toLowerCase().includes(q) ||
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q)
    );
  }, [searchQuery, activeFlashcards]);

  const filteredPhongHanHerbs = useMemo(() => {
    if (!searchQuery.trim()) return BAI2_PHONG_HAN_HERBS;
    const q = searchQuery.toLowerCase();
    return BAI2_PHONG_HAN_HERBS.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        h.scientificName.toLowerCase().includes(q) ||
        h.natureTaste.toLowerCase().includes(q) ||
        h.meridians.toLowerCase().includes(q) ||
        h.effects.some((e) => e.toLowerCase().includes(q)) ||
        h.indications.some((i) => i.toLowerCase().includes(q)) ||
        h.examTip.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredPhongNhietHerbs = useMemo(() => {
    if (!searchQuery.trim()) return BAI2_PHONG_NHIET_HERBS;
    const q = searchQuery.toLowerCase();
    return BAI2_PHONG_NHIET_HERBS.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        h.scientificName.toLowerCase().includes(q) ||
        h.natureTaste.toLowerCase().includes(q) ||
        h.meridians.toLowerCase().includes(q) ||
        h.effects.some((e) => e.toLowerCase().includes(q)) ||
        h.indications.some((i) => i.toLowerCase().includes(q)) ||
        h.examTip.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredBai3Herbs = useMemo(() => {
    if (!searchQuery.trim()) return BAI3_HERBS;
    const q = searchQuery.toLowerCase();
    return BAI3_HERBS.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        (h.aliases && h.aliases.toLowerCase().includes(q)) ||
        h.scientificName.toLowerCase().includes(q) ||
        h.nature.toLowerCase().includes(q) ||
        h.taste.toLowerCase().includes(q) ||
        h.meridians.toLowerCase().includes(q) ||
        h.keyBadge.toLowerCase().includes(q) ||
        h.actions.some(
          (a) =>
            a.effect.toLowerCase().includes(q) ||
            a.clinicalApplications.some((c) => c.toLowerCase().includes(q))
        ) ||
        h.examTip.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredBai4Herbs = useMemo(() => {
    if (!searchQuery.trim()) return BAI4_KHU_PHONG_THAP_HERBS;
    const q = searchQuery.toLowerCase();
    return BAI4_KHU_PHONG_THAP_HERBS.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        h.scientificName.toLowerCase().includes(q) ||
        h.natureTaste.toLowerCase().includes(q) ||
        h.meridians.toLowerCase().includes(q) ||
        h.effects.some((e) => e.toLowerCase().includes(q)) ||
        h.indications.some((i) => i.toLowerCase().includes(q)) ||
        h.examTip.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredBai5Herbs = useMemo(() => {
    if (!searchQuery.trim()) return BAI5_HOA_THAP_HERBS;
    const q = searchQuery.toLowerCase();
    return BAI5_HOA_THAP_HERBS.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        h.scientificName.toLowerCase().includes(q) ||
        h.natureTaste.toLowerCase().includes(q) ||
        h.meridians.toLowerCase().includes(q) ||
        h.effects.some((e) => e.toLowerCase().includes(q)) ||
        h.indications.some((i) => i.toLowerCase().includes(q)) ||
        h.examTip.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handlePracticeCurrentLesson = () => {
    happySound.playHappyChirp();
    if (thuocSubject && currentSubject?.id !== thuocSubject.id) {
      onSelectSubject(thuocSubject);
    }
    const targetChapter =
      selectedLesson === 'bai-1'
        ? bai1Chapter
        : selectedLesson === 'bai-2'
        ? bai2Chapter
        : selectedLesson === 'bai-3'
        ? bai3Chapter
        : selectedLesson === 'bai-6'
        ? bai6Chapter
        : selectedLesson === 'bai-7'
        ? bai7Chapter
        : selectedLesson === 'bai-10'
        ? bai10Chapter
        : selectedLesson === 'bai-11'
        ? bai11Chapter
        : selectedLesson === 'bai-12'
        ? bai12Chapter
        : selectedLesson === 'bai-13'
        ? bai13Chapter
        : selectedLesson === 'bai-14' || selectedLesson === 'bai-15'
        ? bai1415Chapter
        : selectedLesson === 'bai-16'
        ? bai16Chapter
        : selectedLesson === 'bai-17'
        ? bai17Chapter
        : bai45Chapter;
    if (targetChapter) {
      onStartChapterExam(targetChapter.id, thuocSubject || undefined);
    } else {
      onGoToExamSetup();
    }
  };

  const handlePracticeBai1 = handlePracticeCurrentLesson;

  const renderInlineSlideImage = (imgId: string) => {
    const item = activeImages.find((i) => i.id === imgId) || LECTURE_IMAGES.find((i) => i.id === imgId);
    if (!item) return null;
    return (
      <div className="rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] overflow-hidden shadow-happy-sm my-4">
        <div className="px-4 py-2.5 bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] border-b border-[#FDE08B] flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#F59E0B] text-white">
              {item.slideNumber}
            </span>
            <h4 className="font-display font-bold text-xs sm:text-sm text-[#4A3519]">
              {item.title}
            </h4>
          </div>
          <button
            type="button"
            onClick={() => openImageModal(item)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white hover:bg-[#FFFBEB] text-[#B45309] border border-[#FDE08B] text-[11px] font-bold transition-all"
          >
            <ZoomIn className="w-3.5 h-3.5" />
            <span>Phóng to ảnh</span>
          </button>
        </div>

        <div className="p-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div
            onClick={() => openImageModal(item)}
            className="lg:col-span-7 cursor-zoom-in rounded-2xl overflow-hidden border border-[#F7E3A3] bg-white p-2 flex items-center justify-center group"
          >
            <img
              src={item.src}
              alt={item.title}
              className="max-h-[420px] w-auto object-contain rounded-xl group-hover:scale-[1.02] transition-transform"
              loading="lazy"
            />
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B45309] uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Ghi chú &amp; Phân tích ảnh Slide</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#4A3519] leading-relaxed">
              {item.notes.map((n, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#F59E0B] font-bold mt-0.5">•</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
            {item.examTip && (
              <div className="p-3 rounded-2xl bg-[#FFF8DC] border border-[#F59E0B]/60 text-xs text-[#78350F] space-y-1">
                <p className="font-extrabold flex items-center gap-1 text-[#B45309]">
                  <span>🐣 Trọng tâm hay ra thi:</span>
                </p>
                <p className="leading-relaxed">{item.examTip}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderHerbLectureCard = (herb: HerbLectureItem) => {
    const isPhongHan = herb.group === 'phong-han';
    const galleryItem =
      bai2GalleryImages.find((g) => g.id === herb.id) ||
      bai4GalleryImages.find((g) => g.id === herb.id) ||
      bai5GalleryImages.find((g) => g.id === herb.id);
    return (
      <div
        key={herb.id}
        id={herb.id}
        className={`rounded-3xl border-2 overflow-hidden shadow-happy-sm transition-all scroll-mt-40 ${
          isPhongHan
            ? 'bg-gradient-to-br from-[#FFFDF4] to-orange-50/35 border-[#FDE08B]'
            : 'bg-gradient-to-br from-[#FFFDF4] to-emerald-50/35 border-emerald-200'
        }`}
      >
        {/* Header của vị thuốc */}
        <div
          className={`px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ${
            isPhongHan
              ? 'bg-gradient-to-r from-[#FFF8DC] via-[#FEF3C7] to-orange-100/70 border-[#FDE08B]'
              : 'bg-gradient-to-r from-emerald-50 via-[#FFF8DC] to-teal-100/70 border-emerald-200'
          }`}
        >
          <div className="flex items-center gap-2.5 flex-wrap">
            <span
              className={`px-3 py-1 rounded-full text-xs font-extrabold text-white shadow-2xs ${
                isPhongHan ? 'bg-[#F59E0B]' : 'bg-emerald-600'
              }`}
            >
              Vị #{herb.order} • {herb.slideNumber}
            </span>
            <h4 className="font-display font-extrabold text-lg sm:text-xl text-[#4A3519]">
              {herb.name} <span className="font-serif font-normal text-[#B45309]">({herb.hanzi})</span>
            </h4>
            <span className="px-2.5 py-0.5 rounded-xl bg-white/90 border border-[#FDE08B] text-xs italic font-semibold text-[#7C623B]">
              {herb.scientificName}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-white border border-[#FDE08B] text-xs font-extrabold text-[#B45309]">
              ⚖️ Liều: {herb.dosage}
            </span>
            {galleryItem && (
              <button
                type="button"
                onClick={() => openImageModal(galleryItem)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white hover:bg-[#FFFBEB] text-[#B45309] border border-[#FDE08B] text-xs font-bold transition-all"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Phóng to</span>
              </button>
            )}
          </div>
        </div>

        {/* Nội dung: Ảnh dược liệu bên trái + Thông số lý thuyết bên phải */}
        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div
            onClick={() => galleryItem && openImageModal(galleryItem)}
            className="lg:col-span-5 cursor-zoom-in rounded-2xl overflow-hidden border-2 border-[#F7E3A3] bg-white p-3 flex flex-col items-center justify-center group"
          >
            <img
              src={herb.imageSrc}
              alt={`${herb.name} (${herb.scientificName})`}
              className="max-h-[260px] w-auto object-contain rounded-xl group-hover:scale-[1.03] transition-transform"
              loading="lazy"
            />
            <span className="mt-2 text-[11px] font-bold text-[#7C623B] flex items-center gap-1">
              <ImageIcon className="w-3 h-3 text-[#F59E0B]" />
              <span>Hình dược liệu gốc từ {herb.slideNumber} (Nhấn để phóng to)</span>
            </span>
          </div>

          <div className="lg:col-span-7 space-y-3 text-xs sm:text-sm text-[#4A3519]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
                  🌿 Bộ phận dùng
                </p>
                <p className="font-semibold mt-0.5">{herb.partUsed}</p>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
                  ☯️ Tính vị &amp; Quy kinh
                </p>
                <p className="font-bold text-[#4A3519] mt-0.5">{herb.natureTaste}</p>
                <p className="text-xs font-extrabold text-[#D97706] mt-0.5">
                  ⇒ Quy kinh: <span className="underline decoration-[#F59E0B]">{herb.meridians}</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-3.5 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                  ⚡ Tác dụng (Công năng)
                </p>
                <ul className="space-y-1 font-bold text-[#4A3519]">
                  {herb.effects.map((ef, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-[#F59E0B]">•</span>
                      <span>{ef}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
                  🎯 Chỉ định (Ứng dụng lâm sàng)
                </p>
                <ul className="space-y-1 text-[#4A3519]">
                  {herb.indications.map((ind, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-[#D97706] font-bold">•</span>
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="px-3.5 py-2 rounded-2xl bg-[#FFF8DC] border border-[#FDE08B] text-xs font-bold text-[#4A3519]">
                💊 Liều lượng: <strong className="text-[#B45309]">{herb.dosage}</strong>
              </div>
              {herb.contraindications ? (
                <div className="px-3.5 py-2 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-900">
                  🚫 Kiêng kỵ: <strong>{herb.contraindications}</strong>
                </div>
              ) : (
                <div className="px-3.5 py-2 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-900">
                  ✓ Tương đối an toàn ở liều thường dùng
                </div>
              )}
            </div>

            {herb.specialNote && (
              <div className="p-3 rounded-2xl bg-rose-100/80 border-2 border-rose-400 text-xs sm:text-sm font-extrabold text-rose-950 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{herb.specialNote}</span>
              </div>
            )}

            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] border border-[#F59E0B]/70 text-xs text-[#78350F] space-y-1">
              <p className="font-extrabold text-[#B45309] flex items-center gap-1">
                <span>🐣 Ghi chú &amp; Mẹo nhớ thi trắc nghiệm:</span>
              </p>
              <p className="leading-relaxed font-medium">{herb.examTip}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderThanhNhietHerbCard = (herb: ThanhNhietHerbItem) => {
    const galleryItem = bai3GalleryImages.find((g) => g.id === herb.id);
    const groupColorMap: Record<string, { border: string; headerBg: string; badgeBg: string }> = {
      'ta-hoa': {
        border: 'border-rose-200',
        headerBg: 'bg-gradient-to-r from-rose-50 via-[#FFF8DC] to-orange-100/70 border-rose-200',
        badgeBg: 'bg-rose-600',
      },
      'tao-thap': {
        border: 'border-[#FDE08B]',
        headerBg: 'bg-gradient-to-r from-[#FFF8DC] via-[#FEF3C7] to-amber-100/80 border-[#FDE08B]',
        badgeBg: 'bg-[#D97706]',
      },
      'giai-doc': {
        border: 'border-emerald-200',
        headerBg: 'bg-gradient-to-r from-emerald-50 via-[#FFF8DC] to-teal-100/70 border-emerald-200',
        badgeBg: 'bg-emerald-600',
      },
      'luong-huyet': {
        border: 'border-purple-200',
        headerBg: 'bg-gradient-to-r from-purple-50 via-[#FFF8DC] to-pink-100/60 border-purple-200',
        badgeBg: 'bg-purple-700',
      },
      'giai-thu': {
        border: 'border-sky-200',
        headerBg: 'bg-gradient-to-r from-sky-50 via-[#FFF8DC] to-cyan-100/70 border-sky-200',
        badgeBg: 'bg-sky-600',
      },
    };
    const theme = groupColorMap[herb.group] || groupColorMap['tao-thap'];

    return (
      <div
        key={herb.id}
        id={herb.id}
        className={`rounded-3xl border-2 bg-[#FFFDF4] overflow-hidden shadow-happy-sm transition-all scroll-mt-40 ${theme.border}`}
      >
        {/* Header của vị thuốc Bài 3 */}
        <div className={`px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ${theme.headerBg}`}>
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className={`px-3 py-1 rounded-full text-xs font-extrabold text-white shadow-2xs ${theme.badgeBg}`}>
              Vị #{herb.order} • {herb.slideNumber}
            </span>
            <h4 className="font-display font-extrabold text-lg sm:text-xl text-[#4A3519]">
              {herb.name} <span className="font-serif font-normal text-[#B45309]">({herb.hanzi})</span>
              {herb.aliases && (
                <span className="text-xs sm:text-sm font-bold text-[#7C623B] ml-1.5">
                  – {herb.aliases}
                </span>
              )}
            </h4>
            <span className="px-2.5 py-0.5 rounded-xl bg-white/95 border border-[#FDE08B] text-xs italic font-semibold text-[#7C623B]">
              {herb.scientificName}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-white border border-[#FDE08B] text-xs font-extrabold text-[#B45309]">
              ⚖️ Liều: {herb.dosage}
            </span>
            {galleryItem && (
              <button
                type="button"
                onClick={() => openImageModal(galleryItem)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white hover:bg-[#FFFBEB] text-[#B45309] border border-[#FDE08B] text-xs font-bold transition-all"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Phóng to</span>
              </button>
            )}
          </div>
        </div>

        {/* Badge Yếu dược / Điểm nhấn nổi bật */}
        <div className="px-5 py-2 bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7]/60 border-b border-[#FEF3C7] flex items-center justify-between flex-wrap gap-2">
          <span className="text-xs sm:text-sm font-extrabold text-[#B45309]">{herb.keyBadge}</span>
          <span className="text-[11px] font-bold text-[#7C623B]">{herb.groupLabel}</span>
        </div>

        {/* Nội dung: Ảnh dược liệu bên trái + Bảng Tác dụng / Ứng dụng lâm sàng bên phải */}
        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div
            onClick={() => galleryItem && openImageModal(galleryItem)}
            className="lg:col-span-5 cursor-zoom-in rounded-2xl overflow-hidden border-2 border-[#F7E3A3] bg-white p-3 flex flex-col items-center justify-center group"
          >
            <img
              src={herb.imageSrc}
              alt={`${herb.name} (${herb.scientificName})`}
              className="max-h-[300px] w-auto object-contain rounded-xl group-hover:scale-[1.03] transition-transform"
              loading="lazy"
            />
            <span className="mt-2 text-[11px] font-bold text-[#7C623B] flex items-center gap-1">
              <ImageIcon className="w-3 h-3 text-[#F59E0B]" />
              <span>Ảnh dược liệu &amp; thước đo chuẩn từ {herb.slideNumber} (Nhấn để phóng to)</span>
            </span>
          </div>

          <div className="lg:col-span-7 space-y-3 text-xs sm:text-sm text-[#4A3519]">
            {/* Thông số: Bộ phận dùng, Tính, Vị, Quy kinh */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
                  🌿 Bộ phận dùng
                </p>
                <p className="font-semibold mt-0.5">{herb.partUsed}</p>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
                  ❄️ Tính &amp; Vị
                </p>
                <p className="font-bold text-[#4A3519] mt-0.5">
                  Tính: <span className="text-[#D97706]">{herb.nature}</span>
                </p>
                <p className="font-bold text-[#4A3519] mt-0.5">
                  Vị: <span className="text-[#B45309]">{herb.taste}</span>
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
                  🎯 Quy kinh
                </p>
                <p className="font-extrabold text-[#D97706] mt-1 underline decoration-[#F59E0B]">
                  {herb.meridians}
                </p>
              </div>
            </div>

            {/* Bảng Tác dụng & Ứng dụng lâm sàng y hệt bố cục Slide của ThS.BS. Trịnh Vũ Quỳnh Mai */}
            <div className="rounded-2xl border-2 border-[#FDE08B] overflow-hidden bg-white">
              <div className="grid grid-cols-12 bg-[#FFF8DC] border-b border-[#FDE08B] text-xs font-extrabold text-[#4A3519]">
                <div className="col-span-4 p-2.5 border-r border-[#FDE08B]">⚡ Tác dụng</div>
                <div className="col-span-8 p-2.5">🏥 Ứng dụng lâm sàng (Chủ trị)</div>
              </div>
              <div className="divide-y divide-[#FEF3C7]">
                {herb.actions.map((act, idx) => (
                  <div key={idx} className="grid grid-cols-12 text-xs sm:text-sm">
                    <div className="col-span-4 p-2.5 font-extrabold text-[#B45309] bg-[#FFFDF4] border-r border-[#FEF3C7]">
                      {act.effect}
                    </div>
                    <div className="col-span-8 p-2.5 space-y-1 text-[#4A3519]">
                      {act.clinicalApplications.map((app, i) => (
                        <p key={i} className="leading-relaxed">
                          • {app}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Liều dùng & Kiêng kỵ */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="px-3.5 py-2 rounded-2xl bg-[#FFF8DC] border border-[#FDE08B] text-xs font-bold text-[#4A3519]">
                💊 Liều dùng: <strong className="text-[#B45309]">{herb.dosage}</strong>
              </div>
              {herb.contraindications && (
                <div className="px-3.5 py-2 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-900">
                  🚫 Kiêng kỵ: <strong>{herb.contraindications}</strong>
                </div>
              )}
            </div>

            {herb.specialNote && (
              <div className="p-3 rounded-2xl bg-rose-100/80 border-2 border-rose-400 text-xs sm:text-sm font-extrabold text-rose-950 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{herb.specialNote}</span>
              </div>
            )}

            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] border border-[#F59E0B]/70 text-xs text-[#78350F] space-y-1">
              <p className="font-extrabold text-[#B45309] flex items-center gap-1">
                <span>🐣 Ghi chú &amp; Mẹo nhớ thi trắc nghiệm:</span>
              </p>
              <p className="leading-relaxed font-medium">{herb.examTip}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCaseStudyAndQuizSection = () => (
    <section
      id="b45-sec-case-quiz"
      className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
            🏥
          </div>
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
              Slides 36 – 43 • Vận dụng lâm sàng &amp; Lượng giá cuối bài
            </span>
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
              Tình Huống Lâm Sàng Ứng Dụng (Case Study) &amp; 7 Câu Hỏi Lượng Giá Trắc Nghiệm
            </h2>
          </div>
        </div>
      </div>

      {/* Case Study Bệnh Án Lâm Sàng (Slides 36 - 37) */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-[#FFFBEB] via-[#FFF8DC] to-[#FEF3C7] border-2 border-[#F59E0B] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold">
            📋 Bệnh Án Lâm Sàng ({BAI45_CASE_STUDY.slideNumber})
          </span>
          <span className="text-xs font-extrabold text-[#B45309]">
            Kết hợp Bài 4 (Khứ phong thấp) + Bài 5 (Hóa thấp)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white border border-[#FDE08B] space-y-1.5">
            <p className="font-extrabold text-[#B45309]">👤 Thông tin bệnh nhân &amp; Triệu chứng:</p>
            <p className="font-bold text-[#4A3519]">• {BAI45_CASE_STUDY.patient}</p>
            <p className="text-[#4A3519] leading-relaxed">• <strong>Triệu chứng:</strong> {BAI45_CASE_STUDY.symptoms}</p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[#FDE08B] space-y-1.5">
            <p className="font-extrabold text-emerald-800">🩺 Chẩn đoán YHCT &amp; Pháp điều trị:</p>
            <p className="text-[#4A3519]">
              • <strong>Chẩn đoán YHCT:</strong>{' '}
              <span className="font-extrabold text-rose-800">{BAI45_CASE_STUDY.diagnosis}</span>
            </p>
            <p className="text-[#4A3519]">
              • <strong>Pháp điều trị:</strong>{' '}
              <span className="font-extrabold text-emerald-800">{BAI45_CASE_STUDY.treatmentPrinciple}</span>
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          <p className="font-display font-extrabold text-sm sm:text-base text-[#4A3519]">
            💊 Thảo Luận &amp; Lập Phương Thuốc (Slide 37):
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
            {BAI45_CASE_STUDY.prescriptionGroups.map((grp) => (
              <div key={grp.role} className="p-4 rounded-2xl bg-white border border-[#FDE08B] space-y-1.5">
                <p className="font-extrabold text-[#B45309]">{grp.role}</p>
                <ul className="space-y-1 text-[#4A3519]">
                  {grp.herbs.map((h, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-[#F59E0B] font-bold">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7 Câu hỏi lượng giá trắc nghiệm trực tiếp trên Slide 38 - 42 */}
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="font-display font-extrabold text-lg text-[#4A3519]">
            🎯 7 Câu Hỏi Lượng Giá Trắc Nghiệm Trong Slide Bài Giảng (Slides 38 – 42)
          </h3>
          <button
            type="button"
            onClick={() => {
              happySound.playSoftTapChirp();
              const allShown = BAI45_QUIZ_QUESTIONS.every((q) => revealedQuizIds[q.id]);
              if (allShown) {
                setRevealedQuizIds({});
              } else {
                const next: Record<number, boolean> = {};
                BAI45_QUIZ_QUESTIONS.forEach((q) => {
                  next[q.id] = true;
                });
                setRevealedQuizIds(next);
              }
            }}
            className="px-3.5 py-1.5 rounded-xl bg-[#FFF8DC] hover:bg-[#FEF3C7] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold transition-all"
          >
            {BAI45_QUIZ_QUESTIONS.every((q) => revealedQuizIds[q.id])
              ? 'Ẩn tất cả đáp án'
              : 'Hiện tất cả đáp án & giải thích ✨'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BAI45_QUIZ_QUESTIONS.map((q) => {
            const isRevealed = Boolean(revealedQuizIds[q.id]);
            return (
              <div
                key={q.id}
                className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] flex flex-col justify-between gap-3 text-xs sm:text-sm"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-[11px] font-extrabold">
                      {q.slideNumber}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        happySound.playSoftTapChirp();
                        setRevealedQuizIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }));
                      }}
                      className="text-xs font-extrabold text-[#D97706] hover:underline"
                    >
                      {isRevealed ? 'Ẩn đáp án' : 'Xem đáp án →'}
                    </button>
                  </div>
                  <p className="font-display font-bold text-sm sm:text-base text-[#4A3519] leading-snug">
                    {q.question}
                  </p>
                  <div className="space-y-1.5 pt-1">
                    {q.options.map((opt) => {
                      const isCorrect = opt === q.correctAnswer;
                      return (
                        <div
                          key={opt}
                          onClick={() => {
                            happySound.playSoftTapChirp();
                            setRevealedQuizIds((prev) => ({ ...prev, [q.id]: true }));
                          }}
                          className={`p-2.5 rounded-xl border cursor-pointer transition-all font-semibold ${
                            isRevealed && isCorrect
                              ? 'bg-emerald-100 border-emerald-400 text-emerald-950 font-extrabold'
                              : 'bg-white hover:bg-[#FFF8DC]/50 border-[#F7E3A3] text-[#4A3519]'
                          }`}
                        >
                          {opt} {isRevealed && isCorrect && '✓'}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {isRevealed && (
                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                    <p className="font-extrabold text-emerald-800">✅ Đáp án đúng: {q.correctAnswer}</p>
                    <p className="leading-relaxed">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Tài liệu tham khảo Slide 43 */}
      <div className="p-5 rounded-3xl bg-[#FFFDF4] border border-[#F7E3A3] space-y-2 text-xs text-[#7C623B]">
        <p className="font-bold text-[#4A3519] text-sm">📚 Tài liệu tham khảo chính thức của Bài giảng (Slide 43):</p>
        <ul className="space-y-1 list-disc list-inside">
          <li>Trường Đại học Y Hà Nội (2020), <em>Dược học cổ truyền</em>, Nhà xuất bản Y học, Hà Nội.</li>
          <li>Trường Đại học Y Dược Huế – Khoa Y học Cổ truyền (2022), <em>Giáo trình Dược học Cổ truyền</em>, NXB Đại học Huế.</li>
          <li>Bộ Y tế (2026), <em>Dược điển Việt Nam VI</em>, Nhà xuất bản Y học, Hà Nội.</li>
          <li>Đỗ Tất Lợi (2004), <em>Những cây thuốc và vị thuốc Việt Nam</em>, Nhà xuất bản Y học.</li>
        </ul>
      </div>
    </section>
  );

  const completedCount =
    selectedLesson === 'bai-1'
      ? ['sec1', 'sec2', 'sec3'].filter((k) => completedSections[k]).length
      : selectedLesson === 'bai-2'
      ? ['b2sec1', 'b2sec2', 'b2sec3'].filter((k) => completedSections[k]).length
      : selectedLesson === 'bai-3'
      ? ['b3sec1', 'b3sec2', 'b3sec3', 'b3sec4', 'b3sec5', 'b3sec6', 'b3sec7'].filter(
          (k) => completedSections[k]
        ).length
      : selectedLesson === 'bai-4'
      ? ['b4sec1', 'b4sec2', 'b4sec3'].filter((k) => completedSections[k]).length
      : selectedLesson === 'bai-5'
      ? ['b5sec1', 'b5sec2', 'b5sec3'].filter((k) => completedSections[k]).length
      : selectedLesson === 'bai-6'
      ? ['b6sec1', 'b6sec2', 'b6sec3', 'b6sec4', 'b6sec5'].filter((k) => completedSections[k]).length
      : selectedLesson === 'bai-7'
      ? ['b7sec1', 'b7sec2', 'b7sec3', 'b7sec4', 'b7sec5'].filter((k) => completedSections[k]).length
      : selectedLesson === 'bai-10'
      ? ['b10sec1', 'b10sec2', 'b10sec3', 'b10sec4'].filter((k) => completedSections[k]).length
      : selectedLesson === 'bai-11'
      ? ['b11sec1', 'b11sec2', 'b11sec3', 'b11sec4'].filter((k) => completedSections[k]).length
      : selectedLesson === 'bai-12'
      ? ['b12sec1', 'b12sec2', 'b12sec3', 'b12sec4'].filter((k) => completedSections[k]).length
      : selectedLesson === 'bai-13'
      ? ['b13sec1', 'b13sec2', 'b13sec3', 'b13sec4', 'b13sec5'].filter((k) => completedSections[k]).length
      : selectedLesson === 'bai-14'
      ? ['b14sec1', 'b14sec2', 'b14sec3'].filter((k) => completedSections[k]).length
      : selectedLesson === 'bai-15'
      ? ['b15sec1', 'b15sec2', 'b15sec3', 'b15sec4', 'b15sec5'].filter((k) => completedSections[k]).length
      : selectedLesson === 'bai-16'
      ? ['b16sec1', 'b16sec2', 'b16sec3', 'b16sec4'].filter((k) => completedSections[k]).length
      : ['b17sec1', 'b17sec2', 'b17sec3', 'b17sec4', 'b17sec5'].filter((k) => completedSections[k]).length;

  const totalSectionsForLesson =
    selectedLesson === 'bai-3'
      ? 7
      : selectedLesson === 'bai-6' ||
        selectedLesson === 'bai-7' ||
        selectedLesson === 'bai-13' ||
        selectedLesson === 'bai-15' ||
        selectedLesson === 'bai-17'
      ? 5
      : selectedLesson === 'bai-10' ||
        selectedLesson === 'bai-11' ||
        selectedLesson === 'bai-12' ||
        selectedLesson === 'bai-16'
      ? 4
      : 3;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Thanh Chọn Bài Học Lý Thuyết (Bài 1 -> Bài 17) */}
      <section className="bg-white rounded-3xl border-2 border-[#FDE08B] p-4 sm:p-5 shadow-happy-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-[#FFF8DC] border border-[#FDE08B] flex items-center justify-center text-base">
              🌿
            </span>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Hệ thống bài giảng điện tử • Môn Thuốc Y Học Cổ Truyền
              </p>
              <h2 className="font-display font-extrabold text-base sm:text-lg text-[#4A3519]">
                Chọn Bài Học Lý Thuyết (15 Bài Giảng Chuẩn Hóa • Trích xuất 100% từ Slide &amp; Hình ảnh gốc)
              </h2>
            </div>
          </div>
          <span className="text-xs font-bold text-[#7C623B] bg-[#FFFDF4] px-3 py-1.5 rounded-xl border border-[#F7E3A3]">
            {selectedLesson === 'bai-3'
              ? 'GV: ThS.BS. Trịnh Vũ Quỳnh Mai'
              : selectedLesson === 'bai-4' || selectedLesson === 'bai-5'
              ? 'GV: ThS.BS. Lê Thị Diệu Hằng'
              : selectedLesson === 'bai-6' || selectedLesson === 'bai-7'
              ? 'GV: ThS.BS. Dư Thị Cẩm Quỳnh'
              : selectedLesson === 'bai-12' ||
                selectedLesson === 'bai-13' ||
                selectedLesson === 'bai-16' ||
                selectedLesson === 'bai-17'
              ? 'GV: ThS.BS.CK2 Trần Minh Quang'
              : selectedLesson === 'bai-14' || selectedLesson === 'bai-15'
              ? 'GV: TS.DS. Khưu Mỹ Lệ'
              : 'GV: ThS.BSNT. Nguyễn Thị Ngọc Huyền'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {[
            {
              id: 'bai-1' as const,
              badge: 'Bài 1',
              title: 'Đại Cương Thuốc YHCT',
              desc: '32 Slides • 14 Ảnh • Tứ khí, Ngũ vị, Thất tình, TT 42 + Flashcard ảnh',
            },
            {
              id: 'bai-2' as const,
              badge: 'Bài 2',
              title: 'Thuốc Giải Biểu',
              desc: '32 Slides • 24 Vị thuốc (14 Phong hàn, 10 Phong nhiệt)',
            },
            {
              id: 'bai-3' as const,
              badge: 'Bài 3',
              title: 'Thuốc Thanh Nhiệt',
              desc: '74 Slides • 22 Vị thuốc + 11 Biểu đồ so sánh',
            },
            {
              id: 'bai-4' as const,
              badge: 'Bài 4',
              title: 'Thuốc Khứ Phong Thấp',
              desc: '11 Vị thuốc trừ phong thấp + 8 Nguyên tắc phối ngũ',
            },
            {
              id: 'bai-5' as const,
              badge: 'Bài 5',
              title: 'Thuốc Hóa Thấp',
              desc: '5 Vị phương hương hóa thấp + Case Study & 7 câu lượng giá',
            },
            {
              id: 'bai-6' as const,
              badge: 'Bài 6',
              title: 'Thuốc Lợi Thủy Trừ Thấp',
              desc: '48 Slides • 11 Vị (3 nhóm) + Phối ngũ 13 thể bệnh + Flashcard ảnh',
            },
            {
              id: 'bai-7' as const,
              badge: 'Bài 7',
              title: 'Thuốc Tả Hạ',
              desc: '60 Slides • 13 Vị (Công hạ, Nhuận hạ, Trục thủy) + Xử trí ngộ độc',
            },
            {
              id: 'bai-10' as const,
              badge: 'Bài 10',
              title: 'Thuốc Lý Khí',
              desc: '30 Slides • 13 Vị (7 Hành khí, 6 Phá khí) + 4 Bảng so sánh',
            },
            {
              id: 'bai-11' as const,
              badge: 'Bài 11',
              title: 'Thuốc Hoạt Huyết Hóa Ứ',
              desc: '30 Slides • 15 Vị (10 Hoạt huyết, 5 Phá huyết) + 4 Cặp phối ngũ',
            },
            {
              id: 'bai-12' as const,
              badge: 'Bài 12',
              title: 'Thuốc Bình Can Tức Phong',
              desc: '18 Slides • 9 Vị (Hàn lương, Bình, Ôn nhiệt) + Ngô công vs Toàn yết',
            },
            {
              id: 'bai-13' as const,
              badge: 'Bài 13',
              title: 'Thuốc Cầm Máu (Chỉ Huyết)',
              desc: '31 Slides • Danh pháp dược liệu + 14 Vị (3 nhóm) & Nguyên tắc lâm sàng',
            },
            {
              id: 'bai-14' as const,
              badge: 'Bài 14',
              title: 'Thuốc Tiêu Thực',
              desc: '17 Slides • 6 Vị (Đạo nha, Mạch nha, Kê nội kim, Sơn tra, Thần khúc, La bặc tử)',
            },
            {
              id: 'bai-15' as const,
              badge: 'Bài 15',
              title: 'Thuốc Hóa Đàm – Chỉ Khái',
              desc: '49 Slides • 19 Vị (Thanh đàm, Ôn đàm, Ôn phế & Thanh phế chỉ khái)',
            },
            {
              id: 'bai-16' as const,
              badge: 'Bài 16 (Mới ✨)',
              title: 'Thuốc Khai Khiếu',
              desc: '24 Slides • 4 Vị (Xạ hương, Băng phiến, Thạch xương bồ, Tô hợp hương) & Bế–Thoát',
            },
            {
              id: 'bai-17' as const,
              badge: 'Bài 17 (Mới ✨)',
              title: 'Nhóm Thuốc An Thần',
              desc: '48 Slides • 15 Vị (4 Trọng trấn, 11 Dưỡng tâm) + Giao thoa Bình Can & 5 Tầng',
            },
          ].map((les) => {
            const active = selectedLesson === les.id;
            return (
              <button
                key={les.id}
                type="button"
                onClick={() => {
                  happySound.playHappyChirp();
                  setSelectedLesson(les.id);
                  setSearchQuery('');
                }}
                className={`text-left p-3.5 rounded-2xl border-2 transition-all flex flex-col justify-between gap-1.5 ${
                  active
                    ? 'bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A] border-[#F59E0B] shadow-happy-sm'
                    : 'bg-[#FFFDF4] hover:bg-[#FFF8DC]/60 border-[#F7E3A3]'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                        active
                          ? 'bg-[#F59E0B] text-white'
                          : 'bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B]'
                      }`}
                    >
                      {les.badge}
                    </span>
                    <span className="text-[10px] font-extrabold text-[#B45309]">
                      {active ? 'Đang học 🐣' : 'Học →'}
                    </span>
                  </div>
                  <p className="font-display font-extrabold text-xs sm:text-sm text-[#4A3519] leading-snug">
                    {les.title}
                  </p>
                  <p className="text-[11px] text-[#7C623B] line-clamp-2">{les.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Banner Bài Giảng Lý Thuyết (Tự động hiển thị theo Bài 1 hoặc Bài 2) */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A]/85 border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy">
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {selectedLesson === 'bai-1' ? (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Buổi 1 • Bài 1 (32 Slides chuẩn hóa)</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: ThS.BSNT. Nguyễn Thị Ngọc Huyền</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 1: Đại Cương Về Thuốc Y Học Cổ Truyền 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Bài giảng điện tử trích xuất <strong className="text-[#4A3519]">100% nội dung cốt lõi, sơ đồ SmartArt và 14 hình ảnh/bảng biểu gốc</strong> từ slide bài giảng chính thức. Thiết kế trực quan giúp nắm vững nền tảng lý thuyết trước khi luyện đề 50 câu trắc nghiệm.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 1</p>
                    <p className="text-[#7C623B]">Khái niệm Luật Dược, nguồn gốc &amp; lịch sử phát triển TQ – VN.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Flame className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 2</p>
                    <p className="text-[#7C623B]">Tính năng thuốc: Tứ khí, Ngũ vị, Thăng giáng phù trầm, Quy kinh.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 3</p>
                    <p className="text-[#7C623B]">Phối ngũ Thất tình, Thập bát phản, Kiêng kỵ, Liều dùng &amp; Độc tính (TT 42).</p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedLesson === 'bai-2' ? (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Buổi 1 • Bài 2 (32 Slides • 24 Vị thuốc)</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: ThS.BSNT. Nguyễn Thị Ngọc Huyền</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 2: Thuốc Giải Biểu (解表药) 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Tổng hợp đầy đủ <strong className="text-[#4A3519]">Đại cương thuốc giải biểu, 14 vị Thuốc phát tán phong hàn và 10 vị Thuốc phát tán phong nhiệt</strong> kèm toàn bộ <strong className="text-[#4A3519]">25 hình ảnh dược liệu gốc từ slide</strong>, tên khoa học, bộ phận dùng, tính vị quy kinh, công năng, chỉ định, liều lượng, kiêng kỵ và mẹo nhớ nhanh.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 1</p>
                    <p className="text-[#7C623B]">Phân tích đặc điểm chung, cơ chế tác dụng và phân nhóm thuốc giải biểu.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Flame className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 2</p>
                    <p className="text-[#7C623B]">Trình bày tên Việt Nam, tên khoa học và bộ phận dùng của 24 vị thuốc.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 3</p>
                    <p className="text-[#7C623B]">Nắm vững tính vị, quy kinh, tác dụng, chỉ định, chống chỉ định &amp; liều lượng.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedLesson === 'bai-3' ? (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Bài 3 • 74 Slides • 22 Vị thuốc &amp; 11 Biểu đồ</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: ThS.BS. Trịnh Vũ Quỳnh Mai</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 3: Thuốc Thanh Nhiệt (清热药) 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Bài giảng chuẩn hóa từ <strong className="text-[#4A3519]">74 trang Slide</strong> gồm: Đại cương thanh giải lý nhiệt, bảng tổng hợp 5 phân nhóm, <strong className="text-[#4A3519]">22 vị thuốc thanh nhiệt trọng tâm kèm ảnh dược liệu &amp; thước đo chuẩn</strong>, bảng đối chiếu Tam Hoàng (Hoàng cầm – Hoàng liên – Hoàng bá) và <strong className="text-[#4A3519]">11 biểu đồ so sánh cường độ tác dụng</strong> theo tạng phủ.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 1 &amp; 2</p>
                    <p className="text-[#7C623B]">Khái niệm, 5 phân nhóm, nguồn gốc, bộ phận dùng, tính vị quy kinh của 22 vị thuốc.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Flame className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 3</p>
                    <p className="text-[#7C623B]">Tác dụng, ứng dụng lâm sàng, liều dùng, chú ý &amp; kiêng kỵ (&ldquo;Trúng bệnh tức chỉ&rdquo;).</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 4</p>
                    <p className="text-[#7C623B]">So sánh cường độ thanh nhiệt qua 11 biểu đồ &amp; vận dụng điều trị lâm sàng.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedLesson === 'bai-4' ? (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Bài 4 • Slides 1 – 24 • 11 Vị thuốc có ảnh gốc</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: ThS.BS. Lê Thị Diệu Hằng</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 4: Thuốc Khứ Phong Thấp (祛风湿药) 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Phân tách chuyên sâu từ bài giảng <em>Nhóm thuốc Khứ phong thấp – Hóa thấp</em>: Tổng hợp <strong className="text-[#4A3519]">3 phân nhóm Thuốc trừ thấp, Đại cương chứng Tý, 8 nguyên tắc phối ngũ lâm sàng</strong> (&ldquo;Trị phong tiên trị huyết, huyết hành phong tất diệt&rdquo;) và <strong className="text-[#4A3519]">11 vị thuốc trừ phong thấp thường dùng kèm ảnh cây tươi &amp; dược liệu khô</strong>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 1</p>
                    <p className="text-[#7C623B]">Phân loại 3 nhóm thuốc trừ thấp, đại cương chứng Tý &amp; công năng thuốc khứ phong thấp.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Flame className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 2</p>
                    <p className="text-[#7C623B]">Phân tích 8 nguyên tắc phối ngũ &amp; nắm vững 11 vị thuốc (Hy thiêm, Tang ký sinh, Mã tiền tử...).</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 3</p>
                    <p className="text-[#7C623B]">Vận dụng giải quyết Case Study lâm sàng viêm khớp mạn &amp; 7 câu hỏi lượng giá.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedLesson === 'bai-5' ? (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Bài 5 • Slides 25 – 44 • 5 Vị thuốc + Case Study</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: ThS.BS. Lê Thị Diệu Hằng</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 5: Thuốc Hóa Thấp (Phương Hương Hóa Thấp – 化湿药) 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Phân tách chuyên sâu về nhóm <strong className="text-[#4A3519]">Thuốc phương hương hóa thấp ở Tỳ Vị</strong>: Đại cương vị cay thơm tính ôn táo, <strong className="text-[#4A3519]">5 lưu ý phối ngũ lâm sàng</strong>, <strong className="text-[#4A3519]">5 vị thuốc hóa thấp tiêu biểu</strong> (<em>Hoắc hương, Sa nhân, Thương truật, Đại phúc bì, Thảo quả</em>) kèm ảnh dược liệu gốc, tình huống lâm sàng (Case Study) và 7 câu hỏi lượng giá.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 1</p>
                    <p className="text-[#7C623B]">Đặc điểm thuốc cay thơm ôn táo giải tỏa nội thấp ở Tỳ Vị &amp; 5 nguyên tắc phối ngũ.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Flame className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 2</p>
                    <p className="text-[#7C623B]">Nắm vững 5 vị thuốc hóa thấp: Hoắc hương, Sa nhân, Thương truật, Đại phúc bì, Thảo quả.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 3</p>
                    <p className="text-[#7C623B]">Phân biệt Thấp ở Tỳ Vị vs Thấp ở kinh lạc, cảnh giác tính ôn táo của Thương truật.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedLesson === 'bai-6' ? (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Bài 6 • 48 Slides • 11 Vị thuốc (3 phân nhóm)</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: ThS.BS. Dư Thị Cẩm Quỳnh</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 6: Thuốc Lợi Thủy Trừ Thấp (利水渗湿药) 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Bài giảng chuẩn hóa 100% từ <strong className="text-[#4A3519]">48 trang Slide</strong>: Đại cương &amp; phân biệt với Thuốc Thanh nhiệt, <strong className="text-[#4A3519]">11 vị thuốc trọng tâm thuộc 3 phân nhóm</strong> (<em>Lợi thủy tiêu thũng – Lợi thủy thông lâm – Lợi thấp thoái hoàng</em>) kèm ảnh gốc sắc nét, bảng so sánh đối chiếu, <strong className="text-[#4A3519]">nguyên tắc phối ngũ 13 thể bệnh lâm sàng</strong> và bộ Flashcard hình ảnh nhận diện thuốc!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu O1 – O2</p>
                    <p className="text-[#7C623B]">Định nghĩa, cơ chế “nhạt thấm lợi, đắng giáng tiết” &amp; 11 vị thuốc thuộc 3 phân nhóm.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Flame className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu O3 – O4</p>
                    <p className="text-[#7C623B]">Chống chỉ định, cảnh báo Quan mộc thông &amp; phối ngũ 13 thể bệnh lâm sàng.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu O5</p>
                    <p className="text-[#7C623B]">Phân biệt ưu tiên giữa 3 phân nhóm &amp; liên hệ bài thuốc với bệnh lý hiện đại.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedLesson === 'bai-7' ? (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Bài 7 • 60 Slides • 13 Vị thuốc (3 phân nhóm)</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: ThS.BS. Dư Thị Cẩm Quỳnh</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 7: Thuốc Tả Hạ (泻下药) 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Bài giảng đầy đủ từ <strong className="text-[#4A3519]">60 trang Slide</strong>: Đại cương &amp; nguyên tắc <em>“trúng bệnh tức chỉ”</em>, <strong className="text-[#4A3519]">13 vị thuốc trọng tâm thuộc 3 phân nhóm</strong> (<em>Công hạ 4 vị – Nhuận hạ 3 vị – Trục thủy 6 vị</em>) kèm ảnh dược liệu gốc, 4 cặp bảng phân biệt dễ nhầm, <strong className="text-[#4A3519]">phối ngũ 9 thể bệnh lâm sàng</strong> và quy trình xử trí ngộ độc thuốc trục thủy!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu O1 – O2</p>
                    <p className="text-[#7C623B]">Cơ chế “phủ để rút củi”, 3 phân nhóm &amp; 13 vị thuốc tả hạ trọng tâm.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Flame className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu O3 – O4</p>
                    <p className="text-[#7C623B]">Phối ngũ 9 thể bệnh (Thừa khí thang, Thập táo thang...) &amp; chống chỉ định thai kỳ.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu O5</p>
                    <p className="text-[#7C623B]">Nhận biết dấu hiệu ngộ độc, xử trí cấp cứu &amp; bào chế giảm độc nhóm trục thủy.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedLesson === 'bai-10' ? (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Bài 10 • 30 Slides • 13 Vị thuốc (2 phân nhóm)</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: ThS.BSNT. Nguyễn Thị Ngọc Huyền</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 10: Thuốc Lý Khí (理气药) 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Bài giảng chuẩn hóa 100% từ <strong className="text-[#4A3519]">30 trang Slide</strong>: Đại cương &amp; 6 tác dụng chung, <strong className="text-[#4A3519]">7 vị Thuốc Hành khí giải uất</strong> (Hương phụ, Sa nhân, Ô dược, Trần bì, Thanh bì, Bạch đậu khấu, Mộc hương) + <strong className="text-[#4A3519]">6 vị Thuốc Phá khí giáng nghịch</strong> (Chỉ thực, Chỉ xác, Hậu phác, Đại phúc bì, Thị đế, Trầm hương) và 4 bảng so sánh dược tính kinh điển!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 1</p>
                    <p className="text-[#7C623B]">Đặc điểm chung, phân loại 2 nhóm Hành khí giải uất &amp; Phá khí giáng nghịch.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Layers className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 2</p>
                    <p className="text-[#7C623B]">Tên VN, tên khoa học, tính vị, quy kinh &amp; liều dùng 13 vị thuốc thường dùng.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Scale className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 3</p>
                    <p className="text-[#7C623B]">Phân biệt Trần bì–Thanh bì, Đậu khấu–Sa nhân, Chỉ thực–Chỉ xác, Hậu phác–Chỉ thực.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedLesson === 'bai-11' ? (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Bài 11 • 30 Slides • 15 Vị thuốc (2 phân nhóm)</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: ThS.BSNT. Nguyễn Thị Ngọc Huyền</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 11: Thuốc Hoạt Huyết Hóa Ứ (活血化瘀药) 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Bài giảng chuẩn hóa 100% từ <strong className="text-[#4A3519]">30 trang Slide</strong>: Đại cương &amp; nguyên tắc phối ngũ hành khí, <strong className="text-[#4A3519]">10 vị Thuốc Hoạt huyết</strong> (Đan sâm, Xuyên khung, Ích mẫu, Ngưu tất, Đào nhân, Tạo giác thích, Bồ hoàng, Một dược, Nhũ hương, Hồng hoa), <strong className="text-[#4A3519]">5 vị Thuốc Phá huyết</strong> (Uất kim, Khương hoàng, Tam lăng, Nga truật, Tô mộc) và 4 cặp phối ngũ kinh điển!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 1</p>
                    <p className="text-[#7C623B]">Đặc điểm chung, cơ chế &amp; phân biệt Thuốc Hoạt huyết với Phá huyết / Trục ứ.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Flame className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 2</p>
                    <p className="text-[#7C623B]">Tên VN, tên khoa học, quy kinh &amp; liều lượng 15 vị thuốc hoạt huyết hóa ứ.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Scale className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 3</p>
                    <p className="text-[#7C623B]">Xuyên khung trị 4 thể đau đầu &amp; 4 cặp phối ngũ (Nhũ hương–Một dược, Đào nhân–Hồng hoa...).</p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedLesson === 'bai-12' ? (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Bài 12 • 18 Slides • 9 Vị thuốc (3 nhóm tính vị)</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: ThS.BS.CK2 Trần Minh Quang</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 12: Thuốc Bình Can Tức Phong (平肝息风药) 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Bài giảng chuẩn hóa 100% từ <strong className="text-[#4A3519]">18 trang Slide</strong>: Bản chất Trấn kinh – Tiềm dương (3 cơ chế Nội phong vs Ngoại phong), <strong className="text-[#4A3519]">9 vị thuốc chia 3 nhóm</strong> (<em>Hàn lương:</em> Câu đằng, Thuyền thoái, Địa long; <em>Tính bình:</em> Thiên ma, Cương tàm, Tang ký sinh, Toàn yết; <em>Ôn nhiệt:</em> Bạch tật lê, Ngô công), cặp <strong>Chỉ Kinh Tán</strong> &amp; 3 Protocols an toàn!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 1</p>
                    <p className="text-[#7C623B]">Phân biệt Bình Can Tiềm Dương vs Tức Phong Chỉ Kinh &amp; Nội phong vs Ngoại phong.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Scale className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 2</p>
                    <p className="text-[#7C623B]">Thuộc tính vị, quy kinh, liều tối đa &amp; cặp Ngô công vs Toàn yết (Chỉ Kinh Tán).</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 3</p>
                    <p className="text-[#7C623B]">Bào chế Tiên sắc – Hậu hạ – Giảm độc &amp; 3 Protocols quản lý rủi ro thai kỳ/độc tính.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedLesson === 'bai-13' ? (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Bài 13 • 31 Slides • Danh pháp &amp; 14 Vị thuốc (3 nhóm)</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: ThS.BS.CK2 Trần Minh Quang</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 13: Thuốc Cầm Máu – Chỉ Huyết (止血药) 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Bài giảng chuẩn hóa 100% từ <strong className="text-[#4A3519]">31 trang Slide</strong>: Hệ thống danh pháp khoa học dược liệu (10 bộ phận dùng &amp; 4 ví dụ), mô hình <em>The Dam vs The River Guide</em> (<strong>Chỉ huyết bất lưu ứ</strong>), <strong className="text-[#4A3519]">14 vị thuốc chia 3 nhóm</strong> (<em>Khứ ứ &amp; Sao than 7 vị • Lương huyết 5 vị • Ôn kinh 2 vị</em>) và 3 đại kỵ lâm sàng!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 1</p>
                    <p className="text-[#7C623B]">Giải mã tên Latin dược liệu &amp; nguyên lý “Chỉ huyết bất lưu ứ”.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Flame className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 2</p>
                    <p className="text-[#7C623B]">Phân biệt Ngẫu tiết–Bồ hoàng, 3 vị Sao than, 3 vị Lương huyết &amp; Ngải cứu–Ô tặc cốt.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 3</p>
                    <p className="text-[#7C623B]">Chiến lược Cấp trị tiêu–Hoãn trị bản, Khí là soái của huyết &amp; tránh “Bế môn lưu khấu”.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedLesson === 'bai-14' ? (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Bài 14 • 17 Slides • 6 Vị thuốc Tiêu thực</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: TS.DS. Khưu Mỹ Lệ</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 14: Thuốc Tiêu Thực (消食药) 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Bài giảng chuẩn hóa 100% từ <strong className="text-[#4A3519]">17 trang Slide</strong>: Định nghĩa, đặc điểm chung (tính ấm hoặc bình, không có tính lạnh), 3 thể phối ngũ lâm sàng &amp; chi tiết <strong className="text-[#4A3519]">6 vị thuốc trọng tâm</strong> (<em>Đạo nha, Mạch nha, Kê nội kim, Sơn tra, Thần khúc, La bặc tử</em>) kèm bảng đối chiếu Mạch nha – Đạo nha!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 1</p>
                    <p className="text-[#7C623B]">Định nghĩa (thực tích vs tỳ hư), tác dụng khai vị &amp; 3 thể phối ngũ nguyên nhân.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Scale className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 2</p>
                    <p className="text-[#7C623B]">Phân biệt Mạch nha vs Đạo nha, Sơn tra (thịt/dầu), Kê nội kim (rau củ/sáp niệu).</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Layers className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 3</p>
                    <p className="text-[#7C623B]">Thành phần Lục Thần Khúc (lên men mùa hè) &amp; cách sắc La bặc tử (sao, đập vỡ nhỏ).</p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedLesson === 'bai-15' ? (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Bài 15 • 49 Slides • 19 Vị thuốc (4 phân nhóm)</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: TS.DS. Khưu Mỹ Lệ</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 15: Thuốc Hóa Đàm – Chỉ Khái Bình Suyễn 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Bài giảng chuẩn hóa 100% từ <strong className="text-[#4A3519]">49 trang Slide</strong>: <strong className="text-[#4A3519]">Thanh hóa nhiệt đàm</strong> (7 vị: Bối mẫu, Qua lâu, Tiền hồ, Thiên trúc hoàng, Trúc lịch, Trúc nhự, Cát cánh), <strong className="text-[#4A3519]">Ôn hóa hàn đàm</strong> (4 vị: Bạch giới tử, Bán hạ, Tạo giác, Thiên nam tinh), <strong className="text-[#4A3519]">Ôn phế chỉ khái</strong> (6 vị) và <strong className="text-[#4A3519]">Thanh phế chỉ khái</strong> (2 vị)!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 1</p>
                    <p className="text-[#7C623B]">Phân biệt Thanh hóa nhiệt đàm vs Ôn hóa hàn đàm &amp; Thanh phế vs Ôn phế.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Flame className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 2</p>
                    <p className="text-[#7C623B]">Bộ ba từ Tre (Thiên trúc hoàng, Trúc lịch, Trúc nhự) &amp; 3 dạng Bán hạ (Khương–Pháp–Khúc).</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 3</p>
                    <p className="text-[#7C623B]">Cấm kỵ sống còn: Sởi đang mọc ban cấm chữa ho; tiêu chảy kỵ Hạnh nhân; bọc vải Tỳ bà diệp.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedLesson === 'bai-16' ? (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Bài 16 • 24 Slides • 4 Vị thuốc Khai khiếu</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: ThS.BS.CK2 Trần Minh Quang</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 16: Thuốc Khai Khiếu (Phục hồi Thần minh) 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Bài giảng chuẩn hóa 100% từ <strong className="text-[#4A3519]">24 trang Slide gốc</strong>: Phân biệt sống còn <strong className="text-[#4A3519]">Bế chứng vs Thoát chứng</strong>, phép <strong className="text-[#4A3519]">Lương khai vs Ôn khai</strong>, 4 vị trọng tâm (<strong className="text-[#4A3519]">Xạ hương, Băng phiến, Thạch xương bồ, Tô hợp hương</strong>), dạng dùng Hoàn/Tán vs Sắc uống &amp; lưu đồ cấp cứu Đông – Tây y ABCs!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 1</p>
                    <p className="text-[#7C623B]">Chẩn đoán Bế chứng (cắn chặt, nắm chặt) vs Thoát chứng (tuyệt đối CẤM dùng Khai khiếu).</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Scale className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 2</p>
                    <p className="text-[#7C623B]">Phân biệt 4 vị: Xạ hương (cực mạnh, kỵ thai), Băng phiến (Lương khai), Xương bồ (sắc, β-asarone), Tô hợp hương (Ôn khai).</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Award className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 3</p>
                    <p className="text-[#7C623B]">Không sắc lâu, dùng ngắn ngày • Khai khiếu (Thần Tỉnh) vs An thần (Thần Yên) &amp; Hồi sức ABCs.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold shadow-xs">
                  <span>🌿 Môn: Thuốc Y Học Cổ Truyền</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                  <span>📚 Bài 17 • 48 Slides • 15 Vị thuốc (2 phân nhóm)</span>
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 border border-[#FDE08B] text-xs font-semibold text-[#7C623B]">
                  <span>GV: ThS.BS.CK2 Trần Minh Quang</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
                Bài 17: Nhóm Thuốc An Thần 🐣
              </h1>

              <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
                Bài giảng chuẩn hóa 100% từ <strong className="text-[#4A3519]">48 trang Slide</strong>: Học thuyết <strong className="text-[#4A3519]">Ngũ tạng tàng Thần</strong>, phân nhóm <strong className="text-[#4A3519]">Trọng trấn an thần</strong> (4 vị Thực chứng: Chu sa, Từ thạch, Long cốt, Trân châu mẫu) &amp; <strong className="text-[#4A3519]">Dưỡng tâm an thần</strong> (11 vị Hư chứng: Toan táo nhân → Liên tâm), chuyên đề <strong className="text-[#4A3519]">Giao thoa Bình Can Tiềm Dương &amp; 5 Tầng Công Năng</strong> + Case Study Slide 48!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Layers className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 1</p>
                    <p className="text-[#7C623B]">Ngũ tạng tàng Thần (Hồn–Thần–Ý–Phách–Chí) &amp; Thực chứng (Trọng trấn) vs Hư chứng (Dưỡng tâm).</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <Scale className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 2</p>
                    <p className="text-[#7C623B]">Bảng Slide 41: Mẫu lệ – Trân châu mẫu – Từ thạch (3 cầu nối vàng) &amp; 5 Tầng công năng liên tục.</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 border border-[#FDE08B] flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-[#4A3519]">Mục tiêu 3</p>
                    <p className="text-[#7C623B]">Bào chế sống còn: Chu sa không đun lửa (HgS), Toan táo nhân sao đen, Viễn chí bỏ lõi chích mật, Long cốt kỵ cá.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Card Tiến độ học & Nút làm đề ngay */}
          <div className="w-full lg:w-72 bg-white/95 backdrop-blur rounded-3xl border-2 border-[#FDE08B] p-5 shadow-happy text-center space-y-3.5 shrink-0">
            <div className="flex items-center justify-center gap-2">
              <div className="w-14 h-14 rounded-2xl bg-[#FFF8DC] border border-[#FDE08B] flex items-center justify-center p-1">
                <HappyAvatarImg className="w-12 h-12 animate-float-slow" />
              </div>
              <div className="text-left">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#D97706]">
                  Học cùng Happy &amp; Chuchi
                </p>
                <p className="font-display font-extrabold text-base text-[#4A3519]">
                  Đã hoàn thành: {completedCount}/{totalSectionsForLesson} phần
                </p>
                <p className="text-[11px] text-[#7C623B]">
                  {activeImages.length} ảnh slide • {activeFlashcards.length} thẻ Flashcard
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePracticeCurrentLesson}
              className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#D97706] hover:to-[#B45309] text-white font-display font-bold text-xs sm:text-sm shadow-happy-sm transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>
                {selectedLesson === 'bai-1'
                  ? 'Thi ngay Đề Bài 1 (50 câu) 🐣'
                  : selectedLesson === 'bai-2'
                  ? 'Thi ngay Đề Bài 2 (50 câu) 🐣'
                  : selectedLesson === 'bai-3'
                  ? 'Thi ngay Đề Bài 3 – Thanh Nhiệt 🐣'
                  : selectedLesson === 'bai-6'
                  ? 'Thi ngay Đề Bài 6 – Lợi Thủy 🐣'
                  : selectedLesson === 'bai-7'
                  ? 'Thi ngay Đề Bài 7 – Thuốc Tả Hạ 🐣'
                  : selectedLesson === 'bai-10'
                  ? 'Thi ngay Đề Bài 10 – Thuốc Lý Khí 🐣'
                  : selectedLesson === 'bai-11'
                  ? 'Thi ngay Đề Bài 11 – Hoạt Huyết 🐣'
                  : selectedLesson === 'bai-12'
                  ? 'Thi ngay Đề Bài 12 – Bình Can Tức Phong 🐣'
                  : selectedLesson === 'bai-13'
                  ? 'Thi ngay Đề Bài 13 – Thuốc Chỉ Huyết 🐣'
                  : selectedLesson === 'bai-14'
                  ? 'Thi ngay Đề Bài 14 – Thuốc Tiêu Thực 🐣'
                  : selectedLesson === 'bai-15'
                  ? 'Thi ngay Đề Bài 15 – Thuốc Hóa Đàm 🐣'
                  : selectedLesson === 'bai-16'
                  ? 'Thi ngay Đề Bài 16 – Thuốc Khai Khiếu 🐣'
                  : selectedLesson === 'bai-17'
                  ? 'Thi ngay Đề Bài 17 – Nhóm Thuốc An Thần 🐣'
                  : 'Thi Đề Khứ Phong Thấp – Hóa Thấp 🐣'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Thanh Công Cụ: Chuyển Chế Độ Xem + Mục Lục Nhanh + Tìm Kiếm */}
      <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md rounded-3xl border-2 border-[#FDE08B] p-3.5 sm:p-4 shadow-happy-sm space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* 3 Tab Chế độ học */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#FFFDF4] p-1.5 rounded-2xl border border-[#F7E3A3]">
            <button
              type="button"
              onClick={() => {
                happySound.playSoftTapChirp();
                setViewMode('lecture');
              }}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'lecture'
                  ? 'bg-[#F59E0B] text-white shadow-xs'
                  : 'text-[#4A3519] hover:bg-[#FEF3C7]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>1. Bài giảng lý thuyết đầy đủ</span>
            </button>

            <button
              type="button"
              onClick={() => {
                happySound.playSoftTapChirp();
                setViewMode('gallery');
              }}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'gallery'
                  ? 'bg-[#F59E0B] text-white shadow-xs'
                  : 'text-[#4A3519] hover:bg-[#FEF3C7]'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>2. Toàn bộ ảnh Slide &amp; Ghi chú ({activeImages.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                happySound.playSoftTapChirp();
                setViewMode('flashcards');
              }}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'flashcards'
                  ? 'bg-[#F59E0B] text-white shadow-xs'
                  : 'text-[#4A3519] hover:bg-[#FEF3C7]'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>3. Flashcard Ôn thi nhanh ({activeFlashcards.length})</span>
            </button>
          </div>

          {/* Ô tìm kiếm nhanh */}
          <div className="relative flex-1 max-w-xs">
            <Search className="w-4 h-4 text-[#D97706] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                selectedLesson === 'bai-1'
                  ? 'Tìm nhanh: Thập bát phản, Ô đầu, Tứ khí...'
                  : selectedLesson === 'bai-2'
                  ? 'Tìm vị thuốc: Ma hoàng, Tế tân, Sài hồ, Cát căn...'
                  : selectedLesson === 'bai-3'
                  ? 'Tìm vị thuốc: Thạch cao, Hoàng liên, Kim ngân hoa, Sinh địa...'
                  : selectedLesson === 'bai-4'
                  ? 'Tìm vị thuốc: Hy thiêm, Tang ký sinh, Mã tiền tử, Độc hoạt...'
                  : selectedLesson === 'bai-5'
                  ? 'Tìm vị thuốc: Hoắc hương, Sa nhân, Thương truật, Thảo quả...'
                  : selectedLesson === 'bai-6'
                  ? 'Tìm vị thuốc: Phục linh, Trạch tả, Xa tiền tử, Mộc thông, Kim tiền thảo...'
                  : selectedLesson === 'bai-7'
                  ? 'Tìm vị thuốc: Đại hoàng, Mang tiêu, Hỏa ma nhân, Cam toại, Ba đậu sương...'
                  : selectedLesson === 'bai-10'
                  ? 'Tìm vị thuốc: Hương phụ, Sa nhân, Trần bì, Thanh bì, Chỉ thực, Thị đế, Trầm hương...'
                  : selectedLesson === 'bai-11'
                  ? 'Tìm vị thuốc: Đan sâm, Xuyên khung, Ích mẫu, Ngưu tất, Nhũ hương, Tam lăng...'
                  : selectedLesson === 'bai-12'
                  ? 'Tìm vị thuốc: Câu đằng, Thuyền thoái, Thiên ma, Cương tàm, Địa long, Toàn yết, Ngô công...'
                  : selectedLesson === 'bai-13'
                  ? 'Tìm vị thuốc: Tam thất, Bạch cập, Bồ hoàng, Ngẫu tiết, Hoa hòe, Trắc bách diệp, Ngải cứu...'
                  : selectedLesson === 'bai-14'
                  ? 'Tìm vị thuốc: Đạo nha, Mạch nha, Kê nội kim, Sơn tra, Thần khúc, La bặc tử...'
                  : selectedLesson === 'bai-15'
                  ? 'Tìm vị thuốc: Bối mẫu, Qua lâu, Trúc nhự, Cát cánh, Bán hạ, Thiên nam tinh, Bách bộ, Tỳ bà diệp...'
                  : selectedLesson === 'bai-16'
                  ? 'Tìm vị thuốc: Xạ hương, Băng phiến, Thạch xương bồ, Tô hợp hương, Bế chứng, Lương khai...'
                  : 'Tìm vị thuốc: Chu sa, Từ thạch, Long cốt, Trân châu mẫu, Toan táo nhân, Bá tử nhân, Viễn chí, Liên tâm...'
              }
              className="w-full pl-9 pr-8 py-2 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] text-xs font-semibold text-[#4A3519] placeholder:text-[#7C623B]/70 focus:outline-none focus:border-[#F59E0B]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#7C623B] hover:text-[#4A3519]"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Mục lục nhảy nhanh tới từng phần khi ở chế độ Bài giảng */}
        {viewMode === 'lecture' && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <span className="font-bold text-[#B45309] shrink-0 flex items-center gap-1">
              <Compass className="w-3.5 h-3.5" />
              <span>Đi tới nhanh:</span>
            </span>
            {(selectedLesson === 'bai-1'
              ? [
                  { id: 'sec-1', label: 'I. Khái niệm, Nguồn gốc & Lịch sử' },
                  { id: 'sec-2-1', label: 'II.1. Tứ khí & Ngũ vị' },
                  { id: 'sec-2-2', label: 'II.2. Thăng giáng phù trầm & Quy kinh' },
                  { id: 'sec-3-1', label: 'III.1. Phối ngũ & Thập bát phản' },
                  { id: 'sec-3-2', label: 'III.2. Kiêng kỵ & Liều dùng' },
                  { id: 'sec-3-4', label: 'III.3. Độc tính & Danh mục TT 42/2017' },
                ]
              : selectedLesson === 'bai-2'
              ? [
                  { id: 'b2-sec-1', label: 'I. Đại cương Thuốc giải biểu' },
                  { id: 'b2-sec-compare', label: 'Bảng đối chiếu Phong hàn vs Phong nhiệt' },
                  { id: 'b2-sec-2', label: 'II. Thuốc phát tán phong hàn (14 vị)' },
                  { id: 'b2-sec-3', label: 'III. Thuốc phát tán phong nhiệt (10 vị)' },
                  { id: 'b2-sec-summary', label: 'IV. Bảng tổng kết nhanh 24 vị thuốc' },
                ]
              : selectedLesson === 'bai-3'
              ? [
                  { id: 'b3-sec-1', label: 'I. Đại cương & 5 Phân nhóm' },
                  { id: 'b3-sec-2', label: 'II. Thanh nhiệt tả hỏa (5 vị)' },
                  { id: 'b3-sec-3', label: 'III. Thanh nhiệt táo thấp (5 vị & Tam Hoàng)' },
                  { id: 'b3-sec-4', label: 'IV. Thanh nhiệt giải độc (6 vị)' },
                  { id: 'b3-sec-5', label: 'V. Thanh nhiệt lương huyết (4 vị)' },
                  { id: 'b3-sec-6', label: 'VI. Thanh nhiệt giải thử (2 vị)' },
                  { id: 'b3-sec-7', label: 'VII. 11 Biểu đồ so sánh cường độ & Bảng tổng kết' },
                ]
              : selectedLesson === 'bai-4'
              ? [
                  { id: 'b4-sec-1', label: 'I. Phân loại Thuốc trừ thấp & Đại cương Khứ phong thấp' },
                  { id: 'b4-sec-2', label: 'II. 11 Vị thuốc Trừ phong thấp thường dùng' },
                  { id: 'b4-sec-summary', label: 'III. Bảng đối chiếu nhanh 11 vị Khứ phong thấp' },
                  { id: 'b45-sec-case-quiz', label: 'IV. Case Study lâm sàng & 7 Câu hỏi lượng giá' },
                ]
              : selectedLesson === 'bai-5'
              ? [
                  { id: 'b5-sec-1', label: 'I. Đại cương Thuốc hóa thấp & 5 Lưu ý phối ngũ' },
                  { id: 'b5-sec-2', label: 'II. 5 Vị thuốc Hóa thấp tiêu biểu' },
                  { id: 'b5-sec-summary', label: 'III. Bảng đối chiếu nhanh 5 vị Hóa thấp' },
                  { id: 'b45-sec-case-quiz', label: 'IV. Case Study lâm sàng & 7 Câu hỏi lượng giá' },
                ]
              : selectedLesson === 'bai-6'
              ? [
                  { id: 'b6-sec-1', label: 'I. Đại cương & Phân biệt Thanh nhiệt' },
                  { id: 'b6-sec-2', label: 'II. Lợi thủy tiêu thũng (4 vị)' },
                  { id: 'b6-sec-3', label: 'III. Lợi thủy thông lâm (5 vị)' },
                  { id: 'b6-sec-4', label: 'IV. Lợi thấp thoái hoàng (2 vị)' },
                  { id: 'b6-sec-5', label: 'V. Phối ngũ 13 thể bệnh & Bệnh lý hiện đại' },
                ]
              : selectedLesson === 'bai-7'
              ? [
                  { id: 'b7-sec-1', label: 'I. Đại cương Thuốc tả hạ' },
                  { id: 'b7-sec-2', label: 'II. Thuốc Công hạ (4 vị)' },
                  { id: 'b7-sec-3', label: 'III. Thuốc Nhuận hạ (3 vị)' },
                  { id: 'b7-sec-4', label: 'IV. Thuốc Trục thủy (6 vị)' },
                  { id: 'b7-sec-5', label: 'V. Phối ngũ 9 thể bệnh & Bệnh lý hiện đại' },
                  { id: 'b7-sec-6', label: 'VI. Độc tính & Xử trí ngộ độc' },
                ]
              : selectedLesson === 'bai-10'
              ? [
                  { id: 'b10-sec-1', label: 'I. Đại cương & 6 Tác dụng chung' },
                  { id: 'b10-sec-2', label: 'II. Thuốc Hành khí giải uất (7 vị)' },
                  { id: 'b10-sec-3', label: 'III. Thuốc Phá khí giáng nghịch (6 vị)' },
                  { id: 'b10-sec-4', label: 'IV. 4 Bảng so sánh & Tổng kết 13 vị' },
                ]
              : selectedLesson === 'bai-11'
              ? [
                  { id: 'b11-sec-1', label: 'I. Đại cương Thuốc Hoạt huyết hóa ứ' },
                  { id: 'b11-sec-2', label: 'II. Thuốc Hoạt huyết (10 vị) & Xuyên khung' },
                  { id: 'b11-sec-3', label: 'III. Thuốc Phá huyết (5 vị)' },
                  { id: 'b11-sec-4', label: 'IV. 4 Cặp phối ngũ & Tổng kết 15 vị' },
                ]
              : selectedLesson === 'bai-12'
              ? [
                  { id: 'b12-sec-1', label: 'I. Bản chất, Phân nhóm & Phối ngũ' },
                  { id: 'b12-sec-2', label: 'II. 9 Vị thuốc (Hàn – Bình – Ôn)' },
                  { id: 'b12-sec-3', label: 'III. Ngô công vs Toàn yết & Trị bản' },
                  { id: 'b12-sec-4', label: 'IV. Bào chế, 3 Protocols & Tổng kết' },
                ]
              : selectedLesson === 'bai-13'
              ? [
                  { id: 'b13-sec-1', label: 'I. Danh pháp & Đại cương Chỉ huyết' },
                  { id: 'b13-sec-2', label: 'II. Nhóm 1: Khứ ứ & Sao than (7 vị)' },
                  { id: 'b13-sec-3', label: 'III. Nhóm 2: Lương huyết (5 vị)' },
                  { id: 'b13-sec-4', label: 'IV. Nhóm 3: Kiện tỳ Ôn kinh (2 vị)' },
                  { id: 'b13-sec-5', label: 'V. Nguyên tắc lâm sàng & Bảng 14 vị' },
                ]
              : selectedLesson === 'bai-14'
              ? [
                  { id: 'b14-sec-1', label: 'I. Đại cương & 3 Thể phối ngũ' },
                  { id: 'b14-sec-2', label: 'II. 6 Vị Thuốc Tiêu Thực & So sánh Mạch–Đạo nha' },
                  { id: 'b14-sec-3', label: 'III. Bảng tổng kết 6 vị thuốc' },
                ]
              : selectedLesson === 'bai-15'
              ? [
                  { id: 'b15-sec-1', label: 'I. Đại cương Hóa đàm & Chỉ khái' },
                  { id: 'b15-sec-2', label: 'II. Thanh hóa nhiệt đàm (7 vị)' },
                  { id: 'b15-sec-3', label: 'III. Ôn hóa hàn đàm (4 vị)' },
                  { id: 'b15-sec-4', label: 'IV. Chỉ khái: Ôn phế (6) & Thanh phế (2)' },
                  { id: 'b15-sec-5', label: 'V. Bảng tổng kết 19 vị thuốc' },
                ]
              : selectedLesson === 'bai-16'
              ? [
                  { id: 'b16-sec-1', label: 'I. Cơ sở lý luận & Bế–Thoát' },
                  { id: 'b16-sec-2', label: 'II. 4 Vị Khai khiếu trọng tâm' },
                  { id: 'b16-sec-3', label: 'III. Bào chế & Khai khiếu vs An thần' },
                  { id: 'b16-sec-4', label: 'IV. YHHĐ & Lưu đồ Thần hôn' },
                ]
              : [
                  { id: 'b17-sec-1', label: 'I. Đại cương & Ngũ tạng tàng Thần' },
                  { id: 'b17-sec-2', label: 'II. Trọng trấn an thần (4 vị)' },
                  { id: 'b17-sec-3', label: 'III. Dưỡng tâm an thần (11 vị)' },
                  { id: 'b17-sec-4', label: 'IV. Giao thoa Bình Can & 5 Tầng' },
                  { id: 'b17-sec-5', label: 'V. Case Study Slide 48 & Bảng 15 vị' },
                ]
            ).map((nav) => (
              <button
                key={nav.id}
                type="button"
                onClick={() => scrollToSection(nav.id)}
                className="px-3 py-1 rounded-xl bg-[#FFF8DC] hover:bg-[#FEF3C7] text-[#4A3519] border border-[#FDE08B] font-semibold whitespace-nowrap transition-all"
              >
                {nav.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ================== CHẾ ĐỘ 2: BỘ SƯU TẬP ẢNH SLIDE & GHI CHÚ ================== */}
      {viewMode === 'gallery' && (
        <section className="space-y-6">
          <div className="bg-white rounded-3xl border-2 border-[#FDE08B] p-5 sm:p-6 shadow-happy-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-xl text-[#4A3519] flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-[#F59E0B]" />
                <span>Toàn bộ Hình ảnh, Infographic &amp; Bảng danh mục từ Slide ({filteredImages.length} ảnh)</span>
              </h2>
              <p className="text-xs text-[#7C623B] mt-0.5">
                Mỗi hình ảnh đều đi kèm phần ghi chú kiến thức cốt lõi và mẹo làm bài trắc nghiệm. Nhấn vào ảnh để phóng to!
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {filteredImages.map((img) => (
              <div key={img.id}>{renderInlineSlideImage(img.id)}</div>
            ))}
          </div>
        </section>
      )}

      {/* ================== CHẾ ĐỘ 3: FLASHCARD ÔN THI NHANH ================== */}
      {viewMode === 'flashcards' && (
        <section className="space-y-6">
          <div className="bg-white rounded-3xl border-2 border-[#FDE08B] p-5 sm:p-6 shadow-happy-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display font-bold text-xl text-[#4A3519] flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#F59E0B]" />
                  <span>
                    {selectedLesson === 'bai-1'
                      ? '12 Thẻ Flashcard Hình Ảnh Nhận Diện Thuốc – Bài 1: Đại cương Thuốc YHCT'
                      : selectedLesson === 'bai-2'
                      ? '12 Thẻ Flashcard Trọng Tâm Bài 2 – Thuốc Giải Biểu'
                      : selectedLesson === 'bai-3'
                      ? '12 Thẻ Flashcard Trọng Tâm Bài 3 – Thuốc Thanh Nhiệt'
                      : selectedLesson === 'bai-4'
                      ? '8 Thẻ Flashcard Trọng Tâm Bài 4 – Thuốc Khứ Phong Thấp'
                      : selectedLesson === 'bai-5'
                      ? '7 Thẻ Flashcard Trọng Tâm Bài 5 – Thuốc Hóa Thấp'
                      : selectedLesson === 'bai-6'
                      ? '10 Thẻ Flashcard Hình Ảnh & Trọng Tâm Bài 6 – Thuốc Lợi Thủy Trừ Thấp'
                      : selectedLesson === 'bai-7'
                      ? '10 Thẻ Flashcard Hình Ảnh & Trọng Tâm Bài 7 – Thuốc Tả Hạ'
                      : selectedLesson === 'bai-10'
                      ? '10 Thẻ Flashcard Hình Ảnh & Trọng Tâm Bài 10 – Thuốc Lý Khí'
                      : selectedLesson === 'bai-11'
                      ? '10 Thẻ Flashcard Hình Ảnh & Trọng Tâm Bài 11 – Thuốc Hoạt Huyết Hóa Ứ'
                      : selectedLesson === 'bai-12'
                      ? '10 Thẻ Flashcard Slide & Trọng Tâm Bài 12 – Thuốc Bình Can Tức Phong'
                      : selectedLesson === 'bai-13'
                      ? '10 Thẻ Flashcard Slide & Trọng Tâm Bài 13 – Thuốc Cầm Máu (Chỉ Huyết)'
                      : selectedLesson === 'bai-14'
                      ? '8 Thẻ Flashcard Slide & Trọng Tâm Bài 14 – Thuốc Tiêu Thực'
                      : selectedLesson === 'bai-15'
                      ? '10 Thẻ Flashcard Slide & Trọng Tâm Bài 15 – Thuốc Hóa Đàm – Chỉ Khái'
                      : selectedLesson === 'bai-16'
                      ? '8 Thẻ Flashcard Slide & Trọng Tâm Bài 16 – Thuốc Khai Khiếu'
                      : '10 Thẻ Flashcard Hình Ảnh & Trọng Tâm Bài 17 – Nhóm Thuốc An Thần'}
                  </span>
                </h2>
                {(selectedLesson === 'bai-1' ||
                  selectedLesson === 'bai-6' ||
                  selectedLesson === 'bai-7' ||
                  selectedLesson === 'bai-10' ||
                  selectedLesson === 'bai-11' ||
                  selectedLesson === 'bai-12' ||
                  selectedLesson === 'bai-13' ||
                  selectedLesson === 'bai-14' ||
                  selectedLesson === 'bai-15' ||
                  selectedLesson === 'bai-16' ||
                  selectedLesson === 'bai-17') && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
                    📸 Flashcard Hình ảnh Hỏi Vị Thuốc
                  </span>
                )}
              </div>
              <p className="text-xs text-[#7C623B]">
                {selectedLesson === 'bai-1' ||
                selectedLesson === 'bai-6' ||
                selectedLesson === 'bai-7' ||
                selectedLesson === 'bai-10' ||
                selectedLesson === 'bai-11' ||
                selectedLesson === 'bai-12' ||
                selectedLesson === 'bai-13' ||
                selectedLesson === 'bai-14' ||
                selectedLesson === 'bai-15' ||
                selectedLesson === 'bai-16' ||
                selectedLesson === 'bai-17'
                  ? 'Mặt trước hiển thị hình ảnh dược liệu hoặc bảng/sơ đồ hỏi tên thuốc. Nhấn vào thẻ để lật xem tên thuốc, tính vị, quy kinh & giải thích chi tiết!'
                  : 'Nhấn vào từng thẻ để lật xem đáp án chuẩn hóa từ bài giảng.'}
              </p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => {
                  const allFlipped: Record<number, boolean> = {};
                  filteredFlashcards.forEach((c) => {
                    allFlipped[c.id] = true;
                  });
                  setFlippedCards(allFlipped);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Lật mở tất cả</span>
              </button>
              <button
                type="button"
                onClick={() => setFlippedCards({})}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFF8DC] hover:bg-[#FEF3C7] text-[#B45309] border border-[#FDE08B] text-xs font-bold transition-all"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Úp lại tất cả</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredFlashcards.map((card) => {
              const isFlipped = Boolean(flippedCards[card.id]);
              const activeImageSrc = isFlipped
                ? card.backImage || card.frontImage
                : card.frontImage;

              return (
                <div
                  key={card.id}
                  onClick={() => toggleFlashcard(card.id)}
                  className={`cursor-pointer rounded-3xl border-2 p-5 sm:p-6 transition-all shadow-happy-sm flex flex-col justify-between gap-4 min-h-[240px] ${
                    isFlipped
                      ? 'bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7]/85 to-emerald-50/70 border-emerald-400 ring-2 ring-emerald-200/70'
                      : 'bg-white hover:bg-[#FFFDF4] border-[#F7E3A3] hover:border-[#F59E0B]'
                  }`}
                >
                  <div className="space-y-3">
                    {/* Header Badge */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-extrabold border ${
                          isFlipped
                            ? 'bg-emerald-600 text-white border-emerald-700'
                            : 'bg-[#FFF8DC] text-[#B45309] border-[#FDE08B]'
                        }`}
                      >
                        Thẻ #{card.id} • {card.category}
                      </span>
                      <div className="flex items-center gap-2">
                        {activeImageSrc && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openImageModal({
                                id: `fc-img-${card.id}`,
                                slideNumber: isFlipped ? `Đáp án Thẻ #${card.id}` : `Câu hỏi Thẻ #${card.id}`,
                                title: card.question,
                                src: activeImageSrc,
                                section: card.category,
                                notes: isFlipped
                                  ? card.answer.split('\n')
                                  : [
                                      'Hãy quan sát kỹ hình ảnh dược liệu hoặc các ô [?] bị che tên thuốc để đoán tên các vị thuốc trước khi lật thẻ xem đáp án!',
                                    ],
                              });
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white hover:bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-[11px] font-bold shadow-2xs transition-all"
                          >
                            <ZoomIn className="w-3.5 h-3.5" />
                            <span>Phóng to hình</span>
                          </button>
                        )}
                        <span
                          className={`text-[11px] font-extrabold ${
                            isFlipped ? 'text-emerald-700' : 'text-[#D97706]'
                          }`}
                        >
                          {isFlipped ? '✅ Đã mở đáp án' : '👆 Nhấn để lật đáp án'}
                        </span>
                      </div>
                    </div>

                    {/* Câu hỏi luôn hiển thị rõ ràng */}
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#4A3519] leading-snug">
                      {card.question}
                    </h3>

                    {/* Khung hình ảnh Flashcard (Mặt trước: Ảnh che tên thuốc [?] • Mặt sau: Ảnh hiện đầy đủ tên thuốc) */}
                    {activeImageSrc && (
                      <div
                        className={`rounded-2xl overflow-hidden border-2 p-2.5 flex flex-col items-center justify-center transition-all ${
                          isFlipped
                            ? 'bg-white border-emerald-300 shadow-xs'
                            : 'bg-[#FFFDF4] border-[#FDE08B]'
                        }`}
                      >
                        <img
                          src={activeImageSrc}
                          alt={card.question}
                          className="max-h-[340px] w-full object-contain rounded-xl"
                          loading="lazy"
                        />
                        {card.imageCaption && (
                          <p
                            className={`mt-2 text-[11px] font-bold text-center px-2 ${
                              isFlipped ? 'text-emerald-800' : 'text-[#B45309]'
                            }`}
                          >
                            {isFlipped ? '🔓 Hình đáp án đã mở khóa tên thuốc: ' : '🔒 Hình câu hỏi (đã che tên thuốc): '}
                            <span className="font-normal text-[#7C623B]">{card.imageCaption}</span>
                          </p>
                        )}
                      </div>
                    )}

                    {/* Mặt sau: Hiển thị thêm hộp giải thích chi tiết từng vị thuốc */}
                    {isFlipped ? (
                      <div className="p-3.5 rounded-2xl bg-white/95 border-2 border-emerald-300 text-xs sm:text-sm text-[#4A3519] whitespace-pre-line leading-relaxed font-semibold shadow-2xs space-y-1">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 pb-1 border-b border-emerald-100">
                          🌿 Giải thích &amp; Tên các vị thuốc trong hình:
                        </p>
                        <div>{card.answer}</div>
                      </div>
                    ) : (
                      !activeImageSrc && (
                        <p className="text-xs text-[#7C623B] italic pt-1">
                          Hãy tự nhẩm câu trả lời rồi nhấn vào thẻ để đối chiếu đáp án nhé!
                        </p>
                      )
                    )}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#7C623B] border-t border-[#FEF3C7] pt-2.5">
                    <span>
                      {selectedLesson === 'bai-1'
                        ? 'Bài 1: Đại cương về Thuốc YHCT (Visual Flashcard)'
                        : selectedLesson === 'bai-2'
                        ? 'Bài 2: Thuốc Giải Biểu'
                        : selectedLesson === 'bai-3'
                        ? 'Bài 3: Thuốc Thanh Nhiệt'
                        : selectedLesson === 'bai-4'
                        ? 'Bài 4: Thuốc Khứ Phong Thấp'
                        : selectedLesson === 'bai-5'
                        ? 'Bài 5: Thuốc Hóa Thấp'
                        : selectedLesson === 'bai-6'
                        ? 'Bài 6: Thuốc Lợi Thủy Trừ Thấp (Visual Flashcard)'
                        : selectedLesson === 'bai-7'
                        ? 'Bài 7: Thuốc Tả Hạ (Visual Flashcard)'
                        : selectedLesson === 'bai-10'
                        ? 'Bài 10: Thuốc Lý Khí (Visual Flashcard)'
                        : selectedLesson === 'bai-11'
                        ? 'Bài 11: Thuốc Hoạt Huyết Hóa Ứ (Visual Flashcard)'
                        : selectedLesson === 'bai-12'
                        ? 'Bài 12: Thuốc Bình Can Tức Phong (Visual Flashcard)'
                        : selectedLesson === 'bai-13'
                        ? 'Bài 13: Thuốc Cầm Máu – Chỉ Huyết (Visual Flashcard)'
                        : selectedLesson === 'bai-14'
                        ? 'Bài 14: Thuốc Tiêu Thực (Visual Flashcard)'
                        : selectedLesson === 'bai-15'
                        ? 'Bài 15: Thuốc Hóa Đàm – Chỉ Khái (Visual Flashcard)'
                        : selectedLesson === 'bai-16'
                        ? 'Bài 16: Thuốc Khai Khiếu (Visual Flashcard)'
                        : 'Bài 17: Nhóm Thuốc An Thần (Visual Flashcard)'}
                    </span>
                    <span
                      className={`font-bold inline-flex items-center gap-1 ${
                        isFlipped ? 'text-emerald-700' : 'text-[#D97706]'
                      }`}
                    >
                      <RotateCw className="w-3 h-3" />
                      <span>{isFlipped ? 'Úp lại hình câu hỏi' : 'Lật xem tên thuốc & đáp án'}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 17: NHÓM THUỐC AN THẦN ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-17' && (
        <Bai17AnThanLecture
          searchQuery={searchQuery}
          completedSections={completedSections}
          onToggleSectionComplete={toggleSectionDone}
          onOpenImage={openImageModal}
        />
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 16: THUỐC KHAI KHIẾU ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-16' && (
        <Bai16KhaiKhieuLecture
          searchQuery={searchQuery}
          completedSections={completedSections}
          onToggleSectionComplete={toggleSectionDone}
          onOpenImage={openImageModal}
        />
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 15: THUỐC HÓA ĐÀM – CHỈ KHÁI ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-15' && (
        <Bai15HoaDamLecture
          searchQuery={searchQuery}
          completedSections={completedSections}
          onToggleSectionComplete={toggleSectionDone}
          onOpenImage={openImageModal}
        />
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 14: THUỐC TIÊU THỰC ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-14' && (
        <Bai14TieuThucLecture
          searchQuery={searchQuery}
          completedSections={completedSections}
          onToggleSectionComplete={toggleSectionDone}
          onOpenImage={openImageModal}
        />
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 13: THUỐC CẦM MÁU (CHỈ HUYẾT) ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-13' && (
        <Bai13ChiHuyetLecture
          searchQuery={searchQuery}
          completedSections={completedSections}
          onToggleSectionComplete={toggleSectionDone}
          onOpenImage={openImageModal}
        />
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 12: THUỐC BÌNH CAN TỨC PHONG ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-12' && (
        <Bai12BinhCanLecture
          searchQuery={searchQuery}
          completedSections={completedSections}
          onToggleSectionComplete={toggleSectionDone}
          onOpenImage={openImageModal}
        />
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 11: THUỐC HOẠT HUYẾT HÓA Ứ ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-11' && (
        <Bai11HoatHuyetLecture
          searchQuery={searchQuery}
          completedSections={completedSections}
          onToggleSectionComplete={toggleSectionDone}
          onOpenImage={openImageModal}
        />
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 10: THUỐC LÝ KHÍ ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-10' && (
        <Bai10LyKhiLecture
          searchQuery={searchQuery}
          completedSections={completedSections}
          onToggleSectionComplete={toggleSectionDone}
          onOpenImage={openImageModal}
        />
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 7: THUỐC TẢ HẠ ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-7' && (
        <Bai7TaHaLecture
          searchQuery={searchQuery}
          completedSections={completedSections}
          onToggleSectionComplete={toggleSectionDone}
          onOpenImage={openImageModal}
        />
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 6: THUỐC LỢI THỦY TRỪ THẤP ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-6' && (
        <Bai6LoiThuyLecture
          searchQuery={searchQuery}
          completedSections={completedSections}
          onToggleSectionComplete={toggleSectionDone}
          onOpenImage={openImageModal}
        />
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 4: THUỐC KHỨ PHONG THẤP ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-4' && (
        <div className="space-y-10">
          {/* ==================== PHẦN I: PHÂN LOẠI THUỐC TRỪ THẤP & ĐẠI CƯƠNG THUỐC KHỨ PHONG THẤP (SLIDES 1 – 5) ==================== */}
          <section
            id="b4-sec-1"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  I
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                    Phần 1 • Slides 1 – 5
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    Phân Loại Thuốc Trừ Thấp &amp; Đại Cương – Nguyên Tắc Phối Ngũ Thuốc Khứ Phong Thấp
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b4sec1')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b4sec1
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b4sec1 ? 'Đã học xong Phần I' : 'Đánh dấu đã học Phần I'}</span>
              </button>
            </div>

            {/* 1.1. Phân loại 3 nhóm Thuốc trừ thấp (Slide 3) */}
            <div className="space-y-3">
              <h3 className="font-display font-bold text-lg text-[#4A3519] flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                  1.1
                </span>
                <span>Thuốc trừ thấp phân làm 3 loại (Slide 3 – Câu hỏi lượng giá số 1)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                <div className="p-5 rounded-3xl bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A]/70 border-2 border-[#F59E0B] space-y-2">
                  <span className="px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold">
                    🦴 1. Thuốc Phát tán phong thấp (Bài 4)
                  </span>
                  <p className="text-[#4A3519] leading-relaxed font-medium">
                    Thường có <strong>vị cay, đắng</strong>, chuyên <strong>trừ thấp ở gân xương, cơ nhục, kinh lạc</strong> (còn gọi là <em>Thuốc khứ phong thấp / khu phong thấp</em>).
                  </p>
                </div>

                <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
                  <span className="px-3 py-1 rounded-full bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                    🌿 2. Thuốc Hóa thấp (Bài 5)
                  </span>
                  <p className="text-[#4A3519] leading-relaxed">
                    Đa số có <strong>mùi thơm, tính ấm</strong>, chuyên <strong>trừ thấp tà ở Tỳ Vị</strong> (còn gọi là <em>Phương hương hóa thấp</em>).
                  </p>
                </div>

                <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
                  <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 border border-sky-300 text-xs font-extrabold">
                    💧 3. Thuốc Lợi thấp
                  </span>
                  <p className="text-[#4A3519] leading-relaxed">
                    Có tác dụng <strong>thanh nhiệt, lợi tiểu</strong> (lợi thủy thẩm thấp, đưa thủy thấp ra ngoài qua đường tiểu).
                  </p>
                </div>
              </div>
            </div>

            {/* 1.2. Đại cương Thuốc khứ phong thấp & 8 Nguyên tắc phối ngũ lâm sàng (Slides 4 – 5) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs sm:text-sm">
              <div className="lg:col-span-6 p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold">
                  <span>📌 1.2. Đại cương &amp; Tác dụng Thuốc khứ phong thấp (Slide 4)</span>
                </div>
                <ul className="space-y-2 text-[#4A3519]">
                  <li>
                    • <strong>Khái niệm:</strong> Là những vị thuốc có tác dụng chữa các chứng bệnh do <strong>Phong – Hàn – Thấp</strong> xâm nhập vào cơ thể gây ra (<strong>chứng Tý</strong>): <strong>Viêm khớp dạng thấp (VKDT), Thoái hóa khớp (THK), Đau dây thần kinh ngoại biên, Dị ứng nổi ban</strong>.
                  </li>
                  <li>
                    • <strong>Biểu hiện lâm sàng:</strong> Đau nhức xương khớp, cơ bắp tê dại, gân co quắp, vận động khó khăn, vai gáy đau mỏi.
                  </li>
                  <li className="p-2.5 rounded-2xl bg-amber-100/80 border border-amber-300 font-bold text-[#78350F]">
                    • <strong>Tác dụng chính:</strong> <u>Trừ phong thấp, giảm đau (chỉ thống), thông kinh hoạt lạc, mạnh gân cốt</u>.
                  </li>
                  <li>
                    • <strong>Tác dụng bổ trợ kèm theo:</strong> Nhiều vị thuốc còn có tác dụng <strong>bổ can thận, an thần, hạ huyết áp, giải độc sát khuẩn</strong>.
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-6 p-5 rounded-3xl bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7]/70 border-2 border-[#F59E0B] space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B45309] text-white text-xs font-extrabold">
                  <span>⚙️ 1.3. Tám nguyên tắc phối ngũ lâm sàng (Slide 5)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#4A3519]">
                  <div className="p-2.5 rounded-2xl bg-white border border-[#FDE08B]">
                    <strong>1. Phân biệt tính hàn nhiệt:</strong> Phong hàn thấp tý dùng thuốc tính ấm; Phong thấp nhiệt tý dùng thuốc tính hàn/bình.
                  </div>
                  <div className="p-2.5 rounded-2xl bg-rose-50 border border-rose-300 font-semibold text-rose-950">
                    <strong>2. Phối thuốc Hoạt huyết:</strong> Chống sưng đau theo nguyên tắc <em>“Trị phong tiên trị huyết, huyết hành phong tất diệt”</em>.
                  </div>
                  <div className="p-2.5 rounded-2xl bg-white border border-[#FDE08B]">
                    <strong>3. Phối thuốc Lợi niệu:</strong> Giúp giảm sưng phù tại chỗ.
                  </div>
                  <div className="p-2.5 rounded-2xl bg-white border border-[#FDE08B]">
                    <strong>4. Phối thuốc Kiện tỳ:</strong> Tỳ mạnh sẽ vận hóa được thủy thấp.
                  </div>
                  <div className="p-2.5 rounded-2xl bg-white border border-[#FDE08B]">
                    <strong>5. Phối thuốc Bổ Can huyết:</strong> Vì Can tàng huyết, Can chủ cân (gân).
                  </div>
                  <div className="p-2.5 rounded-2xl bg-white border border-[#FDE08B]">
                    <strong>6. Phối thuốc Bổ Thận:</strong> Vì Thận chủ cốt tủy (mạnh xương cốt).
                  </div>
                  <div className="p-2.5 rounded-2xl bg-white border border-[#FDE08B]">
                    <strong>7. Thuốc thông kinh hoạt lạc:</strong> Phối <em>Đan sâm, Ngưu tất...</em> để dẫn thuốc tới khớp.
                  </div>
                  <div className="p-2.5 rounded-2xl bg-white border border-[#FDE08B]">
                    <strong>8. Ngâm rượu:</strong> Dùng rượu làm chất dẫn giúp thuốc đi nhanh vào kinh lạc.
                  </div>
                </div>
              </div>
            </div>

            {renderInlineSlideImage('bai4-cover')}
          </section>

          {/* ==================== PHẦN II: 11 VỊ THUỐC TRỪ PHONG THẤP THƯỜNG DÙNG (SLIDES 6 – 24) ==================== */}
          <section
            id="b4-sec-2"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  II
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                    Phần 2 • Slides 6 – 24 • 11 Vị thuốc có ảnh cây tươi &amp; dược liệu khô
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    11 Vị Thuốc Trừ Phong Thấp Thường Dùng
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b4sec2')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b4sec2
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b4sec2 ? 'Đã học xong Phần II' : 'Đánh dấu đã học Phần II'}</span>
              </button>
            </div>

            {/* Thanh nhảy nhanh tới 11 vị thuốc khứ phong thấp */}
            <div className="p-3.5 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] space-y-2">
              <p className="text-xs font-extrabold text-[#B45309]">
                🦴 Chọn nhanh 1 trong 11 vị Thuốc khứ phong thấp:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {BAI4_KHU_PHONG_THAP_HERBS.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => scrollToSection(h.id)}
                    className="px-2.5 py-1 rounded-xl bg-white hover:bg-[#FEF3C7] text-[#4A3519] border border-[#FDE08B] text-xs font-bold transition-all"
                  >
                    {h.order}. {h.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {filteredBai4Herbs.map((herb) => renderHerbLectureCard(herb))}
            </div>
          </section>

          {/* ==================== PHẦN III: BẢNG TỔNG KẾT NHANH 11 VỊ THUỐC KHỨ PHONG THẤP ==================== */}
          <section
            id="b4-sec-summary"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-5 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                  Bảng tổng hợp ôn thi trắc nghiệm Bài 4
                </span>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                  III. Bảng Đối Chiếu Nhanh 11 Vị Thuốc Khứ Phong Thấp
                </h2>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b4sec3')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b4sec3
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b4sec3 ? 'Đã học xong Phần III' : 'Đánh dấu đã học Phần III'}</span>
              </button>
            </div>

            <div className="overflow-x-auto rounded-2xl border-2 border-[#FDE08B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FFF8DC] text-[#4A3519] border-b-2 border-[#FDE08B]">
                    <th className="p-2.5 font-extrabold">STT / Vị thuốc</th>
                    <th className="p-2.5 font-extrabold">Tên khoa học &amp; Bộ phận dùng</th>
                    <th className="p-2.5 font-extrabold">Tính vị &amp; Quy kinh</th>
                    <th className="p-2.5 font-extrabold">Công năng trọng tâm</th>
                    <th className="p-2.5 font-extrabold">Chủ trị đặc trưng</th>
                    <th className="p-2.5 font-extrabold">Liều lượng</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FEF3C7]">
                  {BAI4_KHU_PHONG_THAP_HERBS.map((h) => (
                    <tr key={h.id} className="hover:bg-[#FFFDF4]">
                      <td className="p-2.5 font-extrabold text-[#4A3519] whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => scrollToSection(h.id)}
                          className="hover:text-[#D97706] underline decoration-[#FDE08B] text-left"
                        >
                          {h.order}. {h.name} ({h.hanzi})
                        </button>
                      </td>
                      <td className="p-2.5">
                        <div className="italic font-bold text-[#B45309]">{h.scientificName}</div>
                        <div className="text-[#7C623B]">{h.partUsed}</div>
                      </td>
                      <td className="p-2.5">
                        <div className="font-semibold text-[#4A3519]">{h.natureTaste}</div>
                        <div className="font-extrabold text-[#D97706]">Kinh: {h.meridians}</div>
                      </td>
                      <td className="p-2.5 font-semibold text-[#4A3519]">{h.effects.join('; ')}</td>
                      <td className="p-2.5 text-[#4A3519]">{h.indications.join(' ')}</td>
                      <td className="p-2.5 font-extrabold text-[#B45309] whitespace-nowrap">{h.dosage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ==================== PHẦN IV: CASE STUDY LÂM SÀNG & 7 CÂU HỎI LƯỢNG GIÁ ==================== */}
          {renderCaseStudyAndQuizSection()}
        </div>
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 5: THUỐC HÓA THẤP ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-5' && (
        <div className="space-y-10">
          {/* ==================== PHẦN I: ĐẠI CƯƠNG THUỐC HÓA THẤP & 5 NGUYÊN TẮC PHỐI NGŨ (SLIDE 25) ==================== */}
          <section
            id="b5-sec-1"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  I
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                    Phần 1 • Slides 3 &amp; 25
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    Đại Cương Về Thuốc Hóa Thấp (Phương Hương Hóa Thấp) &amp; Lưu Ý Phối Ngũ
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b5sec1')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b5sec1
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b5sec1 ? 'Đã học xong Phần I' : 'Đánh dấu đã học Phần I'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs sm:text-sm">
              <div className="lg:col-span-6 p-5 rounded-3xl bg-gradient-to-br from-[#FFFBEB] via-[#FFF8DC] to-[#FEF3C7] border-2 border-[#F59E0B] space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold">
                  <span>🌿 1.1. Đặc điểm &amp; Công năng chính (Slide 25)</span>
                </div>
                <ul className="space-y-2.5 text-[#4A3519]">
                  <li className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                    • <strong>Đặc điểm dược tính:</strong> Là những vị thuốc <strong>cay, thơm (phương hương), tính ôn táo</strong> dùng để <strong>giải tỏa nội thấp ở Tỳ Vị</strong> (trung tiêu).
                  </li>
                  <li className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                    • <strong>Công năng chính:</strong> <strong>Kiện tỳ hòa vị, hóa thấp</strong>, chữa các chứng <strong>ăn kém, mệt mỏi, đầy trướng bụng, nôn ói, tiêu chảy do thấp trệ</strong> (rêu lưỡi trắng dày nhớt).
                  </li>
                  <li className="p-3 rounded-2xl bg-rose-50 border border-rose-200 font-semibold text-rose-950">
                    • <strong>Cảnh giác tác dụng phụ (Câu 7 lượng giá):</strong> Vì thuốc có tính <strong>ôn táo</strong> nên nếu dùng kéo dài hoặc dùng cho người âm hư có thể <strong>làm tổn thương tân dịch</strong> (gây khô miệng, táo bón, lưỡi đỏ ít tân dịch).
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-6 p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-extrabold">
                  <span>🔗 1.2. Năm lưu ý phối ngũ Thuốc hóa thấp (Slide 25)</span>
                </div>
                <div className="space-y-2 text-[#4A3519]">
                  <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                    <strong>1. Hàn thấp:</strong> Phối hợp với thuốc <strong>ôn trung tán hàn</strong> (như Can khương, Cao lương khương).
                  </div>
                  <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                    <strong>2. Thấp nhiệt:</strong> Phối hợp với thuốc <strong>thanh nhiệt táo thấp</strong> (như Hoàng liên, Hoàng cầm).
                  </div>
                  <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                    <strong>3. Khí trệ:</strong> Phối hợp với thuốc <strong>hành khí</strong> (như Trần bì, Mộc hương, Hậu phác).
                  </div>
                  <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                    <strong>4. Tỳ vị hư:</strong> Phối hợp thêm thuốc <strong>bổ ích Tỳ Vị</strong> (như Đảng sâm, Bạch truật).
                  </div>
                  <div className="p-3 rounded-2xl bg-amber-100/80 border border-amber-300 font-bold text-[#78350F]">
                    <strong>5. Nguyên tắc bắt buộc:</strong> Luôn phối hợp <u>Thuốc Lợi Thủy Thẩm Thấp</u> (như Bạch phục linh, Ý dĩ) để đưa thấp tà ra ngoài qua đường tiểu!
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==================== PHẦN II: 5 VỊ THUỐC HÓA THẤP TIÊU BIỂU (SLIDES 26 – 35) ==================== */}
          <section
            id="b5-sec-2"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  II
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                    Phần 2 • Slides 26 – 35 • 5 Vị thuốc phương hương hóa thấp có ảnh gốc
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    5 Vị Thuốc Hóa Thấp Tiêu Biểu (Hoắc hương, Sa nhân, Thương truật, Đại phúc bì, Thảo quả)
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b5sec2')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b5sec2
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b5sec2 ? 'Đã học xong Phần II' : 'Đánh dấu đã học Phần II'}</span>
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] space-y-2">
              <p className="text-xs font-extrabold text-[#B45309]">
                🌿 Chọn nhanh 1 trong 5 vị Thuốc hóa thấp:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {BAI5_HOA_THAP_HERBS.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => scrollToSection(h.id)}
                    className="px-3 py-1 rounded-xl bg-white hover:bg-[#FEF3C7] text-[#4A3519] border border-[#FDE08B] text-xs font-bold transition-all"
                  >
                    {h.order}. {h.name} ({h.hanzi})
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {filteredBai5Herbs.map((herb) => renderHerbLectureCard(herb))}
            </div>
          </section>

          {/* ==================== PHẦN III: BẢNG ĐỐI CHIẾU NHANH 5 VỊ THUỐC HÓA THẤP ==================== */}
          <section
            id="b5-sec-summary"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-5 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                  Bảng tổng hợp ôn thi trắc nghiệm Bài 5
                </span>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                  III. Bảng Đối Chiếu Nhanh 5 Vị Thuốc Hóa Thấp
                </h2>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b5sec3')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b5sec3
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b5sec3 ? 'Đã học xong Phần III' : 'Đánh dấu đã học Phần III'}</span>
              </button>
            </div>

            <div className="overflow-x-auto rounded-2xl border-2 border-[#FDE08B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FFF8DC] text-[#4A3519] border-b-2 border-[#FDE08B]">
                    <th className="p-2.5 font-extrabold">STT / Vị thuốc</th>
                    <th className="p-2.5 font-extrabold">Họ thực vật &amp; Bộ phận dùng</th>
                    <th className="p-2.5 font-extrabold">Tính vị &amp; Quy kinh</th>
                    <th className="p-2.5 font-extrabold">Công năng cốt lõi</th>
                    <th className="p-2.5 font-extrabold">Chủ trị đặc hiệu</th>
                    <th className="p-2.5 font-extrabold">Liều lượng</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FEF3C7]">
                  {BAI5_HOA_THAP_HERBS.map((h) => (
                    <tr key={h.id} className="hover:bg-[#FFFDF4]">
                      <td className="p-2.5 font-extrabold text-[#4A3519] whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => scrollToSection(h.id)}
                          className="hover:text-[#D97706] underline decoration-[#FDE08B] text-left"
                        >
                          {h.order}. {h.name} ({h.hanzi})
                        </button>
                      </td>
                      <td className="p-2.5">
                        <div className="italic font-bold text-[#B45309]">{h.scientificName}</div>
                        <div className="text-[#7C623B]">{h.partUsed}</div>
                      </td>
                      <td className="p-2.5">
                        <div className="font-semibold text-[#4A3519]">{h.natureTaste}</div>
                        <div className="font-extrabold text-[#D97706]">Kinh: {h.meridians}</div>
                      </td>
                      <td className="p-2.5 font-semibold text-[#4A3519]">{h.effects.join('; ')}</td>
                      <td className="p-2.5 text-[#4A3519]">{h.indications.join(' ')}</td>
                      <td className="p-2.5 font-extrabold text-[#B45309] whitespace-nowrap">{h.dosage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ==================== PHẦN IV: CASE STUDY LÂM SÀNG & 7 CÂU HỎI LƯỢNG GIÁ ==================== */}
          {renderCaseStudyAndQuizSection()}
        </div>
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 3: THUỐC THANH NHIỆT ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-3' && (
        <div className="space-y-10">
          {/* ==================== PHẦN I: ĐẠI CƯƠNG THUỐC THANH NHIỆT (SLIDES 4 – 8) ==================== */}
          <section
            id="b3-sec-1"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  I
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                    Phần 1 • Slides 4 – 8
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    Đại Cương Về Thuốc Thanh Nhiệt (Thanh giải LÝ NHIỆT)
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b3sec1')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b3sec1
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b3sec1 ? 'Đã học xong Phần I' : 'Đánh dấu đã học Phần I'}</span>
              </button>
            </div>

            {/* 1.1. Vị trí trong Bát pháp & Tính chất chung (Slide 4) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-6 p-5 rounded-3xl bg-gradient-to-br from-[#FFFBEB] via-[#FFF8DC] to-[#FEF3C7] border-2 border-[#F59E0B] space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold">
                  <span>☯️ 1.1. Bát Pháp &amp; Nguyên tắc kinh điển (Slide 4)</span>
                </div>
                <p className="text-sm text-[#4A3519] leading-relaxed">
                  Trong <strong>Bát pháp</strong> (<em>Hãn, Thổ, Hạ, Hòa, Ôn, Thanh, Tiêu, Bổ</em>), thuốc thanh nhiệt thuộc pháp <strong>THANH</strong>, có công năng cốt lõi là <strong>Thanh giải LÝ NHIỆT</strong> (nhiệt tà ở bên trong lý phận).
                </p>
                <div className="p-3.5 rounded-2xl bg-white/95 border border-[#FDE08B] space-y-1">
                  <p className="font-serif font-extrabold text-base text-[#B45309]">
                    📜 “Nhiệt giả hàn chi” • “Liệu nhiệt dĩ hàn dược”
                  </p>
                  <p className="text-xs text-[#7C623B]">
                    (Bệnh nhiệt thì dùng thuốc hàn để trị; Chữa chứng nhiệt phải lấy thuốc có tính hàn lương).
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['Hãn', 'Thổ', 'Hạ', 'Hòa', 'Ôn', 'THANH ★', 'Tiêu', 'Bổ'].map((p) => (
                    <span
                      key={p}
                      className={`px-2.5 py-1 rounded-xl text-xs font-extrabold border ${
                        p.includes('THANH')
                          ? 'bg-[#F59E0B] text-white border-[#D97706] shadow-2xs'
                          : 'bg-white text-[#7C623B] border-[#FDE08B]'
                      }`}
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-extrabold">
                  <span>📊 Tính vị, Xu hướng &amp; 5 Tác dụng chung (Slides 4 – 5)</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200">
                    <p className="text-[11px] font-bold text-sky-800 uppercase">Tính</p>
                    <p className="font-display font-extrabold text-sm text-sky-950 mt-0.5">Hàn – Lương</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200">
                    <p className="text-[11px] font-bold text-amber-800 uppercase">Vị</p>
                    <p className="font-display font-extrabold text-sm text-amber-950 mt-0.5">Khổ – Cam</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-purple-50 border border-purple-200">
                    <p className="text-[11px] font-bold text-purple-800 uppercase">Xu hướng</p>
                    <p className="font-display font-extrabold text-sm text-purple-950 mt-0.5">Trầm – Giáng</p>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-[#FDE08B] space-y-1.5 text-xs sm:text-sm">
                  <p className="font-extrabold text-[#B45309]">⚡ 5 Tác dụng chung của nhóm Thuốc thanh nhiệt:</p>
                  <div className="flex flex-wrap gap-2 pt-0.5">
                    {[
                      '1. Hạ sốt',
                      '2. Giải độc',
                      '3. Dưỡng âm sinh tân',
                      '4. An thần',
                      '5. Lương huyết',
                    ].map((td) => (
                      <span
                        key={td}
                        className="px-3 py-1 rounded-xl bg-[#FFF8DC] border border-[#FDE08B] font-bold text-[#4A3519] text-xs"
                      >
                        {td}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 1.2. Bảng Phân loại 5 nhóm Thuốc thanh nhiệt (Slides 5 – 6) */}
            <div className="space-y-3 pt-2">
              <h3 className="font-display font-bold text-lg text-[#4A3519] flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                  1.2
                </span>
                <span>Bảng Phân Loại 5 Nhóm Thuốc Thanh Nhiệt (Trích xuất nguyên bản từ Slides 5 &amp; 6)</span>
              </h3>

              <div className="overflow-x-auto rounded-2xl border-2 border-[#FDE08B]">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#FFF8DC] text-[#4A3519] border-b-2 border-[#FDE08B]">
                      <th className="p-3 font-extrabold">Nhóm thuốc</th>
                      <th className="p-3 font-extrabold">Bệnh nhân (Nguyên nhân)</th>
                      <th className="p-3 font-extrabold">Vị trí bệnh</th>
                      <th className="p-3 font-extrabold">Tính vị đặc trưng</th>
                      <th className="p-3 font-extrabold">Vị thuốc học chính (màu xanh trên Slide 6) &amp; Mở rộng</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#FEF3C7]">
                    {BAI3_OVERVIEW_TABLE.map((row) => (
                      <tr key={row.group} className="hover:bg-[#FFFDF4]">
                        <td className="p-3 font-bold whitespace-nowrap">
                          <span className={`px-2.5 py-1 rounded-xl border text-xs font-extrabold ${row.badgeColor}`}>
                            {row.group}
                          </span>
                        </td>
                        <td className="p-3 font-bold text-[#4A3519]">{row.cause}</td>
                        <td className="p-3 font-semibold text-[#B45309]">{row.location}</td>
                        <td className="p-3 font-semibold text-[#4A3519]">{row.natureTaste}</td>
                        <td className="p-3 space-y-1 text-xs">
                          <p className="font-extrabold text-[#4A3519]">
                            ★ Học chi tiết: <span className="text-[#D97706]">{row.studiedHerbs}</span>
                          </p>
                          <p className="text-[#7C623B]">• Các vị khác: {row.otherHerbs}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 1.3. Chú ý & Kiêng kỵ khi sử dụng Thuốc thanh nhiệt (Slides 7 – 8) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs sm:text-sm">
              <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold">
                  <span>💡 1.3. Năm chú ý khi sử dụng (Slide 7)</span>
                </div>
                <ul className="space-y-2 text-[#4A3519]">
                  <li>
                    • <strong>Biện chứng chính xác:</strong> Tùy theo <strong>nguyên nhân, giai đoạn, tạng phủ, vị trí</strong> cần phân biệt rõ: <em>khí phận hay huyết phận; thực nhiệt hay hư nhiệt...</em> → để lựa chọn thuốc.
                  </li>
                  <li className="p-2.5 rounded-2xl bg-amber-100/80 border border-amber-300 font-bold text-[#78350F]">
                    • <strong>Bảo vệ Tỳ Vị (Câu khóa hay ra thi!):</strong> Tính hàn lương dễ <strong>tổn thương Tỳ Vị</strong> → <u>“Trúng bệnh tức chỉ, bất khả quá phục”</u> (Khỏi bệnh là dừng ngay, không được dùng quá lâu).
                  </li>
                  <li>
                    • <strong>Tránh hóa táo thương âm:</strong> Tính vị khổ hàn dễ <strong>hóa táo thương âm</strong> → cẩn trọng, cần phối thuốc kiện Tỳ Vị, dưỡng âm.
                  </li>
                  <li>
                    • <strong>Chống nôn mửa do thuốc đắng lạnh:</strong> Một số vị gây nôn mửa → <strong>Thêm nước Gừng hoặc uống nóng</strong>.
                  </li>
                  <li>
                    • <strong>Cá thể hóa liều dùng:</strong> Điều chỉnh liều lượng theo <strong>tính chất bệnh, thời khí</strong> (mùa nóng dùng liều cao hơn mùa lạnh).
                  </li>
                </ul>
              </div>

              <div className="p-5 rounded-3xl bg-rose-50/70 border-2 border-rose-300 space-y-2.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-extrabold">
                  <span>🚫 1.4. Ba nguyên tắc Kiêng kỵ (Slide 8)</span>
                </div>
                <ul className="space-y-2.5 text-[#4A3519]">
                  <li className="p-3 rounded-2xl bg-white border border-rose-200">
                    <strong>1. Khi bệnh còn ở biểu:</strong> Không dùng quá sớm khi <strong>bệnh còn ở biểu</strong> (sẽ làm tà khí bị giữ lại bên trong); nếu đã xuất hiện lý chứng kèm biểu chứng thì dùng phép <strong>“biểu lý đồng trị”</strong>.
                  </li>
                  <li className="p-3 rounded-2xl bg-white border border-rose-200">
                    <strong>2. Tỳ Vị hư nhược:</strong> Chứng <strong>thực thiểu tiện đường</strong> (ăn ít, đại tiện phân lỏng nát) → phải hết sức <strong>Thận trọng</strong>.
                  </li>
                  <li className="p-3 rounded-2xl bg-white border border-rose-300 font-semibold text-rose-950">
                    <strong>3. Chống chỉ định tuyệt đối:</strong> Không dùng cho người <strong>mất máu sau sinh</strong>, xuất huyết do <strong>dương hư</strong>, chứng <strong>âm thịnh cách dương</strong>, <strong>chân hàn giả nhiệt</strong>.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* ==================== PHẦN II: THUỐC THANH NHIỆT TẢ HỎA (5 VỊ • SLIDES 9 – 19) ==================== */}
          <section
            id="b3-sec-2"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  II
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-rose-700">
                    Phần 2 • Slides 9 – 19 • 5 Vị thuốc có ảnh gốc
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    Thuốc Thanh Nhiệt Tả Hỏa (5 Vị: Thạch cao, Tri mẫu, Chi tử, Hạ khô thảo, Quyết minh tử)
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b3sec2')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b3sec2
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b3sec2 ? 'Đã học xong Phần II' : 'Đánh dấu đã học Phần II'}</span>
              </button>
            </div>

            {/* Tổng kết đặc điểm nhóm Thanh nhiệt tả hỏa (Slide 19) */}
            <div className="p-5 rounded-3xl bg-rose-50/60 border-2 border-rose-200 space-y-2 text-xs sm:text-sm text-[#4A3519]">
              <p className="font-display font-extrabold text-base text-rose-900">
                🔥 Đặc điểm cốt lõi nhóm Thuốc thanh nhiệt tả hỏa (Slide 19):
              </p>
              <ul className="space-y-1.5">
                <li>• <strong>Tính vị:</strong> Đa số <strong>hàn, khổ</strong> hoặc <strong>cam</strong>.</li>
                <li>
                  • <strong>Công năng chung:</strong> <strong>Thanh nhiệt tả hỏa, sinh tân chỉ khát, thanh tiết nhiệt tà phạm khí phận hay kinh Dương minh</strong>.
                </li>
                <li>
                  • <strong>Chủ trị:</strong> Các chứng <strong>khí phận thực nhiệt</strong> như <strong>cao nhiệt (sốt cao), khẩu khát, hãn xuất (vã mồ hôi), phiền táo</strong>, nặng hơn thì <strong>thần hôn chiêm ngữ, mạch hồng đại</strong>.
                </li>
                <li>
                  • <strong>Phối ngũ:</strong> Có tính chất <strong>hạ sốt</strong>, dùng phối hợp với thuốc thanh nhiệt giải độc, thanh nhiệt trừ thấp để chữa nguyên nhân. Nếu lý nhiệt thịnh mà chính khí đã hư → <strong>phối ngũ với thuốc bổ hư</strong> để phù chính khu tà.
                </li>
                <li>
                  • <strong>Quy kinh định vị tạng phủ:</strong> Trị <strong>Phế nhiệt, Vị nhiệt</strong> (Thạch cao, Tri mẫu), <strong>Tâm hỏa</strong> (Chi tử), <strong>Can hỏa</strong> (Hạ khô thảo, Quyết minh tử).
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {BAI3_HERBS.filter((h) => h.group === 'ta-hoa').map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => scrollToSection(h.id)}
                  className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-950 border border-rose-200 text-xs font-bold transition-all"
                >
                  {h.order}. {h.name} ({h.hanzi})
                </button>
              ))}
            </div>

            <div className="space-y-6">
              {filteredBai3Herbs
                .filter((h) => h.group === 'ta-hoa')
                .map((herb) => renderThanhNhietHerbCard(herb))}
            </div>
          </section>

          {/* ==================== PHẦN III: THUỐC THANH NHIỆT TÁO THẤP (5 VỊ & TAM HOÀNG • SLIDES 20 – 32) ==================== */}
          <section
            id="b3-sec-3"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#D97706] text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  III
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                    Phần 3 • Slides 20 – 32 • 5 Vị thuốc &amp; Bảng so sánh Tam Hoàng
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    Thuốc Thanh Nhiệt Táo Thấp (Hoàng cầm, Hoàng liên, Hoàng bá, Long đởm, Khổ sâm)
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b3sec3')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b3sec3
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b3sec3 ? 'Đã học xong Phần III' : 'Đánh dấu đã học Phần III'}</span>
              </button>
            </div>

            {/* Tổng kết nhóm Thanh nhiệt táo thấp (Slide 32) & Bảng đối chiếu Tam Hoàng (Slide 27) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs sm:text-sm">
              <div className="lg:col-span-5 p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
                <p className="font-display font-extrabold text-base text-[#B45309]">
                  📌 Đặc điểm chung Thanh nhiệt táo thấp (Slide 32):
                </p>
                <ul className="space-y-1.5 text-[#4A3519]">
                  <li>
                    • <strong>Dược tính hàn, khổ mạnh:</strong> <em>“Khổ năng táo thấp, hàn năng thanh nhiệt”</em> → Dễ tổn thương vị khí và tân dịch nên cần phối thuốc <strong>kiện Tỳ Vị, dưỡng âm</strong>.
                  </li>
                  <li>
                    • <strong>Phân biệt vị trí thấp nhiệt:</strong> Phế, Tâm Vị, Tướng hỏa; Tỳ Vị, Đại trường, Can Đởm, hạ tiêu, quan tiết, cơ phu.
                  </li>
                  <li>
                    • <strong>Phối hợp:</strong> Thường dùng phối hợp với các thuốc <strong>thanh nhiệt tả hỏa, thanh nhiệt giải độc</strong>.
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7 p-5 rounded-3xl bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] border-2 border-[#F59E0B] space-y-2.5">
                <p className="font-display font-extrabold text-base text-[#4A3519]">
                  🌟 Bảng So Sánh Bộ Ba “Tam Hoàng”: Hoàng cầm – Hoàng liên – Hoàng bá (Slide 27 – Cực hay ra thi!)
                </p>
                <p className="text-xs text-[#78350F] font-semibold">
                  • <strong>Tính chất chung:</strong> Đều <strong>Khổ hàn</strong> • Thanh nhiệt táo thấp, tả hỏa giải độc • Chữa thấp nhiệt uẩn kết hoặc nhiệt độc thịnh → <strong>Tương tu với nhau</strong>.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-3 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                    <p className="font-extrabold text-[#B45309]">1. Hoàng cầm (Thượng tiêu)</p>
                    <p className="text-[#4A3519]">
                      Tả <strong>Phế hỏa ở thượng tiêu</strong> ⇒ <strong>Phế nhiệt khái thấu</strong> (+ chỉ huyết, an thai).
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                    <p className="font-extrabold text-[#B45309]">2. Hoàng liên (Trung tiêu)</p>
                    <p className="text-[#4A3519]">
                      Tả <strong>Vị hỏa ở trung tiêu, tả Tâm hỏa</strong> ⇒ <strong>Thấp nhiệt tả lỵ</strong>, bĩ mãn nôn mửa, Tâm hỏa kháng thịnh.
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                    <p className="font-extrabold text-[#B45309]">3. Hoàng bá (Hạ tiêu)</p>
                    <p className="text-[#4A3519]">
                      Tả <strong>Tướng hỏa ở hạ tiêu, trừ cốt chưng</strong> ⇒ <strong>Thấp nhiệt hạ trú</strong> &amp; cốt chưng lao nhiệt.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {BAI3_HERBS.filter((h) => h.group === 'tao-thap').map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => scrollToSection(h.id)}
                  className="px-3 py-1.5 rounded-xl bg-[#FFF8DC] hover:bg-[#FEF3C7] text-[#4A3519] border border-[#FDE08B] text-xs font-bold transition-all"
                >
                  {h.order}. {h.name} ({h.hanzi})
                </button>
              ))}
            </div>

            <div className="space-y-6">
              {filteredBai3Herbs
                .filter((h) => h.group === 'tao-thap')
                .map((herb) => renderThanhNhietHerbCard(herb))}
            </div>
          </section>

          {/* ==================== PHẦN IV: THUỐC THANH NHIỆT GIẢI ĐỘC (6 VỊ • SLIDES 33 – 46) ==================== */}
          <section
            id="b3-sec-4"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  IV
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                    Phần 4 • Slides 33 – 46 • 6 Vị thuốc có ảnh gốc
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    Thuốc Thanh Nhiệt Giải Độc (Kim ngân hoa, Liên kiều, Xuyên tâm liên, Bồ công anh, Ngư tinh thảo, Xạ can)
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b3sec4')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b3sec4
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b3sec4 ? 'Đã học xong Phần IV' : 'Đánh dấu đã học Phần IV'}</span>
              </button>
            </div>

            {/* Tổng kết nhóm Thanh nhiệt giải độc (Slide 46) */}
            <div className="p-5 rounded-3xl bg-emerald-50/60 border-2 border-emerald-200 space-y-3 text-xs sm:text-sm text-[#4A3519]">
              <p className="font-display font-extrabold text-base text-emerald-900">
                🌿 Tổng kết nhóm Thuốc thanh nhiệt giải độc (Slide 46):
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="font-bold text-emerald-950 mb-1">Chủ trị nhiều chứng nhiệt độc:</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs">
                    <li>• Thương ung đinh nhọt (mụn nhọt, áp xe)</li>
                    <li>• Đan độc (viêm quầng)</li>
                    <li>• Ôn độc phát ban</li>
                    <li>• Yết hầu thũng thống (viêm sưng họng)</li>
                    <li>• Bệnh quai bị (trạ sai)</li>
                    <li>• Nhiệt độc hạ lị (lỵ trực khuẩn)</li>
                    <li>• Trùng xà ngoạm thương (rắn, côn trùng cắn)</li>
                    <li>• Nham thũng (ung thư) &amp; Thiêu nãng thương (bỏng)</li>
                  </ul>
                </div>
                <div className="space-y-1.5">
                  <p className="font-bold text-emerald-950">Nguyên tắc lựa chọn &amp; phối ngũ:</p>
                  <p>• Lựa chọn có mục đích dựa trên: <strong>Chứng trạng + Kiêm chứng</strong>.</p>
                  <p>• Phối ngũ tương ứng với thuốc: <strong>Tả hỏa • Lương huyết • Hoạt huyết tiêu thũng • Hoạt huyết hành khí</strong>.</p>
                  <p className="p-2 rounded-xl bg-white border border-emerald-300 font-extrabold text-emerald-900">
                    ⚠️ Nguyên tắc vàng: “Trúng bệnh tức chỉ, bất khả quá phục”!
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {BAI3_HERBS.filter((h) => h.group === 'giai-doc').map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => scrollToSection(h.id)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-950 border border-emerald-200 text-xs font-bold transition-all"
                >
                  {h.order}. {h.name} ({h.hanzi})
                </button>
              ))}
            </div>

            <div className="space-y-6">
              {filteredBai3Herbs
                .filter((h) => h.group === 'giai-doc')
                .map((herb) => renderThanhNhietHerbCard(herb))}
            </div>
          </section>

          {/* ==================== PHẦN V: THUỐC THANH NHIỆT LƯƠNG HUYẾT (4 VỊ • SLIDES 47 – 56) ==================== */}
          <section
            id="b3-sec-5"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-700 text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  V
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700">
                    Phần 5 • Slides 47 – 56 • 4 Vị thuốc có ảnh gốc
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    Thuốc Thanh Nhiệt Lương Huyết (Sinh địa hoàng, Huyền sâm, Mẫu đơn bì, Xích thược)
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b3sec5')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b3sec5
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b3sec5 ? 'Đã học xong Phần V' : 'Đánh dấu đã học Phần V'}</span>
              </button>
            </div>

            {/* Tổng kết nhóm Thanh nhiệt lương huyết (Slide 56) */}
            <div className="p-5 rounded-3xl bg-purple-50/60 border-2 border-purple-200 space-y-2 text-xs sm:text-sm text-[#4A3519]">
              <p className="font-display font-extrabold text-base text-purple-950">
                🩸 Đặc điểm cốt lõi nhóm Thuốc thanh nhiệt lương huyết (Slide 56):
              </p>
              <ul className="space-y-1.5">
                <li>• <strong>Dược tính:</strong> <strong>Cam, khổ / hàm, tính hàn</strong> • Chủ yếu quy kinh <strong>Tâm, Can</strong> (Tâm chủ huyết, Can tàng huyết).</li>
                <li>
                  • <strong>Công năng chính:</strong> Thanh giải nhiệt tà ở <strong>dinh – huyết phận</strong> ⇒ trị <strong>huyết thực nhiệt chứng</strong>:
                  <ul className="pl-4 mt-1 space-y-1">
                    <li>1. <strong>Nhiệt nhập dinh phận:</strong> Nhiệt thiêu đốt dinh âm, tâm thần nhiễu loạn (đêm sốt cao, tâm phiền mất ngủ, lưỡi đỏ thẫm).</li>
                    <li>2. <strong>Tà hãm Tâm bào:</strong> Dẫn đến thần hôn chiêm ngữ (hôn mê nói sảng), thiệt kiển túc quyết (lưỡiụt tay chân lạnh), chất lưỡi đỏ thẫm.</li>
                    <li>3. <strong>Nhiệt nhập huyết phận:</strong> Nhiệt thịnh bức huyết vọng hành (thổ huyết, nục huyết, tiện huyết, niệu huyết, phát ban sắc tía đen), tâm thần nhiễu loạn.</li>
                    <li>4. <strong>Nội thương tạp bệnh:</strong> Dùng cho các chứng xuất huyết do huyết nhiệt.</li>
                  </ul>
                </li>
                <li>
                  • <strong>Phối ngũ:</strong> Nếu thuộc chứng <strong>Khí huyết lưỡng phần</strong> (cả khí phận và huyết phận đều nhiệt thịnh) ⇒ phối ngũ với thuốc <strong>thanh nhiệt tả hỏa</strong> (như Thạch cao + Sinh địa trong Ngọc nữ煎 / Thanh ôn bại độc ẩm).
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {BAI3_HERBS.filter((h) => h.group === 'luong-huyet').map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => scrollToSection(h.id)}
                  className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-950 border border-purple-200 text-xs font-bold transition-all"
                >
                  {h.order}. {h.name} ({h.hanzi})
                </button>
              ))}
            </div>

            <div className="space-y-6">
              {filteredBai3Herbs
                .filter((h) => h.group === 'luong-huyet')
                .map((herb) => renderThanhNhietHerbCard(herb))}
            </div>
          </section>

          {/* ==================== PHẦN VI: THUỐC THANH NHIỆT GIẢI THỬ (2 VỊ • SLIDES 57 – 61) ==================== */}
          <section
            id="b3-sec-6"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  VI
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                    Phần 6 • Slides 57 – 61 • 2 Vị thuốc &amp; Minh họa Trúng thử
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    Thuốc Thanh Nhiệt Giải Thử / Trừ Thử (Hà diệp, Bạch biển đậu)
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b3sec6')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b3sec6
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b3sec6 ? 'Đã học xong Phần VI' : 'Đánh dấu đã học Phần VI'}</span>
              </button>
            </div>

            {renderInlineSlideImage('bai3-trung-thu')}

            <div className="space-y-6">
              {filteredBai3Herbs
                .filter((h) => h.group === 'giai-thu')
                .map((herb) => renderThanhNhietHerbCard(herb))}
            </div>
          </section>

          {/* ==================== PHẦN VII: 11 BIỂU ĐỒ SO SÁNH CƯỜNG ĐỘ & BẢNG TỔNG KẾT 22 VỊ (SLIDES 62 – 73) ==================== */}
          <section
            id="b3-sec-7"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  VII
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                    Phần 7 • Slides 62 – 73 • Hệ thống 11 Biểu đồ Yang Yifan (2010)
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    11 Biểu Đồ So Sánh Cường Độ Thanh Nhiệt Theo Tạng Phủ &amp; Bảng Tổng Kết 22 Vị Thuốc
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b3sec7')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b3sec7
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b3sec7 ? 'Đã học xong Phần VII' : 'Đánh dấu đã học Phần VII'}</span>
              </button>
            </div>

            {/* Bảng Tóm tắt vị thuốc Quán Quân (100 điểm) trên 11 Biểu đồ để nhớ nhanh trong 30 giây */}
            <div className="p-5 rounded-3xl bg-gradient-to-br from-[#FFFBEB] via-[#FFF8DC] to-[#FEF3C7] border-2 border-[#F59E0B] space-y-3">
              <h3 className="font-display font-extrabold text-base sm:text-lg text-[#4A3519]">
                🏆 Bảng Vàng “Vị Thuốc Đứng Đầu (100 Điểm)” Trên 11 Biểu Đồ (Slides 62 – 72):
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                  <p className="font-extrabold text-[#B45309]">1. Thanh nhiệt chung (Slide 62):</p>
                  <p className="font-bold text-[#4A3519] mt-0.5">★ Thạch cao (100) &gt; Kim ngân hoa, Liên kiều (80)</p>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                  <p className="font-extrabold text-[#B45309]">2. Lương huyết (Slide 63):</p>
                  <p className="font-bold text-[#4A3519] mt-0.5">★ Sinh địa, Đại thanh diệp, Tử thảo, Thanh đại (100)</p>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                  <p className="font-extrabold text-[#B45309]">3. Thanh nhiệt, sinh tân (Slide 64):</p>
                  <p className="font-bold text-[#4A3519] mt-0.5">★ Sinh địa hoàng, Thạch cao (100)</p>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                  <p className="font-extrabold text-[#B45309]">4. Thanh Phế nhiệt (Slide 65):</p>
                  <p className="font-bold text-[#4A3519] mt-0.5">★ Thạch cao (100) &gt; Hoàng cầm (90) &gt; Ngư tinh thảo (80)</p>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                  <p className="font-extrabold text-[#B45309]">5. Thanh Tâm hỏa (Slide 66):</p>
                  <p className="font-bold text-[#4A3519] mt-0.5">★ Hoàng liên, Đại thanh diệp (100) &gt; Chi tử, Liên kiều (80)</p>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                  <p className="font-extrabold text-[#B45309]">6. Thanh Can hỏa (Slide 67):</p>
                  <p className="font-bold text-[#4A3519] mt-0.5">★ Long đởm thảo, Xuyên luyện tử (100)</p>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                  <p className="font-extrabold text-[#B45309]">7. Thanh Thận hỏa (Slide 68):</p>
                  <p className="font-bold text-[#4A3519] mt-0.5">★ Hoàng bá, Tri mẫu (100) &gt; Sinh địa, Huyền sâm (80)</p>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                  <p className="font-extrabold text-[#B45309]">8. Thanh Vị nhiệt (Slide 69):</p>
                  <p className="font-bold text-[#4A3519] mt-0.5">★ Thạch cao, Hoàng liên, Đại thanh diệp (100)</p>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                  <p className="font-extrabold text-[#B45309]">9. Thấp nhiệt Tỳ &amp; Đại trường (Slides 70–71):</p>
                  <p className="font-bold text-[#4A3519] mt-0.5">★ Hoàng liên đứng số 1 cả Tỳ lẫn Đại trường (100)</p>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-[#FDE08B] sm:col-span-2 lg:col-span-3">
                  <p className="font-extrabold text-[#B45309]">10. Thanh thấp nhiệt Tiểu trường (Slide 72):</p>
                  <p className="font-bold text-[#4A3519] mt-0.5">★ Chi tử, Mộc thông (100) &gt; Liên kiều (80) &gt; Đạm trúc diệp, Bạch mao căn (60)</p>
                </div>
              </div>
            </div>

            {/* Hiển thị đầy đủ 11 Biểu đồ gốc kèm phân tích */}
            <div className="space-y-4">
              {BAI3_CHARTS.map((chart) => (
                <div key={chart.id}>{renderInlineSlideImage(chart.id)}</div>
              ))}
            </div>

            {/* Bảng tổng kết nhanh 22 vị thuốc thanh nhiệt */}
            <div className="space-y-3 pt-4">
              <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#4A3519]">
                📋 Bảng Tra Cứu Nhanh 22 Vị Thuốc Thanh Nhiệt (Tên khoa học • Tính vị • Quy kinh • Yếu dược • Liều &amp; Kiêng kỵ)
              </h3>
              <div className="overflow-x-auto rounded-2xl border-2 border-[#FDE08B]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#FFF8DC] text-[#4A3519] border-b-2 border-[#FDE08B]">
                      <th className="p-2.5 font-extrabold">STT / Vị thuốc</th>
                      <th className="p-2.5 font-extrabold">Phân nhóm</th>
                      <th className="p-2.5 font-extrabold">Tên khoa học &amp; Bộ phận dùng</th>
                      <th className="p-2.5 font-extrabold">Tính vị &amp; Quy kinh</th>
                      <th className="p-2.5 font-extrabold">Danh hiệu / Công năng trọng tâm</th>
                      <th className="p-2.5 font-extrabold">Liều &amp; Kiêng kỵ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#FEF3C7]">
                    {BAI3_HERBS.map((h) => (
                      <tr key={h.id} className="hover:bg-[#FFFDF4]">
                        <td className="p-2.5 font-extrabold text-[#4A3519] whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => scrollToSection(h.id)}
                            className="hover:text-[#D97706] underline decoration-[#FDE08B] text-left"
                          >
                            {h.order}. {h.name} ({h.hanzi})
                          </button>
                        </td>
                        <td className="p-2.5 whitespace-nowrap font-bold text-[#B45309]">
                          {h.groupLabel.replace(/^\d+\.\s*Thuốc\s*/i, '')}
                        </td>
                        <td className="p-2.5">
                          <div className="italic font-bold text-[#B45309]">{h.scientificName}</div>
                          <div className="text-[#7C623B]">{h.partUsed}</div>
                        </td>
                        <td className="p-2.5">
                          <div className="font-semibold text-[#4A3519]">
                            Tính {h.nature}; Vị {h.taste}
                          </div>
                          <div className="font-extrabold text-[#D97706]">Kinh: {h.meridians}</div>
                        </td>
                        <td className="p-2.5">
                          <div className="font-extrabold text-[#B45309]">{h.keyBadge}</div>
                          <div className="text-[#4A3519] mt-0.5">
                            {h.actions.map((a) => a.effect).join(' • ')}
                          </div>
                        </td>
                        <td className="p-2.5">
                          <div className="font-extrabold text-[#4A3519]">{h.dosage}</div>
                          {h.contraindications && (
                            <div className="text-rose-700 font-semibold mt-0.5">Kỵ: {h.contraindications}</div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tài liệu tham khảo Slide 73 */}
            <div className="p-5 rounded-3xl bg-[#FFFDF4] border border-[#F7E3A3] space-y-2 text-xs text-[#7C623B]">
              <p className="font-bold text-[#4A3519] text-sm">📚 Tài liệu tham khảo chính thức của Bài giảng (Slide 73):</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>全国中医药行业高等教育“十四五”规划教材编委会 (2021). <em>中药学</em>. 中国中医药出版社.</li>
                <li>Hempen, C. H., &amp; Fischer, T. (2009). <em>A materia medica for Chinese medicine: plants, minerals, and animal products</em>. Elsevier Health Sciences.</li>
                <li>Bộ Y tế (2017). <em>Dược điển Việt Nam V</em>. Nhà xuất bản Y học.</li>
                <li>Đỗ Tất Lợi (2004). <em>Những cây thuốc và vị thuốc Việt Nam</em>. Nhà xuất bản Y học.</li>
                <li>Nguyễn Nhược Kim, Hoàng Minh Chung (2009). <em>Dược học cổ truyền</em>. Nhà xuất bản Y học.</li>
                <li>Yang, Yifan (2010). <em>Chinese herbal medicines: comparisons and characteristics</em>. Elsevier Health Sciences.</li>
              </ul>
            </div>
          </section>
        </div>
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 2: THUỐC GIẢI BIỂU ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-2' && (
        <div className="space-y-10">
          {/* ==================== PHẦN I: ĐẠI CƯƠNG THUỐC GIẢI BIỂU ==================== */}
          <section
            id="b2-sec-1"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  I
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                    Phần 1 • Slides 1 – 4
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    Đại Cương Về Thuốc Giải Biểu (解表药)
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b2sec1')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b2sec1
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b2sec1 ? 'Đã học xong Phần I' : 'Đánh dấu đã học Phần I'}</span>
              </button>
            </div>

            {/* 1.1. Định nghĩa */}
            <div className="p-5 rounded-3xl bg-gradient-to-r from-[#FFFBEB] via-[#FFF8DC] to-[#FEF3C7] border-2 border-[#F59E0B] space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold">
                <span>📌 1.1. Định nghĩa Thuốc giải biểu (Slide 4)</span>
              </div>
              <p className="text-sm sm:text-base text-[#4A3519] leading-relaxed font-medium">
                <strong>Thuốc giải biểu (解表药)</strong> là thuốc có tác dụng <strong>phát tán, phát hãn</strong>, dùng để đưa <strong>ngoại tà (phong, hàn, thấp, nhiệt)</strong> ra ngoài bằng <strong>đường mồ hôi</strong>, chữa những bệnh còn ở <strong>biểu (bên ngoài)</strong> không cho xâm nhập vào <strong>lý (bên trong)</strong>.
              </p>
            </div>

            {/* 3 Trụ cột: Cơ chế tác dụng - Phân nhóm - Lưu ý sử dụng */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                  <span>⚙️ Cơ chế tác dụng</span>
                </div>
                <ul className="space-y-1.5 text-[#4A3519]">
                  <li>• <strong>Vị:</strong> Đa số có vị <strong>Cay (Tân)</strong>.</li>
                  <li>• <strong>Tính chất:</strong> <strong>Khinh thanh</strong> và <strong>Thăng phù</strong> (nhẹ nhàng hướng lên trên, ra ngoài).</li>
                  <li>• <strong>Quy kinh:</strong> Chủ yếu vào kinh <strong>Phế</strong> và <strong>Bàng quang</strong>.</li>
                  <li>• <strong>Cơ chế cốt lõi:</strong> Gây ra mồ hôi (phát hãn) ⇒ đưa tà khí từ cơ biểu ra ngoài.</li>
                </ul>
                <div className="p-3 rounded-2xl bg-[#FFF8DC] border border-[#F59E0B]/60 text-xs text-[#78350F]">
                  <p className="font-extrabold text-[#B45309]">📜 Hoàng Đế Nội Kinh:</p>
                  <p className="italic font-bold mt-0.5">&ldquo;Kỳ tại bì giả, hãn nhi phát chi&rdquo;</p>
                  <p className="text-[11px] mt-0.5">(Bệnh còn ở ngoài bì mao, phải làm cho ra mồ hôi mà phát tán đi).</p>
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-extrabold">
                  <span>🗂️ Phân nhóm &amp; Công năng kiêm thêm</span>
                </div>
                <p className="font-bold text-[#4A3519]">Chia làm 2 nhóm chính:</p>
                <div className="space-y-2">
                  <div className="p-2.5 rounded-2xl bg-orange-50 border border-orange-200">
                    <p className="font-extrabold text-orange-900">1. Thuốc phát tán phong hàn</p>
                    <p className="text-xs text-orange-800">Tân ôn giải biểu (Vị cay, tính ấm) • 14 vị thuốc.</p>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-sky-50 border border-sky-200">
                    <p className="font-extrabold text-sky-900">2. Thuốc phát tán phong nhiệt</p>
                    <p className="text-xs text-sky-800">Tân lương giải biểu (Vị cay, tính mát/lạnh) • 10 vị thuốc.</p>
                  </div>
                </div>
                <p className="text-xs text-[#4A3519] pt-1">
                  <strong>Các công năng khác:</strong> Tùy vị thuốc có thể kiêm thêm <strong>lợi thủy tiêu thũng, tuyên phế bình suyễn, thấu chẩn (thúc sởi), chỉ thống (giảm đau), và tiêu sang (tiêu mụn nhọt)</strong>.
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-rose-50/60 border-2 border-rose-200 space-y-2.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-extrabold">
                  <span>⚠️ 3 Lưu ý bắt buộc khi sử dụng</span>
                </div>
                <ul className="space-y-2 text-[#4A3519]">
                  <li className="p-2.5 rounded-2xl bg-white border border-rose-200">
                    <strong>1. Tránh phát hãn quá đà:</strong> Làm ra mồ hôi quá nhiều sẽ gây <strong>mất tân dịch</strong> và <strong>hao tổn dương khí</strong> (chỉ nên ra mồ hôi râm rấp vừa đủ).
                  </li>
                  <li className="p-2.5 rounded-2xl bg-white border border-rose-200">
                    <strong>2. Thận trọng:</strong> Các trường hợp <strong>Tự hãn</strong> (tự ra mồ hôi), <strong>Đạo hãn</strong> (mồ hôi trộm), <strong>lâm chứng</strong>, hoặc <strong>mất máu</strong>.
                  </li>
                  <li className="p-2.5 rounded-2xl bg-amber-100/80 border border-amber-300 font-bold text-[#78350F]">
                    <strong>3. Quy tắc sắc thuốc (Hay ra thi!):</strong> Đa số chứa nhiều <strong>tinh dầu thơm dễ bay hơi</strong> ⇒ <u>KHÔNG ĐƯỢC SẮC QUÁ LÂU</u>.
                  </li>
                </ul>
              </div>
            </div>

            {renderInlineSlideImage('bai2-cover')}

            {/* Bảng đối chiếu trực quan 2 nhóm: Phát tán phong hàn vs Phát tán phong nhiệt (Slides 5 & 20) */}
            <div id="b2-sec-compare" className="space-y-3 pt-2 scroll-mt-40">
              <h3 className="font-display font-bold text-lg text-[#4A3519] flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                  1.2
                </span>
                <span>Bảng đối chiếu 2 nhóm Thuốc giải biểu (Trích xuất từ SmartArt Slides 5 &amp; 20)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-5 rounded-3xl bg-gradient-to-br from-orange-50/90 to-[#FFFDF4] border-2 border-orange-300 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-orange-600 text-white text-xs font-extrabold">
                      🔥 Nhóm 1: Thuốc phát tán phong hàn (发散风寒药)
                    </span>
                    <span className="text-xs font-extrabold text-orange-900">TÂN ÔN GIẢI BIỂU</span>
                  </div>
                  <ul className="space-y-1.5 text-[#4A3519]">
                    <li>• <strong>Tính vị:</strong> Đa số <strong>Vị cay</strong> (phát tán), <strong>Tính ấm</strong> (trừ hàn) — <em>Tân ôn</em>.</li>
                    <li>• <strong>Công năng chính:</strong> Phát tán phong hàn tà ở cơ biểu.</li>
                    <li>
                      • <strong>Biểu chứng Phong hàn điển hình:</strong> <strong>Sợ lạnh nhiều, sốt nhẹ, không có mồ hôi</strong>, đầu thân đau mỏi, tắc mũi chảy nước mũi trong, <strong>rêu lưỡi trắng mỏng, mạch phù khẩn</strong>.
                    </li>
                    <li>
                      • <strong>Công hiệu kiêm thêm:</strong> Khu phong chỉ ngứa, giảm đau, bình suyễn, lợi thủy tiêu thũng, tiêu mụn nhọt (trị phong chẩn ngứa, phong thấp tý chứng, ho suyễn, thủy thũng, mụn nhọt mới phát có kèm phong hàn biểu chứng).
                    </li>
                  </ul>
                </div>

                <div className="p-5 rounded-3xl bg-gradient-to-br from-sky-50/90 to-[#FFFDF4] border-2 border-sky-300 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-sky-600 text-white text-xs font-extrabold">
                      ❄️ Nhóm 2: Thuốc phát tán phong nhiệt (发散风热药)
                    </span>
                    <span className="text-xs font-extrabold text-sky-900">TÂN LƯƠNG GIẢI BIỂU</span>
                  </div>
                  <ul className="space-y-1.5 text-[#4A3519]">
                    <li>• <strong>Tính vị:</strong> Đa số <strong>Vị cay</strong> (phát tán), <strong>Tính mát / lạnh</strong> (trừ nhiệt) — <em>Tân lương / hàn</em>.</li>
                    <li>• <strong>Công năng chính:</strong> Phát hãn giải biểu (sơ tán phong nhiệt).</li>
                    <li>
                      • <strong>Biểu chứng Phong nhiệt &amp; Ôn bệnh sơ khởi:</strong> <strong>Sốt cao, hơi sợ gió lạnh, họng khô miệng khát, đau đầu mắt đỏ</strong>, đầu và mép lưỡi đỏ, <strong>rêu lưỡi mỏng vàng, mạch phù sác</strong>.
                    </li>
                    <li>
                      • <strong>Công hiệu kiêm thêm:</strong> Thanh đầu mục, lợi họng, thấu chẩn, giảm ngứa, giảm ho (trị mắt đỏ nhiều nước mắt, sưng đau họng, sởi mọc không đều/bất thấu, mề đay ngứa ngáy, ho do phong nhiệt).
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* ==================== PHẦN II: THUỐC PHÁT TÁN PHONG HÀN (14 VỊ THUỐC) ==================== */}
          <section
            id="b2-sec-2"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  II
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                    Phần 2 • Slides 5 – 19 • 14 Vị thuốc có ảnh gốc
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    Thuốc Phát Tán Phong Hàn (发散风寒药) – 14 Vị Thuốc
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b2sec2')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b2sec2
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b2sec2 ? 'Đã học xong Phần II' : 'Đánh dấu đã học Phần II'}</span>
              </button>
            </div>

            {/* Thanh nhảy nhanh tới 14 vị thuốc phát tán phong hàn */}
            <div className="p-3.5 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] space-y-2">
              <p className="text-xs font-extrabold text-[#B45309]">
                🔥 Chọn nhanh 1 trong 14 vị Thuốc phát tán phong hàn:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {BAI2_PHONG_HAN_HERBS.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => scrollToSection(h.id)}
                    className="px-2.5 py-1 rounded-xl bg-white hover:bg-[#FEF3C7] text-[#4A3519] border border-[#FDE08B] text-xs font-bold transition-all"
                  >
                    {h.order}. {h.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {filteredPhongHanHerbs.map((herb) => renderHerbLectureCard(herb))}
            </div>
          </section>

          {/* ==================== PHẦN III: THUỐC PHÁT TÁN PHONG NHIỆT (10 VỊ THUỐC) ==================== */}
          <section
            id="b2-sec-3"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  III
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                    Phần 3 • Slides 20 – 30 • 10 Vị thuốc có ảnh gốc
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    Thuốc Phát Tán Phong Nhiệt (发散风热药) – 10 Vị Thuốc
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('b2sec3')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.b2sec3
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.b2sec3 ? 'Đã học xong Phần III' : 'Đánh dấu đã học Phần III'}</span>
              </button>
            </div>

            {/* Thanh nhảy nhanh tới 10 vị thuốc phát tán phong nhiệt */}
            <div className="p-3.5 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-2">
              <p className="text-xs font-extrabold text-emerald-800">
                ❄️ Chọn nhanh 1 trong 10 vị Thuốc phát tán phong nhiệt:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {BAI2_PHONG_NHIET_HERBS.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => scrollToSection(h.id)}
                    className="px-2.5 py-1 rounded-xl bg-white hover:bg-emerald-100 text-[#4A3519] border border-emerald-200 text-xs font-bold transition-all"
                  >
                    {h.order}. {h.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {filteredPhongNhietHerbs.map((herb) => renderHerbLectureCard(herb))}
            </div>
          </section>

          {/* ==================== PHẦN IV: BẢNG TỔNG KẾT & TRA CỨU NHANH 24 VỊ THUỐC GIẢI BIỂU ==================== */}
          <section
            id="b2-sec-summary"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-5 scroll-mt-40"
          >
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                Bảng tổng hợp ôn thi trắc nghiệm tốc độ cao
              </span>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                IV. Bảng Đối Chiếu Toàn Bộ 24 Vị Thuốc Giải Biểu (Tên khoa học • Tính vị • Quy kinh • Liều • Điểm nhấn)
              </h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border-2 border-[#FDE08B]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FFF8DC] text-[#4A3519] border-b-2 border-[#FDE08B]">
                    <th className="p-2.5 font-extrabold">STT / Vị thuốc</th>
                    <th className="p-2.5 font-extrabold">Nhóm</th>
                    <th className="p-2.5 font-extrabold">Tên khoa học &amp; Bộ phận dùng</th>
                    <th className="p-2.5 font-extrabold">Tính vị &amp; Quy kinh</th>
                    <th className="p-2.5 font-extrabold">Công năng đặc trưng nhất</th>
                    <th className="p-2.5 font-extrabold">Liều &amp; Kiêng kỵ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FEF3C7]">
                  {[...BAI2_PHONG_HAN_HERBS, ...BAI2_PHONG_NHIET_HERBS].map((h) => (
                    <tr key={h.id} className="hover:bg-[#FFFDF4]">
                      <td className="p-2.5 font-extrabold text-[#4A3519] whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => scrollToSection(h.id)}
                          className="hover:text-[#D97706] underline decoration-[#FDE08B]"
                        >
                          {h.order}. {h.name} ({h.hanzi})
                        </button>
                      </td>
                      <td className="p-2.5 whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                            h.group === 'phong-han'
                              ? 'bg-orange-100 text-orange-900 border border-orange-300'
                              : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          }`}
                        >
                          {h.group === 'phong-han' ? 'Phong hàn' : 'Phong nhiệt'}
                        </span>
                      </td>
                      <td className="p-2.5">
                        <div className="italic font-bold text-[#B45309]">{h.scientificName}</div>
                        <div className="text-[#7C623B]">{h.partUsed}</div>
                      </td>
                      <td className="p-2.5">
                        <div className="font-semibold text-[#4A3519]">{h.natureTaste}</div>
                        <div className="font-extrabold text-[#D97706]">Kinh: {h.meridians}</div>
                      </td>
                      <td className="p-2.5 font-semibold text-[#4A3519]">{h.effects.join('; ')}</td>
                      <td className="p-2.5">
                        <div className="font-extrabold text-[#4A3519]">{h.dosage}</div>
                        {h.contraindications && (
                          <div className="text-rose-700 font-semibold">Kỵ: {h.contraindications}</div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Tài liệu tham khảo Slide 31 */}
            <div className="p-5 rounded-3xl bg-[#FFFDF4] border border-[#F7E3A3] space-y-2 text-xs text-[#7C623B]">
              <p className="font-bold text-[#4A3519] text-sm">📚 Tài liệu tham khảo chính thức của Bài giảng (Slide 31):</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Trường Đại học Y Dược Cần Thơ – Bộ môn Y học cổ truyền (2023), <em>Giáo trình thuốc Y học cổ truyền tập 1</em>, NXB Y học.</li>
                <li>Trường Đại học Y Dược Huế (2025), <em>Giáo trình Dược học cổ truyền</em>, NXB Đại học Huế.</li>
                <li>Trường Đại học Y Thành phố Hồ Chí Minh (2025), <em>Thuốc Y học cổ truyền tập 1</em>, NXB Y học.</li>
                <li>钟赣生 杨柏灿 (2012), <em>中药学</em>, 中国中医药出版社.</li>
              </ul>
            </div>
          </section>
        </div>
      )}

      {/* ================== CHẾ ĐỘ 1: BÀI GIẢNG LÝ THUYẾT CHI TIẾT — BÀI 1: ĐẠI CƯƠNG ================== */}
      {viewMode === 'lecture' && selectedLesson === 'bai-1' && (
        <div className="space-y-10">
          {/* ==================== PHẦN I: KHÁI NIỆM, NGUỒN GỐC & LỊCH SỬ PHÁT TRIỂN ==================== */}
          <section
            id="sec-1"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  I
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                    Phần 1 • Slides 4 – 7
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    Khái niệm, Nguồn gốc và Sự phát triển của Thuốc YHCT
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('sec1')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.sec1
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.sec1 ? 'Đã học xong Phần I' : 'Đánh dấu đã học Phần I'}</span>
              </button>
            </div>

            {/* 1.1. Khái niệm pháp lý theo Luật Dược 105/2016/QH13 (Trích xuất từ SmartArt Slide 4) */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-lg text-[#4A3519] flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                  1.1
                </span>
                <span>Khái niệm theo Luật Dược số 105/2016/QH13 (Slide 4)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#F7E3A3] space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                    <span>💊 1. Thuốc</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A3519] leading-relaxed">
                    Là chế phẩm có chứa <strong>dược chất hoặc dược liệu</strong> dùng cho người nhằm mục đích <strong>phòng bệnh, chẩn đoán bệnh, chữa bệnh, điều trị bệnh, giảm nhẹ bệnh, điều chỉnh chức năng sinh lý cơ thể người</strong>; bao gồm: <em>thuốc hóa dược, thuốc dược liệu, thuốc cổ truyền, vắc xin và sinh phẩm</em>.
                  </p>
                </div>

                <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#F7E3A3] space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-extrabold">
                    <span>🌿 2. Dược liệu</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A3519] leading-relaxed">
                    Là <strong>nguyên liệu làm thuốc có nguồn gốc tự nhiên</strong> từ <strong>thực vật, động vật, khoáng vật</strong> và <strong>đạt tiêu chuẩn làm thuốc</strong>.
                  </p>
                </div>

                <div className="p-5 rounded-3xl bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] border-2 border-[#F59E0B] space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold">
                    <span>🏺 3. Thuốc cổ truyền (Trọng tâm)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A3519] leading-relaxed">
                    Là thuốc có <strong>thành phần dược liệu</strong> được <strong>chế biến, bào chế hoặc phối ngũ theo lý luận và phương pháp của Y học cổ truyền</strong> hoặc theo <strong>kinh nghiệm dân gian</strong> thành chế phẩm có dạng bào chế truyền thống hoặc hiện đại.
                  </p>
                </div>
              </div>

              {renderInlineSlideImage('img-cover')}
            </div>

            {/* 1.2. Nguồn gốc của Thuốc YHCT (Slide 5) */}
            <div className="space-y-3 pt-2">
              <h3 className="font-display font-bold text-lg text-[#4A3519] flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                  1.2
                </span>
                <span>Nguồn gốc của Thuốc YHCT: Từ lao động và sinh tồn (Slide 5)</span>
              </h3>
              {renderInlineSlideImage('img-origin')}
            </div>

            {/* 1.3. Lịch sử phát triển Thuốc YHCT Trung Quốc & Việt Nam (Slides 6 & 7) */}
            <div className="space-y-4 pt-2">
              <h3 className="font-display font-bold text-lg text-[#4A3519] flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                  1.3
                </span>
                <span>Lịch sử phát triển Thuốc YHCT Trung Quốc và Việt Nam (Slides 6 – 7)</span>
              </h3>

              {renderInlineSlideImage('img-history-cn-1')}
              {renderInlineSlideImage('img-history-cn-2')}
              {renderInlineSlideImage('img-history-vn')}
            </div>
          </section>

          {/* ==================== PHẦN II: TÍNH NĂNG CỦA THUỐC YHCT ==================== */}
          <section
            id="sec-2-1"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  II
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                    Phần 2 • Slides 8 – 18
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    Tính năng của Thuốc YHCT (Tứ khí • Ngũ vị • Thăng giáng phù trầm • Quy kinh)
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('sec2')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.sec2
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.sec2 ? 'Đã học xong Phần II' : 'Đánh dấu đã học Phần II'}</span>
              </button>
            </div>

            {/* 2.1. Khí và Vị - Trích dẫn Thần Nông Bản Thảo Kinh (Slide 8) */}
            <div className="p-5 rounded-3xl bg-gradient-to-r from-[#FFFBEB] via-[#FFF8DC] to-[#FEF3C7] border-2 border-[#FDE08B] space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#B45309]">
                📜 Kinh điển nền tảng (Slide 8) – 《神农本草经》序例
              </p>
              <p className="font-serif text-base sm:text-lg font-bold text-[#4A3519]">
                “药有酸咸甘苦辛五味，又有寒热温凉四气。”
              </p>
              <p className="text-xs sm:text-sm italic text-[#7C623B]">
                Phiên âm: Thần Nông Bản Thảo Kinh Tự Lệ vân: &ldquo;Dược hữu toan, hàm, cam, khổ, tân ngũ vị; hựu hữu hàn, nhiệt, ôn, lương tứ khí.&rdquo;
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#4A3519]">
                ⇒ Dịch nghĩa: &ldquo;Thảo dược có năm vị là toan (chua), hàm (mặn), cam (ngọt), khổ (đắng), tân (cay), lại có bốn khí là hàn (lạnh), nhiệt (nóng), ôn (ấm), lương (mát).&rdquo;
              </p>
            </div>

            {/* 2.1.1. Tứ Khí (Slides 9 & 10 + SmartArt data2.xml & data3.xml) */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-lg text-[#4A3519] flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                  2.1.1
                </span>
                <span>Tứ khí (四气): Hàn – Nhiệt – Ôn – Lương &amp; Tính Bình (Slides 9 – 10)</span>
              </h3>

              <p className="text-xs sm:text-sm text-[#4A3519] leading-relaxed">
                <strong>Định nghĩa:</strong> Tứ khí là bốn loại dược tính khác nhau gồm <strong>Hàn (Lạnh), Nhiệt (Nóng), Ôn (Ấm), Lương (Mát)</strong>. Nó phản ánh xu hướng tác động của vị thuốc đối với trạng thái <strong>Âm Dương</strong> và sự biến đổi <strong>hàn nhiệt</strong> của cơ thể.
              </p>

              {renderInlineSlideImage('img-tu-khi')}

              {/* Sơ đồ đối chiếu Hàn Lương vs Nhiệt Ôn từ SmartArt Slide 10 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-3xl bg-sky-50/80 border-2 border-sky-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-sky-600 text-white text-xs font-extrabold">
                      ❄️ Hàn (Lạnh) &amp; Lương (Mát)
                    </span>
                    <span className="text-xs font-extrabold text-sky-800">ÂM DƯỢC</span>
                  </div>
                  <ul className="text-xs sm:text-sm text-sky-950 space-y-1.5">
                    <li>• <strong>Thuộc tính:</strong> Thuộc Âm (Hàn mạnh hơn Lương).</li>
                    <li>• <strong>Xu hướng tác động:</strong> <strong>Trầm, Giáng</strong> (đi xuống, vào lý).</li>
                    <li>• <strong>Công năng chính:</strong> <strong>Thanh nhiệt, giải độc</strong>, tả hỏa, lương huyết, sinh tân.</li>
                    <li>• <strong>Chủ trị:</strong> <strong>Nhiệt chứng, Dương chứng</strong>.</li>
                  </ul>
                </div>

                <div className="p-5 rounded-3xl bg-orange-50/80 border-2 border-orange-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-orange-600 text-white text-xs font-extrabold">
                      🔥 Nhiệt (Nóng) &amp; Ôn (Ấm)
                    </span>
                    <span className="text-xs font-extrabold text-orange-800">DƯƠNG DƯỢC</span>
                  </div>
                  <ul className="text-xs sm:text-sm text-orange-950 space-y-1.5">
                    <li>• <strong>Thuộc tính:</strong> Thuộc Dương (Nhiệt mạnh hơn Ôn).</li>
                    <li>• <strong>Xu hướng tác động:</strong> <strong>Thăng, Phù</strong> (đi lên, ra biểu).</li>
                    <li>• <strong>Công năng chính:</strong> <strong>Ôn trung, tán hàn</strong>, trợ dương, thông kinh, hồi dương cứu nghịch.</li>
                    <li>• <strong>Chủ trị:</strong> <strong>Hàn chứng, Âm chứng</strong>.</li>
                  </ul>
                </div>

                <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold">
                      ⚖️ Dược liệu có Tính Bình (平)
                    </span>
                    <span className="text-xs font-extrabold text-[#B45309]">HÒA HOÃN</span>
                  </div>
                  <ul className="text-xs sm:text-sm text-[#4A3519] space-y-1.5">
                    <li>• <strong>Đặc điểm:</strong> Tính hàn hay nhiệt không rõ rệt, tác dụng êm dịu, hòa hoãn.</li>
                    <li>• <strong>Công năng chính:</strong> <strong>Lợi thấp, lợi tiểu, bổ tỳ vị</strong>, an thần...</li>
                    <li>• <strong>Ứng dụng:</strong> Có thể phối ngũ linh hoạt cho cả Hàn chứng và Nhiệt chứng tùy vị thuốc đi kèm.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 2.1.2. Ngũ Vị (Slides 11 – 15) */}
            <div className="space-y-4 pt-3">
              <h3 className="font-display font-bold text-lg text-[#4A3519] flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                  2.1.2
                </span>
                <span>Ngũ vị (五味): Toan – Khổ – Cam – Tân – Hàm &amp; Đạm – Sáp (Slides 11 – 15)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] space-y-1.5 text-xs sm:text-sm">
                  <p className="font-extrabold text-[#B45309]">☯️ Phân loại theo Âm Dương (Slide 11):</p>
                  <p>• <strong>Thuộc DƯƠNG (3 vị):</strong> <strong>Tân (Cay), Cam (Ngọt), Đạm (Nhạt)</strong>.</p>
                  <p>• <strong>Thuộc ÂM (4 vị):</strong> <strong>Toan (Chua), Khổ (Đắng), Hàm (Mặn), Sáp (Chát)</strong>.</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] space-y-1.5 text-xs sm:text-sm">
                  <p className="font-extrabold text-[#B45309]">五星 Quy nạp theo Ngũ Hành (Slide 11):</p>
                  <p>
                    • <strong>Toan (Chua)</strong> → Hành <strong>Mộc</strong> (Can) • <strong>Khổ (Đắng)</strong> → Hành <strong>Hỏa</strong> (Tâm)
                  </p>
                  <p>
                    • <strong>Cam (Ngọt)</strong> → Hành <strong>Thổ</strong> (Tỳ) • <strong>Tân (Cay)</strong> → Hành <strong>Kim</strong> (Phế) • <strong>Hàm (Mặn)</strong> → Hành <strong>Thủy</strong> (Thận)
                  </p>
                </div>
              </div>

              {/* Bảng chi tiết 7 vị từ Slides 12, 13, 14 */}
              <div className="overflow-x-auto rounded-2xl border-2 border-[#FDE08B]">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#FFF8DC] text-[#4A3519] border-b-2 border-[#FDE08B]">
                      <th className="p-3 font-extrabold">Vị thuốc</th>
                      <th className="p-3 font-extrabold">Âm Dương / Ngũ hành</th>
                      <th className="p-3 font-extrabold">Khẩu quyết kinh điển</th>
                      <th className="p-3 font-extrabold">Tác dụng &amp; Chủ trị chính</th>
                      <th className="p-3 font-extrabold">Vị thuốc tiêu biểu (Slide)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#FEF3C7]">
                    {NGUVI_TABLE.map((row) => (
                      <tr key={row.vi} className="hover:bg-[#FFFDF4]">
                        <td className="p-3 font-bold whitespace-nowrap">
                          <span className={`px-2.5 py-1 rounded-xl border text-xs font-extrabold ${row.badgeColor}`}>
                            {row.vi}
                          </span>
                        </td>
                        <td className="p-3 text-xs">
                          <div className="font-bold text-[#4A3519]">{row.amDuong}</div>
                          <div className="text-[#7C623B]">{row.nguHanh}</div>
                        </td>
                        <td className="p-3 font-bold text-[#B45309]">{row.khauQuyet}</td>
                        <td className="p-3 space-y-1">
                          <p className="font-semibold text-[#4A3519]">{row.congNang}</p>
                          <p className="text-xs text-[#7C623B]">⇒ Trị: {row.chuTri}</p>
                        </td>
                        <td className="p-3 font-semibold text-[#4A3519]">{row.viDu}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Sự phối hợp giữa Khí và Vị (Slide 15) */}
              <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#F7E3A3] space-y-3">
                <h4 className="font-display font-bold text-base text-[#4A3519] flex items-center gap-2">
                  <span>🔗 Ba quy luật phối hợp giữa Khí và Vị (Slide 15):</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
                  <div className="p-3.5 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                    <p className="font-extrabold text-[#B45309]">1. Khí vị giống nhau → Tác dụng tương cận</p>
                    <p className="text-[#4A3519]">
                      <strong>Hoàng bá, Hoàng cầm</strong> cùng có <em>vị Đắng, tính Hàn</em> ⇒ đều có tác dụng <strong>thanh nhiệt táo thấp</strong>.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                    <p className="font-extrabold text-[#B45309]">2. Khí giống, Vị khác → Tác dụng khác</p>
                    <p className="text-[#4A3519]">
                      Cùng <em>tính Ôn</em> nhưng <strong>Ma hoàng</strong> (vị Tân) phát tán phong hàn; còn <strong>Khổ hạnh nhân</strong> (vị Khổ) lại giáng khí chỉ khái.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                    <p className="font-extrabold text-[#B45309]">3. Vị giống, Khí khác → Tác dụng khác</p>
                    <p className="text-[#4A3519]">
                      Cùng <em>vị Tân (Cay)</em> nhưng <strong>Quế chi</strong> (tính Ôn) giải biểu tán hàn; còn <strong>Bạc hà</strong> (tính Lương) sơ tán phong nhiệt.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 2.2. Thăng Giáng Phù Trầm & 2.3. Quy Kinh (Slides 16, 17, 18 + SmartArt data4.xml) */}
            <div id="sec-2-2" className="space-y-4 pt-4 scroll-mt-40">
              <h3 className="font-display font-bold text-lg text-[#4A3519] flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                  2.2 &amp; 2.3
                </span>
                <span>Thăng Giáng Phù Trầm &amp; Sự Quy Kinh của thuốc (Slides 16 – 18)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
                  <h4 className="font-display font-extrabold text-base text-[#B45309]">
                    ⬆️⬇️ Thăng Giáng Phù Trầm (Slide 16)
                  </h4>
                  <p className="text-xs sm:text-sm text-[#4A3519]">
                    Biểu thị <strong>xu hướng tác động có tính định hướng</strong> của vị thuốc đối với cơ thể:
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="p-3 rounded-2xl bg-orange-50 border border-orange-200">
                      <p className="font-extrabold text-orange-900">Thăng (升) &amp; Phù (浮)</p>
                      <p className="text-orange-800 mt-1">
                        Thuộc <strong>DƯƠNG</strong>: Hướng đi lên trên, phát tán ra ngoài biểu (thăng dương, phát hãn, giải biểu, tán hàn, khai khiếu).
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200">
                      <p className="font-extrabold text-sky-900">Giáng (降) &amp; Trầm (沉)</p>
                      <p className="text-sky-800 mt-1">
                        Thuộc <strong>ÂM</strong>: Hướng đi xuống dưới, lắng vào trong lý (tiềm dương, giáng nghịch, tả hạ, lợi thủy, thu liễm).
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
                  <h4 className="font-display font-extrabold text-base text-[#B45309]">
                    🎯 Sự Quy Kinh của thuốc (Slide 18)
                  </h4>
                  <p className="text-xs sm:text-sm text-[#4A3519] leading-relaxed">
                    • <strong>Định nghĩa:</strong> Quy kinh chỉ <strong>tính lựa chọn tác dụng định vị</strong> của thuốc đối với <strong>tạng phủ, kinh lạc cụ thể</strong> trong cơ thể. Nó chỉ rõ phạm vi thích ứng và vị trí tác dụng hiệu quả nhất của vị thuốc.
                  </p>
                  <p className="text-xs sm:text-sm text-[#4A3519] leading-relaxed">
                    • <strong>Cơ sở xây dựng:</strong> Lấy học thuyết <strong>Tạng phủ</strong>, học thuyết <strong>Ngũ hành</strong>, học thuyết <strong>Kinh lạc</strong> làm cơ sở lý luận; lấy <strong>hiệu quả điều trị lâm sàng</strong> làm căn cứ thực tế.
                  </p>
                </div>
              </div>

              {/* 4 Yếu tố ảnh hưởng đến Thăng giáng phù trầm (Trích xuất từ SmartArt Slide 17 - data4.xml) */}
              <div className="p-5 rounded-3xl bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7]/70 border-2 border-[#F59E0B] space-y-3">
                <h4 className="font-display font-extrabold text-base text-[#4A3519] flex items-center gap-2">
                  <span>🌟 4 Yếu tố ảnh hưởng đến Thăng giáng phù trầm (SmartArt Slide 17 – Cực kỳ quan trọng):</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="p-4 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                    <p className="font-extrabold text-[#B45309]">1. Khí và Vị của thuốc</p>
                    <p>• Vị <strong>Tân, Cam</strong> + tính <strong>Ôn, Nhiệt</strong> ⇒ <strong>Thăng Phù</strong>.</p>
                    <p>• Vị <strong>Khổ, Toan, Hàm</strong> + tính <strong>Hàn, Lương</strong> ⇒ <strong>Trầm Giáng</strong>.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                    <p className="font-extrabold text-[#B45309]">2. Thể chất dược liệu (Nặng / Nhẹ)</p>
                    <p>• Chất <strong>nhẹ</strong> (hoa, lá, vỏ, cành) ⇒ <strong>Thăng Phù</strong>.</p>
                    <p>• Chất <strong>nặng</strong> (quả, hạt, khoáng vật, vỏ sò) ⇒ <strong>Trầm Giáng</strong>.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                    <p className="font-extrabold text-[#B45309]">3. Phương pháp Bào chế (Pháo chế)</p>
                    <p>• Sao với <strong>Rượu</strong> ⇒ giúp <strong>thăng lên</strong>.</p>
                    <p>• Sao với <strong>Nước gừng</strong> ⇒ giúp <strong>phát tán ra ngoài</strong>.</p>
                    <p>• Sao với <strong>Giấm</strong> ⇒ giúp <strong>thu liễm vào trong</strong>.</p>
                    <p>• Sao với <strong>Nước muối</strong> ⇒ giúp <strong>giáng xuống dưới</strong>.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                    <p className="font-extrabold text-[#B45309]">4. Sự Phối ngũ trong bài thuốc</p>
                    <p>
                      • Thuốc thăng phù phối hợp với <strong>số lượng lớn thuốc trầm giáng</strong> sẽ bị kéo xuống.
                    </p>
                    <p>
                      • Ngược lại, thuốc trầm giáng đi cùng <strong>lượng lớn thuốc thăng phù</strong> cũng có thể thăng lên.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==================== PHẦN III: PHỐI NGŨ, KIÊNG KỴ, LIỀU DÙNG, ĐỘC TÍNH ==================== */}
          <section
            id="sec-3-1"
            className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-white font-display font-extrabold text-lg flex items-center justify-center shadow-xs shrink-0">
                  III
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                    Phần 3 • Slides 19 – 30
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                    Phối ngũ, Kiêng kỵ, Liều dùng và Độc tính của Thuốc YHCT
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSectionDone('sec3')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
                  completedSections.sec3
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B] hover:bg-[#FEF3C7]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedSections.sec3 ? 'Đã học xong Phần III' : 'Đánh dấu đã học Phần III'}</span>
              </button>
            </div>

            {/* 3.1. Phối ngũ & Thất tình (Slides 19, 20, 21) */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-lg text-[#4A3519] flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                  3.1
                </span>
                <span>Phối ngũ (配伍) – 7 hình thức phối ngũ &ldquo;Thất tình&rdquo; (Slides 19 – 21)</span>
              </h3>

              <div className="p-4 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] text-xs sm:text-sm space-y-1.5">
                <p>
                  <strong>Khái niệm:</strong> Phối ngũ là việc lựa chọn kết hợp từ <strong>hai vị thuốc trở lên</strong> để sử dụng đồng thời, dựa trên nhu cầu cụ thể của bệnh tình và đặc điểm tính năng, công dụng của từng vị thuốc.
                </p>
                <p>
                  <strong>3 Mục đích chính:</strong> (1) Tăng cường hiệu quả điều trị với các chứng bệnh phức tạp; (2) Mở rộng phạm vi điều trị của bài thuốc; (3) Kiểm soát, giảm bớt hoặc tiêu trừ độc tính cùng tác dụng phụ của vị thuốc chính nhằm đảm bảo an toàn.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {THAT_TINH_LIST.map((item) => (
                  <div
                    key={item.name}
                    className={`p-4 rounded-2xl border-2 space-y-1.5 text-xs sm:text-sm ${item.color}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-extrabold text-base text-[#4A3519]">
                        {item.name}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/90 border border-current text-[11px] font-bold">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-[#4A3519] leading-relaxed">{item.meaning}</p>
                    <p className="font-bold text-[#B45309]">💡 Ví dụ Slide: {item.example}</p>
                  </div>
                ))}
              </div>

              {/* Bài ca Thập bát phản (Slide 22) */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-rose-50 via-[#FFFBEB] to-[#FEF3C7] border-2 border-rose-300 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h4 className="font-display font-extrabold text-lg text-rose-900 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-rose-600" />
                    <span>Bài ca Thập bát phản (十八反) – Slide 22 (Thuộc lòng để thi)</span>
                  </h4>
                  <span className="px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-extrabold">
                    Cấm kỵ phối ngũ (Tương phản)
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  <div className="lg:col-span-5 p-4 rounded-2xl bg-white/95 border border-rose-200 font-serif italic text-sm text-[#4A3519] space-y-1 leading-relaxed">
                    <p>&ldquo;Cam thảo phản lại Hải tảo, Cam toại,</p>
                    <p>Cùng với Nguyên hoa, Đại kích một hàng.</p>
                    <p>Ô đầu, Phụ tử chớ mang,</p>
                    <p>Bán hạ, Bối mẫu, Bán đường Qua lâu,</p>
                    <p>Thêm Bạch cập, Bạch liễm sầu.</p>
                    <p>Lê lô phản hẳn một bầu Sâm xanh:</p>
                    <p>Nhân sâm, Đan sâm, Đảng sâm,</p>
                    <p>Khổ sâm, Sa sâm, Huyền sâm cận kề,</p>
                    <p>Tế tân, Thược dược chớ mê.&rdquo;</p>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-2xl bg-white border border-rose-200 space-y-1">
                      <p className="font-extrabold text-rose-800">1. CAM THẢO phản (4 vị):</p>
                      <ul className="space-y-0.5 font-semibold text-[#4A3519]">
                        <li>• Hải tảo</li>
                        <li>• Cam toại</li>
                        <li>• Nguyên hoa</li>
                        <li>• Đại kích</li>
                      </ul>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-white border border-rose-200 space-y-1">
                      <p className="font-extrabold text-rose-800">2. Ô ĐẦU / PHỤ TỬ phản (5 vị):</p>
                      <ul className="space-y-0.5 font-semibold text-[#4A3519]">
                        <li>• Bán hạ</li>
                        <li>• Bối mẫu</li>
                        <li>• Qua lâu</li>
                        <li>• Bạch cập</li>
                        <li>• Bạch liễm</li>
                      </ul>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-white border border-rose-200 space-y-1">
                      <p className="font-extrabold text-rose-800">3. LÊ LÔ phản (8 vị):</p>
                      <ul className="space-y-0.5 font-semibold text-[#4A3519]">
                        <li>• 6 Sâm: Nhân sâm, Đan sâm, Đảng sâm, Khổ sâm, Sa sâm, Huyền sâm</li>
                        <li>• Tế tân</li>
                        <li>• Thược dược (Bạch thược)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3.2. Kiêng kỵ & 3.3. Liều dùng (Slides 23 & 24) */}
            <div id="sec-3-2" className="space-y-4 pt-3 scroll-mt-40">
              <h3 className="font-display font-bold text-lg text-[#4A3519] flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                  3.2 &amp; 3.3
                </span>
                <span>Kiêng kỵ khi dùng thuốc &amp; Liều dùng trên lâm sàng (Slides 23 – 24)</span>
              </h3>

              {renderInlineSlideImage('img-kieng-ky')}
              {renderInlineSlideImage('img-lieu-dung')}
            </div>

            {/* 3.4. Độc tính của thuốc & Thông tư 42/2017/TT-BYT (Slides 25 – 30) */}
            <div id="sec-3-4" className="space-y-4 pt-3 scroll-mt-40">
              <h3 className="font-display font-bold text-lg text-[#4A3519] flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B] text-xs font-extrabold">
                  3.4
                </span>
                <span>Độc tính của thuốc &amp; Quản lý Dược liệu độc theo Thông tư 42/2017/TT-BYT (Slides 25 – 30)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
                  <p className="font-display font-extrabold text-base text-[#B45309]">
                    ⚖️ 3.4.1. Quy chế quản lý &amp; 5 Tiêu chí xếp loại dược liệu độc (Slide 25)
                  </p>
                  <p className="text-[#4A3519]">
                    • <strong>Sự thay đổi quy chế:</strong> Trước đây quản lý theo <strong>Bảng A và Bảng B</strong> (QĐ 462-BYT/QĐ ngày 30/8/1960). Hiện nay quản lý theo Luật Dược và danh mục ban hành kèm theo <strong>Thông tư 42/2017/TT-BYT ngày 13/11/2017</strong> (chia làm 3 nhóm: Thực vật, Động vật, Khoáng vật).
                  </p>
                  <ul className="space-y-1 text-[#4A3519]">
                    <li>1. Có độc tính cao, gây ảnh hưởng xấu đến sức khỏe và tính mạng.</li>
                    <li>2. Có khả năng gây ADR nghiêm trọng được WHO hoặc cơ quan thẩm quyền khuyến cáo.</li>
                    <li>3. Yêu cầu kiểm soát chặt chẽ về liều dùng, đối tượng và bắt buộc qua chế biến nghiêm ngặt.</li>
                    <li>4. Có phạm vi liều dùng hẹp, cần theo dõi lâm sàng sát.</li>
                    <li>5. Nhất thiết phải có sự tư vấn và theo dõi trực tiếp từ thầy thuốc.</li>
                  </ul>
                </div>

                <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
                  <p className="font-display font-extrabold text-base text-[#B45309]">
                    📋 3.4.2. Bốn nguyên tắc bắt buộc khi sử dụng &amp; kê đơn (Slide 30)
                  </p>
                  <ul className="space-y-1.5 text-[#4A3519]">
                    <li>
                      • <strong>Kiểm soát chặt chẽ:</strong> Liều lượng, đối tượng sử dụng và quy trình bào chế nghiêm ngặt.
                    </li>
                    <li>
                      • <strong>Phân loại thuốc kê đơn:</strong> Dược liệu độc luôn là vị thuốc/thuốc kê đơn, chỉ dùng khi có chỉ định, tư vấn và theo dõi của thầy thuốc.
                    </li>
                    <li className="p-2 rounded-xl bg-amber-100/80 border border-amber-300 font-bold text-[#78350F]">
                      • <strong>Quy tắc ghi đơn ngoại trú (Hay ra thi!):</strong> Khi kê đơn ngoại trú, <u>thuốc độc phải được ghi TRƯỚC các thuốc khác trong đơn</u>.
                    </li>
                    <li>
                      • <strong>Vận chuyển &amp; Bảo quản:</strong> Bao gói bảo đảm không thấm/rò rỉ ra ngoài; cơ sở lưu trữ có khu vực riêng để bảo quản.
                    </li>
                  </ul>
                </div>
              </div>

              {/* 6 Bảng Danh mục Dược liệu độc gốc từ Slides 26 – 29 */}
              {renderInlineSlideImage('img-doc-tv-1')}
              {renderInlineSlideImage('img-doc-tv-2')}
              {renderInlineSlideImage('img-doc-tv-3')}
              {renderInlineSlideImage('img-doc-tv-4')}
              {renderInlineSlideImage('img-doc-dv')}
              {renderInlineSlideImage('img-doc-kv')}
            </div>

            {/* Tài liệu tham khảo (Slide 31) */}
            <div className="p-5 rounded-3xl bg-[#FFFDF4] border border-[#F7E3A3] space-y-2 text-xs text-[#7C623B]">
              <p className="font-bold text-[#4A3519] text-sm">📚 Tài liệu tham khảo chính thức của Bài giảng (Slide 31):</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Trường Đại học Y Dược Cần Thơ – Bộ môn Y học cổ truyền (2023), <em>Giáo trình thuốc Y học cổ truyền tập 1</em>, NXB Y học.</li>
                <li>Trường Đại học Y Dược Huế (2025), <em>Giáo trình Dược học cổ truyền</em>, NXB Đại học Huế.</li>
                <li>Trường Đại học Y Dược Thành phố Hồ Chí Minh (2025), <em>Thuốc Y học cổ truyền tập 1</em>, NXB Y học.</li>
                <li>钟赣生 杨柏灿 (2012), <em>中药学</em>, 中国中医药出版社.</li>
              </ul>
            </div>
          </section>
        </div>
      )}

      {/* Call to Action Cuối Bài Giảng -> Vào thi thử ngay */}
      <section className="rounded-3xl bg-gradient-to-r from-[#FFF8DC] via-[#FEF3C7] to-[#FDE68A] border-2 border-[#F59E0B] p-6 sm:p-8 shadow-happy flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white border-2 border-[#FDE08B] flex items-center justify-center p-1 shrink-0">
            <HappyAvatarImg className="w-14 h-14" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#4A3519]">
              {selectedLesson === 'bai-1'
                ? 'Đã nắm vững lý thuyết Bài 1? Kiểm tra ngay với 50 câu trắc nghiệm! 🐣'
                : selectedLesson === 'bai-2'
                ? 'Đã nắm vững 24 vị Thuốc Giải Biểu Bài 2? Kiểm tra ngay với 50 câu trắc nghiệm! 🐣'
                : selectedLesson === 'bai-3'
                ? 'Đã nắm vững 22 vị Thuốc Thanh Nhiệt Bài 3? Luyện ngay đề trắc nghiệm Thuốc Thanh Nhiệt! 🐣'
                : selectedLesson === 'bai-4'
                ? 'Đã nắm vững 11 vị Thuốc Khứ Phong Thấp Bài 4? Luyện ngay đề trắc nghiệm! 🐣'
                : selectedLesson === 'bai-5'
                ? 'Đã nắm vững 5 vị Thuốc Hóa Thấp Bài 5? Luyện ngay đề trắc nghiệm! 🐣'
                : selectedLesson === 'bai-6'
                ? 'Đã nắm vững 11 vị Thuốc Lợi Thủy Trừ Thấp Bài 6? Luyện ngay đề trắc nghiệm! 🐣'
                : selectedLesson === 'bai-7'
                ? 'Đã nắm vững 13 vị Thuốc Tả Hạ Bài 7? Luyện ngay đề trắc nghiệm! 🐣'
                : selectedLesson === 'bai-10'
                ? 'Đã nắm vững 13 vị Thuốc Lý Khí Bài 10? Luyện ngay đề trắc nghiệm! 🐣'
                : selectedLesson === 'bai-11'
                ? 'Đã nắm vững 15 vị Thuốc Hoạt Huyết Hóa Ứ Bài 11? Luyện ngay đề trắc nghiệm! 🐣'
                : selectedLesson === 'bai-12'
                ? 'Đã nắm vững 9 vị Thuốc Bình Can Tức Phong Bài 12? Luyện ngay đề trắc nghiệm! 🐣'
                : selectedLesson === 'bai-13'
                ? 'Đã nắm vững Danh pháp & 14 vị Thuốc Chỉ Huyết Bài 13? Luyện ngay đề trắc nghiệm! 🐣'
                : selectedLesson === 'bai-14'
                ? 'Đã nắm vững 6 vị Thuốc Tiêu Thực Bài 14? Luyện ngay đề trắc nghiệm! 🐣'
                : selectedLesson === 'bai-15'
                ? 'Đã nắm vững 19 vị Thuốc Hóa Đàm – Chỉ Khái Bài 15? Luyện ngay đề trắc nghiệm! 🐣'
                : selectedLesson === 'bai-16'
                ? 'Đã nắm vững Bế–Thoát & 4 vị Thuốc Khai Khiếu Bài 16? Luyện ngay đề trắc nghiệm! 🐣'
                : 'Đã nắm vững Ngũ Tạng Tàng Thần & 15 vị Thuốc An Thần Bài 17? Luyện ngay đề trắc nghiệm! 🐣'}
            </h3>
            <p className="text-xs sm:text-sm text-[#7C623B]">
              Hệ thống sẽ mở ngay Đề kiểm tra{' '}
              <strong>
                {selectedLesson === 'bai-1'
                  ? 'Bài 1: Đại cương về thuốc YHCT (50 câu)'
                  : selectedLesson === 'bai-2'
                  ? 'Bài 2: Thuốc Giải Biểu (50 câu)'
                  : selectedLesson === 'bai-3'
                  ? 'Bài 3: Thuốc Thanh Nhiệt'
                  : selectedLesson === 'bai-6'
                  ? 'Bài 6: Thuốc Lợi Thủy Trừ Thấp'
                  : selectedLesson === 'bai-7'
                  ? 'Bài 7: Thuốc Tả Hạ'
                  : selectedLesson === 'bai-10'
                  ? 'Bài 10: Thuốc Lý Khí'
                  : selectedLesson === 'bai-11'
                  ? 'Bài 11: Thuốc Hoạt Huyết Hóa Ứ'
                  : selectedLesson === 'bai-12'
                  ? 'Bài 12: Thuốc Bình Can Tức Phong'
                  : selectedLesson === 'bai-13'
                  ? 'Bài 13: Thuốc Cầm Máu (Chỉ Huyết)'
                  : selectedLesson === 'bai-14'
                  ? 'Bài 14: Thuốc Tiêu Thực'
                  : selectedLesson === 'bai-15'
                  ? 'Bài 15: Thuốc Hóa Đàm – Chỉ Khái Bình Suyễn'
                  : selectedLesson === 'bai-16'
                  ? 'Bài 16: Thuốc Khai Khiếu'
                  : selectedLesson === 'bai-17'
                  ? 'Bài 17: Nhóm Thuốc An Thần'
                  : 'Bài 4 & Bài 5: Nhóm Thuốc Khứ Phong Thấp – Hóa Thấp (50 câu)'}
              </strong>{' '}
              kèm giải thích chi tiết từng câu.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handlePracticeCurrentLesson}
          className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#D97706] hover:to-[#B45309] text-white font-display font-bold text-sm sm:text-base shadow-happy transition-all"
        >
          <Play className="w-5 h-5 fill-current" />
          <span>
            {selectedLesson === 'bai-1'
              ? 'Làm ngay Đề Bài 1 (50 câu)'
              : selectedLesson === 'bai-2'
              ? 'Làm ngay Đề Bài 2 (50 câu)'
              : selectedLesson === 'bai-3'
              ? 'Làm ngay Đề Bài 3 – Thanh Nhiệt'
              : selectedLesson === 'bai-6'
              ? 'Làm ngay Đề Bài 6 – Lợi Thủy'
              : selectedLesson === 'bai-7'
              ? 'Làm ngay Đề Bài 7 – Thuốc Tả Hạ'
              : selectedLesson === 'bai-10'
              ? 'Làm ngay Đề Bài 10 – Thuốc Lý Khí'
              : selectedLesson === 'bai-11'
              ? 'Làm ngay Đề Bài 11 – Hoạt Huyết'
              : selectedLesson === 'bai-12'
              ? 'Làm ngay Đề Bài 12 – Bình Can'
              : selectedLesson === 'bai-13'
              ? 'Làm ngay Đề Bài 13 – Chỉ Huyết'
              : selectedLesson === 'bai-14'
              ? 'Làm ngay Đề Bài 14 – Tiêu Thực'
              : selectedLesson === 'bai-15'
              ? 'Làm ngay Đề Bài 15 – Hóa Đàm'
              : selectedLesson === 'bai-16'
              ? 'Làm ngay Đề Bài 16 – Khai Khiếu'
              : selectedLesson === 'bai-17'
              ? 'Làm ngay Đề Bài 17 – An Thần'
              : 'Làm ngay Đề Bài 4 & 5 (50 câu)'}
          </span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </section>

      {/* Lightbox Modal Phóng to Ảnh Slide */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border-2 border-[#FDE08B] max-w-5xl w-full max-h-[92vh] overflow-y-auto p-4 sm:p-6 shadow-happy-lg space-y-4"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#FEF3C7] pb-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-extrabold">
                  {lightboxImage.slideNumber}
                </span>
                <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519]">
                  {lightboxImage.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="w-9 h-9 rounded-full bg-[#FFF8DC] hover:bg-[#FEF3C7] text-[#4A3519] flex items-center justify-center font-bold"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#FFFDF4] rounded-2xl border border-[#F7E3A3] p-3 flex items-center justify-center">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-h-[65vh] w-auto object-contain rounded-xl"
              />
            </div>

            <div className="p-4 rounded-2xl bg-[#FFF8DC]/70 border border-[#FDE08B] space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#B45309]">
                📝 Ghi chú chi tiết từ Slide:
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#4A3519]">
                {lightboxImage.notes.map((n, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#F59E0B] font-bold">•</span>
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
              {lightboxImage.examTip && (
                <p className="text-xs font-bold text-[#B45309] pt-1">
                  🐣 Mẹo nhớ thi: {lightboxImage.examTip}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
