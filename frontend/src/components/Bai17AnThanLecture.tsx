import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  ZoomIn,
  Image as ImageIcon,
  Sparkles,
  Scale,
  Moon,
  Flame,
  Eye,
  Stethoscope,
} from 'lucide-react';
import {
  BAI17_NGU_TANG_THAN,
  BAI17_COMBINATION_NOTES,
  BAI17_CROSSOVER_TABLE,
  BAI17_TRONG_TRAN_HERBS,
  BAI17_DUONG_TAM_HERBS,
  BAI17_ALL_HERBS,
  BAI17_CASE_STUDY,
  Bai17HerbItem,
} from '../data/bai17ThuocAnThanData';

interface Bai17AnThanLectureProps {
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

export const Bai17AnThanLecture: React.FC<Bai17AnThanLectureProps> = ({
  searchQuery,
  completedSections,
  onToggleSectionComplete,
  onOpenImage,
}) => {
  const [revealedCaseAnswers, setRevealedCaseAnswers] = useState<Record<number, boolean>>({});

  const filterHerbs = (list: Bai17HerbItem[]) => {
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

  const trongTranFiltered = filterHerbs(BAI17_TRONG_TRAN_HERBS);
  const duongTamFiltered = filterHerbs(BAI17_DUONG_TAM_HERBS);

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

  const renderHerbCard = (herb: Bai17HerbItem) => {
    const isTrongTran = herb.subGroup === 'trong-tran';
    const borderCls = isTrongTran
      ? 'border-rose-300 bg-gradient-to-br from-[#FFFDF4] to-rose-50/45'
      : 'border-amber-300 bg-gradient-to-br from-[#FFFDF4] to-amber-50/45';
    const headerCls = isTrongTran
      ? 'bg-gradient-to-r from-rose-50 via-[#FFF8DC] to-red-100/70 border-rose-200'
      : 'bg-gradient-to-r from-[#FFF8DC] via-[#FEF3C7] to-amber-100/70 border-[#FDE08B]';
    const badgeCls = isTrongTran ? 'bg-rose-600' : 'bg-[#D97706]';

    const openHerbModal = () => {
      openSlideModal(
        herb.id,
        herb.slideNumber,
        `${herb.order}. ${herb.name} (${herb.hanzi})`,
        herb.imageSrc,
        isTrongTran ? 'Nhóm 1: Trọng trấn an thần' : 'Nhóm 2: Dưỡng tâm an thần',
        [
          `Tên khoa học / Nguồn gốc: ${herb.scientificName}`,
          `Bộ phận dùng: ${herb.partUsed}`,
          `Tính vị & Quy kinh: ${herb.natureTaste} • Quy kinh: ${herb.meridians}`,
          `Tác dụng: ${herb.effects.join('; ')}`,
          `Công dụng chủ trị: ${herb.indications.join(' ')}`,
          `Liều dùng: ${herb.dosage}`,
          ...(herb.preparation ? [`Bào chế / Cách sắc: ${herb.preparation}`] : []),
          ...(herb.contraindications ? [`Chú ý / Kiêng kỵ: ${herb.contraindications}`] : []),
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
                🔬 Bộ phận dùng &amp; Thành phần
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
                  🩺 Công dụng chủ trị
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
                🔥 <strong>Bào chế / Cách sắc:</strong> {herb.preparation}
              </div>
            )}

            {herb.contraindications && (
              <div className="p-3 rounded-2xl bg-rose-50/90 border border-rose-300 text-xs text-rose-900 font-semibold flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Chú ý / Kiêng kỵ:</strong> {herb.contraindications}
                </span>
              </div>
            )}

            {herb.specialNote && (
              <div className="p-3 rounded-2xl bg-amber-50/90 border border-amber-300 text-xs text-[#78350F] font-semibold">
                📌 {herb.specialNote}
              </div>
            )}

            <div className="p-3.5 rounded-2xl bg-[#FFF8DC] border border-[#F59E0B]/70 text-xs text-[#78350F]">
              <p className="font-extrabold text-[#B45309]">🐣 Mẹo nhớ thi Bài 17:</p>
              <p className="mt-0.5 leading-relaxed font-medium">{herb.examTip}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10">
      {/* ==================== PHẦN I: ĐẠI CƯƠNG, NGŨ TẠNG & PHÂN LOẠI (SLIDES 2 – 6) ==================== */}
      <section
        id="b17-sec-1"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              I
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 2 – 6 • GV: ThS.BS.CK2 Trần Minh Quang
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Đại Cương Thuốc An Thần, Ngũ Tạng Tàng Thần &amp; Nguyên Tắc Phối Ngũ
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b17sec1')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b17sec1
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b17sec1 ? 'Đã nắm vững Phần I' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#4A3519]">
          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
            <h3 className="font-display font-extrabold text-base text-[#B45309] flex items-center gap-1.5">
              <Moon className="w-4 h-4" />
              <span>1. Định nghĩa &amp; Trích dẫn kinh điển (Slide 2)</span>
            </h3>
            <p>
              • <strong>Định nghĩa:</strong> Gồm những vị thuốc có tác dụng <strong>an thần định chí</strong>, điều trị các chứng <strong>tâm thần bất an</strong> (hoảng hốt không yên, hồi hộp đánh trống ngực, mất ngủ, hay quên, ngủ mê nhiều, co giật, kích thích, điên cuồng).
            </p>
            <p className="italic text-xs text-[#7C623B]">
              “Ngủ vốn thuộc âm do thần làm chủ, thần yên thì ngủ được, thần không yên thì không ngủ” (Cảnh nhạc toàn thư).
            </p>
            <p className="italic text-xs text-[#7C623B]">
              “Dương khí từ động mà chuyển sang tĩnh thì ngủ, âm khí từ tĩnh mà chuyển sang động thì thức...” (Lâm bội cầm).
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-[#FFFDF4] border-2 border-[#FDE08B] space-y-2">
            <h3 className="font-display font-extrabold text-base text-[#B45309]">
              ⚖️ 2. Phân loại Thực vs Hư &amp; Chú ý Trị ngọn (Slides 4 – 6)
            </h3>
            <p>
              • <strong>Trọng trấn an thần</strong> ⋙ <strong>THỰC CHỨNG</strong> (Hưng phấn → mất ngủ, kinh quý, phiền táo, bất an; Thực nhiệt / Đàm nhiệt).
            </p>
            <p>
              • <strong>Dưỡng tâm an thần</strong> ⋙ <strong>HƯ CHỨNG</strong> (Ức chế → mất ngủ, tâm quý, kiện vong; Âm huyết kém của Tâm, Can, Thận, Tỳ).
            </p>
            <p className="font-bold text-rose-800 text-xs">
              ⚠️ An thần là thuốc <strong>TRỊ NGỌN</strong> → Phải phối hợp thuốc trị gốc:
            </p>
            <ul className="text-xs space-y-0.5 text-[#7C623B]">
              {BAI17_COMBINATION_NOTES.map((note) => (
                <li key={note}>• {note}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Ngũ tạng tàng Thần (Slide 3) */}
        <div className="rounded-3xl border-2 border-[#FDE08B] bg-[#FFFDF4] p-5 space-y-3">
          <h3 className="font-display font-extrabold text-base text-[#4A3519]">
            🧠 Liên Hệ Ngũ Tạng Với Giấc Ngủ (Slide 3: Thần – Hồn – Ý – Phách – Chí)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
            {BAI17_NGU_TANG_THAN.map((item) => (
              <div key={item.organ} className="p-3 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                <p className="font-extrabold text-[#B45309]">{item.organ}</p>
                <p className="text-[#4A3519] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PHẦN II: NHÓM 1 — TRỌNG TRẤN AN THẦN (SLIDES 7 – 18, 34) ==================== */}
      <section
        id="b17-sec-2"
        className="bg-white rounded-3xl border-2 border-rose-200 p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-rose-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              II
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
                Slides 7 – 18 &amp; 34 • Nhóm 01 (Thực chứng / Thực nhiệt)
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Trọng Trấn An Thần (Chu sa – Từ thạch – Long cốt – Trân châu mẫu)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b17sec2')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b17sec2
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b17sec2 ? 'Đã nắm vững Phần II' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50/75 border border-rose-200 text-xs sm:text-sm text-rose-950 space-y-1">
          <p>
            <strong>Đặc điểm chung (Slides 8 – 9):</strong> Khoáng vật hoặc giáp xác, tính <strong>“trầm nặng”</strong> (<em>“trọng giả trấn nhiếp”</em> – nặng làm hết sợ) và tính hàn; dùng trị chứng thực nhiệt.
          </p>
          <p>
            <strong>Chú ý:</strong> Đa phần tính lạnh, quặng/khoáng chất khó tiêu → dùng ngắn ngày + phối thuốc kiện tỳ vị; một số vị có độc; sắc kĩ (khó tan) nhưng <strong>không sắc Chu sa ở nhiệt độ cao</strong>, thường tán bột. (Slide 18 &amp; 34 còn tổng hợp thêm <strong>Mẫu lệ</strong> [sinh cơ] và <strong>Hổ phách</strong> [huyết ứ, tiểu máu, tiểu sỏi]).
          </p>
        </div>

        <div className="space-y-5">
          {trongTranFiltered.length > 0 ? (
            trongTranFiltered.map(renderHerbCard)
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-4">
              Không tìm thấy vị Trọng trấn an thần nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>
      </section>

      {/* ==================== PHẦN III: NHÓM 2 — DƯỠNG TÂM AN THẦN (SLIDES 19 – 33, 35 – 36) ==================== */}
      <section
        id="b17-sec-3"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D97706] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              III
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slides 19 – 33 &amp; 35 – 36 • Nhóm 02 (11 Vị thảo mộc Hư chứng)
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Dưỡng Tâm An Thần (Toan táo nhân → Liên tâm)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b17sec3')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b17sec3
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b17sec3 ? 'Đã nắm vững Phần III' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-amber-50/75 border border-[#FDE08B] text-xs sm:text-sm text-[#4A3519]">
          <p>
            <strong>Cơ chế (Slide 44):</strong> Không dùng chất nặng để đè nén/trấn áp Thần, mà dùng sự <strong>nuôi dưỡng (dưỡng huyết / tư âm / bổ Tâm)</strong> để Thần có nơi trú ngụ và tự an định! (Bảng tổng hợp Slide 36 còn nêu thêm <strong>Phục thần</strong> — Tâm, Tỳ, Thận: mất ngủ hồi hộp do Tâm Tỳ lưỡng hư).
          </p>
        </div>

        <div className="space-y-5">
          {duongTamFiltered.length > 0 ? (
            duongTamFiltered.map(renderHerbCard)
          ) : (
            <p className="text-sm text-[#7C623B] italic text-center py-4">
              Không tìm thấy vị Dưỡng tâm an thần nào khớp với “{searchQuery}”.
            </p>
          )}
        </div>
      </section>

      {/* ==================== PHẦN IV: CHUYÊN ĐỀ GIAO THOA & 5 TẦNG CÔNG NĂNG (SLIDES 37 – 47) ==================== */}
      <section
        id="b17-sec-4"
        className="bg-white rounded-3xl border-2 border-emerald-200 p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-emerald-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              IV
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                Slides 37 – 47 • Tích hợp liên chương An Thần ↔ Bình Can Tiềm Dương
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Chuyên Đề Giao Thoa: Trọng Trấn An Thần ↔ Bình Can Tiềm Dương &amp; 5 Tầng Công Năng
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b17sec4')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b17sec4
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b17sec4 ? 'Đã nắm vững Phần IV' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* Bảng so sánh Slide 41 */}
        <div className="rounded-3xl border-2 border-[#FDE08B] overflow-hidden">
          <div className="px-5 py-3.5 bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] border-b border-[#FDE08B] flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display font-extrabold text-base text-[#4A3519] flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-[#D97706]" />
              <span>Bảng So Sánh Giao Thoa Bình Can Tiềm Dương – An Thần (Slide 41)</span>
            </h3>
            <button
              type="button"
              onClick={() =>
                openSlideModal(
                  'b17-slide-41',
                  'Slide 41',
                  'So sánh 5 vị Bình Can Tiềm Dương – An Thần',
                  '/assets/lectures/thuoc-yhct/bai-17/slide-41.jpg',
                  'Phần IV: Giao thoa An thần – Bình can',
                  ['Xét riêng yêu cầu vừa bình can tiềm dương vừa an thần: Mẫu lệ, Trân châu mẫu, Từ thạch là 3 vị xuất sắc nhất.']
                )
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-[#FDE08B] text-xs font-bold text-[#B45309]"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Xem Slide 41</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FFFDF4] border-b border-[#FDE08B] text-[#B45309] font-extrabold">
                  <th className="p-3">Vị thuốc</th>
                  <th className="p-3">Bình can tiềm dương</th>
                  <th className="p-3">An thần</th>
                  <th className="p-3">Điểm nổi bật</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FEF3C7] bg-white">
                {BAI17_CROSSOVER_TABLE.map((row) => (
                  <tr key={row.herb} className="hover:bg-[#FFFDF4]">
                    <td className="p-3 font-extrabold text-[#4A3519]">{row.herb}</td>
                    <td className="p-3 font-bold text-emerald-700">{row.binhCan}</td>
                    <td className="p-3 font-bold text-rose-700">{row.anThan}</td>
                    <td className="p-3 text-[#4A3519]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-2.5 bg-emerald-50 border-t border-emerald-200 text-xs font-bold text-emerald-900">
            ✨ Xét riêng yêu cầu “vừa bình can tiềm dương vừa an thần”, <strong>Mẫu lệ, Trân châu mẫu, Từ thạch</strong> là 3 vị xuất sắc nhất (Key hinges – Slides 41, 42, 47)!
          </div>
        </div>

        {/* 5 Tầng công năng liên tục (Slide 47) */}
        <div className="rounded-3xl border-2 border-[#FDE08B] bg-[#FFFDF4] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display font-extrabold text-base text-[#4A3519]">
              🌈 Đại Tổng Hợp: 5 Tầng Công Năng Liên Tục (Slide 47)
            </h3>
            <button
              type="button"
              onClick={() =>
                openSlideModal(
                  'b17-slide-47',
                  'Slide 47',
                  'Đại Tổng Hợp: 5 Tầng Công Năng Liên Tục',
                  '/assets/lectures/thuoc-yhct/bai-17/slide-47.jpg',
                  'Phần IV: 5 Tầng Công Năng',
                  ['Dưỡng tâm an thần (Toan táo nhân) → Trọng trấn an thần → Giao thoa Bình can + Trọng trấn (Từ thạch – Mẫu lệ – Trân châu mẫu) → Bình can tiềm dương → Bình can tức phong / Tức phong chỉ kinh.']
                )
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-[#FDE08B] text-xs font-bold text-[#B45309]"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Xem Slide 47</span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 text-xs">
            {[
              { step: '1. Dưỡng tâm an thần', sub: 'Hư chứng, Thần không được nuôi dưỡng', key: 'Key: Toan táo nhân' },
              { step: '2. Trọng trấn an thần', sub: 'Thần bất an, thiên thực kích động', key: 'Chu sa, Long cốt...' },
              { step: '3. Giao thoa Tiềm dương + Trọng trấn', sub: 'Can dương thượng cang kèm Thần bất an', key: 'Key hinges: Từ thạch – Mẫu lệ – Trân châu mẫu' },
              { step: '4. Bình can tiềm dương', sub: 'Can dương thượng cang thuần túy', key: 'Thạch quyết minh, Đại giả thạch' },
              { step: '5. Bình can tức phong / Chỉ kinh', sub: 'Can phong nội động, co giật, nhiệt cực sinh phong', key: 'Câu đằng, Thiên ma, Toàn yết...' },
            ].map((s) => (
              <div key={s.step} className="p-3 rounded-2xl bg-white border border-[#FDE08B] space-y-1">
                <p className="font-extrabold text-[#B45309]">{s.step}</p>
                <p className="text-[#4A3519]">{s.sub}</p>
                <p className="text-[11px] font-bold text-emerald-700">{s.key}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PHẦN V: CASE STUDY (SLIDE 48) & BẢNG TỔNG KẾT 15 VỊ ==================== */}
      <section
        id="b17-sec-5"
        className="bg-white rounded-3xl border-2 border-[#FDE08B] p-6 sm:p-8 shadow-happy space-y-6 scroll-mt-40"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#FEF3C7] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-rose-600 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-happy-sm">
              V
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
                Slide 48 &amp; Tổng hợp toàn bài
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#4A3519]">
                Case Study Lâm Sàng (Slide 48) &amp; Bảng Tổng Kết 15 Vị Thuốc An Thần
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onToggleSectionComplete('b17sec5')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all self-start sm:self-auto ${
              completedSections.b17sec5
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-[#FFFDF4] text-[#7C623B] border-[#FDE08B] hover:bg-[#FFF8DC]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completedSections.b17sec5 ? 'Đã nắm vững Phần V' : 'Đánh dấu đã học'}</span>
          </button>
        </div>

        {/* Case Study Slide 48 */}
        <div className="rounded-3xl border-2 border-amber-300 bg-[#FFFDF4] p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-[#D97706]" />
            <h3 className="font-display font-extrabold text-base text-[#4A3519]">{BAI17_CASE_STUDY.title}</h3>
          </div>
          <p className="p-3.5 rounded-2xl bg-white border border-[#FDE08B] text-xs sm:text-sm text-[#4A3519] leading-relaxed">
            <strong>Bệnh án:</strong> {BAI17_CASE_STUDY.patient}
          </p>
          <div className="space-y-3">
            {BAI17_CASE_STUDY.questions.map((item, idx) => {
              const shown = !!revealedCaseAnswers[idx];
              return (
                <div key={idx} className="p-4 rounded-2xl bg-white border border-[#FDE08B] space-y-2 text-xs sm:text-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <p className="font-bold text-[#4A3519]">{item.q}</p>
                    <button
                      type="button"
                      onClick={() => setRevealedCaseAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-[#FFF8DC] hover:bg-[#FEF3C7] text-[#B45309] border border-[#FDE08B] text-xs font-bold shrink-0 self-start"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{shown ? 'Ẩn gợi ý' : 'Xem gợi ý đáp án'}</span>
                    </button>
                  </div>
                  {shown && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 font-semibold">
                      ✅ {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bảng tổng kết nhanh 15 vị */}
        <div className="rounded-3xl border-2 border-[#FDE08B] overflow-hidden">
          <div className="px-5 py-3.5 bg-gradient-to-r from-[#FFF8DC] to-[#FEF3C7] border-b border-[#FDE08B] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D97706]" />
            <h3 className="font-display font-extrabold text-base text-[#4A3519]">
              Bảng Tổng Kết Nhanh 15 Vị Thuốc An Thần (4 Trọng trấn + 11 Dưỡng tâm)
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
                {BAI17_ALL_HERBS.map((h) => (
                  <tr key={h.id} className="hover:bg-[#FFFDF4]">
                    <td className="p-3 font-bold">
                      <span
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold ${
                          h.subGroup === 'trong-tran'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-[#B45309]'
                        }`}
                      >
                        #{h.order} • {h.subGroup === 'trong-tran' ? 'Trọng trấn' : 'Dưỡng tâm'}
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
      </section>
    </div>
  );
};
