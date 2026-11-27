import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  ZoomIn,
  Image as ImageIcon,
  HeartPulse,
  Sparkles,
  Flame,
  Scale,
  BookOpen,
} from 'lucide-react';
import {
  BAI11_HOAT_HUYET_HERBS,
  BAI11_PHA_HUYET_HERBS,
  BAI11_ALL_HERBS,
  BAI11_XUYEN_KHUNG_HEADACHE,
  BAI11_PAIRS_COMPARISON,
  Bai11HerbItem,
} from '../data/bai11ThuocHoatHuyetData';

interface Bai11HoatHuyetLectureProps {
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

export const Bai11HoatHuyetLecture: React.FC<Bai11HoatHuyetLectureProps> = ({
  searchQuery,
  completedSections,
  onToggleSectionComplete,
  onOpenImage,
}) => {
  const filterHerbs = (list: Bai11HerbItem[]) => {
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

  const hoatHuyetFiltered = filterHerbs(BAI11_HOAT_HUYET_HERBS);
  const phaHuyetFiltered = filterHerbs(BAI11_PHA_HUYET_HERBS);

  const renderHerbCard = (herb: Bai11HerbItem) => {
    const isHoatHuyet = herb.subGroup === 'hoat-huyet';
    const themeBorder = isHoatHuyet
      ? 'border-amber-300 bg-gradient-to-br from-[#FFFDF4] to-amber-50/45'
      : 'border-rose-300 bg-gradient-to-br from-[#FFFDF4] to-rose-50/45';
    const headerBg = isHoatHuyet
      ? 'bg-gradient-to-r from-[#FFF8DC] via-[#FEF3C7] to-amber-100/70 border-[#FDE08B]'
      : 'bg-gradient-to-r from-rose-50 via-[#FFF8DC] to-red-100/70 border-rose-200';
    const badgeColor = isHoatHuyet ? 'bg-[#D97706]' : 'bg-rose-600';

    const openHerbModal = () => {
      onOpenImage({
        id: herb.id,
        slideNumber: herb.slideNumber,
        title: `${herb.order}. ${herb.name} (${herb.hanzi})`,
        src: herb.imageSrc,
        section: isHoatHuyet ? 'Phần II: Thuốc Hoạt huyết' : 'Phần III: Thuốc Phá huyết',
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
              <p className="font-extrabold text-[#B45309]">🐣 Mẹo nhớ thi Bài 11:</p>
              <p className="mt-0.5 leading-relaxed font-medium">{herb.examTip}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10">
      {/* ==================== PHẦN I: ĐẠI CƯƠNG THUỐC HOẠT HUYẾT HÓA Ứ (SLIDES 3 – 5) ==================== */}
      <section
        id="b11-sec-1"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              I
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 3 – 5 • ThS.BSNT. Nguyễn Thị Ngọc Huyền
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Đại Cương Thuốc Hoạt Huyết Hóa Ứ (活血化瘀药)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b11sec1')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b11sec1
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b11sec1 ? 'Đã nắm vững Phần I' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#4A3519]">
          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              📘 1. Định nghĩa, Tính vị &amp; Cơ chế tác dụng (Slide 4)
            </h3>
            <ul className="space-y-1.5 leading-relaxed">
              <li>
                • <strong>Định nghĩa:</strong> Thuốc hoạt huyết hóa ứ (活血化瘀药) có công năng chính là <strong>thông lợi huyết mạch, tiêu tán huyết ứ</strong> (gọi tắt: <em>hoạt huyết</em>). Nhóm có lực hoạt huyết hóa ứ đặc biệt mạnh gọi là <strong>phá huyết</strong> hay <strong>trục ứ</strong>.
              </li>
              <li>
                • <strong>Tính vị &amp; Quy kinh chung:</strong> Vị <strong>cay, đắng</strong> • Tính <strong>ấm</strong> • Quy kinh: <strong>Tâm, Can</strong>.
              </li>
              <li>
                • <strong>Cơ chế tác dụng:</strong> HOẠT HUYẾT HÓA Ứ ⇒ <strong>chỉ thống • điều kinh • liệu thương • tiêu trưng • thông tý • tiêu ung • khử ứ sinh tân</strong>.
              </li>
            </ul>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs font-bold text-[#78350F]">
              🌿 <strong>Phối ngũ cốt lõi (Slide 5):</strong> <em>“Khí hành thì Huyết hành, Khí trệ thì Huyết ứ”</em> ⇒ phối hợp với <strong>thuốc hành khí</strong> ⇒ tăng cường sức mạnh hoạt huyết!
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              🧭 2. Phân nhóm &amp; Cấm kỵ lâm sàng (Slide 4)
            </h3>
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                <p className="font-extrabold text-[#B45309]">Theo tác dụng mạnh yếu (2 nhóm chính):</p>
                <p className="mt-1">• <strong>Nhóm 1 – Thuốc Hoạt huyết (10 vị):</strong> Hành huyết nhẹ – vừa, giãn mạch, đẩy huyết đi nhanh.</p>
                <p>• <strong>Nhóm 2 – Thuốc Phá huyết (5 vị):</strong> Hành huyết rất mạnh, tán ứ kết, tiêu khối u, công phá tích trệ nặng.</p>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
                <p className="font-extrabold text-[#B45309]">Theo trọng tâm ứng dụng lâm sàng (4 hướng):</p>
                <p className="mt-1">Hoạt huyết <strong>chỉ thống</strong> • Hoạt huyết <strong>điều kinh</strong> • Hoạt huyết <strong>trị thương</strong> • Phá huyết <strong>tiêu trưng</strong>.</p>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-300 font-bold text-rose-900">
                ❌ <strong>CẤM KỴ CHUNG (Slide 4):</strong> (1) <strong>Huyết hư</strong>; (2) <strong>Phụ nữ có thai</strong>.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN II: THUỐC HOẠT HUYẾT (10 VỊ • SLIDES 6 – 20) ==================== */}
      <section
        id="b11-sec-2"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              II
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 6 – 20 • 10 Vị thuốc thường dùng
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Thuốc Hoạt Huyết (Đan sâm → Hồng hoa)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b11sec2')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b11sec2
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b11sec2 ? 'Đã nắm vững Phần II' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-amber-50/70 border border-[#FDE08B] text-xs sm:text-sm text-[#4A3519] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <p>
              <strong className="text-[#B45309]">Tác dụng &amp; Cơ chế (Slide 6):</strong> Hành huyết mức độ nhẹ, vừa phải • Cơ chế chính: <strong>Giãn mạch, đẩy huyết dịch đi nhanh</strong> • Mục đích: Khai thông tắc trệ, điều hòa tuần hoàn.
            </p>
            <p className="text-xs text-[#7C623B]">
              <strong>10 vị thường dùng:</strong> Đan sâm, Xuyên khung, Ích mẫu, Ngưu tất (slide ghi Ngư tất), Đào nhân, Tạo giác thích, Bồ hoàng, Một dược, Nhũ hương, Hồng hoa.
            </p>
          </div>
          <HeartPulse className="w-6 h-6 text-[#D97706] shrink-0 hidden sm:block" />
        </div>

        {/* Chuyên đề Slide 9: Xuyên khung – Yếu dược trị đau đầu */}
        <div className="rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-[#FFFDF4] to-amber-50/50 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display font-extrabold text-base sm:text-lg text-[#4A3519]">
              🌟 Chuyên đề Slide 9: Xuyên Khung – Yếu Dược Trị Đau Đầu (“Thượng hành đầu mục”)
            </h3>
            <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-white text-[11px] font-extrabold">
              4 Thể đau đầu kinh điển
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {BAI11_XUYEN_KHUNG_HEADACHE.map((item) => (
              <div key={item.formula} className="p-3 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                <p className="font-extrabold text-[#B45309]">{item.type}</p>
                <p className="text-[#4A3519]">{item.herbs}</p>
                <p className="font-bold text-emerald-700 pt-0.5">⇒ {item.formula}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {hoatHuyetFiltered.length > 0 ? (
            hoatHuyetFiltered.map(renderHerbCard)
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-4">
              Không tìm thấy vị thuốc nhóm Hoạt huyết nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>
      </section>

      {/* ==================== PHẦN III: THUỐC PHÁ HUYẾT (5 VỊ • SLIDES 21 – 28) ==================== */}
      <section
        id="b11-sec-3"
        className="bg-white rounded-3xl border-2 border-rose-200 p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-rose-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              III
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
                Slides 21 – 28 • Công phá tích trệ nặng, u bướu, thai lưu
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Thuốc Phá Huyết (Uất kim – Khương hoàng – Tam lăng – Nga truật – Tô mộc)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b11sec3')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b11sec3
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b11sec3 ? 'Đã nắm vững Phần III' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50/75 border border-rose-200 text-xs sm:text-sm text-rose-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <p>
              <strong>Tác dụng &amp; Cơ chế (Slide 21):</strong> Hành huyết <strong>cường độ rất mạnh</strong> • Cơ chế chính: <strong>Tán ứ kết, làm tan khối máu tụ, tiêu khối u</strong> • Mục đích: Công phá tích trệ nặng, u bướu, thai lưu.
            </p>
          </div>
          <Flame className="w-6 h-6 text-rose-600 shrink-0 hidden sm:block" />
        </div>

        <div className="space-y-5">
          {phaHuyetFiltered.length > 0 ? (
            phaHuyetFiltered.map(renderHerbCard)
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-4">
              Không tìm thấy vị thuốc nhóm Phá huyết nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>
      </section>

      {/* ==================== PHẦN IV: 4 CẶP PHỐI NGŨ & TỔNG KẾT 15 VỊ ==================== */}
      <section
        id="b11-sec-4"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              IV
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 18, 20, 24, 27 &amp; Tổng hợp toàn bài
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                4 Cặp Phối Ngũ – So Sánh Kinh Điển &amp; Bảng Tổng Kết 15 Vị Thuốc
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b11sec4')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b11sec4
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b11sec4 ? 'Đã nắm vững Phần IV' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* 4 Cặp phối ngũ & so sánh từ slide */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {BAI11_PAIRS_COMPARISON.map((pair) => (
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
                  <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#FDE08B] text-[11px] font-extrabold text-[#D97706]">
                    {pair.motto}
                  </span>
                </div>
                <h3 className="font-display font-extrabold text-sm sm:text-base text-[#4A3519] mt-1">
                  {pair.title}
                </h3>
              </div>

              <div className="p-4 space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-2xl bg-white border border-amber-200 space-y-1">
                    <p className="font-extrabold text-[#B45309] border-b border-amber-100 pb-1">
                      {pair.leftName}
                    </p>
                    <p className="text-[#4A3519] leading-relaxed">{pair.leftDesc}</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white border border-rose-200 space-y-1">
                    <p className="font-extrabold text-rose-800 border-b border-rose-100 pb-1">
                      {pair.rightName}
                    </p>
                    <p className="text-[#4A3519] leading-relaxed">{pair.rightDesc}</p>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-emerald-50/75 border border-emerald-200 text-emerald-950 font-medium leading-relaxed">
                  <strong>✨ Ý nghĩa phối ngũ / phân biệt:</strong> {pair.synergy}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bảng tổng kết nhanh 15 vị thuốc */}
        <div className="rounded-3xl border-2 border-[#FDE08B] overflow-hidden">
          <div className="px-5 py-3.5 bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] border-b border-[#FDE08B] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D97706]" />
            <h3 className="font-display font-extrabold text-base text-[#4A3519]">
              Bảng Tổng Kết Nhanh 15 Vị Thuốc Hoạt Huyết Hóa Ứ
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
                  <th className="p-3">Công năng chính</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FEF3C7] bg-white">
                {BAI11_ALL_HERBS.map((h) => (
                  <tr key={h.id} className="hover:bg-[#FFFDF4]">
                    <td className="p-3 font-bold">
                      <span
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold ${
                          h.subGroup === 'hoat-huyet'
                            ? 'bg-amber-100 text-[#B45309]'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        #{h.order} • {h.subGroup === 'hoat-huyet' ? 'Hoạt huyết' : 'Phá huyết'}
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
