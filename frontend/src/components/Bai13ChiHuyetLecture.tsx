import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  ZoomIn,
  Image as ImageIcon,
  ShieldAlert,
  Sparkles,
  Scale,
  Flame,
  Droplets,
  BookOpen,
} from 'lucide-react';
import {
  BAI13_NOMENCLATURE_PARTS,
  BAI13_NOMENCLATURE_EXAMPLES,
  BAI13_KHU_U_HERBS,
  BAI13_LUONG_HUYET_HERBS,
  BAI13_ON_KINH_HERBS,
  BAI13_ALL_HERBS,
  Bai13HerbItem,
} from '../data/bai13ThuocChiHuyetData';

interface Bai13ChiHuyetLectureProps {
  searchQuery: string;
  completedSections: Record<string, boolean>;
  onToggleSectionComplete: (key: string) => void;
  onOpenImage: (payload: {
    id: string;
    slideNumber: string;
    title: string;
    src: string;
    section: string;
    notes: string[];
    examTip?: string;
  }) => void;
}

export const Bai13ChiHuyetLecture: React.FC<Bai13ChiHuyetLectureProps> = ({
  searchQuery,
  completedSections,
  onToggleSectionComplete,
  onOpenImage,
}) => {
  const filterHerbs = (list: Bai13HerbItem[]) => {
    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase();
    return list.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        h.hanzi.toLowerCase().includes(q) ||
        (h.aliases && h.aliases.toLowerCase().includes(q)) ||
        h.scientificName.toLowerCase().includes(q) ||
        h.natureTaste.toLowerCase().includes(q) ||
        h.meridians.toLowerCase().includes(q) ||
        h.effects.some((e) => e.toLowerCase().includes(q)) ||
        h.indications.some((i) => i.toLowerCase().includes(q)) ||
        h.examTip.toLowerCase().includes(q)
    );
  };

  const khuUFiltered = filterHerbs(BAI13_KHU_U_HERBS);
  const luongHuyetFiltered = filterHerbs(BAI13_LUONG_HUYET_HERBS);
  const onKinhFiltered = filterHerbs(BAI13_ON_KINH_HERBS);

  const openSlideModal = (
    id: string,
    slideNumber: string,
    title: string,
    src: string,
    section: string,
    notes: string[],
    examTip?: string
  ) => {
    onOpenImage({ id, slideNumber, title, src, section, notes, examTip });
  };

  const renderHerbCard = (herb: Bai13HerbItem) => {
    const styleMap = {
      'khu-u': {
        border: 'border-rose-300 bg-gradient-to-br from-[#FFFDF4] to-rose-50/45',
        header: 'bg-gradient-to-r from-rose-50 via-[#FFF8DC] to-red-100/70 border-rose-200',
        badge: 'bg-rose-600',
        groupLabel: 'Nhóm 1: Khứ Ứ Chỉ Huyết & Sao Than',
      },
      'luong-huyet': {
        border: 'border-sky-300 bg-gradient-to-br from-[#FFFDF4] to-sky-50/45',
        header: 'bg-gradient-to-r from-sky-50 via-[#FFF8DC] to-cyan-100/70 border-sky-200',
        badge: 'bg-sky-600',
        groupLabel: 'Nhóm 2: Lương Huyết Chỉ Huyết',
      },
      'on-kinh': {
        border: 'border-amber-300 bg-gradient-to-br from-[#FFFDF4] to-amber-50/50',
        header: 'bg-gradient-to-r from-[#FFF8DC] via-[#FEF3C7] to-amber-100/70 border-[#FDE08B]',
        badge: 'bg-[#D97706]',
        groupLabel: 'Nhóm 3: Kiện Tỳ Nhiếp Huyết / Ôn Kinh',
      },
    }[herb.subGroup];

    const openHerbModal = () => {
      openSlideModal(
        herb.id,
        herb.slideNumber,
        `${herb.order}. ${herb.name} (${herb.hanzi})`,
        herb.imageSrc,
        styleMap.groupLabel,
        [
          `Tên khoa học: ${herb.scientificName}`,
          `Bộ phận dùng: ${herb.partUsed}`,
          `Tính vị & Quy kinh: ${herb.natureTaste} • Quy kinh: ${herb.meridians}`,
          `Tác dụng: ${herb.effects.join('; ')}`,
          `Chỉ định: ${herb.indications.join(' ')}`,
          `Liều lượng: ${herb.dosage}`,
          ...(herb.preparation ? [`Bào chế: ${herb.preparation}`] : []),
          ...(herb.contraindications ? [`Kiêng kỵ: ${herb.contraindications}`] : []),
        ],
        herb.examTip
      );
    };

    return (
      <div
        key={herb.id}
        id={herb.id}
        className={`rounded-3xl border-2 overflow-hidden shadow-happy-sm transition-all scroll-mt-40 ${styleMap.border}`}
      >
        <div className={`px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ${styleMap.header}`}>
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className={`px-3 py-1 rounded-full text-xs font-extrabold text-white shadow-2xs ${styleMap.badge}`}>
              Vị #{herb.order} • {herb.slideNumber}
            </span>
            <h4 className="font-display font-extrabold text-lg sm:text-xl text-[#4A3519]">
              {herb.name}{' '}
              <span className="font-serif font-normal text-[#B45309]">({herb.hanzi})</span>
            </h4>
            {herb.aliases && (
              <span className="px-2.5 py-0.5 rounded-xl bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                {herb.aliases}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-white border border-[#FDE08B] text-xs font-extrabold text-[#B45309]">
              ⚖️ {herb.dosage}
            </span>
            <button
              type="button"
              onClick={openHerbModal}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white hover:bg-[#FFFBEB] text-[#B45309] border border-[#FDE08B] text-xs font-bold transition-all"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Phóng to slide</span>
            </button>
          </div>
        </div>

        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div
            onClick={openHerbModal}
            className="lg:col-span-5 cursor-zoom-in rounded-2xl overflow-hidden border-2 border-[#F7E3A3] bg-white p-2.5 flex flex-col items-center justify-center group"
          >
            <img
              src={herb.imageSrc}
              alt={`${herb.name} (${herb.scientificName})`}
              className="w-full max-h-[260px] object-contain rounded-xl group-hover:scale-[1.02] transition-transform"
              loading="lazy"
            />
            <span className="mt-2 text-[11px] font-bold text-[#7C623B] flex items-center gap-1">
              <ImageIcon className="w-3 h-3 text-[#F59E0B]" />
              <span>Slide gốc {herb.slideNumber} (Nhấn để phóng to)</span>
            </span>
          </div>

          <div className="lg:col-span-7 space-y-3 text-xs sm:text-sm text-[#4A3519]">
            <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
                🔬 Danh pháp khoa học &amp; Bộ phận dùng
              </p>
              <p className="italic font-semibold text-[#7C623B] mt-0.5">{herb.scientificName}</p>
              <p className="font-semibold mt-1">{herb.partUsed}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
                  ☯️ Tính vị &amp; Quy kinh
                </p>
                <p className="font-bold text-[#4A3519] mt-0.5">{herb.natureTaste}</p>
                <p className="text-xs font-extrabold text-[#D97706] mt-0.5">
                  ⇒ Quy kinh: <span className="underline decoration-[#F59E0B]">{herb.meridians}</span>
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
                  ⚖️ Liều dùng
                </p>
                <p className="font-bold text-[#4A3519] mt-0.5">{herb.dosage}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-3.5 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                  ⚡ Tác dụng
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
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
                  🩺 Ứng dụng &amp; Phối ngũ
                </p>
                <ul className="space-y-1 font-medium text-[#4A3519]">
                  {herb.indications.map((ind, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-sky-600">•</span>
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {herb.preparation && (
              <div className="p-3 rounded-2xl bg-sky-50/90 border border-sky-300 text-xs text-sky-950 font-semibold">
                🔥 <strong>Bào chế:</strong> {herb.preparation}
              </div>
            )}

            {herb.contraindications && (
              <div className="p-3 rounded-2xl bg-rose-50/90 border border-rose-300 text-xs text-rose-900 font-semibold flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Kiêng kỵ:</strong> {herb.contraindications}
                </span>
              </div>
            )}

            <div className="p-3.5 rounded-2xl bg-[#FFF8DC] border border-[#F59E0B]/70 text-xs text-[#78350F]">
              <p className="font-extrabold text-[#B45309]">🐣 Mẹo nhớ thi Bài 13:</p>
              <p className="mt-0.5 leading-relaxed font-medium">{herb.examTip}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10">
      {/* ==================== PHẦN I: DANH PHÁP DƯỢC LIỆU & ĐẠI CƯƠNG CHỈ HUYẾT (SLIDES 2 – 15) ==================== */}
      <section
        id="b13-sec-1"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-600 to-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              I
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 2 – 15 • GV: ThS.BS.CK2 Trần Minh Quang
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Hệ Thống Danh Pháp Dược Liệu &amp; Đại Cương Thuốc Chỉ Huyết
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b13sec1')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b13sec1
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b13sec1 ? 'Đã nắm vững Phần I' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* 1. Danh pháp khoa học dược liệu (Slides 2 – 13) */}
        <div className="rounded-3xl border-2 border-[#FDE08B] bg-[#FFFDF4] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display font-extrabold text-base text-[#B45309] flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                <span>1. Phương Trình Danh Pháp Tổng Quát &amp; 10 Từ Vựng Giải Phẫu (Slides 2 – 13)</span>
              </h3>
              <p className="text-xs text-[#7C623B] mt-0.5">
                Tên Dược Liệu = <strong>[BỘ PHẬN DÙNG]</strong> + <strong>[CHI (viết hoa đầu, in nghiêng)]</strong> + <strong>[LOÀI (viết thường, in nghiêng)]</strong> + [TÁC GIẢ (không nghiêng)] + [PHÂN LOÀI].
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openSlideModal(
                  'b13-slide-2',
                  'Slide 2',
                  'Phương Trình Danh Pháp Tổng Quát',
                  '/assets/lectures/thuoc-yhct/bai-13/slide-02.jpg',
                  'Phần I: Danh pháp dược liệu',
                  [
                    'Tên Dược Liệu = [BỘ PHẬN DÙNG] + [CHI] + [LOÀI] + [TÁC GIẢ] + [PHÂN LOÀI].',
                    'Tên Chi: Chữ cái đầu VIẾT HOA, in nghiêng (VD: Panax, Glycyrrhiza).',
                    'Tên Loài: Viết thường, in nghiêng (màu sắc, hình thái, địa lý, công dụng).',
                    'Tác giả (VD: L. = Carl Linnaeus): Viết hoa chữ đầu, KHÔNG in nghiêng.',
                  ]
                )
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-[#FDE08B] text-xs font-bold text-[#B45309]"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Xem Slide 2</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
            {BAI13_NOMENCLATURE_PARTS.map((item) => (
              <div key={item.term} className="p-2.5 rounded-2xl bg-white border border-[#FDE08B] space-y-0.5">
                <p className="font-extrabold text-[#B45309]">{item.term}</p>
                <p className="font-bold text-[#4A3519]">{item.meaning}</p>
                <p className="text-[11px] italic text-[#7C623B]">{item.example}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
            {BAI13_NOMENCLATURE_EXAMPLES.map((ex) => (
              <div key={ex.herb} className="p-3 rounded-2xl bg-white border border-emerald-200 space-y-1">
                <p className="font-extrabold text-emerald-900">
                  {ex.herb} ({ex.slide})
                </p>
                <p className="italic font-bold text-[#B45309]">{ex.latin}</p>
                <p className="text-[11px] text-[#4A3519]">{ex.meaning}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Mô hình The Dam vs The River Guide & Chỉ huyết bất lưu ứ (Slide 14) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-5 rounded-3xl bg-sky-50/70 border-2 border-sky-200 space-y-2">
            <h3 className="font-display font-extrabold text-base text-sky-900">
              🧱 Cầm Máu YHHĐ (“The Dam” – Đóng cửa)
            </h3>
            <p>
              • <strong>Bản chất:</strong> Bít kín tổn thương thành mạch (Hemostasis).
            </p>
            <p>
              • <strong>Cơ chế:</strong> Chuỗi 3 giai đoạn (Co mạch &amp; tiểu cầu → Đông máu huyết tương tạo Fibrin → Tiêu sợi huyết).
            </p>
            <p>
              • <strong>Phương pháp:</strong> Cơ học (ép, đốt), thuốc (Tranexamic acid, Vit K). Ngăn cục máu đông thì đối lập với cầm máu.
            </p>
          </div>
          <div className="p-5 rounded-3xl bg-rose-50/70 border-2 border-rose-200 space-y-2">
            <h3 className="font-display font-extrabold text-base text-rose-900">
              🌊 Chỉ Huyết YHCT (“The River Guide” – Dẫn dòng)
            </h3>
            <p>
              • <strong>Bản chất:</strong> Lập lại cân bằng tạng phủ, đưa huyết quay về kinh mạch.
            </p>
            <p>
              • <strong>Tạng chi phối:</strong> Tỳ, Can, Tâm, Khí (Cơ chế: Khí hành/trệ, Huyết nhiệt, Huyết ứ, Xung nhâm hư hàn).
            </p>
            <p>
              • <strong>Phương pháp:</strong> Lương huyết, Ích khí, Hóa ứ, Ôn kinh.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-xs sm:text-sm text-emerald-950">
          <p className="font-extrabold">
            ✨ ĐẶC THÙ YHCT (Slide 14): “CHỈ HUYẾT BẤT LƯU Ứ”
          </p>
          <p className="mt-0.5">
            Dùng thuốc hoạt huyết để chỉ huyết: <strong>Khứ ứ sinh tân, ứ khứ thì huyết tự quy kinh</strong> (mở đường cho huyết mới lưu hành đúng quỹ đạo mà tự cầm máu, không để lại huyết khối).
          </p>
        </div>

        {/* 3. Ba cơ chế chảy máu do máu thoát quản (Slide 15) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-2xl bg-rose-50/70 border-2 border-rose-200 space-y-1.5">
            <p className="font-extrabold text-rose-900">1. Sung huyết (Huyết ứ)</p>
            <p className="text-[#4A3519]">
              <strong>Cơ chế:</strong> Máu thoát quản do sung huyết, chấn thương.
            </p>
            <p className="font-bold text-rose-800">Pháp trị: Khứ ứ chỉ huyết.</p>
            <p className="text-[#7C623B]">
              <strong>Phối ngũ:</strong> Bắt buộc phối thuốc Hoạt huyết (Đan sâm, Nga truật, Xuyên khung) để chống ứ trệ.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-sky-50/70 border-2 border-sky-200 space-y-1.5">
            <p className="font-extrabold text-sky-900">2. Viêm nhiễm (Huyết nhiệt)</p>
            <p className="text-[#4A3519]">
              <strong>Cơ chế:</strong> Sốt nhiễm trùng, nhiễm độc gây rối loạn tính thấm thành mạch.
            </p>
            <p className="font-bold text-sky-800">Pháp trị: Thanh nhiệt / Lương huyết chỉ huyết.</p>
            <p className="text-[#7C623B]">
              <strong>Phối ngũ:</strong> Phối thuốc Tả hỏa, Lương huyết và Hoạt huyết để chống viêm.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-amber-50/70 border-2 border-amber-200 space-y-1.5">
            <p className="font-extrabold text-[#B45309]">3. Tỳ hư (Khí hư)</p>
            <p className="text-[#4A3519]">
              <strong>Cơ chế:</strong> Tỳ hư không thống huyết, khí suy không giữ được huyết.
            </p>
            <p className="font-bold text-[#B45309]">Pháp trị: Kiện tỳ nhiếp huyết.</p>
            <p className="text-[#7C623B]">
              <strong>Cấp cứu:</strong> Chảy máu nhiều gây choáng, trụy mạch (thoát dương) → Cấp cứu bằng thuốc Bổ khí huyết (Sâm).
            </p>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN II: NHÓM 1 — KHỨ Ứ CHỈ HUYẾT & SAO THAN (7 VỊ • SLIDES 16 – 21) ==================== */}
      <section
        id="b13-sec-2"
        className="bg-white rounded-3xl border-2 border-rose-200 p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-rose-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              II
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
                Slides 16 – 21 • Nhóm 1 (Thuốc trị Sung huyết &amp; Chế phẩm Sao than)
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Khứ Ứ Chỉ Huyết &amp; Thu Liễm Sao Than (7 Vị Thuốc)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b13sec2')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b13sec2
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b13sec2 ? 'Đã nắm vững Phần II' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50/75 border border-rose-200 text-xs sm:text-sm text-rose-950 flex items-center justify-between gap-3">
          <p>
            <strong>Lưu ý quan trọng (Slide 16):</strong> Cầm máu nhưng <strong>không được để lại huyết ứ</strong>. Nhóm gồm: Tam thất, Bạch cập, Bồ hoàng, Ngẫu tiết và 3 vị Sao than tồn tính (Huyết dư, Tông lư, Bách thảo sương).
          </p>
          <Flame className="w-6 h-6 text-rose-600 shrink-0 hidden sm:block" />
        </div>

        <div className="space-y-5">
          {khuUFiltered.length > 0 ? (
            khuUFiltered.map(renderHerbCard)
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-4">
              Không tìm thấy vị thuốc nhóm Khứ ứ chỉ huyết nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>

        {/* Bảng phân biệt Ngẫu tiết & Bồ hoàng (Slide 21) */}
        <div className="rounded-3xl border-2 border-[#FDE08B] bg-[#FFFDF4] p-5 space-y-3">
          <h3 className="font-display font-extrabold text-base text-[#4A3519] flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-[#D97706]" />
            <span>Phân Biệt: Ngẫu Tiết &amp; Bồ Hoàng (Slide 21)</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-4 rounded-2xl bg-white border border-emerald-200 space-y-1">
              <p className="font-extrabold text-emerald-900">🪷 Ngẫu Tiết (Ngó sen) | 10–30 g/ngày</p>
              <p>• <strong>Tính vị – Kinh:</strong> Đắng chát, bình • Tâm, Can, Vị.</p>
              <p>• <strong>Đặc điểm:</strong> Cầm máu mạnh không lưu ứ. Sở trường <strong>Thượng / Trung tiêu</strong>.</p>
              <p>• <strong>Ứng dụng:</strong> Khái huyết, nục huyết, ẩu huyết.</p>
              <p className="text-rose-800 font-semibold">• <strong>Kỵ:</strong> Nhiệt bốc mạnh không dùng đơn độc sao than.</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-amber-200 space-y-1">
              <p className="font-extrabold text-[#B45309]">🌾 Bồ Hoàng (Cỏ nến) | 6–10 g/ngày</p>
              <p>• <strong>Tính vị – Kinh:</strong> Đắng chát, bình • Tâm, Can, Vị.</p>
              <p>• <strong>Đặc điểm:</strong> <strong>Sao than chỉ huyết, dùng sống hành huyết</strong>. Sở trường <strong>Hạ tiêu &amp; Phụ khoa</strong>.</p>
              <p>• <strong>Ứng dụng:</strong> Băng huyết, đau bụng kinh có máu cục.</p>
              <p className="text-rose-800 font-semibold">• <strong>Kỵ:</strong> Có thai tuyệt đối cấm dùng sống (kích thích tử cung).</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN III: NHÓM 2 — LƯƠNG HUYẾT CHỈ HUYẾT (5 VỊ • SLIDES 22 – 27) ==================== */}
      <section
        id="b13-sec-3"
        className="bg-white rounded-3xl border-2 border-sky-200 p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-sky-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              III
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700">
                Slides 22 – 27 • Nhóm 2 (Thuốc trị Viêm nhiễm / Nhiệt độc)
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Lương Huyết Chỉ Huyết (5 Vị Thuốc &amp; Bảng Phân Biệt Đặc Thù)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b13sec3')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b13sec3
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b13sec3 ? 'Đã nắm vững Phần III' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-sky-50/80 border border-sky-200 text-xs sm:text-sm text-sky-950 flex items-center justify-between gap-3">
          <p>
            <strong>Nguyên lý “Bức Huyết Vọng Hành” (Slide 22):</strong> Huyết nhiệt sôi trào bức huyết thoát quản → phải <strong>làm mát huyết</strong> để cầm máu (Trắc bách diệp, Hoa hòe, Cỏ nhọ nồi, Tây thảo, Bạch mao căn).
          </p>
          <Droplets className="w-6 h-6 text-sky-600 shrink-0 hidden sm:block" />
        </div>

        <div className="space-y-5">
          {luongHuyetFiltered.length > 0 ? (
            luongHuyetFiltered.map(renderHerbCard)
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-4">
              Không tìm thấy vị thuốc nhóm Lương huyết nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>

        {/* Phân biệt 3 vị Lương huyết đặc thù (Slide 27) */}
        <div className="rounded-3xl border-2 border-[#FDE08B] bg-[#FFFDF4] p-5 space-y-3">
          <h3 className="font-display font-extrabold text-base text-[#4A3519]">
            🌿 Phân Biệt 3 Vị Lương Huyết Đặc Thù (Slide 27)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-4 rounded-2xl bg-white border border-emerald-200 space-y-1">
              <p className="font-extrabold text-emerald-900">Cỏ Nhọ Nồi — Vừa thanh vừa bổ</p>
              <p>Ngọt, chua, mát (Can, Thận) • 6–12 g/ngày.</p>
              <p><strong>Đặc thù:</strong> Bổ can thận âm, lương huyết, đen râu tóc. Sốt xuất huyết dùng tươi phối Rau má.</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-rose-200 space-y-1">
              <p className="font-extrabold text-rose-900">Tây Thảo — Kèm huyết ứ &amp; Đau nhức</p>
              <p>Đắng, mát (Can) • 4–12 g/ngày.</p>
              <p><strong>Đặc thù:</strong> Lương huyết, hoạt huyết thông kinh (băng rong máu cục, tụ máu, khớp sưng nóng).</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-sky-200 space-y-1">
              <p className="font-extrabold text-sky-900">Rễ Cỏ Tranh — Kèm Thấp nhiệt &amp; Lợi niệu</p>
              <p>Ngọt, hàn (Phế, Vị, Bàng quang) • 4–12 g/ngày.</p>
              <p><strong>Đặc thù:</strong> Lương huyết, sinh tân, lợi niệu thông lâm (tiểu buốt, niệu huyết, vị nhiệt nấc khan).</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN IV: NHÓM 3 — KIỆN TỲ NHIẾP HUYẾT / ÔN KINH (2 VỊ • SLIDES 28 – 30) ==================== */}
      <section
        id="b13-sec-4"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              IV
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 28 – 30 • Nhóm 3 (Thuốc trị Khí hư, Hư hàn)
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Kiện Tỳ Nhiếp Huyết / Ôn Kinh (Ngải Cứu &amp; Ô Tặc Cốt)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b13sec4')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b13sec4
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b13sec4 ? 'Đã nắm vững Phần IV' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-300 text-xs sm:text-sm text-[#78350F] space-y-1">
          <p>
            <strong>Core Concept (Slide 28):</strong> <strong>Tỳ hư không thống huyết</strong> — khi Khí và Dương quá yếu để giữ huyết trong thành mạch. <strong>Tuyệt đối không dùng thuốc lương huyết hay khứ ứ</strong> sẽ làm bệnh nặng thêm!
          </p>
          <p>
            <strong>Treatment Logic:</strong> Phối hợp thuốc <strong>Bổ Khí</strong> (Bài <em>Bổ Trung Ích Khí</em>) + dùng thuốc có tính <strong>Ôn</strong> (ấm) hoặc <strong>Thu liễm</strong> (săn se).
          </p>
        </div>

        <div className="space-y-5">
          {onKinhFiltered.length > 0 ? (
            onKinhFiltered.map(renderHerbCard)
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-4">
              Không tìm thấy vị thuốc nhóm Ôn kinh nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>
      </section>

      {/* ==================== PHẦN V: NGUYÊN TẮC LÂM SÀNG & BẢNG TỔNG KẾT 14 VỊ (SLIDE 31) ==================== */}
      <section
        id="b13-sec-5"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              V
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slide 31 &amp; Tổng hợp toàn bài
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Nguyên Tắc Cốt Lõi Trên Lâm Sàng &amp; Bảng Tổng Kết 14 Vị Thuốc
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b13sec5')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b13sec5
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b13sec5 ? 'Đã nắm vững Phần V' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* 3 Trụ cột nguyên tắc lâm sàng (Slide 31) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-emerald-50/75 border-2 border-emerald-200 space-y-1.5">
            <p className="font-extrabold text-emerald-900">1. Chiến Lược (Tiêu vs Bản)</p>
            <p>• <strong>Cấp tắc trị tiêu, hoãn tắc trị bản.</strong></p>
            <p>• <strong>Trong cơn cấp:</strong> Ưu tiên thán sao, sao đen, sáp thu liễm để cầm máu tức thời.</p>
            <p>• <strong>Giai đoạn hoãn:</strong> Phải trị tận gốc (Kiện tỳ, Lương huyết, Ôn kinh) để ngăn tái phát.</p>
          </div>
          <div className="p-4 rounded-2xl bg-sky-50/75 border-2 border-sky-200 space-y-1.5">
            <p className="font-extrabold text-sky-900">2. Quan Hệ Khí – Huyết</p>
            <p>• <strong>Khí là soái của huyết.</strong></p>
            <p>• Không bao giờ chỉ dùng thuốc cầm máu đơn độc trong xuất huyết nặng.</p>
            <p>• Phải phối hợp <strong>bổ khí (Sâm, Hoàng kỳ)</strong> để cứu thoát dương và nhiếp huyết.</p>
          </div>
          <div className="p-4 rounded-2xl bg-rose-50/85 border-2 border-rose-300 space-y-1.5 text-rose-950">
            <p className="font-extrabold flex items-center gap-1">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              <span>3. Đại Kỵ Lâm Sàng</span>
            </p>
            <p>• <strong>Có thai:</strong> Tuyệt đối cấm các vị hoạt huyết mạnh dạng sống (Sinh Bồ hoàng, Tam thất) → gây sảy thai.</p>
            <p>• <strong>Nhiệt vs Hàn:</strong> Cấm dùng thuốc Ôn kinh cho Huyết nhiệt; Cấm Lương huyết sống cho Tỳ Thận Dương hư.</p>
            <p>• <strong>Bế Môn Lưu Khấu:</strong> Không dùng thuốc thu liễm khi cơ thể còn ứ huyết.</p>
          </div>
        </div>

        {/* Bảng tổng kết nhanh 14 vị thuốc */}
        <div className="rounded-3xl border-2 border-[#FDE08B] overflow-hidden">
          <div className="px-5 py-3.5 bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] border-b border-[#FDE08B] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D97706]" />
            <h3 className="font-display font-extrabold text-base text-[#4A3519]">
              Bảng Tổng Kết Nhanh 14 Vị Thuốc Cầm Máu (Chỉ Huyết)
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FFFDF4] border-b border-[#FDE08B] text-[#B45309] font-extrabold">
                  <th className="p-3">STT / Nhóm</th>
                  <th className="p-3">Vị thuốc</th>
                  <th className="p-3">Tính vị</th>
                  <th className="p-3">Quy kinh</th>
                  <th className="p-3">Liều</th>
                  <th className="p-3">Đặc điểm nổi bật</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FEF3C7] bg-white">
                {BAI13_ALL_HERBS.map((h) => (
                  <tr key={h.id} className="hover:bg-[#FFFDF4]">
                    <td className="p-3 font-bold">
                      <span
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold ${
                          h.subGroup === 'khu-u'
                            ? 'bg-rose-100 text-rose-800'
                            : h.subGroup === 'luong-huyet'
                            ? 'bg-sky-100 text-sky-800'
                            : 'bg-amber-100 text-[#B45309]'
                        }`}
                      >
                        #{h.order} •{' '}
                        {h.subGroup === 'khu-u'
                          ? 'Khứ ứ / Than'
                          : h.subGroup === 'luong-huyet'
                          ? 'Lương huyết'
                          : 'Ôn kinh'}
                      </span>
                    </td>
                    <td className="p-3 font-extrabold text-[#4A3519]">
                      {h.name} <span className="font-serif font-normal text-[#7C623B]">({h.hanzi})</span>
                    </td>
                    <td className="p-3 font-medium text-[#4A3519]">{h.natureTaste}</td>
                    <td className="p-3 font-bold text-[#D97706]">{h.meridians}</td>
                    <td className="p-3 font-semibold text-[#4A3519] whitespace-nowrap">{h.dosage}</td>
                    <td className="p-3 text-[#7C623B]">{h.effects[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
