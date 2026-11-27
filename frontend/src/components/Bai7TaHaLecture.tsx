import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  ZoomIn,
  Image as ImageIcon,
  Layers,
  Scale,
  Sparkles,
  Flame,
} from 'lucide-react';
import {
  BAI7_CONG_HA_HERBS,
  BAI7_NHUAN_HA_HERBS,
  BAI7_TRUC_THUY_HERBS,
  BAI7_COMPARE_DAIHOANG_MANGTIEU,
  BAI7_COMPARE_4_CONG_HA,
  BAI7_COMPARE_HOAMANHAN_MEDEN,
  BAI7_COMPARE_DAIKICH_CAMTOAI,
  BAI7_COMPARE_NGUYENHOA_KHIENNGUU,
  BAI7_COMPARE_6_TRUC_THUY,
  BAI7_PHOI_NGU_THE_BENH,
  BAI7_BENH_LY_HIEN_DAI,
  Bai7HerbItem,
} from '../data/bai7ThuocTaHaData';

interface Bai7TaHaLectureProps {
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

export const Bai7TaHaLecture: React.FC<Bai7TaHaLectureProps> = ({
  searchQuery,
  completedSections,
  onToggleSectionComplete,
  onOpenImage,
}) => {
  const filterHerbs = (list: Bai7HerbItem[]) => {
    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase();
    return list.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        h.pinyin.toLowerCase().includes(q) ||
        (h.aliases && h.aliases.toLowerCase().includes(q)) ||
        h.scientificName.toLowerCase().includes(q) ||
        h.natureTaste.toLowerCase().includes(q) ||
        h.meridians.toLowerCase().includes(q) ||
        h.effects.some((e) => e.toLowerCase().includes(q)) ||
        h.indications.some((i) => i.toLowerCase().includes(q)) ||
        h.examTip.toLowerCase().includes(q)
    );
  };

  const congHaFiltered = filterHerbs(BAI7_CONG_HA_HERBS);
  const nhuanHaFiltered = filterHerbs(BAI7_NHUAN_HA_HERBS);
  const trucThuyFiltered = filterHerbs(BAI7_TRUC_THUY_HERBS);

  const renderHerbCard = (herb: Bai7HerbItem) => {
    const isCongHa = herb.subGroup === 'cong-ha';
    const isNhuanHa = herb.subGroup === 'nhuan-ha';
    const themeBorder = isCongHa
      ? 'border-amber-300 bg-gradient-to-br from-[#FFFDF4] to-amber-50/45'
      : isNhuanHa
      ? 'border-emerald-200 bg-gradient-to-br from-[#FFFDF4] to-emerald-50/40'
      : 'border-rose-300 bg-gradient-to-br from-[#FFFDF4] to-rose-50/45';
    const headerBg = isCongHa
      ? 'bg-gradient-to-r from-[#FFF8DC] via-[#FEF3C7] to-orange-100/70 border-[#FDE08B]'
      : isNhuanHa
      ? 'bg-gradient-to-r from-emerald-50 via-[#FFF8DC] to-teal-100/70 border-emerald-200'
      : 'bg-gradient-to-r from-rose-50 via-[#FFF8DC] to-red-100/70 border-rose-200';
    const badgeColor = isCongHa ? 'bg-[#D97706]' : isNhuanHa ? 'bg-emerald-600' : 'bg-rose-600';

    const openHerbModal = () => {
      if (!herb.imageSrc) return;
      onOpenImage({
        id: herb.id,
        slideNumber: herb.slideNumber,
        title: `${herb.order}. ${herb.name} (${herb.hanzi} – ${herb.pinyin})`,
        src: herb.imageSrc,
        section: isCongHa
          ? 'Phần II: Thuốc Công hạ'
          : isNhuanHa
          ? 'Phần III: Thuốc Nhuận hạ'
          : 'Phần IV: Thuốc Trục thủy',
        notes: [
          `Tên khoa học: ${herb.scientificName}`,
          `Bộ phận dùng: ${herb.partUsed}`,
          `Tính vị & Quy kinh: ${herb.natureTaste} • Quy kinh: ${herb.meridians}`,
          `Công năng: ${herb.effects.join('; ')}`,
          `Ứng dụng chính: ${herb.indications.join(' ')}`,
          `Liều dùng: ${herb.dosage}`,
          ...(herb.contraindications ? [`Kiêng kỵ / Thận trọng: ${herb.contraindications}`] : []),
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
              <span className="font-serif font-normal text-[#B45309]">
                ({herb.hanzi} – {herb.pinyin})
              </span>
            </h4>
            {herb.aliases && (
              <span className="px-2.5 py-0.5 rounded-xl bg-white/90 border border-[#FDE08B] text-xs font-bold text-[#B45309]">
                Tên khác: {herb.aliases}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-white border border-[#FDE08B] text-xs font-extrabold text-[#B45309]">
              ⚖️ {herb.dosage.split('•')[0].split(';')[0]}
            </span>
            {herb.imageSrc && (
              <button
                type="button"
                onClick={openHerbModal}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white hover:bg-[#FFFBEB] text-[#B45309] border border-[#FDE08B] text-xs font-bold transition-all"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Phóng to</span>
              </button>
            )}
          </div>
        </div>

        <div className={`p-5 grid grid-cols-1 ${herb.imageSrc ? 'lg:grid-cols-12' : ''} gap-5 items-center`}>
          {herb.imageSrc && (
            <div
              onClick={openHerbModal}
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
                <span>Ảnh dược liệu gốc từ {herb.slideNumber} (Nhấn phóng to)</span>
              </span>
            </div>
          )}

          <div className={`${herb.imageSrc ? 'lg:col-span-7' : ''} space-y-3 text-xs sm:text-sm text-[#4A3519]`}>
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
                  ⚖️ Liều dùng &amp; Cách dùng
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
                  🩺 Ứng dụng lâm sàng &amp; Bài thuốc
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
                  <strong>Kiêng kỵ / Thận trọng:</strong> {herb.contraindications}
                </span>
              </div>
            )}

            {herb.specialNote && (
              <div className="p-3 rounded-2xl bg-amber-50/90 border border-amber-300 text-xs text-[#78350F] font-semibold">
                📌 {herb.specialNote}
              </div>
            )}

            <div className="p-3.5 rounded-2xl bg-[#FFF8DC] border border-[#F59E0B]/70 text-xs text-[#78350F]">
              <p className="font-extrabold text-[#B45309]">🐣 Mẹo nhớ thi Bài 7:</p>
              <p className="mt-0.5 leading-relaxed font-medium">{herb.examTip}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10">
      {/* ==================== PHẦN I: ĐẠI CƯƠNG THUỐC TẢ HẠ (SLIDES 4 – 8) ==================== */}
      <section
        id="b7-sec-1"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              I
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 4 – 8 • Nền tảng lý luận
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Đại Cương Thuốc Tả Hạ – Cơ Chế, Phân Loại &amp; Nguyên Tắc “Trúng Bệnh Tức Chỉ”
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b7sec1')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b7sec1
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b7sec1 ? 'Đã nắm vững Phần I' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#4A3519]">
          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              📘 1. Định nghĩa, Tính vị &amp; Cơ chế (Slides 5 – 6)
            </h3>
            <ul className="space-y-1.5 leading-relaxed">
              <li>
                • <strong>Định nghĩa:</strong> Vị thuốc lấy tác dụng gây tả hạ hoặc nhuận hoạt đại tràng, thông tiện làm công năng chủ yếu – trị các chứng <strong>lý thực tích trệ</strong>.
              </li>
              <li>
                • <strong>Tính vị – Quy kinh:</strong> Đa số <strong>đắng, hàn</strong> (riêng nhóm nhuận hạ vị <strong>ngọt</strong>); chủ yếu quy kinh <strong>Đại trường</strong>.
              </li>
              <li>
                • <strong>3 Cơ chế YHCT:</strong> (1) Tả hạ thông tiện trừ tích trệ táo kết; (2) Thanh nhiệt tả hỏa – <strong>“phủ để rút củi”</strong>; (3) Trục thủy thoái thũng.
              </li>
              <li>
                • <strong>Chủ trị:</strong> Đại tiện táo kết, tích trệ trường vị, thực nhiệt nội kết, thủy thũng đình ẩm; một số trị ung nhọt, ứ huyết, trùng tích gây bí kết.
              </li>
              <li>
                • <strong>Dược lý hiện đại:</strong> Kích thích niêm mạc ruột tăng nhu động gây tiêu chảy; bản chất giữ nước giúp hoạt tràng; phần lớn còn lợi mật, kháng khuẩn, kháng viêm, tăng miễn dịch.
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              🧭 2. Phân loại 3 nhóm, Phối ngũ &amp; Thận trọng (Slides 7 – 8)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="p-2.5 rounded-2xl bg-amber-50 border border-amber-300 text-center">
                <p className="font-extrabold text-[#B45309] text-xs">1. Công hạ (4 vị)</p>
                <p className="text-[11px] mt-0.5">Đại hoàng, Mang tiêu, Phan tả diệp, Lô hội</p>
              </div>
              <div className="p-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                <p className="font-extrabold text-emerald-800 text-xs">2. Nhuận hạ (3 vị)</p>
                <p className="text-[11px] mt-0.5">Hỏa ma nhân, Mè đen, Mật ong</p>
              </div>
              <div className="p-2.5 rounded-2xl bg-rose-50 border border-rose-300 text-center">
                <p className="font-extrabold text-rose-800 text-xs">3. Trục thủy (6 vị)</p>
                <p className="text-[11px] mt-0.5">Cam toại, Đại kích, Nguyên hoa, Thương lục, Khiên ngưu tử, Ba đậu sương</p>
              </div>
            </div>
            <ul className="space-y-1 pt-1">
              <li>• <strong>Lý thực kiêm biểu tà</strong> → giải biểu trước, hoặc biểu lý song giải.</li>
              <li>• <strong>Chính khí hư</strong> → phối bổ ích (<em>công bổ kiêm thi</em>).</li>
              <li>• <strong>Tích nhiệt</strong> → phối thanh nhiệt; <strong>Hàn tích</strong> → phối ôn lý.</li>
            </ul>
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-300 text-xs font-bold text-rose-900">
              ⚠️ <strong>Nguyên tắc vàng (Slide 8):</strong> “TRÚNG BỆNH TỨC CHỈ” – đạt hiệu quả dừng ngay, không quá liều; người già yếu, tỳ vị hư nhược thận trọng; phụ nữ trước-sau sinh, đang kinh nguyệt nên kiêng; vị có độc phải bào chế đúng phép!
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN II: THUỐC CÔNG HẠ (4 VỊ • SLIDES 9 – 21) ==================== */}
      <section
        id="b7-sec-2"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              II
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 9 – 21 • 4 Vị thuốc trọng tâm
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Thuốc Công Hạ (Đại hoàng – Mang tiêu – Phan tả diệp – Lô hội)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b7sec2')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b7sec2
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b7sec2 ? 'Đã học xong 4 vị Công hạ' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-[#FFF8DC] border border-[#FDE08B] text-xs sm:text-sm text-[#4A3519]">
          <strong>Đặc điểm chung (Slide 10):</strong> Phần lớn vị <strong>đắng, tính hàn, trầm giáng</strong>, vừa công hạ thông tiện mạnh vừa thanh nhiệt tả hỏa. Chủ trị: thực nhiệt tích trệ, đại tiện táo kết; còn dùng khi <strong>sốt cao mê sảng, đầu mặt bốc hỏa, thổ huyết, dù có táo bón hay không</strong>.
        </div>

        <div className="space-y-6">{congHaFiltered.map((h) => renderHerbCard(h))}</div>

        {/* Phân biệt Đại hoàng vs Mang tiêu (Slide 16) */}
        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519] flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#F59E0B]" />
            <span>Bảng Phân Biệt: Đại Hoàng vs Mang Tiêu (Slide 16)</span>
          </h3>
          <div className="overflow-x-auto rounded-2xl border-2 border-[#FDE08B]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] text-[#4A3519]">
                  <th className="p-3 font-extrabold border-b border-[#FDE08B] w-1/5">Tiêu chí</th>
                  <th className="p-3 font-extrabold border-b border-[#FDE08B] text-[#B45309]">Đại hoàng (大黄)</th>
                  <th className="p-3 font-extrabold border-b border-[#FDE08B] text-sky-900">Mang tiêu (芒硝)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FEF3C7] bg-white">
                {BAI7_COMPARE_DAIHOANG_MANGTIEU.map((r, i) => (
                  <tr key={i}>
                    <td className="p-3 font-extrabold text-[#B45309]">{r.criteria}</td>
                    <td className="p-3 text-[#4A3519] font-medium">{r.daiHoang}</td>
                    <td className="p-3 text-[#4A3519] font-medium">{r.mangTieu}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* So sánh cường độ 4 vị Công hạ (Slide 21) */}
        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519] flex items-center gap-2">
            <Flame className="w-5 h-5 text-[#F59E0B]" />
            <span>Bảng So Sánh Cường Độ Tả Hạ 4 Vị Công Hạ (Slide 21)</span>
          </h3>
          <div className="overflow-x-auto rounded-2xl border-2 border-[#FDE08B]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] text-[#4A3519]">
                  <th className="p-3 font-extrabold border-b border-[#FDE08B]">Vị thuốc</th>
                  <th className="p-3 font-extrabold border-b border-[#FDE08B]">Tính vị</th>
                  <th className="p-3 font-extrabold border-b border-[#FDE08B]">Cường độ tả hạ*</th>
                  <th className="p-3 font-extrabold border-b border-[#FDE08B]">Lưu ý khi dùng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FEF3C7] bg-white">
                {BAI7_COMPARE_4_CONG_HA.map((r, i) => (
                  <tr key={i}>
                    <td className="p-3 font-extrabold text-[#B45309]">{r.herb}</td>
                    <td className="p-3 font-semibold text-[#4A3519]">{r.taste}</td>
                    <td className="p-3 font-extrabold text-rose-700">{r.strength}</td>
                    <td className="p-3 text-[#4A3519]">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN III: THUỐC NHUẬN HẠ (3 VỊ • SLIDES 22 – 31) ==================== */}
      <section
        id="b7-sec-3"
        className="bg-white rounded-3xl border-2 border-emerald-200 p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-emerald-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              III
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                Slides 22 – 31 • 3 Vị thuốc trọng tâm
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Thuốc Nhuận Hạ (Hỏa ma nhân – Mè đen – Mật ong)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b7sec3')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b7sec3
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b7sec3 ? 'Đã học xong 3 vị Nhuận hạ' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50/75 border border-emerald-200 text-xs sm:text-sm text-[#4A3519] space-y-1">
          <p>
            <strong>Đặc điểm chung (Slide 23):</strong> Phần lớn là <strong className="text-rose-700">hạt, nhân hạt giàu dầu béo</strong>, vị ngọt chất nhuận, nhuận trơn đại tràng, thúc đại tiện mà không gây tả hạ mạnh.
          </p>
          <p>
            <strong>Chủ trị &amp; Phối ngũ:</strong> Táo bón do tân dịch khô ở người già, sau sinh huyết hư, bệnh nhiệt tổn thương tân dịch (Nhiệt thịnh thương tân → phối thanh nhiệt dưỡng âm; Khí trệ → phối hành khí; Huyết hư → phối bổ huyết).
          </p>
        </div>

        <div className="space-y-6">{nhuanHaFiltered.map((h) => renderHerbCard(h))}</div>

        {/* Phân biệt Hỏa ma nhân - Mè đen (Slides 28–29) */}
        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519] flex items-center gap-2">
            <Scale className="w-5 h-5 text-emerald-600" />
            <span>Bảng Phân Biệt: Hỏa Ma Nhân vs Mè Đen / “Ma Nhân” (Slides 28 – 29)</span>
          </h3>
          <div className="overflow-x-auto rounded-2xl border-2 border-emerald-200">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-emerald-50 text-emerald-950">
                  <th className="p-3 font-extrabold border-b border-emerald-200 w-1/5">Tiêu chí</th>
                  <th className="p-3 font-extrabold border-b border-emerald-200">Hỏa ma nhân (Ma tử nhân)</th>
                  <th className="p-3 font-extrabold border-b border-emerald-200">Mè đen (Hắc chi ma / Hồ ma)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-100 bg-white">
                {BAI7_COMPARE_HOAMANHAN_MEDEN.map((r, i) => (
                  <tr key={i}>
                    <td className="p-3 font-extrabold text-emerald-800">{r.criteria}</td>
                    <td className="p-3 text-[#4A3519] font-medium">{r.hoaMaNhan}</td>
                    <td className="p-3 text-[#4A3519] font-medium">{r.meDen}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN IV: THUỐC TRỤC THỦY (6 VỊ • SLIDES 32 – 51) ==================== */}
      <section
        id="b7-sec-4"
        className="bg-white rounded-3xl border-2 border-rose-300 p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-rose-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              IV
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
                Slides 32 – 51 • 6 Vị thuốc mạnh có độc tính cao
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Thuốc Trục Thủy (Cam toại – Đại kích – Nguyên hoa – Khiên ngưu tử – Thương lục – Ba đậu sương)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b7sec4')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b7sec4
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b7sec4 ? 'Đã học xong 6 vị Trục thủy' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50/85 border-2 border-rose-300 text-xs sm:text-sm text-rose-950 space-y-1">
          <p>
            <strong>⚠️ Đặc điểm nhóm Trục thủy (Slides 33 – 34):</strong> Phần lớn vị <strong>đắng, tính hàn</strong> (riêng <strong>Ba đậu tính ôn/nóng</strong>), đa số <strong>có độc</strong>, tác dụng mãnh liệt. Chỉ dùng khi toàn thân thủy thũng, đại phúc trướng mãn, đình ẩm, thực chứng, <strong>chính khí chưa suy</strong>. <strong>Phụ nữ có thai CẤM DÙNG!</strong>
          </p>
          <p>
            <strong>3 Lưu ý an toàn bắt buộc:</strong> (1) Bào chế (thường <strong>chế giấm</strong> giảm độc); (2) Đa số vào <strong>hoàn tán, không sắc lâu</strong>; (3) Kỵ phối ngũ (đa số <strong>kỵ Cam thảo</strong>; <strong>Khiên ngưu tử kỵ Ba đậu</strong>).
          </p>
        </div>

        <div className="space-y-6">{trucThuyFiltered.map((h) => renderHerbCard(h))}</div>

        {/* 2 Bảng phân biệt: Đại kích–Cam toại (Slide 39) & Nguyên hoa–Khiên ngưu tử (Slide 45) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-display font-bold text-sm sm:text-base text-[#4A3519]">
              ⚖️ Phân biệt Đại kích vs Cam toại (Slide 39)
            </h4>
            <div className="overflow-x-auto rounded-2xl border-2 border-rose-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-rose-50 text-rose-950">
                    <th className="p-2.5 font-extrabold border-b border-rose-200">Tiêu chí</th>
                    <th className="p-2.5 font-extrabold border-b border-rose-200">Đại kích</th>
                    <th className="p-2.5 font-extrabold border-b border-rose-200">Cam toại</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rose-100 bg-white">
                  {BAI7_COMPARE_DAIKICH_CAMTOAI.map((r, i) => (
                    <tr key={i}>
                      <td className="p-2.5 font-extrabold text-rose-800">{r.criteria}</td>
                      <td className="p-2.5 text-[#4A3519]">{r.daiKich}</td>
                      <td className="p-2.5 text-[#4A3519] font-medium">{r.camToai}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-display font-bold text-sm sm:text-base text-[#4A3519]">
              ⚖️ Phân biệt Nguyên hoa vs Khiên ngưu tử (Slide 45)
            </h4>
            <div className="overflow-x-auto rounded-2xl border-2 border-rose-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-rose-50 text-rose-950">
                    <th className="p-2.5 font-extrabold border-b border-rose-200">Tiêu chí</th>
                    <th className="p-2.5 font-extrabold border-b border-rose-200">Nguyên hoa</th>
                    <th className="p-2.5 font-extrabold border-b border-rose-200">Khiên ngưu tử</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rose-100 bg-white">
                  {BAI7_COMPARE_NGUYENHOA_KHIENNGUU.map((r, i) => (
                    <tr key={i}>
                      <td className="p-2.5 font-extrabold text-rose-800">{r.criteria}</td>
                      <td className="p-2.5 text-[#4A3519]">{r.nguyenHoa}</td>
                      <td className="p-2.5 text-[#4A3519] font-medium">{r.khienNguu}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Bảng so sánh 6 vị Trục thủy (Slide 51) */}
        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519] flex items-center gap-2">
            <Scale className="w-5 h-5 text-rose-600" />
            <span>Bảng So Sánh Tổng Hợp 6 Vị Thuốc Trục Thủy (Slide 51)</span>
          </h3>
          <div className="overflow-x-auto rounded-2xl border-2 border-rose-200">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-rose-50 text-rose-950">
                  <th className="p-3 font-extrabold border-b border-rose-200">Vị thuốc</th>
                  <th className="p-3 font-extrabold border-b border-rose-200">Độc tính</th>
                  <th className="p-3 font-extrabold border-b border-rose-200">Lực trục thủy</th>
                  <th className="p-3 font-extrabold border-b border-rose-200">Kiêng kỵ chung</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rose-100 bg-white">
                {BAI7_COMPARE_6_TRUC_THUY.map((r, i) => (
                  <tr key={i}>
                    <td className="p-3 font-extrabold text-rose-800">{r.herb}</td>
                    <td className="p-3 font-bold text-rose-700">{r.toxicity}</td>
                    <td className="p-3 font-semibold text-[#4A3519]">{r.power}</td>
                    <td className="p-3 text-[#4A3519]">{r.caution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN V & VI: PHỐI NGŨ 9 THỂ BỆNH, BỆNH LÝ HIỆN ĐẠI & XỬ TRÍ NGỘ ĐỘC (SLIDES 52 – 59) ==================== */}
      <section
        id="b7-sec-5"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              V
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 52 – 59 • Vận dụng lâm sàng &amp; Cấp cứu ngộ độc
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Phối Ngũ 9 Thể Bệnh, Bệnh Lý Hiện Đại &amp; Xử Trí Ngộ Độc Thuốc Trục Thủy
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b7sec5')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b7sec5
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b7sec5 ? 'Đã hoàn thành Phần V' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* Bảng phối ngũ 9 thể bệnh (Slides 53–54) */}
        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#F59E0B]" />
            <span>1. Nguyên Tắc Phối Ngũ Theo 9 Thể Bệnh Lâm Sàng (Slides 53 – 54)</span>
          </h3>
          <div className="overflow-x-auto rounded-2xl border-2 border-[#FDE08B]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] text-[#4A3519]">
                  <th className="p-3 font-extrabold border-b border-[#FDE08B]">Thể bệnh lâm sàng</th>
                  <th className="p-3 font-extrabold border-b border-[#FDE08B]">Nhóm thuốc lựa chọn</th>
                  <th className="p-3 font-extrabold border-b border-[#FDE08B]">Vị thuốc / Bài thuốc điển hình</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FEF3C7] bg-white">
                {BAI7_PHOI_NGU_THE_BENH.map((r, idx) => (
                  <tr key={idx} className="hover:bg-[#FFFDF4]">
                    <td className="p-3 font-bold text-[#4A3519]">{r.syndrome}</td>
                    <td className="p-3 font-semibold text-[#7C623B]">{r.groupChoice}</td>
                    <td className="p-3 font-bold text-emerald-800">{r.formula}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bảng Bệnh lý lâm sàng hiện đại (Slides 56–57) */}
        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#F59E0B]" />
            <span>2. Liên Hệ Bài Thuốc &amp; Bệnh Lý Lâm Sàng Hiện Đại (Slides 56 – 57)</span>
          </h3>
          <div className="overflow-x-auto rounded-2xl border-2 border-[#FDE08B]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] text-[#4A3519]">
                  <th className="p-3 font-extrabold border-b border-[#FDE08B]">Vị thuốc</th>
                  <th className="p-3 font-extrabold border-b border-[#FDE08B]">Bài thuốc điển hình liên quan</th>
                  <th className="p-3 font-extrabold border-b border-[#FDE08B]">Bệnh lý / Thể bệnh lâm sàng hiện đại</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FEF3C7] bg-white">
                {BAI7_BENH_LY_HIEN_DAI.map((r, idx) => (
                  <tr key={idx} className="hover:bg-[#FFFDF4]">
                    <td className="p-3 font-extrabold text-[#B45309] whitespace-nowrap">{r.herb}</td>
                    <td className="p-3 font-semibold text-[#4A3519]">{r.formula}</td>
                    <td className="p-3 text-[#4A3519]">{r.disease}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mục 6: Độc tính và nguyên tắc xử trí ngộ độc (Slides 55 & 58–59) */}
        <div id="b7-sec-6" className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm scroll-mt-40">
          <div className="p-5 rounded-3xl bg-rose-50/85 border-2 border-rose-300 space-y-2.5">
            <h4 className="font-display font-extrabold text-base text-rose-900 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
              <span>🚨 Độc Tính &amp; Xử Trí Ngộ Độc Nhóm Trục Thủy (Slide 58)</span>
            </h4>
            <ul className="space-y-1.5 text-rose-950 font-medium">
              <li>
                • <strong>Biểu hiện ngộ độc:</strong> Đau bụng dữ dội, tiêu chảy nhiều nước, nôn, chóng mặt, vã mồ hôi lạnh; nặng: tụt huyết áp, rối loạn điện giải/nhịp tim, suy hô hấp, co giật, hôn mê, tử vong.
              </li>
              <li>
                • <strong>Xử trí ban đầu:</strong> (1) <u>Ngừng thuốc ngay</u>; (2) Trong vài giờ đầu cân nhắc gây nôn / rửa dạ dày, than hoạt; (3) Bù nước – điện giải tích cực; (4) Theo dõi sát huyết động, hô hấp, ý thức → chuyển tuyến/hồi sức cấp cứu ngay khi có dấu hiệu nặng, hỗ trợ chức năng gan thận.
              </li>
              <li className="p-2.5 rounded-xl bg-white border border-rose-300 font-bold text-rose-800">
                🧪 <strong>Vai trò bào chế giảm độc:</strong> Chế giấm (Cam toại, Đại kích, Nguyên hoa) • Chế sương ép bớt dầu (Ba đậu → Ba đậu sương) • Sao chín (Khiên ngưu tử).
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
            <h4 className="font-display font-extrabold text-base text-[#B45309]">
              🎯 Chống Chỉ Định &amp; 6 Điểm Kết Luận Trọng Tâm (Slides 55 &amp; 59)
            </h4>
            <ul className="space-y-1.5 text-[#4A3519] font-medium">
              <li>• <strong>Phụ nữ có thai:</strong> Tuyệt đối CẤM nhóm trục thủy (Ba đậu, Thương lục, Khiên ngưu tử...); thận trọng Đại hoàng, Mang tiêu, Phan tả diệp, Lô hội.</li>
              <li>• <strong>Người cao tuổi, suy nhược, Tỳ Vị hư hàn, trẻ nhỏ:</strong> Ưu tiên Nhuận hạ; nếu cần công hạ phải phối bổ ích (<em>công bổ kiêm thi</em>).</li>
              <li>• <strong>4 cặp phân biệt dễ nhầm:</strong> Đại hoàng–Mang tiêu • Hỏa ma nhân–Mè đen • Đại kích–Cam toại • Nguyên hoa–Khiên ngưu tử.</li>
              <li>• <strong>Nhất bảng sức mạnh &amp; độc tính:</strong> Cam toại mạnh nhất toàn nhóm; nhóm trục thủy và Ba đậu độc tính cao nhất → luôn tuân thủ <strong>“trúng bệnh tức chỉ”</strong>!</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
