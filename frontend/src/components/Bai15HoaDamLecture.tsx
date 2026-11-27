import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  ZoomIn,
  Image as ImageIcon,
  Sparkles,
  Flame,
  Snowflake,
  Wind,
  BookOpen,
} from 'lucide-react';
import {
  BAI15_THANH_HOA_HERBS,
  BAI15_ON_HOA_HERBS,
  BAI15_ON_PHE_HERBS,
  BAI15_THANH_PHE_HERBS,
  BAI15_ALL_HERBS,
  Bai15HerbItem,
} from '../data/bai15ThuocHoaDamData';

interface Bai15HoaDamLectureProps {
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

export const Bai15HoaDamLecture: React.FC<Bai15HoaDamLectureProps> = ({
  searchQuery,
  completedSections,
  onToggleSectionComplete,
  onOpenImage,
}) => {
  const filterHerbs = (list: Bai15HerbItem[]) => {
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

  const thanhHoaFiltered = filterHerbs(BAI15_THANH_HOA_HERBS);
  const onHoaFiltered = filterHerbs(BAI15_ON_HOA_HERBS);
  const onPheFiltered = filterHerbs(BAI15_ON_PHE_HERBS);
  const thanhPheFiltered = filterHerbs(BAI15_THANH_PHE_HERBS);

  const renderHerbCard = (herb: Bai15HerbItem) => {
    const styleMap = {
      'thanh-hoa-nhiet-dam': {
        border: 'border-sky-300 bg-gradient-to-br from-[#FFFDF4] to-sky-50/45',
        header: 'bg-gradient-to-r from-sky-50 via-[#FFF8DC] to-cyan-100/70 border-sky-200',
        badge: 'bg-sky-600',
        groupLabel: 'Phần II: Thanh hóa nhiệt đàm',
      },
      'on-hoa-han-dam': {
        border: 'border-amber-300 bg-gradient-to-br from-[#FFFDF4] to-orange-50/50',
        header: 'bg-gradient-to-r from-[#FFF8DC] via-[#FEF3C7] to-orange-100/70 border-[#FDE08B]',
        badge: 'bg-[#D97706]',
        groupLabel: 'Phần III: Ôn hóa hàn đàm',
      },
      'on-phe-chi-khai': {
        border: 'border-rose-300 bg-gradient-to-br from-[#FFFDF4] to-rose-50/45',
        header: 'bg-gradient-to-r from-rose-50 via-[#FFF8DC] to-orange-50/70 border-rose-200',
        badge: 'bg-rose-600',
        groupLabel: 'Phần IV.A: Ôn phế chỉ khái',
      },
      'thanh-phe-chi-khai': {
        border: 'border-emerald-300 bg-gradient-to-br from-[#FFFDF4] to-emerald-50/45',
        header: 'bg-gradient-to-r from-emerald-50 via-[#FFF8DC] to-teal-100/70 border-emerald-200',
        badge: 'bg-emerald-600',
        groupLabel: 'Phần IV.B: Thanh phế chỉ khái',
      },
    }[herb.subGroup];

    const openHerbModal = () => {
      onOpenImage({
        id: herb.id,
        slideNumber: herb.slideNumber,
        title: `${herb.order}. ${herb.name} (${herb.hanzi})`,
        src: herb.imageSrc,
        section: styleMap.groupLabel,
        notes: [
          `Tên khoa học: ${herb.scientificName}`,
          `Bộ phận dùng: ${herb.partUsed}`,
          `Tính vị & Quy kinh: ${herb.natureTaste} • Quy kinh: ${herb.meridians}`,
          `Công năng: ${herb.effects.join('; ')}`,
          `Chủ trị: ${herb.indications.join(' ')}`,
          `Liều dùng: ${herb.dosage}`,
          ...(herb.preparation ? [`Chế biến / Cách sắc: ${herb.preparation}`] : []),
          ...(herb.contraindications ? [`Kiêng kỵ: ${herb.contraindications}`] : []),
        ],
        examTip: herb.examTip,
      });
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
              className="w-full max-h-[250px] object-contain rounded-xl group-hover:scale-[1.02] transition-transform"
              loading="lazy"
            />
            <span className="mt-2 text-[11px] font-bold text-[#7C623B] flex items-center gap-1">
              <ImageIcon className="w-3 h-3 text-[#F59E0B]" />
              <span>Slide gốc {herb.slideNumber} (Nhấn phóng to)</span>
            </span>
          </div>

          <div className="lg:col-span-7 space-y-3 text-xs sm:text-sm text-[#4A3519]">
            <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
                🔬 Nguồn gốc &amp; Bộ phận dùng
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
                  ⚡ Công năng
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
                  🩺 Chủ trị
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
              <p className="font-extrabold text-[#B45309]">🐣 Mẹo nhớ thi Bài 15:</p>
              <p className="mt-0.5 leading-relaxed font-medium">{herb.examTip}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10">
      {/* ==================== PHẦN I: ĐẠI CƯƠNG HÓA ĐÀM & CHỈ KHÁI BÌNH SUYỄN ==================== */}
      <section
        id="b15-sec-1"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-600 to-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              I
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 18 – 22 &amp; 44 – 49 • GV: TS.DS. Khưu Mỹ Lệ
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Đại Cương Thuốc Hóa Đàm &amp; Thuốc Chỉ Khái Bình Suyễn
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b15sec1')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b15sec1
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b15sec1 ? 'Đã nắm vững Phần I' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#4A3519]">
          <div className="p-5 rounded-3xl bg-sky-50/60 border-2 border-sky-200 space-y-2">
            <h3 className="font-display font-extrabold text-base text-sky-900">
              💧 1. Thuốc Hóa Đàm (Slides 20 – 22)
            </h3>
            <p>
              • <strong>Định nghĩa:</strong> Chữa các chứng bệnh gây ra do <strong>đàm trọc</strong>.
            </p>
            <p>
              • <strong>3 tác dụng chính:</strong> (1) Trừ đàm chữa ho; (2) Chữa hôn mê (say nắng, xuất huyết não, viêm não do đàm tắc mê tâm khiếu → tác dụng thoát đàm); (3) Chữa hạch lao cổ/nách/bẹn (hoá đàm, nhuyễn kiên).
            </p>
            <div className="p-3 rounded-2xl bg-white border border-sky-200 text-xs space-y-1">
              <p>
                • <strong>Thanh hoá nhiệt đàm</strong> (mát/lạnh): ❌ Không dùng cho người <strong>dương hư</strong>.
              </p>
              <p>
                • <strong>Ôn hoá hàn đàm</strong> (ấm/nóng): ❌ Không dùng <strong>Bán hạ, Nam tinh, Tạo giác</strong> cho người <strong>âm hư</strong>.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-amber-50/60 border-2 border-[#FDE08B] space-y-2">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              🌬️ 2. Thuốc Chỉ Khái Bình Suyễn (Slides 46 – 49)
            </h3>
            <p>
              • <strong>Định nghĩa &amp; Tác dụng:</strong> Giảm/hết ho (thuộc <strong>Phế</strong> là chính), chữa hen suyễn khó thở, trừ đờm. Ho và đàm có quan hệ mật thiết.
            </p>
            <p>
              • <strong>Chú ý dùng &amp; sắc:</strong> Giảm ăn nên chỉ dùng khi cần; phối theo nguyên nhân (phong hàn / phong nhiệt / âm hư phế táo / đàm thấp). Loại hạt (Hạnh nhân, Tô tử, La bặc tử) <strong>giã nhỏ</strong>; loại có lông (Tỳ bà diệp) <strong>bọc vải sắc</strong>.
            </p>
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900 space-y-1">
              <p>❌ CẤM KỴ (Slide 49):</p>
              <p>• Người tiêu chảy không dùng vị <strong>Hạnh nhân</strong>.</p>
              <p>• Bệnh <strong>sởi lúc bắt đầu mọc hay đang mọc ban</strong>: KHÔNG dùng thuốc chữa ho (dễ biến chứng).</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN II: THANH HÓA NHIỆT ĐÀM (7 VỊ • SLIDES 23 – 34) ==================== */}
      <section
        id="b15-sec-2"
        className="bg-white rounded-3xl border-2 border-sky-200 p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-sky-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              II
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700">
                Slides 23 – 34 • 7 Vị thuốc (Bối mẫu → Cát cánh)
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Thuốc Thanh Hóa Nhiệt Đàm
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b15sec2')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b15sec2
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b15sec2 ? 'Đã nắm vững Phần II' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-sky-50/80 border border-sky-200 text-xs sm:text-sm text-sky-950 flex items-center justify-between gap-3">
          <p>
            <strong>Chỉ định (Slide 23):</strong> Sốt cao hôn mê co giật; nhiệt ở phế hoặc phế âm hư, tân dịch giảm sút ngưng thành đờm vàng đặc khó khạc, mắt đỏ, miệng họng khô, rêu lưỡi vàng, mạch hoạt sác.
          </p>
          <Snowflake className="w-6 h-6 text-sky-600 shrink-0 hidden sm:block" />
        </div>

        <div className="space-y-5">
          {thanhHoaFiltered.length > 0 ? (
            thanhHoaFiltered.map(renderHerbCard)
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-4">
              Không tìm thấy vị thuốc Thanh hóa nhiệt đàm nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>
      </section>

      {/* ==================== PHẦN III: ÔN HÓA HÀN ĐÀM (4 VỊ • SLIDES 35 – 43) ==================== */}
      <section
        id="b15-sec-3"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              III
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 35 – 43 • 4 Vị thuốc (Bạch giới tử → Thiên nam tinh)
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Thuốc Ôn Hóa Hàn Đàm
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b15sec3')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b15sec3
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b15sec3 ? 'Đã nắm vững Phần III' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-orange-50/80 border border-orange-200 text-xs sm:text-sm text-orange-950 flex items-center justify-between gap-3">
          <p>
            <strong>Chỉ định (Slide 35):</strong> Tỳ vị dương hư không vận hoá thuỷ thấp → đàm, mệt mỏi, chân tay lạnh, đại tiện lỏng. Hàn đàm ở phế gây ho suyễn; ở kinh lạc gây sưng đau khớp; ở thịt gây <strong>bệnh âm trở</strong> (đau bắp thịt ê ẩm không nhất định chỗ nào).
          </p>
          <Flame className="w-6 h-6 text-orange-600 shrink-0 hidden sm:block" />
        </div>

        <div className="space-y-5">
          {onHoaFiltered.length > 0 ? (
            onHoaFiltered.map(renderHerbCard)
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-4">
              Không tìm thấy vị thuốc Ôn hóa hàn đàm nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>
      </section>

      {/* ==================== PHẦN IV: THUỐC CHỈ KHÁI BÌNH SUYỄN (8 VỊ • SLIDES 50 – 63) ==================== */}
      <section
        id="b15-sec-4"
        className="bg-white rounded-3xl border-2 border-rose-200 p-6 sm:p-8 shadow-happy space-y-8 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-rose-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              IV
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
                Slides 50 – 63 • 6 Vị Ôn Phế Chỉ Khái &amp; 2 Vị Thanh Phế Chỉ Khái
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Thuốc Chỉ Khái Bình Suyễn (Ôn Phế vs Thanh Phế)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b15sec4')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b15sec4
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b15sec4 ? 'Đã nắm vững Phần IV' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* IV.A: Ôn phế chỉ khái */}
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-rose-50/75 border border-rose-200 text-xs sm:text-sm text-rose-950 flex items-center justify-between gap-3">
            <p>
              <strong>IV.A. Thuốc Ôn Phế Chỉ Khái (6 vị – Slide 50):</strong> Chứng ho đờm lỏng dễ khạc, mặt hơi nề, sợ gió, rêu lưỡi trắng trơn, tự ra mồ hôi; ho ngoại cảm phong hàn hoặc ho người già dương khí suy (ngày nặng đêm nhẹ, trời ấm đỡ, lạnh phát).
            </p>
            <Wind className="w-6 h-6 text-rose-600 shrink-0 hidden sm:block" />
          </div>
          {onPheFiltered.length > 0 ? (
            <div className="space-y-5">{onPheFiltered.map(renderHerbCard)}</div>
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-2">
              Không tìm thấy vị thuốc Ôn phế chỉ khái nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>

        {/* IV.B: Thanh phế chỉ khái */}
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-emerald-50/75 border border-emerald-200 text-xs sm:text-sm text-emerald-950">
            <strong>IV.B. Thuốc Thanh Phế Chỉ Khái (2 vị – Slide 61):</strong> Chứng táo nhiệt tổn thương phế khí (ho, đờm dính, ho khan, mặt đỏ, miệng khát, đại tiện táo, sốt, khó thở, lưỡi vàng dày, mạch phù sác — viêm họng, VPQ cấp, viêm phổi).
          </div>
          {thanhPheFiltered.length > 0 ? (
            <div className="space-y-5">{thanhPheFiltered.map(renderHerbCard)}</div>
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-2">
              Không tìm thấy vị thuốc Thanh phế chỉ khái nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>
      </section>

      {/* ==================== PHẦN V: BẢNG TỔNG KẾT 19 VỊ & TÀI LIỆU THAM KHẢO ==================== */}
      <section
        id="b15-sec-5"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              V
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 64 – 65 &amp; Tổng hợp toàn bài
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Bảng Tổng Kết Nhanh 19 Vị Thuốc Hóa Đàm – Chỉ Khái Bình Suyễn
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b15sec5')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b15sec5
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b15sec5 ? 'Đã nắm vững Phần V' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="rounded-3xl border-2 border-[#FDE08B] overflow-hidden">
          <div className="px-5 py-3.5 bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] border-b border-[#FDE08B] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D97706]" />
            <h3 className="font-display font-extrabold text-base text-[#4A3519]">
              Bảng Đối Chiếu Nhanh 19 Vị Thuốc Hóa Đàm – Chỉ Khái Bình Suyễn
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
                {BAI15_ALL_HERBS.map((h) => (
                  <tr key={h.id} className="hover:bg-[#FFFDF4]">
                    <td className="p-3 font-bold">
                      <span
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold ${
                          h.subGroup === 'thanh-hoa-nhiet-dam'
                            ? 'bg-sky-100 text-sky-800'
                            : h.subGroup === 'on-hoa-han-dam'
                            ? 'bg-amber-100 text-[#B45309]'
                            : h.subGroup === 'on-phe-chi-khai'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        #{h.order} •{' '}
                        {h.subGroup === 'thanh-hoa-nhiet-dam'
                          ? 'Thanh đàm'
                          : h.subGroup === 'on-hoa-han-dam'
                          ? 'Ôn đàm'
                          : h.subGroup === 'on-phe-chi-khai'
                          ? 'Ôn phế'
                          : 'Thanh phế'}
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

        <div className="p-4 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] text-xs text-[#7C623B] space-y-1">
          <p className="font-extrabold text-[#B45309] flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" />
            <span>Tài liệu tham khảo (Slide 65):</span>
          </p>
          <p>• Nguyễn Nhược Kim, Hoàng Minh Chung (2009), <em>Dược học cổ truyền</em>, Nhà xuất bản Y học.</p>
          <p>• Bộ Y tế (2017), <em>Dược điển Việt Nam V</em>, Nhà xuất bản Y học.</p>
          <p>• Đỗ Tất Lợi (2004), <em>Những cây thuốc và vị thuốc Việt Nam</em>, Nhà xuất bản Y học.</p>
        </div>
      </section>
    </div>
  );
};
