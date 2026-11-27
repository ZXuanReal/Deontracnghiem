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
} from 'lucide-react';
import {
  BAI6_TIEU_THUNG_HERBS,
  BAI6_THONG_LAM_HERBS,
  BAI6_THOAI_HOANG_HERBS,
  BAI6_ALL_HERBS,
  BAI6_COMPARE_LOITHUY_THANHNHIET,
  BAI6_COMPARE_MOCTHONG_THONGTHAO,
  BAI6_COMPARE_KTT_NHANTRAN,
  BAI6_PHOI_NGU_THE_BENH,
  BAI6_BENH_LY_HIEN_DAI,
  Bai6HerbItem,
} from '../data/bai6ThuocLoiThuyTruThapData';

interface Bai6LoiThuyLectureProps {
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

export const Bai6LoiThuyLecture: React.FC<Bai6LoiThuyLectureProps> = ({
  searchQuery,
  completedSections,
  onToggleSectionComplete,
  onOpenImage,
}) => {
  const filterHerbs = (list: Bai6HerbItem[]) => {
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

  const tieuThungFiltered = filterHerbs(BAI6_TIEU_THUNG_HERBS);
  const thongLamFiltered = filterHerbs(BAI6_THONG_LAM_HERBS);
  const thoaiHoangFiltered = filterHerbs(BAI6_THOAI_HOANG_HERBS);

  const renderHerbCard = (herb: Bai6HerbItem) => {
    const isTieuThung = herb.subGroup === 'tieu-thung';
    const isThongLam = herb.subGroup === 'thong-lam';
    const themeBorder = isTieuThung
      ? 'border-sky-200 bg-gradient-to-br from-[#FFFDF4] to-sky-50/40'
      : isThongLam
      ? 'border-emerald-200 bg-gradient-to-br from-[#FFFDF4] to-emerald-50/40'
      : 'border-[#FDE08B] bg-gradient-to-br from-[#FFFDF4] to-amber-50/50';
    const headerBg = isTieuThung
      ? 'bg-gradient-to-r from-sky-50 via-[#FFF8DC] to-cyan-100/70 border-sky-200'
      : isThongLam
      ? 'bg-gradient-to-r from-emerald-50 via-[#FFF8DC] to-teal-100/70 border-emerald-200'
      : 'bg-gradient-to-r from-[#FFF8DC] via-[#FEF3C7] to-amber-100/80 border-[#FDE08B]';
    const badgeColor = isTieuThung
      ? 'bg-sky-600'
      : isThongLam
      ? 'bg-emerald-600'
      : 'bg-[#D97706]';

    const openHerbModal = () =>
      onOpenImage({
        id: herb.id,
        slideNumber: herb.slideNumber,
        title: `${herb.order}. ${herb.name} (${herb.hanzi} – ${herb.pinyin})`,
        src: herb.imageSrc,
        section:
          herb.subGroup === 'tieu-thung'
            ? 'Nhóm 1: Thuốc Lợi thủy tiêu thũng'
            : herb.subGroup === 'thong-lam'
            ? 'Nhóm 2: Thuốc Lợi thủy thông lâm'
            : 'Nhóm 3: Thuốc Lợi thấp thoái hoàng',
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
              ⚖️ {herb.dosage.split(';')[0]}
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
              className="max-h-[260px] w-auto object-contain rounded-xl group-hover:scale-[1.03] transition-transform"
              loading="lazy"
            />
            <span className="mt-2 text-[11px] font-bold text-[#7C623B] flex items-center gap-1">
              <ImageIcon className="w-3 h-3 text-[#F59E0B]" />
              <span>Ảnh dược liệu gốc từ {herb.slideNumber} (Nhấn phóng to)</span>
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
              <div className="p-3 rounded-2xl bg-rose-50/85 border border-rose-200 text-xs text-rose-900 font-semibold flex items-start gap-2">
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
              <p className="font-extrabold text-[#B45309]">🐣 Mẹo nhớ thi Bài 6:</p>
              <p className="mt-0.5 leading-relaxed font-medium">{herb.examTip}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10">
      {/* ==================== PHẦN I: ĐẠI CƯƠNG & PHÂN BIỆT LỢI THỦY VS THANH NHIỆT (SLIDES 4 – 6) ==================== */}
      <section
        id="b6-sec-1"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              I
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 4 – 6 • Nền tảng lý luận
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Đại Cương Thuốc Lợi Thủy Trừ Thấp &amp; Phân Biệt Với Thuốc Thanh Nhiệt
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b6sec1')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b6sec1
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b6sec1 ? 'Đã nắm vững Phần I' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#4A3519]">
          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              💧 1. Định nghĩa, Tính vị – Quy kinh &amp; Cơ chế YHCT (Slide 4)
            </h3>
            <ul className="space-y-1.5 leading-relaxed">
              <li>
                • <strong>Định nghĩa:</strong> Thông lợi đường thủy, thấm tiết thủy thấp là công năng chủ yếu.
              </li>
              <li>
                • <strong>Tính vị – Quy kinh:</strong> Phần lớn vị <strong>ngọt, nhạt</strong> hoặc <strong>đắng</strong>; quy kinh <strong>Bàng quang, Tiểu trường, Thận, Tỳ</strong>.
              </li>
              <li className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 font-bold text-rose-900">
                • <strong>Cơ chế YHCT (Trọng tâm chữ đỏ Slide 4):</strong> “Nhạt thì thấm lợi, đắng thì giáng tiết; tác dụng có xu hướng ĐI XUỐNG”.
              </li>
              <li>
                • <strong>Chủ trị:</strong> Thủy thũng, tiểu bất lợi, tiết tả, đàm ẩm, lâm chứng, hoàng đản, thấp sang, đới hạ.
              </li>
              <li>
                • <strong>Dược lý hiện đại:</strong> Lợi niệu, kháng khuẩn, lợi mật, bảo vệ gan, hạ áp, hạ mỡ máu.
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2.5">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              🧭 2. Phân loại 3 nhóm &amp; Nguyên tắc phối ngũ (Slide 5)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="p-2.5 rounded-2xl bg-sky-50 border border-sky-200 text-center">
                <p className="font-extrabold text-sky-800 text-xs">1. Lợi thủy tiêu thũng</p>
                <p className="text-[11px] text-[#4A3519] mt-0.5">4 vị: Phục linh, Ý dĩ nhân, Trạch tả, Ngọc mễ tu</p>
              </div>
              <div className="p-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                <p className="font-extrabold text-emerald-800 text-xs">2. Lợi thủy thông lâm</p>
                <p className="text-[11px] text-[#4A3519] mt-0.5">5 vị: Xa tiền tử, Mộc thông, Thông thảo, Đăng tâm thảo, Tỳ giải</p>
              </div>
              <div className="p-2.5 rounded-2xl bg-amber-50 border border-amber-300 text-center">
                <p className="font-extrabold text-[#B45309] text-xs">3. Lợi thấp thoái hoàng</p>
                <p className="text-[11px] text-[#4A3519] mt-0.5">2 vị: Nhân trần, Kim tiền thảo</p>
              </div>
            </div>
            <ul className="space-y-1 text-xs sm:text-sm pt-1">
              <li>• Kèm <strong>Biểu chứng</strong> → phối thuốc tuyên Phế giải biểu.</li>
              <li>• Kèm <strong>Tỳ Thận dương hư</strong> → phối thuốc ôn bổ (ôn dương hóa khí).</li>
              <li>• Kèm <strong>Thấp nhiệt</strong> → phối thuốc thanh nhiệt.</li>
              <li>• Kèm <strong>Khí trệ</strong> → phối thuốc hành khí.</li>
            </ul>
            <div className="p-2.5 rounded-xl bg-amber-100/75 border border-amber-300 text-xs font-bold text-[#78350F]">
              ⚠️ <strong>Thận trọng chung:</strong> Âm hư tân dịch hao tổn, Thận hư di tinh di niệu, phụ nữ có thai.
            </div>
          </div>
        </div>

        {/* Bảng phân biệt Lợi thủy trừ thấp vs Thanh nhiệt (Slide 6) */}
        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519] flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#F59E0B]" />
            <span>Bảng Phân Biệt: Thuốc Lợi Thủy Trừ Thấp vs Thuốc Thanh Nhiệt (Slide 6)</span>
          </h3>
          <div className="overflow-x-auto rounded-2xl border-2 border-[#FDE08B]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] text-[#4A3519]">
                  <th className="p-3 font-extrabold border-b border-[#FDE08B] w-1/5">Tiêu chí</th>
                  <th className="p-3 font-extrabold border-b border-[#FDE08B] text-sky-900">Thuốc Lợi thủy trừ thấp</th>
                  <th className="p-3 font-extrabold border-b border-[#FDE08B] text-rose-900">Thuốc Thanh nhiệt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FEF3C7] bg-white">
                {BAI6_COMPARE_LOITHUY_THANHNHIET.map((row, i) => (
                  <tr key={i} className="hover:bg-[#FFFDF4]">
                    <td className="p-3 font-extrabold text-[#B45309]">{row.criteria}</td>
                    <td className="p-3 text-[#4A3519] font-medium">{row.loiThuy}</td>
                    <td className="p-3 text-[#4A3519] font-medium">{row.thanhNhiet}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN II: THUỐC LỢI THỦY TIÊU THŨNG (4 VỊ • SLIDES 7 – 18) ==================== */}
      <section
        id="b6-sec-2"
        className="bg-white rounded-3xl border-2 border-sky-200 p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-sky-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              II
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700">
                Slides 7 – 18 • 4 Vị thuốc trọng tâm
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Thuốc Lợi Thủy Tiêu Thũng (Phục linh – Ý dĩ nhân – Trạch tả – Ngọc mễ tu)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b6sec2')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b6sec2
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b6sec2 ? 'Đã học xong 4 vị Tiêu thũng' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200 text-xs sm:text-sm text-[#4A3519]">
          <strong>Đặc điểm chung (Slide 8):</strong> Phần lớn vị <strong>ngọt nhạt</strong>, tính <strong>bình hoặc hơi hàn</strong> → thấm tiết thủy thấp, lợi tiểu, tiêu thũng. Chủ trị: <strong>thủy thũng, tiểu tiện bất lợi, tiết tả, đàm ẩm</strong>.
        </div>

        <div className="space-y-6">
          {tieuThungFiltered.map((h) => renderHerbCard(h))}
        </div>

        {/* Ảnh đối chiếu Phục linh vs Thổ phục linh (Slide 12) */}
        <div className="rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] overflow-hidden shadow-happy-sm p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h4 className="font-display font-extrabold text-sm sm:text-base text-[#B45309]">
              🔍 Slide 11 – 12: Phân biệt trực quan Bạch Phục Linh (Trái) vs Thổ Phục Linh (Phải)
            </h4>
            <button
              type="button"
              onClick={() =>
                onOpenImage({
                  id: 'b6-slide12-compare',
                  slideNumber: 'Slides 11 – 12',
                  title: 'Phân biệt Bạch Phục Linh – Xích Phục Linh – Thổ Phục Linh',
                  src: '/assets/lectures/thuoc-yhct/bai-6/slide-12-phuc-linh-vs-tho-phuc-linh.png',
                  section: 'Nhóm 1: Thuốc Lợi thủy tiêu thũng',
                  notes: [
                    'Bạch phục linh (bên trái): Nấm Poria cocos trắng xốp → Thuộc nhóm LỢI THỦY TRỪ THẤP (kiện Tỳ, an thần).',
                    'Xích phục linh: Cùng nấm Poria cocos nhưng lớp thịt màu hồng/nâu đỏ sát vỏ → Thiên thanh lợi thấp nhiệt.',
                    'Thổ phục linh (bên phải): Rễ cây Smilax glabra (họ Bách hợp) màu nâu đỏ → KHÁC HOÀN TOÀN nguồn gốc, thuộc nhóm THANH NHIỆT GIẢI ĐỘC (trị nhiệt tý, giang mai, ghẻ lở)!',
                  ],
                })
              }
              className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-white border border-[#FDE08B] text-xs font-bold text-[#B45309]"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Phóng to</span>
            </button>
          </div>
          <img
            src="/assets/lectures/thuoc-yhct/bai-6/slide-12-phuc-linh-vs-tho-phuc-linh.png"
            alt="So sánh Bạch Phục linh và Thổ Phục linh"
            className="w-full max-h-[300px] object-contain rounded-2xl bg-white border border-[#F7E3A3] p-2"
            loading="lazy"
          />
        </div>
      </section>

      {/* ==================== PHẦN III: THUỐC LỢI THỦY THÔNG LÂM (5 VỊ • SLIDES 19 – 31) ==================== */}
      <section
        id="b6-sec-3"
        className="bg-white rounded-3xl border-2 border-emerald-200 p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-emerald-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              III
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                Slides 19 – 31 • 5 Vị thuốc trọng tâm
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Thuốc Lợi Thủy Thông Lâm (Xa tiền tử – Mộc thông – Thông thảo – Đăng tâm thảo – Tỳ giải)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b6sec3')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b6sec3
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b6sec3 ? 'Đã học xong 5 vị Thông lâm' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs sm:text-sm text-[#4A3519]">
          <strong>Đặc điểm chung (Slide 20):</strong> Phần lớn vị <strong>đắng hàn</strong>, hoặc <strong>ngọt nhạt hàn</strong> → giỏi thanh lợi thấp nhiệt hạ tiêu. Chủ trị: <strong>nhiệt lâm, huyết lâm, thạch lâm, cao lâm</strong>.
        </div>

        <div className="space-y-6">
          {thongLamFiltered.map((h) => renderHerbCard(h))}
        </div>

        {/* Slide 22: Kể tên các vị thuốc trong hình nồi nước sâm */}
        <div className="rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] p-5 space-y-3">
          <h4 className="font-display font-extrabold text-base text-[#B45309]">
            🍵 Hoạt động nhận diện Slide 22: “Kể tên các vị thuốc trong hình” (Mâm nguyên liệu nước sâm)
          </h4>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <img
              src="/assets/lectures/thuoc-yhct/bai-6/slide-22-ke-ten-vi-thuoc.png"
              alt="Slide 22 kể tên các vị thuốc trong hình"
              className="lg:col-span-7 w-full max-h-[280px] object-contain rounded-2xl bg-white border border-[#F7E3A3] p-2 cursor-zoom-in"
              onClick={() =>
                onOpenImage({
                  id: 'b6-slide22',
                  slideNumber: 'Slide 22',
                  title: 'Kể tên các vị thuốc lợi thủy / thanh nhiệt trong hình nồi nước sâm',
                  src: '/assets/lectures/thuoc-yhct/bai-6/slide-22-ke-ten-vi-thuoc.png',
                  section: 'Nhóm 2: Thuốc Lợi thủy thông lâm',
                  notes: [
                    'Ngọc mễ tu (Râu ngô): Khối sợi vàng nhạt ở chính giữa.',
                    'Xa tiền thảo (Cây Mã đề): Bó lá xanh phía dưới giữa.',
                    'Bạch mao căn (Rễ cỏ tranh): Bó rễ trắng ở góc dưới bên phải.',
                    'Các vị thanh nhiệt giải khát đi kèm: Mía lau, Lá dứa, La hán quả, Hải tảo (Rong biển), Lá thuốc dòi, Đường phèn.',
                  ],
                })
              }
            />
            <div className="lg:col-span-5 p-4 rounded-2xl bg-white border border-[#FDE08B] text-xs sm:text-sm text-[#4A3519] space-y-1.5">
              <p className="font-extrabold text-emerald-800">✅ Đáp án các vị thuốc trong mâm:</p>
              <p>• <strong>Ngọc mễ tu (Râu ngô)</strong> – chính giữa</p>
              <p>• <strong>Xa tiền thảo (Mã đề)</strong> – bó lá xanh phía dưới giữa</p>
              <p>• <strong>Bạch mao căn (Rễ cỏ tranh)</strong> – bó rễ trắng góc dưới phải</p>
              <p>• <strong>Mía lau</strong> (3 khúc phải) • <strong>Lá dứa</strong> (trái)</p>
              <p>• <strong>La hán quả</strong> (quả tròn nâu) • <strong>Hải tảo / Rong biển</strong> (gói trắng)</p>
              <p>• <strong>Lá thuốc dòi</strong> (lá tím nâu dưới trái) • <strong>Đường phèn</strong></p>
            </div>
          </div>
        </div>

        {/* Bảng so sánh Mộc thông vs Thông thảo (Slide 27) */}
        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519] flex items-center gap-2">
            <Scale className="w-5 h-5 text-emerald-600" />
            <span>Bảng So Sánh: Mộc Thông vs Thông Thảo (Slide 27)</span>
          </h3>
          <div className="overflow-x-auto rounded-2xl border-2 border-emerald-200">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-emerald-50 text-emerald-950">
                  <th className="p-3 font-extrabold border-b border-emerald-200 w-1/5">Tiêu chí</th>
                  <th className="p-3 font-extrabold border-b border-emerald-200">Mộc thông (木通)</th>
                  <th className="p-3 font-extrabold border-b border-emerald-200">Thông thảo (通草)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-100 bg-white">
                {BAI6_COMPARE_MOCTHONG_THONGTHAO.map((r, idx) => (
                  <tr key={idx}>
                    <td className="p-3 font-extrabold text-emerald-800">{r.criteria}</td>
                    <td className="p-3 text-[#4A3519] font-medium">{r.mocThong}</td>
                    <td className="p-3 text-[#4A3519] font-medium">{r.thongThao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN IV: THUỐC LỢI THẤP THOÁI HOÀNG (2 VỊ • SLIDES 32 – 40) ==================== */}
      <section
        id="b6-sec-4"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              IV
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 32 – 40 • 2 Vị thuốc trọng tâm
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Thuốc Lợi Thấp Thoái Hoàng (Nhân trần – Kim tiền thảo)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b6sec4')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b6sec4
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b6sec4 ? 'Đã học xong 2 vị Thoái hoàng' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-[#FFF8DC] border border-[#FDE08B] text-xs sm:text-sm text-[#4A3519]">
          <strong>Đặc điểm chung (Slide 33):</strong> Phần lớn vị <strong>đắng hàn</strong>, chủ yếu vào các kinh <strong>Tỳ, Vị, Can, Đởm</strong>. Chủ trị: <strong>hoàng đản thấp nhiệt, mắt vàng, thân vàng, tiểu vàng</strong>.
        </div>

        <div className="space-y-6">
          {thoaiHoangFiltered.map((h) => renderHerbCard(h))}
        </div>

        {/* Bảng so sánh Kim tiền thảo vs Nhân trần (Slide 40) */}
        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519] flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#F59E0B]" />
            <span>Bảng So Sánh 2 Vị Lợi Thấp Thoái Hoàng: Kim Tiền Thảo vs Nhân Trần (Slide 40)</span>
          </h3>
          <div className="overflow-x-auto rounded-2xl border-2 border-[#FDE08B]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] text-[#4A3519]">
                  <th className="p-3 font-extrabold border-b border-[#FDE08B] w-1/5">Tiêu chí</th>
                  <th className="p-3 font-extrabold border-b border-[#FDE08B] text-emerald-900">Kim tiền thảo (Sở trường: BÀI THẠCH)</th>
                  <th className="p-3 font-extrabold border-b border-[#FDE08B] text-[#B45309]">Nhân trần (Sở trường: THOÁI HOÀNG)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FEF3C7] bg-white">
                {BAI6_COMPARE_KTT_NHANTRAN.map((r, idx) => (
                  <tr key={idx}>
                    <td className="p-3 font-extrabold text-[#B45309]">{r.criteria}</td>
                    <td className="p-3 text-[#4A3519] font-medium">{r.kimTienThao}</td>
                    <td className="p-3 text-[#4A3519] font-medium">{r.nhanTran}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==================== PHẦN V: NGUYÊN TẮC PHỐI NGŨ, BỆNH LÝ HIỆN ĐẠI & AN TOÀN (SLIDES 41 – 47) ==================== */}
      <section
        id="b6-sec-5"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              V
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 41 – 47 • Vận dụng lâm sàng &amp; Tổng kết
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Nguyên Tắc Phối Ngũ Theo Thể Bệnh, Bệnh Lý Hiện Đại &amp; Chống Chỉ Định
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b6sec5')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b6sec5
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b6sec5 ? 'Đã hoàn thành Phần V' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* Bảng 13 Thể bệnh phối ngũ (Slides 42–43) */}
        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#F59E0B]" />
            <span>1. Nguyên Tắc Phối Ngũ Theo 13 Thể Bệnh Lâm Sàng (Slides 42 – 43)</span>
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
                {BAI6_PHOI_NGU_THE_BENH.map((item, idx) => (
                  <tr key={idx} className="hover:bg-[#FFFDF4]">
                    <td className="p-3 font-bold text-[#4A3519]">{item.syndrome}</td>
                    <td className="p-3 text-[#7C623B] font-semibold">{item.groupChoice}</td>
                    <td className="p-3 font-bold text-emerald-800">{item.formula}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bảng Bài thuốc & Bệnh lý lâm sàng hiện đại (Slides 44–45) */}
        <div className="space-y-2.5">
          <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#F59E0B]" />
            <span>2. Liên Hệ Bài Thuốc &amp; Bệnh Lý Lâm Sàng Hiện Đại Của 11 Vị Thuốc (Slides 44 – 45)</span>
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
                {BAI6_BENH_LY_HIEN_DAI.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#FFFDF4]">
                    <td className="p-3 font-extrabold text-[#B45309] whitespace-nowrap">{row.herb}</td>
                    <td className="p-3 font-semibold text-[#4A3519]">{row.formula}</td>
                    <td className="p-3 text-[#4A3519]">{row.modernDisease}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bảng tóm tắt 11 vị thuốc */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-5 rounded-3xl bg-rose-50/75 border-2 border-rose-200 space-y-2">
            <h4 className="font-display font-extrabold text-base text-rose-900 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
              <span>Chống chỉ định – Thận trọng khi dùng (Slide 46)</span>
            </h4>
            <ul className="space-y-1.5 text-rose-950 font-medium">
              <li>• <strong>Phụ nữ có thai:</strong> Thận trọng với các vị hoạt lợi mạnh (Ý dĩ nhân, Xa tiền tử, Mộc thông, Thông thảo).</li>
              <li>• <strong>Âm hư tân dịch hao tổn:</strong> Dễ hao thương tân dịch → cần phối dưỡng âm sinh tân khi dùng.</li>
              <li>• <strong>Thận hư di tinh, di niệu:</strong> Thận trọng với các vị thẩm lợi mạnh (Phục linh, Trạch tả, Xa tiền tử, Tỳ giải).</li>
              <li className="p-2 rounded-xl bg-white border border-rose-300 font-bold text-rose-800">
                ⚠️ <strong>An toàn dược liệu:</strong> Tuyệt đối KHÔNG nhầm <u>Mộc thông</u> (Akebia – an toàn) với <u>Quan mộc thông</u> (Aristolochia – độc thận, đã bị cấm)!
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
            <h4 className="font-display font-extrabold text-base text-[#B45309]">
              🎯 Tổng Kết Cốt Lõi Bài 6 (Slide 47)
            </h4>
            <ul className="space-y-1.5 text-[#4A3519] font-medium">
              <li>• <strong>3 phân nhóm rõ rệt:</strong> Lợi thủy tiêu thũng (4 vị) – Lợi thủy thông lâm (5 vị) – Lợi thấp thoái hoàng (2 vị).</li>
              <li>• <strong>11 vị thuốc trọng tâm ({BAI6_ALL_HERBS.length} vị):</strong> Nắm chắc tính vị, quy kinh, công năng đặc hiệu, liều dùng và cách bào chế (Ý dĩ sống vs sao, Trạch tả chích muối, Xa tiền tử cho túi lọc, Kim tiền thảo liều cao 15–60g).</li>
              <li>• <strong>Chìa khóa lâm sàng:</strong> Biện chứng phối ngũ đúng thể bệnh (Ngũ linh tán, Bát chính tán, Đạo xích tán, Tỳ giải phân thanh ẩm, Nhân trần cao thang / tứ nghịch thang).</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
