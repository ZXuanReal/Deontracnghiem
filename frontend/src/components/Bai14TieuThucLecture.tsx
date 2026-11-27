import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  ZoomIn,
  Image as ImageIcon,
  Sparkles,
  Scale,
  BookOpen,
  Utensils,
} from 'lucide-react';
import {
  BAI14_ALL_HERBS,
  BAI14_COMBINATION_RULES,
  BAI14_MACH_NHA_VS_DAO_NHA,
  Bai14HerbItem,
} from '../data/bai14ThuocTieuThucData';

interface Bai14TieuThucLectureProps {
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

export const Bai14TieuThucLecture: React.FC<Bai14TieuThucLectureProps> = ({
  searchQuery,
  completedSections,
  onToggleSectionComplete,
  onOpenImage,
}) => {
  const filteredHerbs = searchQuery.trim()
    ? BAI14_ALL_HERBS.filter((h) => {
        const q = searchQuery.toLowerCase();
        return (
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
      })
    : BAI14_ALL_HERBS;

  const renderHerbCard = (herb: Bai14HerbItem) => {
    const openHerbModal = () => {
      onOpenImage({
        id: herb.id,
        slideNumber: herb.slideNumber,
        title: `${herb.order}. ${herb.name} (${herb.hanzi})`,
        src: herb.imageSrc,
        section: 'Phần II: 6 Vị Thuốc Tiêu Thực',
        notes: [
          `Tên khoa học: ${herb.scientificName}`,
          `Bộ phận dùng: ${herb.partUsed}`,
          `Tính vị & Quy kinh: ${herb.natureTaste} • Quy kinh: ${herb.meridians}`,
          `Công năng: ${herb.effects.join('; ')}`,
          `Chủ trị: ${herb.indications.join(' ')}`,
          `Liều dùng: ${herb.dosage}`,
          ...(herb.preparation ? [`Bào chế: ${herb.preparation}`] : []),
          ...(herb.contraindications ? [`Kiêng kỵ: ${herb.contraindications}`] : []),
        ],
        examTip: herb.examTip,
      });
    };

    return (
      <div
        key={herb.id}
        id={herb.id}
        className="rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-[#FFFDF4] to-amber-50/45 overflow-hidden shadow-happy-sm transition-all scroll-mt-40"
      >
        <div className="px-5 py-3.5 border-b border-[#FDE08B] bg-gradient-to-r from-[#FFF8DC] via-[#FEF3C7] to-amber-100/70 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="px-3 py-1 rounded-full text-xs font-extrabold text-white bg-[#D97706] shadow-2xs">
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

            {herb.specialNote && (
              <div className="p-3 rounded-2xl bg-amber-50/90 border border-amber-300 text-xs text-[#78350F] font-semibold">
                📌 {herb.specialNote}
              </div>
            )}

            <div className="p-3.5 rounded-2xl bg-[#FFF8DC] border border-[#F59E0B]/70 text-xs text-[#78350F]">
              <p className="font-extrabold text-[#B45309]">🐣 Mẹo nhớ thi Bài 14:</p>
              <p className="mt-0.5 leading-relaxed font-medium">{herb.examTip}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10">
      {/* ==================== PHẦN I: ĐẠI CƯƠNG THUỐC TIÊU THỰC (SLIDES 3 – 7) ==================== */}
      <section
        id="b14-sec-1"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-amber-700 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              I
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 3 – 7 • GV: TS.DS. Khưu Mỹ Lệ
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Đại Cương Thuốc Tiêu Thực, Đặc Điểm Chung &amp; 3 Thể Phối Ngũ
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b14sec1')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b14sec1
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b14sec1 ? 'Đã nắm vững Phần I' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#4A3519]">
          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
            <h3 className="font-display font-extrabold text-base text-[#B45309] flex items-center gap-1.5">
              <Utensils className="w-4 h-4" />
              <span>1. Định nghĩa &amp; Tác dụng (Slides 4 – 5)</span>
            </h3>
            <ul className="space-y-1.5 leading-relaxed">
              <li>
                • <strong>Định nghĩa:</strong> Là vị thuốc giúp tiêu hóa thức ăn <strong>bị ứ trệ (thuộc thực chứng)</strong>. Nếu do tỳ vị hư ảnh hưởng đến tiêu hóa (thuộc hư chứng) thì dùng <strong>thuốc kiện tỳ</strong>.
              </li>
              <li>
                • <strong>Vị trí tác dụng:</strong> Thức ăn đình trệ hoặc gây bệnh ở vị trí nào, thuốc tiêu thực có tác dụng điều trị trực tiếp tại vị trí đó.
              </li>
              <li>
                • <strong>Tác dụng:</strong> Tiêu hóa thức ăn bị ứ trệ + <strong>Khai vị</strong> (ăn uống ngon, trị nhạt miệng không muốn ăn). Lâm sàng: bụng đầy trướng, chướng hơi, buồn nôn, ợ chua, đau bụng và tiêu chảy.
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              🧭 2. Đặc điểm chung (Slide 7)
            </h3>
            <ul className="space-y-1.5 leading-relaxed">
              <li>
                • <strong>6 vị thuốc chính:</strong> Đạo nha, Kê nội kim, Mạch nha, Sơn tra, Thần khúc, La bặc tử.
              </li>
              <li>
                • <strong>Vị:</strong> Chua, mặn hoặc ngọt.
              </li>
              <li>
                • <strong>Tính:</strong> Ấm (ôn) hoặc Bình — <strong>KHÔNG có tính lạnh (hàn)</strong>!
              </li>
              <li>
                • <strong>Quy kinh:</strong> Tỳ và Vị (riêng Sơn tra thêm Can; La bặc tử quy Phế, Tỳ).
              </li>
              <li>
                • <strong>Công năng:</strong> Tiêu thực hóa tích và khai vị nạp/nhập thực.
              </li>
            </ul>
          </div>
        </div>

        {/* 3 Thể phối ngũ lâm sàng (Slide 6) */}
        <div className="rounded-3xl border-2 border-[#FDE08B] bg-[#FFFDF4] p-5 space-y-3">
          <div>
            <h3 className="font-display font-extrabold text-base text-[#4A3519]">
              ⚠️ Chú Ý Khi Sử Dụng &amp; 3 Thể Phối Ngũ Trên Lâm Sàng (Slide 6)
            </h3>
            <p className="text-xs text-[#7C623B] mt-0.5">
              Thuốc tiêu thực là nhóm thuốc <strong>điều trị triệu chứng (phần ngọn)</strong> → Nguyên tắc: <strong>Phải kết hợp với thuốc điều trị nguyên nhân</strong>.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {BAI14_COMBINATION_RULES.map((rule) => (
              <div key={rule.id} className="p-3.5 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                <p className="font-extrabold text-[#B45309]">{rule.condition}</p>
                <p className="font-bold text-emerald-800">⇒ {rule.group}</p>
                <p className="text-[#7C623B]">({rule.herbs})</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PHẦN II: 6 VỊ THUỐC TIÊU THỰC & SO SÁNH MẠCH NHA - ĐẠO NHA ==================== */}
      <section
        id="b14-sec-2"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              II
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 8 – 17 • 6 Vị thuốc tiêu thực thường dùng
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Chi Tiết 6 Vị Thuốc Tiêu Thực &amp; So Sánh Mạch Nha – Đạo Nha
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b14sec2')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b14sec2
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b14sec2 ? 'Đã nắm vững Phần II' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* So sánh Mạch nha & Đạo nha (Slide 10) */}
        <div className="rounded-3xl border-2 border-[#FDE08B] bg-[#FFFDF4] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display font-extrabold text-base text-[#4A3519] flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-[#D97706]" />
              <span>So Sánh Mạch Nha và Đạo Nha ({BAI14_MACH_NHA_VS_DAO_NHA.slideNumber})</span>
            </h3>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-[#B45309] text-xs font-bold">
              {BAI14_MACH_NHA_VS_DAO_NHA.shared}
            </span>
          </div>
          <p className="text-xs text-[#7C623B] font-semibold">{BAI14_MACH_NHA_VS_DAO_NHA.prepNote}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-white border border-amber-200 font-medium text-[#4A3519]">
              {BAI14_MACH_NHA_VS_DAO_NHA.machNha}
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-emerald-200 font-medium text-[#4A3519]">
              {BAI14_MACH_NHA_VS_DAO_NHA.daoNha}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          {filteredHerbs.length > 0 ? (
            filteredHerbs.map(renderHerbCard)
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-4">
              Không tìm thấy vị thuốc Tiêu thực nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>
      </section>

      {/* ==================== PHẦN III: BẢNG TỔNG KẾT 6 VỊ & TÀI LIỆU THAM KHẢO ==================== */}
      <section
        id="b14-sec-3"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-emerald-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              III
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Tổng hợp Bài 14 • Ghi nhớ nhanh theo loại thực tích
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Bảng Tổng Kết Nhanh 6 Vị Thuốc Tiêu Thực
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b14sec3')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b14sec3
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b14sec3 ? 'Đã nắm vững Phần III' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="rounded-3xl border-2 border-[#FDE08B] overflow-hidden">
          <div className="px-5 py-3.5 bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] border-b border-[#FDE08B] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D97706]" />
            <h3 className="font-display font-extrabold text-base text-[#4A3519]">
              Đối Chiếu Nhanh 6 Vị Thuốc Tiêu Thực
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FFFDF4] border-b border-[#FDE08B] text-[#B45309] font-extrabold">
                  <th className="p-3">STT</th>
                  <th className="p-3">Vị thuốc</th>
                  <th className="p-3">Tính vị</th>
                  <th className="p-3">Quy kinh</th>
                  <th className="p-3">Liều</th>
                  <th className="p-3">Điểm nhớ lâm sàng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FEF3C7] bg-white">
                {BAI14_ALL_HERBS.map((h) => (
                  <tr key={h.id} className="hover:bg-[#FFFDF4]">
                    <td className="p-3 font-extrabold text-[#B45309]">#{h.order}</td>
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
