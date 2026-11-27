import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  ZoomIn,
  Image as ImageIcon,
  Scale,
  Sparkles,
  Wind,
  Zap,
  BookOpen,
} from 'lucide-react';
import {
  BAI10_HANH_KHI_HERBS,
  BAI10_PHA_KHI_HERBS,
  BAI10_ALL_HERBS,
  BAI10_COMPARISONS,
  BAI10_SPECIAL_NOTES,
  Bai10HerbItem,
} from '../data/bai10ThuocLyKhiData';

interface Bai10LyKhiLectureProps {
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

export const Bai10LyKhiLecture: React.FC<Bai10LyKhiLectureProps> = ({
  searchQuery,
  completedSections,
  onToggleSectionComplete,
  onOpenImage,
}) => {
  const filterHerbs = (list: Bai10HerbItem[]) => {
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

  const hanhKhiFiltered = filterHerbs(BAI10_HANH_KHI_HERBS);
  const phaKhiFiltered = filterHerbs(BAI10_PHA_KHI_HERBS);

  const renderHerbCard = (herb: Bai10HerbItem) => {
    const isHanhKhi = herb.subGroup === 'hanh-khi';
    const themeBorder = isHanhKhi
      ? 'border-amber-300 bg-gradient-to-br from-[#FFFDF4] to-amber-50/45'
      : 'border-rose-300 bg-gradient-to-br from-[#FFFDF4] to-rose-50/45';
    const headerBg = isHanhKhi
      ? 'bg-gradient-to-r from-[#FFF8DC] via-[#FEF3C7] to-amber-100/70 border-[#FDE08B]'
      : 'bg-gradient-to-r from-rose-50 via-[#FFF8DC] to-orange-100/70 border-rose-200';
    const badgeColor = isHanhKhi ? 'bg-[#D97706]' : 'bg-rose-600';

    const openHerbModal = () => {
      onOpenImage({
        id: herb.id,
        slideNumber: herb.slideNumber,
        title: `${herb.order}. ${herb.name} (${herb.hanzi})`,
        src: herb.imageSrc,
        section: isHanhKhi
          ? 'Phần II: Thuốc Hành khí giải uất'
          : 'Phần III: Thuốc Phá khí giáng nghịch',
        notes: [
          `Tên khoa học: ${herb.scientificName}`,
          `Bộ phận dùng: ${herb.partUsed}`,
          `Tính vị & Quy kinh: ${herb.natureTaste} • Quy kinh: ${herb.meridians}`,
          `Tác dụng: ${herb.effects.join('; ')}`,
          `Chỉ định: ${herb.indications.join(' ')}`,
          `Liều lượng: ${herb.dosage}`,
          ...(herb.contraindications ? [`Kiêng kỵ: ${herb.contraindications}`] : []),
        ],
        examTip: herb.examTip,
      });
    };

    return (
      <div
        key={herb.id}
        id={herb.id}
        className={`rounded-3xl border-2 overflow-hidden shadow-happy-sm transition-all scroll-mt-40 ${themeBorder}`}
      >
        <div className={`px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ${headerBg}`}>
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className={`px-3 py-1 rounded-full text-xs font-extrabold text-white shadow-2xs ${badgeColor}`}>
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
              <span>Phóng to</span>
            </button>
          </div>
        </div>

        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div
            onClick={openHerbModal}
            className="lg:col-span-5 cursor-zoom-in rounded-2xl overflow-hidden border-2 border-[#F7E3A3] bg-white p-3 flex flex-col items-center justify-center group"
          >
            <img
              src={herb.imageSrc}
              alt={`${herb.name} (${herb.scientificName})`}
              className="max-h-[250px] w-auto object-contain rounded-xl group-hover:scale-[1.03] transition-transform"
              loading="lazy"
            />
            <span className="mt-2 text-[11px] font-bold text-[#7C623B] flex items-center gap-1">
              <ImageIcon className="w-3 h-3 text-[#F59E0B]" />
              <span>Ảnh dược liệu gốc {herb.slideNumber} (Nhấn phóng to)</span>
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
                  ⚖️ Liều lượng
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
                  🩺 Chỉ định lâm sàng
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
              <p className="font-extrabold text-[#B45309]">🐣 Mẹo nhớ thi Bài 10:</p>
              <p className="mt-0.5 leading-relaxed font-medium">{herb.examTip}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10">
      {/* ==================== PHẦN I: ĐẠI CƯƠNG THUỐC LÝ KHÍ (SLIDES 3 – 6) ==================== */}
      <section
        id="b10-sec-1"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              I
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 3 – 6 • ThS.BSNT. Nguyễn Thị Ngọc Huyền
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Đại Cương Thuốc Lý Khí (理气药) – Đặc Điểm &amp; 6 Tác Dụng Chung
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b10sec1')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b10sec1
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b10sec1 ? 'Đã nắm vững Phần I' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#4A3519]">
          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              📘 1. Định nghĩa, Tính vị, Cơ chế &amp; Cấm kỵ (Slide 4)
            </h3>
            <ul className="space-y-1.5 leading-relaxed">
              <li>
                • <strong>Định nghĩa:</strong> Thuốc Lý khí (理气药) là thuốc có tác dụng chính là <strong>sơ thông và điều hòa khí cơ</strong>.
              </li>
              <li>
                • <strong>Tính vị &amp; Quy kinh:</strong> Vị <strong>cay, đắng</strong> • Tính <strong>ấm</strong> • <strong>Mùi thơm</strong> • Quy kinh: <strong>Tỳ, Vị, Can, Phế</strong>.
              </li>
              <li>
                • <strong>Cơ chế tác dụng:</strong> Sơ lý khí cơ, thông qua điều sướng khí cơ ⇒ <strong>chỉ thống, tán kết, giáng nghịch</strong>.
              </li>
              <li>
                • <strong>Phân nhóm (2 nhóm):</strong>
                <div className="grid grid-cols-2 gap-2 mt-1.5">
                  <div className="p-2 rounded-xl bg-amber-50 border border-amber-300 text-center font-bold text-[#B45309]">
                    1. Hành khí giải uất (7 vị)
                  </div>
                  <div className="p-2 rounded-xl bg-rose-50 border border-rose-300 text-center font-bold text-rose-800">
                    2. Phá khí giáng nghịch (6 vị)
                  </div>
                </div>
              </li>
            </ul>
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900 space-y-1">
              <p>⛔ <strong>CẤM KỴ QUAN TRỌNG (Slide 4):</strong></p>
              <p>1. Vị cay, ấm, thơm ⇒ dễ <strong>hao khí, tổn âm</strong> ⇒ <strong>❌ Khí âm bất túc</strong>.</p>
              <p>2. <strong>❌ Phụ nữ có thai</strong> ⇒ tránh/cấm nhóm <strong>phá khí giáng nghịch</strong>.</p>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              🌪️ 2. Sáu (6) Tác dụng chung của Thuốc Lý Khí (Slides 5 – 6)
            </h3>
            <div className="grid grid-cols-1 gap-2 text-xs">
              <div className="p-2.5 rounded-2xl bg-white border border-[#FDE08B]">
                <strong className="text-[#B45309]">1. VẬN TỲ HÀNH TRỆ:</strong> Chữa khí trệ ở Tỳ Vị — kích thích tiêu hóa, chữa chậm tiêu, ợ hơi, đầy bụng, chống mót rặn, nôn mửa, táo bón do giảm trương lực cơ và giảm cơn đau co thắt đường tiêu hóa.
              </div>
              <div className="p-2.5 rounded-2xl bg-white border border-[#FDE08B]">
                <strong className="text-[#B45309]">2. HÀNH KHÍ:</strong> Điều trị khó thở, tức ngực, đau liên sườn, ho hen.
              </div>
              <div className="p-2.5 rounded-2xl bg-white border border-[#FDE08B]">
                <strong className="text-[#B45309]">3. SƠ CAN GIẢI UẤT:</strong> Can khí uất kết — ngực sườn đầy tức, hay cáu gắt, thở dài, kinh nguyệt không đều, suy nhược thần kinh, thống kinh...
              </div>
              <div className="p-2.5 rounded-2xl bg-white border border-[#FDE08B]">
                <strong className="text-[#B45309]">4. GIẢM ĐAU:</strong> Chống co thắt cơ, thần kinh bị kích thích do lạnh (đau vai gáy, đau liên sườn, đau lưng cơ năng do hàn trệ...).
              </div>
              <div className="p-2.5 rounded-2xl bg-amber-50 border border-amber-300">
                <strong className="text-[#B45309]">5. TĂNG CƯỜNG THUỐC HOẠT HUYẾT:</strong> <em>“Khí là soái của huyết, khí hành thì huyết hành”</em>.
              </div>
              <div className="p-2.5 rounded-2xl bg-white border border-[#FDE08B]">
                <strong className="text-[#B45309]">6. PHỐI HỢP ĐÔNG Y KHÁC:</strong> Hóa đờm • Hoạt huyết hóa ứ • Trừ hàn • Tiêu thực hóa tích • Thuốc bổ.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN II: THUỐC HÀNH KHÍ GIẢI UẤT (7 VỊ • SLIDES 7 – 19) ==================== */}
      <section
        id="b10-sec-2"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              II
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 7 – 19 • 7 Vị thuốc thường dùng
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Thuốc Hành Khí Giải Uất (行气解郁药)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b10sec2')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b10sec2
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b10sec2 ? 'Đã nắm vững Phần II' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-amber-50/70 border border-[#FDE08B] text-xs sm:text-sm text-[#4A3519] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <p>
              <strong className="text-[#B45309]">Tác dụng &amp; Đặc điểm (Slide 7):</strong> Làm tuần hoàn và khí huyết thông lợi, giảm đau, giải uất kết • Tác dụng <strong>êm dịu, điều hòa</strong>.
            </p>
            <p className="text-xs text-[#7C623B]">
              <strong>Phạm vi chữa:</strong> (1) Khí trệ ở Tỳ Vị (đau bụng co thắt, đầy bụng, ợ chua, nôn mửa, mót rặn); (2) Can khí uất kết (tinh thần uất ức, cáu gắt, đau mạn sườn, kinh nguyệt không đều).
            </p>
          </div>
          <Wind className="w-6 h-6 text-[#D97706] shrink-0 hidden sm:block" />
        </div>

        {/* 3 Khung Ghi chú đặc biệt từ Slides 9, 11, 14 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {BAI10_SPECIAL_NOTES.map((note) => (
            <div
              key={note.slideNumber}
              className="p-4 rounded-2xl bg-gradient-to-br from-[#FFFDF4] to-[#FEF3C7]/60 border-2 border-[#FDE08B] space-y-1.5"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-white text-[10px] font-extrabold">
                {note.slideNumber}
              </span>
              <h4 className="font-display font-extrabold text-sm text-[#4A3519]">{note.title}</h4>
              <p className="text-xs font-bold italic text-[#B45309]">{note.subtitle}</p>
              <p className="text-xs text-[#7C623B] leading-relaxed">{note.content}</p>
            </div>
          ))}
        </div>

        <div className="space-y-5">
          {hanhKhiFiltered.length > 0 ? (
            hanhKhiFiltered.map(renderHerbCard)
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-4">
              Không tìm thấy vị thuốc nhóm Hành khí giải uất nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>
      </section>

      {/* ==================== PHẦN III: THUỐC PHÁ KHÍ GIÁNG NGHỊCH (6 VỊ • SLIDES 20 – 28) ==================== */}
      <section
        id="b10-sec-3"
        className="bg-white rounded-3xl border-2 border-rose-200 p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-rose-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              III
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
                Slides 20 – 28 • Lực dược mạnh, tính mãnh liệt
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Thuốc Phá Khí Giáng Nghịch (破气降逆药 – 6 Vị Thuốc Chính)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b10sec3')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b10sec3
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b10sec3 ? 'Đã nắm vững Phần III' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50/75 border border-rose-200 text-xs sm:text-sm text-rose-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <p>
              <strong>Đặc điểm &amp; Tác dụng (Slide 20):</strong> Lực dược mạnh, tính <strong>mãnh liệt</strong> → giáng khí nghịch, tiêu tích trệ mạnh mẽ, phá khối uất kết.
            </p>
            <p className="text-xs">
              <strong>Phạm vi chữa (khí trệ nặng kết tụ thành hình hoặc khí cơ vận hành ngược chiều):</strong> (1) Phế khí không tuyên thông (ho suyễn, khó thở, ngực tức); (2) Can khí phạm Vị, thực tích (nấc, nôn mửa, trướng đầy nặng, khí kết bụng co cứng).
            </p>
          </div>
          <Zap className="w-6 h-6 text-rose-600 shrink-0 hidden sm:block" />
        </div>

        <div className="space-y-5">
          {phaKhiFiltered.length > 0 ? (
            phaKhiFiltered.map(renderHerbCard)
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-4">
              Không tìm thấy vị thuốc nhóm Phá khí giáng nghịch nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>
      </section>

      {/* ==================== PHẦN IV: 4 BẢNG SO SÁNH CỐT LÕI & TỔNG KẾT 13 VỊ ==================== */}
      <section
        id="b10-sec-4"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              IV
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 16, 18, 23, 25 &amp; Tổng hợp toàn bài
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                4 Bảng So Sánh Dược Tính Trọng Tâm &amp; Bảng Tổng Kết 13 Vị Thuốc
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b10sec4')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b10sec4
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b10sec4 ? 'Đã nắm vững Phần IV' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* 4 cặp so sánh từ slide */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {BAI10_COMPARISONS.map((pair) => (
            <div
              key={pair.id}
              className="rounded-3xl border-2 border-[#FDE08B] bg-[#FFFDF4] overflow-hidden shadow-2xs flex flex-col justify-between"
            >
              <div className="px-4 py-3 bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] border-b border-[#FDE08B]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B45309]">
                    <Scale className="w-3.5 h-3.5" />
                    <span>{pair.slideNumber}</span>
                  </span>
                </div>
                <h3 className="font-display font-extrabold text-sm sm:text-base text-[#4A3519] mt-0.5">
                  {pair.title}
                </h3>
                <p className="text-[11px] text-[#7C623B] mt-1">
                  <strong>Giống nhau:</strong> {pair.similarity}
                </p>
              </div>

              <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-2xl bg-white border border-amber-200 space-y-1.5">
                  <p className="font-extrabold text-[#B45309] border-b border-amber-100 pb-1">
                    {pair.leftName}
                  </p>
                  <ul className="space-y-1 text-[#4A3519]">
                    {pair.leftPoints.map((pt, i) => (
                      <li key={i} className="leading-relaxed">• {pt}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-2xl bg-white border border-rose-200 space-y-1.5">
                  <p className="font-extrabold text-rose-800 border-b border-rose-100 pb-1">
                    {pair.rightName}
                  </p>
                  <ul className="space-y-1 text-[#4A3519]">
                    {pair.rightPoints.map((pt, i) => (
                      <li key={i} className="leading-relaxed">• {pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bảng tổng kết nhanh 13 vị thuốc */}
        <div className="rounded-3xl border-2 border-[#FDE08B] overflow-hidden">
          <div className="px-5 py-3.5 bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] border-b border-[#FDE08B] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D97706]" />
            <h3 className="font-display font-extrabold text-base text-[#4A3519]">
              Bảng Tổng Kết Nhanh 13 Vị Thuốc Lý Khí (Tên – Tính vị – Quy kinh – Liều – Điểm nhấn thi)
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FFFDF4] border-b border-[#FDE08B] text-[#B45309] font-extrabold">
                  <th className="p-3">STT / Phân nhóm</th>
                  <th className="p-3">Vị thuốc</th>
                  <th className="p-3">Tính vị</th>
                  <th className="p-3">Quy kinh</th>
                  <th className="p-3">Liều</th>
                  <th className="p-3">Từ khóa nhớ nhanh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FEF3C7] bg-white">
                {BAI10_ALL_HERBS.map((h) => (
                  <tr key={h.id} className="hover:bg-[#FFFDF4]">
                    <td className="p-3 font-bold">
                      <span
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold ${
                          h.subGroup === 'hanh-khi'
                            ? 'bg-amber-100 text-[#B45309]'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        #{h.order} • {h.subGroup === 'hanh-khi' ? 'Hành khí' : 'Phá khí'}
                      </span>
                    </td>
                    <td className="p-3 font-extrabold text-[#4A3519]">
                      {h.name} <span className="font-serif font-normal text-[#7C623B]">({h.hanzi})</span>
                    </td>
                    <td className="p-3 font-medium text-[#4A3519]">{h.natureTaste}</td>
                    <td className="p-3 font-bold text-[#D97706]">{h.meridians}</td>
                    <td className="p-3 font-semibold text-[#4A3519] whitespace-nowrap">{h.dosage}</td>
                    <td className="p-3 text-[#7C623B]">{h.effects.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tài liệu tham khảo Slide 29 */}
        <div className="p-4 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] text-xs text-[#7C623B] space-y-1">
          <p className="font-extrabold text-[#B45309] flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" />
            <span>Tài liệu tham khảo (Slide 29):</span>
          </p>
          <p>• Trường Đại học Y Dược Cần Thơ – Bộ môn Y học cổ truyền (2023), <em>Giáo trình thuốc Y học cổ truyền tập 1</em>, NXB Y học.</p>
          <p>• Trường Đại học Y Dược Huế (2025), <em>Giáo trình Dược học cổ truyền</em>, NXB Đại học Huế.</p>
          <p>• Trường Đại học Y Dược TP. Hồ Chí Minh (2025), <em>Thuốc Y học cổ truyền tập 1</em>, NXB Y học.</p>
          <p>• 钟赣生, 杨柏灿 (2012), <em>中药学</em>, 中国中医药出版社.</p>
        </div>
      </section>
    </div>
  );
};
