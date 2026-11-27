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
  Snowflake,
  Zap,
} from 'lucide-react';
import {
  BAI12_HAN_LUONG_HERBS,
  BAI12_TINH_BINH_HERBS,
  BAI12_ON_NHIET_HERBS,
  BAI12_ALL_HERBS,
  BAI12_PAIR_COMPARISON,
  BAI12_SAFETY_PROTOCOLS,
  Bai12HerbItem,
} from '../data/bai12ThuocBinhCanData';

interface Bai12BinhCanLectureProps {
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

export const Bai12BinhCanLecture: React.FC<Bai12BinhCanLectureProps> = ({
  searchQuery,
  completedSections,
  onToggleSectionComplete,
  onOpenImage,
}) => {
  const filterHerbs = (list: Bai12HerbItem[]) => {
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

  const hanLuongFiltered = filterHerbs(BAI12_HAN_LUONG_HERBS);
  const tinhBinhFiltered = filterHerbs(BAI12_TINH_BINH_HERBS);
  const onNhietFiltered = filterHerbs(BAI12_ON_NHIET_HERBS);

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

  const renderHerbCard = (herb: Bai12HerbItem) => {
    const styleMap = {
      'han-luong': {
        border: 'border-sky-300 bg-gradient-to-br from-[#FFFDF4] to-sky-50/45',
        header: 'bg-gradient-to-r from-sky-50 via-[#FFF8DC] to-cyan-100/70 border-sky-200',
        badge: 'bg-sky-600',
        groupLabel: 'Tính Hàn Lương (Chứng Nhiệt)',
      },
      'tinh-binh': {
        border: 'border-emerald-300 bg-gradient-to-br from-[#FFFDF4] to-emerald-50/45',
        header: 'bg-gradient-to-r from-emerald-50 via-[#FFF8DC] to-teal-100/70 border-emerald-200',
        badge: 'bg-emerald-600',
        groupLabel: 'Tính Bình (Hàn & Nhiệt đều dùng)',
      },
      'on-nhiet': {
        border: 'border-amber-300 bg-gradient-to-br from-[#FFFDF4] to-orange-50/50',
        header: 'bg-gradient-to-r from-[#FFF8DC] via-[#FEF3C7] to-orange-100/70 border-[#FDE08B]',
        badge: 'bg-[#D97706]',
        groupLabel: 'Tính Ôn Nhiệt (Chứng Hàn)',
      },
    }[herb.subGroup];

    const openHerbModal = () => {
      openSlideModal(
        herb.id,
        herb.slideNumber,
        `${herb.order}. ${herb.name} (${herb.hanzi})`,
        herb.imageSrc,
        `Phần II: ${styleMap.groupLabel}`,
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
                🔬 Tên khoa học &amp; Bộ phận dùng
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
                  ⚡ Công năng chính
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
                  🩺 Ứng dụng lâm sàng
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
                🔥 <strong>Bào chế &amp; Cách sắc:</strong> {herb.preparation}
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

            {herb.specialNote && (
              <div className="p-3 rounded-2xl bg-amber-50/90 border border-amber-300 text-xs text-[#78350F] font-semibold">
                📌 {herb.specialNote}
              </div>
            )}

            <div className="p-3.5 rounded-2xl bg-[#FFF8DC] border border-[#F59E0B]/70 text-xs text-[#78350F]">
              <p className="font-extrabold text-[#B45309]">🐣 Mẹo nhớ thi Bài 12:</p>
              <p className="mt-0.5 leading-relaxed font-medium">{herb.examTip}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10">
      {/* ==================== PHẦN I: ĐẠI CƯƠNG & PHÂN LOẠI (SLIDES 1 – 5) ==================== */}
      <section
        id="b12-sec-1"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-600 to-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              I
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 2 – 5 • GV: ThS.BS.CK2 Trần Minh Quang
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Bản Chất Bình Can Tức Phong, Phân Nhóm &amp; Phối Ngũ Kinh Điển
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b12sec1')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b12sec1
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b12sec1 ? 'Đã nắm vững Phần I' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* 3 Cơ chế sinh Nội phong & Phân biệt Ngoại phong (Slide 2) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-rose-50/75 border-2 border-rose-200 space-y-1.5">
            <p className="font-extrabold text-rose-900">🔥 1. Nhiệt cực sinh phong</p>
            <p className="text-[#4A3519] font-semibold">⇒ Sốt cao, co giật cấp.</p>
          </div>
          <div className="p-4 rounded-2xl bg-sky-50/75 border-2 border-sky-200 space-y-1.5">
            <p className="font-extrabold text-sky-900">💧 2. Thận âm hư</p>
            <p className="text-xs text-[#7C623B]">Không dưỡng được Can âm</p>
            <p className="text-[#4A3519] font-semibold">⇒ Can dương vượng (Nhức đầu, chóng mặt, tiền mãn kinh).</p>
          </div>
          <div className="p-4 rounded-2xl bg-amber-50/75 border-2 border-amber-200 space-y-1.5">
            <p className="font-extrabold text-[#B45309]">🩸 3. Huyết hư</p>
            <p className="text-xs text-[#7C623B]">Không dưỡng được cân mạc</p>
            <p className="text-[#4A3519] font-semibold">⇒ Tay chân run rẩy, co giật mạn tính.</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300 text-xs sm:text-sm text-rose-950 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-extrabold">⚠️ CHẨN ĐOÁN PHÂN BIỆT (Slide 2):</p>
            <p className="mt-0.5">
              Với chứng <strong>Ngoại phong (Phong hàn, Phong nhiệt)</strong>: <strong>TUYỆT ĐỐI KHÔNG</strong> dùng nhóm thuốc Bình Can Tức Phong đơn độc — phải dùng thuốc <strong>Giải biểu</strong>.
            </p>
          </div>
        </div>

        {/* 2 Phân nhóm (Slide 4) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#4A3519]">
          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              ⚖️ Nhóm A: Bình Can Tiềm Dương (Slide 4)
            </h3>
            <p>
              • <strong>Cơ chế:</strong> Thận âm hư → Không dưỡng Can âm → <strong>Can dương thượng cang</strong> (bốc lên).
            </p>
            <p>
              • <strong>Lâm sàng:</strong> Đau đầu căng giật, chóng mặt, hoa mắt, tăng huyết áp.
            </p>
            <p>
              • <strong>Dược liệu đặc trưng:</strong> Khoáng vật, vỏ động vật (Tính nặng – <strong>Trọng trấn giáng khí</strong>).
            </p>
          </div>
          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-amber-300 space-y-2">
            <h3 className="font-display font-extrabold text-base text-rose-800">
              ⚡ Nhóm B: Tức Phong Chỉ Kinh (Slide 4)
            </h3>
            <p>
              • <strong>Cơ chế:</strong> Nhiệt cực sinh phong / Huyết hư sinh phong.
            </p>
            <p>
              • <strong>Lâm sàng:</strong> Sốt cao co giật, uốn ván, động kinh, trúng phong liệt nửa người.
            </p>
            <p>
              • <strong>Dược liệu đặc trưng:</strong> Côn trùng, động vật quy kinh Can (<strong>Thông kinh hoạt lạc, trấn kinh</strong>).
            </p>
          </div>
        </div>

        {/* Nguyên tắc phối ngũ kinh điển (Slide 5) */}
        <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display font-extrabold text-base text-[#4A3519]">
              🧭 Nguyên Tắc Phối Ngũ Kinh Điển (Slide 5)
            </h3>
            <button
              type="button"
              onClick={() =>
                openSlideModal(
                  'b12-slide-5',
                  'Slide 5',
                  'Nguyên Tắc Phối Ngũ Kinh Điển – Bài 12',
                  '/assets/lectures/thuoc-yhct/bai-12/slide-05.jpg',
                  'Phần I: Đại cương & Phối ngũ',
                  [
                    'Nhiệt cực → Thanh nhiệt tả hỏa (Thạch cao, Trúc lịch).',
                    'Huyết hư → Bổ huyết (Thục địa, Bạch thược, Đương quy).',
                    'Âm hư → Bổ âm (Kỷ tử, Miết giáp).',
                    'Động kinh / Mất ngủ → An thần trọng trấn (Mẫu lệ, Long cốt).',
                    'Đau khớp / Thần kinh → Thông kinh hoạt lạc (Tế tân, Uy linh tiên, Tần giao).',
                  ]
                )
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-[#FDE08B] text-xs font-bold text-[#B45309]"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Xem Slide 5</span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
            {[
              { cond: '+ Nhiệt cực', grp: 'Thanh nhiệt tả hỏa', ex: 'Thạch cao, Trúc lịch' },
              { cond: '+ Huyết hư', grp: 'Thuốc Bổ huyết', ex: 'Thục địa, Bạch thược, Đương quy' },
              { cond: '+ Âm hư', grp: 'Thuốc Bổ âm', ex: 'Kỷ tử, Miết giáp' },
              { cond: '+ Động kinh / Mất ngủ', grp: 'An thần trọng trấn', ex: 'Mẫu lệ, Long cốt' },
              { cond: '+ Đau khớp / Thần kinh', grp: 'Thông kinh hoạt lạc', ex: 'Tế tân, Uy linh tiên, Tần giao' },
            ].map((item) => (
              <div key={item.cond} className="p-3 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                <p className="font-extrabold text-[#B45309]">{item.cond}</p>
                <p className="font-bold text-[#4A3519]">{item.grp}</p>
                <p className="text-[#7C623B]">VD: {item.ex}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PHẦN II: 9 VỊ THUỐC THEO 3 NHÓM TÍNH VỊ (SLIDES 3, 6 – 14) ==================== */}
      <section
        id="b12-sec-2"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-8 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              II
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 3, 6 – 14 • Ma trận phân loại theo Tính vị
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                9 Vị Thuốc Bình Can Tức Phong (Hàn Lương • Tính Bình • Ôn Nhiệt)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b12sec2')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b12sec2
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b12sec2 ? 'Đã nắm vững Phần II' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* 1. Nhóm Hàn Lương */}
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-sky-50/80 border border-sky-200 flex items-center justify-between gap-3">
            <div className="space-y-0.5 text-xs sm:text-sm">
              <p className="font-extrabold text-sky-900 flex items-center gap-1.5">
                <Snowflake className="w-4 h-4 text-sky-600" />
                <span>Nhóm 1: Tính Hàn Lương — Dùng cho chứng NHIỆT (3 vị: Câu đằng, Thuyền thoái, Địa long)</span>
              </p>
              <p className="text-[#4A3519]">
                Mục tiêu điều trị (Slide 3): Can nhiệt, sốt cao co giật, phong nhiệt uất kết. Thanh tiết can nhiệt.
              </p>
            </div>
          </div>
          {hanLuongFiltered.length > 0 ? (
            <div className="space-y-5">{hanLuongFiltered.map(renderHerbCard)}</div>
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-2">
              Không có vị thuốc Tính Hàn Lương khớp với “{searchQuery}”.
            </p>
          )}
        </div>

        {/* 2. Nhóm Tính Bình */}
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-3">
            <div className="space-y-0.5 text-xs sm:text-sm">
              <p className="font-extrabold text-emerald-900 flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-emerald-600" />
                <span>Nhóm 2: Tính Bình — Dùng cho cả HÀN &amp; NHIỆT (4 vị: Thiên ma, Cương tàm, Tang ký sinh, Toàn yết)</span>
              </p>
              <p className="text-[#4A3519]">
                Mục tiêu điều trị (Slide 3): Linh hoạt phối ngũ. Trị kinh phong đa chứng, động kinh, trúng phong đàm tắc, huyễn vựng.
              </p>
            </div>
          </div>
          {tinhBinhFiltered.length > 0 ? (
            <div className="space-y-5">{tinhBinhFiltered.map(renderHerbCard)}</div>
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-2">
              Không có vị thuốc Tính Bình khớp với “{searchQuery}”.
            </p>
          )}
        </div>

        {/* 3. Nhóm Ôn Nhiệt */}
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-orange-50/80 border border-orange-200 flex items-center justify-between gap-3">
            <div className="space-y-0.5 text-xs sm:text-sm">
              <p className="font-extrabold text-orange-950 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-orange-600" />
                <span>Nhóm 3: Tính Ôn Nhiệt — Dùng cho chứng HÀN (2 vị: Bạch tật lê sao đen, Ngô công)</span>
              </p>
              <p className="text-[#4A3519]">
                Mục tiêu điều trị (Slide 3): Tán hàn, huyết ứ phong đàm, phong thấp ngoan tê.
              </p>
            </div>
          </div>
          {onNhietFiltered.length > 0 ? (
            <div className="space-y-5">{onNhietFiltered.map(renderHerbCard)}</div>
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-2">
              Không có vị thuốc Tính Ôn Nhiệt khớp với “{searchQuery}”.
            </p>
          )}
        </div>
      </section>

      {/* ==================== PHẦN III: CẶP NGÔ CÔNG vs TOÀN YẾT & TRỊ TIÊU – TRỊ BẢN (SLIDES 15 – 16) ==================== */}
      <section
        id="b12-sec-3"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              III
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
                Slides 15 – 16 • So sánh chuyên sâu &amp; Chiến lược phối ngũ
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Ngô Công vs. Toàn Yết (Chỉ Kinh Tán) &amp; Trị Tiêu Tắc Phải Trị Bản
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b12sec3')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b12sec3
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b12sec3 ? 'Đã nắm vững Phần III' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* So sánh Ngô công vs Toàn yết (Slide 15) */}
        <div className="rounded-3xl border-2 border-[#FDE08B] bg-[#FFFDF4] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display font-extrabold text-base sm:text-lg text-[#4A3519]">
              ⚖️ {BAI12_PAIR_COMPARISON.title}
            </h3>
            <span className="px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-extrabold">
              {BAI12_PAIR_COMPARISON.formulaName}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
            <div className="p-4 rounded-2xl bg-white border-2 border-orange-200 space-y-1.5">
              <p className="font-extrabold text-orange-800">{BAI12_PAIR_COMPARISON.left.name}</p>
              <p className="font-bold text-[#4A3519]">⚡ {BAI12_PAIR_COMPARISON.left.strength}</p>
              <p className="text-[#7C623B]">
                <strong>Lựa chọn khi:</strong> {BAI12_PAIR_COMPARISON.left.whenToUse}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 space-y-1.5 flex flex-col justify-center">
              <p className="font-extrabold text-[#B45309] flex items-center gap-1">
                <Zap className="w-4 h-4" />
                <span>Giao điểm (Điểm chung)</span>
              </p>
              <p className="text-[#4A3519] font-medium leading-relaxed">{BAI12_PAIR_COMPARISON.intersection}</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border-2 border-emerald-200 space-y-1.5">
              <p className="font-extrabold text-emerald-800">{BAI12_PAIR_COMPARISON.right.name}</p>
              <p className="font-bold text-[#4A3519]">⚡ {BAI12_PAIR_COMPARISON.right.strength}</p>
              <p className="text-[#7C623B]">
                <strong>Lựa chọn khi:</strong> {BAI12_PAIR_COMPARISON.right.whenToUse}
              </p>
            </div>
          </div>
        </div>

        {/* Nghệ thuật phối ngũ: Trị tiêu tắc phải trị bản (Slide 16) */}
        <div className="rounded-3xl border-2 border-[#FDE08B] bg-white p-5 space-y-3">
          <h3 className="font-display font-extrabold text-base text-[#4A3519]">
            ⚙️ Nghệ Thuật Phối Ngũ: Trị Tiêu Tắc Phải Trị Bản — Can Phong Nội Động Chỉ Là NGỌN (Slide 16)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {[
              {
                root: 'Do Âm hư / Can dương kháng',
                formula: 'Tư âm bổ huyết / Bổ âm tiềm dương',
                herbs: 'Thục địa, Bạch thược, Kỷ tử, Miết giáp',
              },
              {
                root: 'Do Nhiệt cực',
                formula: 'Thanh nhiệt tả hỏa',
                herbs: 'Thạch cao, Trúc lịch, Chi tử',
              },
              {
                root: 'Do Đàm nhiệt tắc nghẽn',
                formula: 'Hóa đàm khai khiếu',
                herbs: 'Trúc nhự, Bán hạ chế',
              },
              {
                root: 'Hội chứng Động kinh / Mất ngủ',
                formula: 'An thần trọng trấn',
                herbs: 'Mẫu lệ, Long cốt',
              },
            ].map((item) => (
              <div key={item.root} className="p-3.5 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] space-y-1">
                <p className="font-extrabold text-[#B45309]">{item.root}</p>
                <p className="font-bold text-emerald-800">⇒ {item.formula}</p>
                <p className="text-[#7C623B]">({item.herbs})</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PHẦN IV: BÀO CHẾ, AN TOÀN & BẢNG TỔNG KẾT 9 VỊ (SLIDES 17 – 18) ==================== */}
      <section
        id="b12-sec-4"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              IV
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 17 – 18 &amp; Tổng hợp toàn bài
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Nguyên Tắc Bào Chế, 3 Protocols An Toàn &amp; Bảng Tổng Kết 9 Vị Thuốc
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b12sec4')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b12sec4
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b12sec4 ? 'Đã nắm vững Phần IV' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* Nguyên tắc sắc nấu & bào chế (Slide 17) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-emerald-50/75 border-2 border-emerald-200 space-y-1">
            <p className="font-extrabold text-emerald-900">✅ Tiên sắc (Sắc trước 15–20p)</p>
            <p className="text-[#4A3519]">
              Nhóm khoáng vật, vỏ giáp xác nặng (<strong>Mẫu lệ, Thạch quyết minh</strong>) đập vụn, sắc trước 15–20 phút để chiết xuất hoạt chất.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-sky-50/75 border-2 border-sky-200 space-y-1">
            <p className="font-extrabold text-sky-900">✅ Hậu hạ (Cho sau 5–10p cuối)</p>
            <p className="text-[#4A3519]">
              Các vị nhạy cảm với nhiệt độ (<strong>Câu đằng</strong>) chỉ cho vào sau, đun sôi nhẹ 5–10 phút (10–15p) cuối cùng.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-amber-50/75 border-2 border-amber-200 space-y-1">
            <p className="font-extrabold text-[#B45309]">✅ Giảm độc (Sao tẩm đúng quy trình)</p>
            <p className="text-[#4A3519]">
              Nhóm côn trùng (<strong>Ngô công, Cương tàm, Toàn yết</strong>) cần sao tẩm (rượu/gạo nếp/cám gạo/ngâm rửa muối) đúng quy trình.
            </p>
          </div>
        </div>

        {/* 3 Protocols an toàn (Slide 18) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          {BAI12_SAFETY_PROTOCOLS.map((prot) => (
            <div
              key={prot.id}
              className={`p-4 rounded-2xl border-2 space-y-1.5 ${
                prot.tone === 'rose'
                  ? 'bg-rose-50 border-rose-300 text-rose-950'
                  : prot.tone === 'red'
                  ? 'bg-red-50 border-red-300 text-red-950'
                  : 'bg-amber-50 border-amber-300 text-[#78350F]'
              }`}
            >
              <p className="font-extrabold flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{prot.title}</span>
              </p>
              <p className="font-bold underline">{prot.target}</p>
              <p className="leading-relaxed">{prot.detail}</p>
            </div>
          ))}
        </div>

        {/* Bảng tổng kết nhanh 9 vị thuốc */}
        <div className="rounded-3xl border-2 border-[#FDE08B] overflow-hidden">
          <div className="px-5 py-3.5 bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] border-b border-[#FDE08B] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D97706]" />
            <h3 className="font-display font-extrabold text-base text-[#4A3519]">
              Bảng Tổng Kết Nhanh 9 Vị Thuốc Bình Can Tức Phong
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FFFDF4] border-b border-[#FDE08B] text-[#B45309] font-extrabold">
                  <th className="p-3">STT / Tính vị</th>
                  <th className="p-3">Vị thuốc</th>
                  <th className="p-3">Tính vị</th>
                  <th className="p-3">Quy kinh</th>
                  <th className="p-3">Liều</th>
                  <th className="p-3">Điểm nhớ lâm sàng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FEF3C7] bg-white">
                {BAI12_ALL_HERBS.map((h) => (
                  <tr key={h.id} className="hover:bg-[#FFFDF4]">
                    <td className="p-3 font-bold">
                      <span
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold ${
                          h.subGroup === 'han-luong'
                            ? 'bg-sky-100 text-sky-800'
                            : h.subGroup === 'tinh-binh'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-orange-100 text-orange-800'
                        }`}
                      >
                        #{h.order} •{' '}
                        {h.subGroup === 'han-luong'
                          ? 'Hàn lương'
                          : h.subGroup === 'tinh-binh'
                          ? 'Tính bình'
                          : 'Ôn nhiệt'}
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
