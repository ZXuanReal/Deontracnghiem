import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  ZoomIn,
  Image as ImageIcon,
  ShieldAlert,
  Sparkles,
  Scale,
  Compass,
  Activity,
} from 'lucide-react';
import {
  BAI16_ALL_HERBS,
  BAI16_BE_VS_THOAT,
  BAI16_NHIET_VS_HAN_BE,
  Bai16HerbItem,
} from '../data/bai16ThuocKhaiKhieuData';

interface Bai16KhaiKhieuLectureProps {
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

export const Bai16KhaiKhieuLecture: React.FC<Bai16KhaiKhieuLectureProps> = ({
  searchQuery,
  completedSections,
  onToggleSectionComplete,
  onOpenImage,
}) => {
  const filteredHerbs = searchQuery.trim()
    ? BAI16_ALL_HERBS.filter((h) => {
        const q = searchQuery.toLowerCase();
        return (
          h.name.toLowerCase().includes(q) ||
          h.hanzi.toLowerCase().includes(q) ||
          (h.aliases && h.aliases.toLowerCase().includes(q)) ||
          h.scientificName.toLowerCase().includes(q) ||
          h.tendency.toLowerCase().includes(q) ||
          h.effects.some((e) => e.toLowerCase().includes(q)) ||
          h.indications.some((i) => i.toLowerCase().includes(q)) ||
          h.examTip.toLowerCase().includes(q)
        );
      })
    : BAI16_ALL_HERBS;

  const openSlide = (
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

  const renderHerbCard = (herb: Bai16HerbItem) => {
    const isCool = herb.group === 'phong-nhiet';
    const borderCls = isCool
      ? 'border-sky-300 bg-gradient-to-br from-[#FFFDF4] to-sky-50/45'
      : 'border-amber-300 bg-gradient-to-br from-[#FFFDF4] to-amber-50/45';
    const headerCls = isCool
      ? 'bg-gradient-to-r from-sky-50 via-[#FFF8DC] to-cyan-100/70 border-sky-200'
      : 'bg-gradient-to-r from-[#FFF8DC] via-[#FEF3C7] to-orange-100/70 border-[#FDE08B]';
    const badgeCls = isCool ? 'bg-sky-600' : 'bg-[#D97706]';

    const openHerbModal = () => {
      openSlide(
        herb.id,
        herb.slideNumber,
        `${herb.order}. ${herb.name} (${herb.hanzi})`,
        herb.imageSrc,
        'Phần II: 4 Vị Thuốc Khai Khiếu',
        [
          `Tên khoa học: ${herb.scientificName}`,
          `Thiên hướng: ${herb.tendency}`,
          `Tính vị & Quy kinh: ${herb.natureTaste} • Quy kinh: ${herb.meridians}`,
          `Công năng: ${herb.effects.join('; ')}`,
          `Chủ trị: ${herb.indications.join(' ')}`,
          `Liều dùng & Dạng dùng: ${herb.dosage} • ${herb.dosageForm}`,
          ...(herb.contraindications ? [`Chống chỉ định / Thận trọng: ${herb.contraindications}`] : []),
        ],
        herb.examTip
      );
    };

    return (
      <div
        key={herb.id}
        id={herb.id}
        className={`rounded-3xl border-2 overflow-hidden shadow-happy-sm transition-all scroll-mt-40 ${borderCls}`}
      >
        <div className={`px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ${headerCls}`}>
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className={`px-3 py-1 rounded-full text-xs font-extrabold text-white shadow-2xs ${badgeCls}`}>
              Vị #{herb.order} • {herb.slideNumber}
            </span>
            <h4 className="font-display font-extrabold text-lg sm:text-xl text-[#4A3519]">
              {herb.name}{' '}
              <span className="font-serif font-normal text-[#B45309]">({herb.hanzi})</span>
            </h4>
            <span className="px-2.5 py-0.5 rounded-xl bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
              {herb.tendency}
            </span>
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
              <span>Slide gốc {herb.slideNumber} (Nhấn phóng to)</span>
            </span>
          </div>

          <div className="lg:col-span-7 space-y-3 text-xs sm:text-sm text-[#4A3519]">
            <div className="p-3 rounded-2xl bg-white border border-[#FDE08B]">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
                🔬 Danh pháp &amp; Nguồn gốc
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
                  💊 Liều &amp; Dạng dùng
                </p>
                <p className="font-bold text-[#4A3519] mt-0.5">{herb.dosage}</p>
                <p className="text-xs text-[#7C623B] font-semibold mt-0.5">{herb.dosageForm}</p>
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
                🔥 <strong>Bào chế &amp; Sắc thuốc:</strong> {herb.preparation}
              </div>
            )}

            {herb.contraindications && (
              <div className="p-3 rounded-2xl bg-rose-50/90 border border-rose-300 text-xs text-rose-900 font-semibold flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Chống chỉ định / Thận trọng:</strong> {herb.contraindications}
                </span>
              </div>
            )}

            {herb.specialNote && (
              <div className="p-3 rounded-2xl bg-amber-50/90 border border-amber-300 text-xs text-[#78350F] font-semibold">
                📌 {herb.specialNote}
              </div>
            )}

            <div className="p-3.5 rounded-2xl bg-[#FFF8DC] border border-[#F59E0B]/70 text-xs text-[#78350F]">
              <p className="font-extrabold text-[#B45309]">🐣 Mẹo nhớ thi Bài 16:</p>
              <p className="mt-0.5 leading-relaxed font-medium">{herb.examTip}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10">
      {/* ==================== PHẦN I: ĐẠI CƯƠNG, BẾ vs THOÁT & LƯƠNG KHAI vs ÔN KHAI ==================== */}
      <section
        id="b16-sec-1"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              I
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 2 – 9 • GV: ThS.BS.CK2 Trần Minh Quang
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Cơ Sở Lý Luận, Bế Chứng vs Thoát Chứng &amp; Phép Lương Khai – Ôn Khai
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b16sec1')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b16sec1
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b16sec1 ? 'Đã nắm vững Phần I' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* Cơ chế & Bản chất (Slides 2–3) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#4A3519]">
          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              🧠 1. Cơ chế Bế trở Thanh khiếu &amp; Bản chất (Slides 2 – 3)
            </h3>
            <p>
              • Tâm tàng thần, chủ thần minh → Thần chí tỉnh táo. Khi tà khí (<strong>Đàm, Nhiệt, Hàn, Trọc, Uế tà</strong>) xâm nhập bế trở thanh khiếu làm Thần minh nội bế.
            </p>
            <p>
              • <strong>Tam giác định vị:</strong> <strong>Tân hương</strong> (vị cay, mùi thơm) + <strong>Phát tán</strong> (lan tỏa, hướng thượng) + <strong>Tỉnh thần</strong> (đánh thức Thần minh) ⇒ <strong>THÔNG QUAN – KHAI BẾ</strong>.
            </p>
            <p className="text-xs font-bold text-emerald-800">
              Lưu ý: Khai khiếu tỉnh thần phải luôn đồng thời phối hợp xử lý nguyên nhân gây bế (thanh nhiệt, hóa đàm, ôn lý...).
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              ⏳ 2. Đặc điểm sử dụng &amp; Phối ngũ bệnh cơ (Slides 8 – 9)
            </h3>
            <p>
              • <strong>Dễ hao chính khí:</strong> Thuốc tân tán, mùi thơm mạnh → <strong>tác dụng nhanh, dùng ngắn ngày</strong> (cấp bách khai bế; <strong>tỉnh thần thì dừng</strong>).
            </p>
            <p>
              • <strong>Không sắc lâu:</strong> Nhiều vị chứa tinh dầu/thành phần thơm dễ bay hơi → dùng dạng hoàn/tán hoặc cho vào nước sắc sau cùng.
            </p>
            <p>
              • <strong>Phối ngũ:</strong> Kèm co giật/kinh quyết (+ Bình can tức phong); đàm trọc/đàm nhiệt (+ Hóa đàm); khí uất/uế trọc (+ Hành khí, Hóa trọc).
            </p>
          </div>
        </div>

        {/* Mấu chốt sinh tử: Bế vs Thoát (Slides 4–5) */}
        <div className="rounded-3xl border-2 border-rose-300 bg-rose-50/40 overflow-hidden">
          <div className="px-5 py-3.5 bg-rose-100/80 border-b border-rose-200 flex items-center justify-between flex-wrap gap-2">
            <h3 className="font-display font-extrabold text-base text-rose-950 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
              <span>Cảnh Báo Sinh Tử: Chẩn Đoán Phân Biệt BẾ CHỨNG vs THOÁT CHỨNG (Slides 4 – 5)</span>
            </h3>
            <button
              type="button"
              onClick={() =>
                openSlide(
                  'b16-slide-5',
                  'Slide 5',
                  'Bảng Chẩn Đoán Phân Biệt BẾ – THOÁT',
                  '/assets/lectures/thuoc-yhct/bai-16/slide-05.jpg',
                  'Phần I: Bế chứng vs Thoát chứng',
                  BAI16_BE_VS_THOAT.map((r) => `${r.aspect}: Bế = ${r.be} | Thoát = ${r.thoat}`)
                )
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-rose-300 text-xs font-bold text-rose-800"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Xem Slide 5</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-white border-b border-rose-200 font-extrabold text-[#4A3519]">
                  <th className="p-3.5 w-36">Tiêu chí</th>
                  <th className="p-3.5 bg-emerald-50/70 text-emerald-900">✅ BẾ CHỨNG (Được phép Khai khiếu)</th>
                  <th className="p-3.5 bg-rose-50/70 text-rose-900">❌ THOÁT CHỨNG (Cấm Khai khiếu đơn thuần)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rose-100 bg-white">
                {BAI16_BE_VS_THOAT.map((row) => (
                  <tr key={row.aspect}>
                    <td className="p-3.5 font-extrabold text-[#4A3519]">{row.aspect}</td>
                    <td className="p-3.5 bg-emerald-50/30 font-medium text-[#4A3519]">{row.be}</td>
                    <td className="p-3.5 bg-rose-50/30 font-semibold text-rose-950">{row.thoat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Nhiệt bế (Lương khai) vs Hàn bế (Ôn khai) (Slides 6–7) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-5 rounded-3xl bg-sky-50/70 border-2 border-sky-200 space-y-2">
            <p className="font-extrabold text-sky-900">{BAI16_NHIET_VS_HAN_BE.nhietBe.title}</p>
            <p className="text-[#4A3519]">• {BAI16_NHIET_VS_HAN_BE.nhietBe.signs.join(' • ')}</p>
            <p className="font-bold text-sky-800">
              ⇒ {BAI16_NHIET_VS_HAN_BE.nhietBe.method}: {BAI16_NHIET_VS_HAN_BE.nhietBe.formula}
            </p>
          </div>
          <div className="p-5 rounded-3xl bg-orange-50/70 border-2 border-orange-200 space-y-2">
            <p className="font-extrabold text-orange-950">{BAI16_NHIET_VS_HAN_BE.hanBe.title}</p>
            <p className="text-[#4A3519]">• {BAI16_NHIET_VS_HAN_BE.hanBe.signs.join(' • ')}</p>
            <p className="font-bold text-orange-800">
              ⇒ {BAI16_NHIET_VS_HAN_BE.hanBe.method}: {BAI16_NHIET_VS_HAN_BE.hanBe.formula}
            </p>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN II: 4 VỊ THUỐC KHAI KHIẾU & BẢNG SO SÁNH (SLIDES 14 – 19) ==================== */}
      <section
        id="b16-sec-2"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              II
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 14 – 19 • 4 Vị thuốc Khai khiếu trọng tâm
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Chi Tiết 4 Vị Thuốc Khai Khiếu (Xạ hương – Băng phiến – Thạch xương bồ – Tô hợp hương)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b16sec2')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b16sec2
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b16sec2 ? 'Đã nắm vững Phần II' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="space-y-5">
          {filteredHerbs.length > 0 ? (
            filteredHerbs.map(renderHerbCard)
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-4">
              Không tìm thấy vị thuốc Khai khiếu nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>

        {/* Bảng tổng hợp so sánh 4 vị (Slide 18) */}
        <div className="rounded-3xl border-2 border-[#FDE08B] overflow-hidden">
          <div className="px-5 py-3.5 bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] border-b border-[#FDE08B] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D97706]" />
              <h3 className="font-display font-extrabold text-base text-[#4A3519]">
                Bảng Tổng Hợp So Sánh 4 Vị Thuốc Khai Khiếu (Slide 18)
              </h3>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FFFDF4] border-b border-[#FDE08B] text-[#B45309] font-extrabold">
                  <th className="p-3">Vị thuốc</th>
                  <th className="p-3">Thiên hướng</th>
                  <th className="p-3">Công năng phối hợp nổi bật</th>
                  <th className="p-3">Liều lượng</th>
                  <th className="p-3">Dạng dùng thường gặp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FEF3C7] bg-white">
                {BAI16_ALL_HERBS.map((h) => (
                  <tr key={h.id} className="hover:bg-[#FFFDF4]">
                    <td className="p-3 font-extrabold text-[#4A3519]">
                      {h.name} <span className="font-serif font-normal text-[#7C623B]">({h.hanzi})</span>
                    </td>
                    <td className="p-3 font-bold text-[#D97706]">{h.tendency}</td>
                    <td className="p-3 text-[#4A3519]">{h.effects.slice(1).join(', ')}</td>
                    <td className="p-3 font-semibold text-[#4A3519] whitespace-nowrap">{h.dosage}</td>
                    <td className="p-3 font-semibold text-emerald-800">{h.dosageForm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN III: DẠNG DÙNG, DƯỢC ĐIỂN & PHÂN BIỆT AN THẦN (SLIDES 20 – 22) ==================== */}
      <section
        id="b16-sec-3"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              III
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                Slides 20 – 22 • Dạng bào chế, Dược điển &amp; Phân biệt An thần
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Dạng Dùng, Tuân Thủ Dược Điển &amp; Phân Biệt Khai Khiếu vs An Thần
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b16sec3')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b16sec3
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b16sec3 ? 'Đã nắm vững Phần III' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* Slide 20 & 21 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              ⚗️ Dạng dùng &amp; Cách sắc (Slide 20)
            </h3>
            <p>
              • <strong>Dễ bay hơi / Hoạt tính mạnh</strong> (Xạ hương, Băng phiến, Tô hợp hương): Dùng dạng <strong>Hoàn / Tán</strong>. Không sắc lâu hoặc không sắc trực tiếp. Liều lượng nhỏ đến rất nhỏ.
            </p>
            <p>
              • <strong>Chứa tinh dầu nhưng cấu trúc nền cần chiết xuất</strong> (Thạch xương bồ): Dùng dạng <strong>Sắc uống</strong> — cho vào sau hoặc không sắc quá lâu để giữ tinh dầu, liều tính bằng gram.
            </p>
          </div>
          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              📜 Hướng dẫn Thực hành &amp; Dược điển (Slide 21)
            </h3>
            <p>
              • <strong>Đạo đức &amp; Bảo tồn (Xạ hương):</strong> Ưu tiên xạ hương nhân tạo đạt chuẩn thay thế nguồn tự nhiên.
            </p>
            <p>
              • <strong>Tự nhiên vs Tổng hợp (Băng phiến, Tô hợp hương):</strong> Phân biệt borneol tự nhiên và tổng hợp dựa trên tiêu chuẩn kiểm nghiệm.
            </p>
            <p>
              • <strong>Tuân thủ Dược điển:</strong> Lưu ý nguy cơ từ <strong>β-asarone</strong> (Thạch xương bồ); đối chiếu Dược điển Việt Nam.
            </p>
          </div>
        </div>

        {/* Slide 22: Khai khiếu vs An thần */}
        <div className="rounded-3xl border-2 border-[#FDE08B] bg-[#FFFDF4] p-5 space-y-3">
          <h3 className="font-display font-extrabold text-base text-[#4A3519] flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-[#D97706]" />
            <span>Phân Biệt Khai Khiếu vs An Thần (Slide 22)</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="p-4 rounded-2xl bg-white border border-sky-200 space-y-1">
              <p className="font-extrabold text-sky-900">🌙 Nhóm An Thần</p>
              <p>• <strong>Tình trạng bệnh:</strong> Tâm thần bất an, hồi hộp, mất ngủ (Bệnh nhân <strong>tỉnh táo nhưng rối loạn</strong>).</p>
              <p className="font-bold text-sky-800">• Mục tiêu: Làm THẦN YÊN.</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-amber-300 space-y-1">
              <p className="font-extrabold text-[#B45309]">⚡ Nhóm Khai Khiếu</p>
              <p>• <strong>Tình trạng bệnh:</strong> Thần minh bị bế, mê man, ý thức suy giảm (Bệnh nhân <strong>mất nhận thức</strong>).</p>
              <p className="font-bold text-[#B45309]">• Mục tiêu: Làm khiếu thông, THẦN TỈNH.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN IV: YHHĐ & LƯU ĐỒ CẤP CỨU THẦN HÔN (SLIDES 13, 23 – 24) ==================== */}
      <section
        id="b16-sec-4"
        className="bg-white rounded-3xl border-2 border-rose-200 p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-rose-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              IV
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
                Slides 13, 23 – 24 • An toàn cấp cứu Đông – Tây y kết hợp
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Góc Nhìn YHHĐ &amp; Lưu Đồ Xử Trí Chứng Thần Hôn
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b16sec4')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b16sec4
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b16sec4 ? 'Đã nắm vững Phần IV' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-5 rounded-3xl bg-rose-50 border-2 border-rose-300 text-xs sm:text-sm text-rose-950 space-y-2">
          <p className="font-extrabold flex items-center gap-2">
            <Activity className="w-5 h-5 text-rose-600 shrink-0" />
            <span>NGUYÊN TẮC TỐI THƯỢNG (Slides 13 &amp; 23):</span>
          </p>
          <p>
            1. Hôn mê / Rối loạn ý thức luôn là <strong>Cấp cứu nội khoa hệ trọng</strong>. Phải đánh giá &amp; xử trí nguyên nhân, đảm bảo <strong>(A) Đường thở – (B) Hô hấp – (C) Tuần hoàn</strong> trước tiên.
          </p>
          <p>
            2. <strong>KHẲNG ĐỊNH:</strong> Thuốc Khai khiếu YHCT <strong>KHÔNG thay thế</strong> hồi sức/cấp cứu chuẩn Y học hiện đại, mà là phương pháp hỗ trợ hiệu quả khi kết hợp và biện chứng chính xác.
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-3 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display font-extrabold text-base text-[#4A3519] flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-[#D97706]" />
              <span>Lưu Đồ Biện Chứng Chứng Thần Hôn (Slide 24)</span>
            </h3>
            <button
              type="button"
              onClick={() =>
                openSlide(
                  'b16-slide-24',
                  'Slide 24',
                  'Lưu Đồ YHCT: Chứng Thần Hôn',
                  '/assets/lectures/thuoc-yhct/bai-16/slide-24.jpg',
                  'Phần IV: Lưu đồ xử trí Thần hôn',
                  [
                    '1. Đảm bảo Cấp cứu YHHĐ (Kiểm soát ABCs).',
                    '2. Biện chứng YHCT (Đánh giá Chính khí & Tà khí).',
                    '3. Thoát chứng → Chống chỉ định Khai khiếu; Phép trị: Ích khí, Hồi dương cố thoát.',
                    '4. Bế chứng → Nhiệt bế (Phép Lương khai: Băng phiến + Thanh nhiệt giải độc) hoặc Hàn bế (Phép Ôn khai: Tô hợp hương + Ôn lý hóa đàm).',
                  ]
                )
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-[#FDE08B] text-xs font-bold text-[#B45309]"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Xem Slide 24</span>
            </button>
          </div>
          <p className="text-[#4A3519]">
            Bệnh nhân hôn mê / RL ý thức → <strong>Kiểm soát ABCs YHHĐ</strong> → Biện chứng YHCT:
            <strong> Thoát chứng</strong> (Chống chỉ định Khai khiếu; Ích khí hồi dương cố thoát) vs{' '}
            <strong>Bế chứng</strong> (<em>Nhiệt bế</em> → Phép Lương khai [Băng phiến] + Thanh nhiệt giải độc; <em>Hàn bế</em> → Phép Ôn khai [Tô hợp hương] + Ôn lý hóa đàm).
          </p>
        </div>
      </section>
    </div>
  );
};
