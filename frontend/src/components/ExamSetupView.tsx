import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Layers,
  Shuffle,
  Filter,
  Sparkles,
  Play,
  CheckCircle2,
  AlertTriangle,
  SlidersHorizontal,
  Info,
  Check,
  RefreshCw,
  Home,
} from 'lucide-react';
import {
  Chapter,
  CustomQuota,
  ExamAttempt,
  GenerateExamResponse,
  Subject,
} from '../types/quiz';
import { QUESTION_LEVEL_CONFIG } from '../utils/formatters';
import { generateExam, GenerateExamPayload } from '../services/api';
import { HappyBadgeIcon } from './KittyDecorations';

interface ExamSetupViewProps {
  subjects?: Subject[];
  currentSubject?: Subject | null;
  onSelectSubject?: (sub: Subject) => void;
  chapters: Chapter[];
  loadingChapters: boolean;
  chapterError: string | null;
  onRetryChapters: () => void;
  onExamStarted: (attempt: ExamAttempt) => void;
  hasInProgressExam: boolean;
  onResumeExam: () => void;
  initialMode?: 'chapter' | 'comprehensive';
  initialChapterId?: number | null;
  onGoHome?: () => void;
}

const QUESTION_COUNT_PRESETS: Array<{ value: number | 'all'; label: string }> = [
  { value: 10, label: '10 câu' },
  { value: 20, label: '20 câu' },
  { value: 30, label: '30 câu' },
  { value: 40, label: '40 câu' },
  { value: 50, label: '50 câu' },
  { value: 'all', label: 'Tất cả câu phù hợp' },
];

export const ExamSetupView: React.FC<ExamSetupViewProps> = ({
  subjects = [],
  currentSubject,
  onSelectSubject,
  chapters,
  loadingChapters,
  chapterError,
  onRetryChapters,
  onExamStarted,
  hasInProgressExam,
  onResumeExam,
  initialMode = 'chapter',
  initialChapterId = null,
  onGoHome,
}) => {
  // Mode: 'chapter' (Luyện tập theo chương) | 'comprehensive' (Làm đề tổng hợp)
  const [examMode, setExamMode] = useState<'chapter' | 'comprehensive'>(initialMode);
  const defaultQuestionCount =
    currentSubject?.code === 'thuoc' && examMode === 'chapter' ? 50 : 40;

  // Selected chapter for Chapter Mode
  const [selectedChapterId, setSelectedChapterId] = useState<number | null>(
    initialChapterId ?? chapters[0]?.id ?? null
  );

  React.useEffect(() => {
    setExamMode(initialMode);
  }, [initialMode]);

  React.useEffect(() => {
    if (initialChapterId != null) {
      setSelectedChapterId(initialChapterId);
    }
  }, [initialChapterId]);

  // Selected chapters for Comprehensive Mode (empty = all active chapters)
  const [selectedCompChapterIds, setSelectedCompChapterIds] = useState<number[]>([]);

  // Level filter settings
  // Mặc định tắt chế độ lọc để đề lấy đủ câu của chương.
  const [filterEnabled, setFilterEnabled] = useState<boolean>(false);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([
    'recognition',
    'understanding',
  ]);

  // Keep the 40-question default for existing subjects; Thuốc has 50 questions per chapter.
  const [questionCount, setQuestionCount] = useState<number | 'all'>(defaultQuestionCount);
  const [customCountInput, setCustomCountInput] = useState<string>(String(defaultQuestionCount));
  const [isCustomCount, setIsCustomCount] = useState<boolean>(false);

  React.useEffect(() => {
    setQuestionCount(defaultQuestionCount);
    setCustomCountInput(String(defaultQuestionCount));
    setIsCustomCount(false);
  }, [defaultQuestionCount]);

  // Shuffle questions (Mặc định bật theo yêu cầu 4.4 & 5.1)
  const [shuffle, setShuffle] = useState<boolean>(true);

  // Comprehensive custom quota (5.2: Ví dụ 15 Nhận biết, 10 Thông hiểu, 10 Vận dụng, 5 Vận dụng cao)
  const [useCustomQuota, setUseCustomQuota] = useState<boolean>(false);
  const [customQuota, setCustomQuota] = useState<CustomQuota>({
    recognition: 15,
    understanding: 10,
    application: 10,
    advanced_application: 5,
  });

  // Loading & Error & Shortage Modal state
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [shortageModal, setShortageModal] = useState<{
    response: GenerateExamResponse;
    pendingPayload: GenerateExamPayload;
  } | null>(null);

  // Sync selectedChapterId and selectedCompChapterIds when chapters or subject changes
  React.useEffect(() => {
    if (chapters.length > 0) {
      if (selectedChapterId === null || !chapters.some((c) => c.id === selectedChapterId)) {
        setSelectedChapterId(chapters[0].id);
      }
      const validCompIds = selectedCompChapterIds.filter((id) =>
        chapters.some((c) => c.id === id)
      );
      if (validCompIds.length === 0) {
        setSelectedCompChapterIds(chapters.map((c) => c.id));
      } else if (validCompIds.length !== selectedCompChapterIds.length) {
        setSelectedCompChapterIds(validCompIds);
      }
    }
  }, [chapters, selectedChapterId, selectedCompChapterIds]);

  // Auto-set default customQuota according to subject structure (10-10-10-10 for Châm cứu 1, 15-10-10-5 for Dược lý)
  React.useEffect(() => {
    if (currentSubject?.code === 'cham-cuu1') {
      setCustomQuota({
        recognition: 10,
        understanding: 10,
        application: 10,
        advanced_application: 10,
      });
    } else {
      setCustomQuota({
        recognition: 15,
        understanding: 10,
        application: 10,
        advanced_application: 5,
      });
    }
  }, [currentSubject?.code]);

  const activeChapter = useMemo(
    () => chapters.find((c) => c.id === selectedChapterId) || chapters[0] || null,
    [chapters, selectedChapterId]
  );

  // Calculate available questions based on current selection
  const availabilityStats = useMemo(() => {
    const sourceChapters =
      examMode === 'chapter'
        ? activeChapter
          ? [activeChapter]
          : []
        : chapters.filter(
            (c) =>
              selectedCompChapterIds.length === 0 ||
              selectedCompChapterIds.includes(c.id)
          );

    const byType: Record<string, number> = {
      recognition: 0,
      understanding: 0,
      application: 0,
      advanced_application: 0,
    };

    let totalAll = 0;
    for (const ch of sourceChapters) {
      totalAll += ch.total_questions;
      byType.recognition += ch.counts_by_type.recognition || 0;
      byType.understanding += ch.counts_by_type.understanding || 0;
      byType.application += ch.counts_by_type.application || 0;
      byType.advanced_application += ch.counts_by_type.advanced_application || 0;
    }

    let matchingCount = totalAll;
    if (filterEnabled) {
      matchingCount = selectedTypes.reduce((acc, t) => acc + (byType[t] || 0), 0);
    }

    return {
      totalAll,
      byType,
      matchingCount,
      sourceChapterCount: sourceChapters.length,
    };
  }, [examMode, activeChapter, chapters, selectedCompChapterIds, filterEnabled, selectedTypes]);

  const toggleLevelType = (typeKey: string) => {
    setErrorMsg(null);
    setSelectedTypes((prev) =>
      prev.includes(typeKey) ? prev.filter((t) => t !== typeKey) : [...prev, typeKey]
    );
  };

  const toggleCompChapter = (chId: number) => {
    setErrorMsg(null);
    setSelectedCompChapterIds((prev) =>
      prev.includes(chId) ? prev.filter((id) => id !== chId) : [...prev, chId]
    );
  };

  const handleStartExam = async (overrideChapterId?: number, allowPartial = false) => {
    setErrorMsg(null);

    const targetChapterId = overrideChapterId ?? selectedChapterId ?? chapters[0]?.id;
    if (examMode === 'chapter' && !targetChapterId) {
      setErrorMsg('Vui lòng chọn một chương bài học để bắt đầu.');
      return;
    }

    if (
      examMode === 'comprehensive' &&
      selectedCompChapterIds.length === 0
    ) {
      setErrorMsg('Vui lòng chọn ít nhất một chương nguồn cho đề tổng hợp.');
      return;
    }

    if (filterEnabled && selectedTypes.length === 0) {
      setErrorMsg(
        'Bạn đang BẬT chế độ lọc mức độ nhưng chưa chọn mức độ nào. Hãy chọn ít nhất 1 mức độ (ví dụ: Nhận biết hoặc Thông hiểu) hoặc TẮT chế độ lọc mức độ.'
      );
      return;
    }

    let resolvedCount: number | 'all' = questionCount;
    if (isCustomCount) {
      const parsed = parseInt(customCountInput, 10);
      if (isNaN(parsed) || parsed < 1) {
        setErrorMsg('Số lượng câu hỏi tùy chỉnh phải lớn hơn 0.');
        return;
      }
      resolvedCount = parsed;
    }

    const payload: GenerateExamPayload = {
      subject_id: currentSubject?.id,
      exam_mode: examMode,
      chapter_id: examMode === 'chapter' ? Number(targetChapterId) : undefined,
      chapter_ids:
        examMode === 'comprehensive' ? selectedCompChapterIds : undefined,
      filter_enabled: filterEnabled,
      selected_types: filterEnabled ? selectedTypes : [],
      question_count: resolvedCount,
      shuffle,
      use_custom_quota: examMode === 'comprehensive' ? useCustomQuota : false,
      custom_quota:
        examMode === 'comprehensive' && useCustomQuota ? customQuota : null,
      allow_partial: allowPartial,
    };

    try {
      setSubmitting(true);
      const res = await generateExam(payload);

      if (res.status === 'shortage') {
        setShortageModal({ response: res, pendingPayload: payload });
        return;
      }

      if (res.status === 'created' && res.attempt) {
        setShortageModal(null);
        onExamStarted(res.attempt);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Không thể khởi tạo đề thi.');
    } finally {
      setSubmitting(false);
    }
  };

  const totalCustomQuota =
    (customQuota.recognition || 0) +
    (customQuota.understanding || 0) +
    (customQuota.application || 0) +
    (customQuota.advanced_application || 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Welcome Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#FFF8DC] via-[#FEF3C7] to-[#FDE08B]/60 border border-[#FDE08B] p-6 sm:p-8 shadow-happy">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              {onGoHome && (
                <button
                  type="button"
                  onClick={onGoHome}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white hover:bg-[#FFFDF4] border border-[#F59E0B] text-xs font-bold text-[#F59E0B] shadow-sm transition-all"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Về Trang chủ</span>
                </button>
              )}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-[#FDE08B] text-xs font-semibold text-[#F59E0B]">
                <span>🐣 Môn: {currentSubject?.name || 'Dược lý'} {currentSubject?.icon || '💊'}</span>
                <span>•</span>
                <span>Ngân hàng câu hỏi chuẩn hóa</span>
              </div>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#4A3519] leading-tight">
              Luyện thi môn {currentSubject?.name || 'Dược lý'}! 🐣
            </h1>
            <p className="text-sm sm:text-base text-[#7C623B] leading-relaxed">
              Chọn <strong className="text-[#4A3519]">Luyện tập theo chương</strong> để nắm chắc từng bài học hoặc thử sức với{' '}
              <strong className="text-[#4A3519]">Đề kiểm tra tổng hợp 40 câu</strong> từ ngân hàng câu hỏi môn {currentSubject?.name || 'Dược lý'}.
            </p>
            {subjects.length > 1 && onSelectSubject && (
              <div className="flex items-center gap-2 pt-1 flex-wrap">
                <span className="text-xs font-bold text-[#7C623B]">Chuyển môn khác:</span>
                {subjects.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => onSelectSubject(sub)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                      currentSubject?.id === sub.id
                        ? 'bg-[#F59E0B] text-white'
                        : 'bg-white hover:bg-[#FFFDF4] text-[#4A3519] border border-[#FDE08B]'
                    }`}
                  >
                    {sub.icon} {sub.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {hasInProgressExam && (
            <div className="bg-white/95 backdrop-blur rounded-2xl p-4 border-2 border-[#F59E0B] shadow-sm flex flex-col gap-2.5 shrink-0">
              <div className="flex items-center gap-2 text-xs font-bold text-[#F59E0B]">
                <Sparkles className="w-4 h-4" />
                <span>BẠN ĐANG CÓ LƯỢT THI CHƯA NỘP</span>
              </div>
              <p className="text-xs text-[#7C623B]">
                Các câu trả lời của bạn đã được tự động lưu an toàn.
              </p>
              <button
                type="button"
                onClick={onResumeExam}
                className="w-full py-2 px-4 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Tiếp tục làm bài ngay</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Two Prominent Mode Cards: A. Luyện tập theo chương & B. Làm đề tổng hợp */}
      <section aria-label="Chọn chế độ kiểm tra">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Card A: Chapter Practice */}
          <button
            type="button"
            onClick={() => {
              setExamMode('chapter');
              setErrorMsg(null);
            }}
            className={`group relative text-left p-5 sm:p-6 rounded-3xl border-2 transition-all ${
              examMode === 'chapter'
                ? 'bg-white border-[#F59E0B] shadow-happy ring-4 ring-[#FDE08B]/40'
                : 'bg-white/80 border-[#F7E3A3] hover:border-[#FDE08B] hover:bg-white'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                    examMode === 'chapter'
                      ? 'bg-[#F59E0B] text-white'
                      : 'bg-[#FFFDF4] text-[#F59E0B] border border-[#FDE08B]'
                  }`}
                >
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                      Chế độ A
                    </span>
                    {examMode === 'chapter' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#FFF8DC] text-[#F59E0B] border border-[#FDE08B]">
                        <Check className="w-3 h-3" /> Đang chọn
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#4A3519] mt-0.5">
                    Luyện tập theo chương 📖
                  </h2>
                </div>
              </div>
              <HappyBadgeIcon className="w-7 h-7 shrink-0 opacity-90 group-hover:scale-110 transition-transform" />
            </div>
            <p className="mt-3 text-xs sm:text-sm text-[#7C623B] leading-relaxed">
              Ôn tập chuyên sâu từng chương bài học, tùy ý bật/tắt bộ lọc câu hỏi{' '}
              <strong className="text-[#4A3519]">Nhận biết</strong> &{' '}
              <strong className="text-[#4A3519]">Thông hiểu</strong> hoặc luyện toàn bộ {defaultQuestionCount} câu của chương.
            </p>
          </button>

          {/* Card B: Comprehensive Exam */}
          <button
            type="button"
            onClick={() => {
              setExamMode('comprehensive');
              setErrorMsg(null);
            }}
            className={`group relative text-left p-5 sm:p-6 rounded-3xl border-2 transition-all ${
              examMode === 'comprehensive'
                ? 'bg-white border-[#F59E0B] shadow-happy ring-4 ring-[#FDE08B]/40'
                : 'bg-white/80 border-[#F7E3A3] hover:border-[#FDE08B] hover:bg-white'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                    examMode === 'comprehensive'
                      ? 'bg-[#F59E0B] text-white'
                      : 'bg-[#FFFDF4] text-[#F59E0B] border border-[#FDE08B]'
                  }`}
                >
                  <Layers className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                      Chế độ B
                    </span>
                    {examMode === 'comprehensive' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#FFF8DC] text-[#F59E0B] border border-[#FDE08B]">
                        <Check className="w-3 h-3" /> Đang chọn
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#4A3519] mt-0.5">
                    Làm đề tổng hợp ✨
                  </h2>
                </div>
              </div>
              <HappyBadgeIcon className="w-7 h-7 shrink-0 opacity-90 group-hover:scale-110 transition-transform" />
            </div>
            <p className="mt-3 text-xs sm:text-sm text-[#7C623B] leading-relaxed">
              Tạo đề thi ngẫu nhiên cân bằng từ nhiều chương bài học, hỗ trợ cấu hình cơ cấu phân bổ mức độ (15 Nhận biết, 10 Thông hiểu, 10 Vận dụng, 5 Vận dụng cao).
            </p>
          </button>
        </div>
      </section>

      {/* Error or Empty Bank State */}
      {chapterError && (
        <div className="rounded-2xl bg-rose-50 border border-rose-200 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-rose-800">
            <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0" />
            <div>
              <h3 className="font-bold text-sm">Lỗi kết nối dữ liệu</h3>
              <p className="text-xs mt-0.5">{chapterError}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onRetryChapters}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Thử lại</span>
          </button>
        </div>
      )}

      {/* Main Content Grid: Left = Chapters / Source Selection, Right = Filter & Exam Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left Column (7 cols): Chapter Cards or Comprehensive Source Chapters */}
        <div className="lg:col-span-7 space-y-4">
          {examMode === 'chapter' ? (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#4A3519] flex items-center gap-2">
                    <span>Danh sách Đề kiểm tra theo Chương</span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FDE08B]/50 text-[#4A3519]">
                      {chapters.length} chương • {chapters.length} đề
                    </span>
                  </h3>
                  <p className="text-xs text-[#7C623B] mt-0.5">
                    Mỗi chương tương ứng 1 đề chuẩn {defaultQuestionCount} câu • <strong>Thời gian làm bài: 30 phút</strong>. Chọn chương bất kỳ và nhấn &ldquo;Làm đề ngay&rdquo;
                  </p>
                </div>
              </div>

              {loadingChapters ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="h-36 rounded-3xl bg-white/70 border border-[#F7E3A3] animate-pulse p-6"
                    />
                  ))}
                </div>
              ) : chapters.length === 0 ? (
                <div className="rounded-3xl bg-white border border-[#F7E3A3] p-8 text-center space-y-3">
                  <p className="text-base font-bold text-[#4A3519]">
                    Ngân hàng câu hỏi hiện chưa có dữ liệu chương bài học
                  </p>
                  <p className="text-xs text-[#7C623B] max-w-md mx-auto">
                    Vui lòng chạy lệnh <code className="px-1.5 py-0.5 bg-amber-50 rounded">npm run seed</code> trong thư mục backend để nạp câu hỏi từ file <code className="px-1.5 py-0.5 bg-amber-50 rounded">nganhangcauhoi.txt</code>.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {chapters.map((chapter, idx) => {
                    const isSelected = activeChapter?.id === chapter.id;
                    return (
                      <div
                        key={chapter.id}
                        onClick={() => {
                          setSelectedChapterId(chapter.id);
                          setErrorMsg(null);
                        }}
                        className={`cursor-pointer rounded-3xl p-5 sm:p-6 border-2 transition-all ${
                          isSelected
                            ? 'bg-white border-[#F59E0B] shadow-happy'
                            : 'bg-white/90 border-[#F7E3A3] hover:border-[#FDE08B] hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FFF8DC] text-[#F59E0B] border border-[#FDE08B]">
                                Đề số {idx + 1} • {chapter.total_questions} câu • ⏱️ 30 phút
                              </span>
                              {isSelected && (
                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F59E0B]">
                                  <CheckCircle2 className="w-3.5 h-3.5" /> Đang chọn
                                </span>
                              )}
                            </div>
                            <h4 className="font-display text-base sm:text-lg font-bold text-[#4A3519]">
                              {chapter.name}
                            </h4>
                            {chapter.description && (
                              <p className="text-xs text-[#7C623B] line-clamp-2">
                                {chapter.description}
                              </p>
                            )}
                          </div>

                          <button
                            type="button"
                            disabled={submitting}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedChapterId(chapter.id);
                              handleStartExam(chapter.id, false);
                            }}
                            className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold text-xs sm:text-sm shadow-sm transition-all disabled:opacity-60"
                          >
                            <Play className="w-4 h-4 fill-current" />
                            <span>Làm Đề {idx + 1} ngay</span>
                          </button>
                        </div>

                        {/* Level breakdown badges */}
                        <div className="mt-4 pt-3 border-t border-[#FFF8DC] flex flex-wrap items-center gap-2">
                          {(
                            [
                              'recognition',
                              'understanding',
                              'application',
                              'advanced_application',
                            ] as const
                          ).map((lvl) => {
                            const count = chapter.counts_by_type[lvl] || 0;
                            const cfg = QUESTION_LEVEL_CONFIG[lvl];
                            return (
                              <span
                                key={lvl}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-medium bg-[#FFFDF4] text-[#7C623B] border border-[#F7E3A3]"
                              >
                                <span>{cfg.iconEmoji}</span>
                                <span>{cfg.label}:</span>
                                <strong className="text-[#4A3519]">{count}</strong>
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            /* Comprehensive Mode: Select Source Chapters & Quota Overview */
            <div className="bg-white rounded-3xl border-2 border-[#F7E3A3] p-5 sm:p-6 shadow-happy-sm space-y-5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#4A3519] flex items-center gap-2">
                    <Layers className="w-5 h-5 text-[#F59E0B]" />
                    <span>Nguồn câu hỏi đề tổng hợp</span>
                  </h3>
                  <p className="text-xs text-[#7C623B] mt-0.5">
                    Mặc định lấy ngẫu nhiên cân bằng từ tất cả các chương đang hoạt động
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCompChapterIds(chapters.map((c) => c.id))}
                    className="text-xs font-semibold text-[#F59E0B] hover:underline px-2 py-1"
                  >
                    Chọn tất cả
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {chapters.map((ch) => {
                  const checked = selectedCompChapterIds.includes(ch.id);
                  return (
                    <label
                      key={ch.id}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition-all ${
                        checked
                          ? 'bg-[#FFFDF4] border-[#F59E0B]'
                          : 'bg-white border-[#F7E3A3] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCompChapter(ch.id)}
                          className="w-4 h-4 accent-[#F59E0B] rounded"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#4A3519]">{ch.name}</p>
                          <p className="text-[11px] text-[#7C623B]">
                            Nhận biết: {ch.counts_by_type.recognition} • Thông hiểu:{' '}
                            {ch.counts_by_type.understanding} • Vận dụng:{' '}
                            {ch.counts_by_type.application} • Vận dụng cao:{' '}
                            {ch.counts_by_type.advanced_application}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white border border-[#FDE08B] text-[#F59E0B]">
                        {ch.total_questions} câu
                      </span>
                    </label>
                  );
                })}
              </div>

              {/* Optional Custom Quota Configuration (Section 5.2) */}
              <div className="pt-4 border-t border-[#F7E3A3] space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#4A3519] flex items-center gap-1.5">
                      <SlidersHorizontal className="w-4 h-4 text-[#F59E0B]" />
                      <span>Thiết lập cơ cấu mức độ câu hỏi</span>
                    </p>
                    <p className="text-xs text-[#7C623B]">
                      Ví dụ chuẩn: 15 Nhận biết • 10 Thông hiểu • 10 Vận dụng • 5 Vận dụng cao (40 câu)
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={useCustomQuota}
                    onClick={() => setUseCustomQuota((prev) => !prev)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                      useCustomQuota ? 'bg-[#F59E0B]' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                        useCustomQuota ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {useCustomQuota && (
                  <div className="p-4 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] space-y-3">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {(
                        [
                          'recognition',
                          'understanding',
                          'application',
                          'advanced_application',
                        ] as const
                      ).map((lvl) => {
                        const cfg = QUESTION_LEVEL_CONFIG[lvl];
                        const maxAvail = availabilityStats.byType[lvl] || 0;
                        return (
                          <div
                            key={lvl}
                            className="bg-white p-3 rounded-xl border border-[#F7E3A3] space-y-1"
                          >
                            <label className="block text-xs font-bold text-[#4A3519]">
                              {cfg.iconEmoji} {cfg.label}
                            </label>
                            <input
                              type="number"
                              min={0}
                              max={200}
                              value={customQuota[lvl]}
                              onChange={(e) => {
                                const val = Math.max(0, parseInt(e.target.value || '0', 10));
                                setCustomQuota((prev) => ({ ...prev, [lvl]: val }));
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-[#FDE08B] text-sm font-bold text-[#4A3519] focus:outline-none focus:border-[#F59E0B]"
                            />
                            <p className="text-[11px] text-[#7C623B]">
                              Kho có: <strong>{maxAvail}</strong> câu
                            </p>
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A3519] pt-1">
                      <span>
                        Tổng số câu theo cơ cấu:{' '}
                        <strong className="text-[#F59E0B] text-sm">{totalCustomQuota} câu</strong>
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setCustomQuota({
                              recognition: 10,
                              understanding: 10,
                              application: 10,
                              advanced_application: 10,
                            })
                          }
                          className="text-[#F59E0B] font-semibold hover:underline"
                        >
                          Mẫu 40 câu (10-10-10-10)
                        </button>
                        <span>•</span>
                        <button
                          type="button"
                          onClick={() =>
                            setCustomQuota({
                              recognition: 15,
                              understanding: 10,
                              application: 10,
                              advanced_application: 5,
                            })
                          }
                          className="text-[#F59E0B] font-semibold hover:underline"
                        >
                          Mẫu 40 câu (15-10-10-5)
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Column (5 cols): Exam Configuration Panel (Level Filter, Count, Shuffle, Start Button) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border-2 border-[#FDE08B] p-5 sm:p-6 shadow-happy space-y-6 lg:sticky lg:top-24">
          <div className="flex items-center justify-between border-b border-[#FFF8DC] pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FFF8DC] text-[#F59E0B] flex items-center justify-center">
                <Filter className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519]">
                  Cấu hình đề luyện tập
                </h3>
                <p className="text-xs text-[#7C623B]">
                  {examMode === 'chapter'
                    ? activeChapter?.name || 'Chọn chương để luyện tập'
                    : `Đề tổng hợp (${availabilityStats.sourceChapterCount} chương)`}
                </p>
              </div>
            </div>
            <span className="text-xl" aria-hidden="true">
              🐣
            </span>
          </div>

          {/* 1. Level Filter Toggle & Selection (Section 4.2) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <label className="text-sm font-bold text-[#4A3519] flex items-center gap-1.5">
                  <span>Chế độ lọc mức độ câu hỏi</span>
                </label>
                <p className="text-xs text-[#7C623B]">
                  {filterEnabled
                    ? 'Đang BẬT: Chỉ lấy câu hỏi thuộc mức độ được tích chọn'
                    : 'Đang TẮT: Lấy tất cả câu hỏi hợp lệ ở mọi mức độ'}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={filterEnabled}
                aria-label="Bật hoặc tắt chế độ lọc mức độ câu hỏi"
                onClick={() => {
                  setFilterEnabled((prev) => !prev);
                  setErrorMsg(null);
                }}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                  filterEnabled ? 'bg-[#F59E0B]' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                    filterEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {filterEnabled ? (
              <div className="p-3.5 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#4A3519]">
                    Chọn mức độ muốn luyện:
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedTypes(['recognition', 'understanding'])}
                      className="text-[#F59E0B] font-semibold hover:underline"
                    >
                      Nhận biết & Thông hiểu
                    </button>
                    <span>•</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedTypes([
                          'recognition',
                          'understanding',
                          'application',
                          'advanced_application',
                        ])
                      }
                      className="text-[#7C623B] hover:text-[#4A3519] hover:underline"
                    >
                      Tất cả
                    </button>
                  </div>
                </div>

                {/* Primary 2 Levels (Nhận biết & Thông hiểu) prominently displayed */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(['recognition', 'understanding'] as const).map((lvl) => {
                    const checked = selectedTypes.includes(lvl);
                    const cfg = QUESTION_LEVEL_CONFIG[lvl];
                    const count = availabilityStats.byType[lvl] || 0;
                    return (
                      <label
                        key={lvl}
                        className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                          checked
                            ? 'bg-white border-[#F59E0B] shadow-sm'
                            : 'bg-white/60 border-[#F7E3A3] opacity-75'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleLevelType(lvl)}
                          className="mt-0.5 w-4 h-4 accent-[#F59E0B] rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-bold text-[#4A3519]">
                              {cfg.iconEmoji} {cfg.label}
                            </span>
                            <span className="text-[11px] font-bold text-[#F59E0B]">
                              {count} câu
                            </span>
                          </div>
                          <p className="text-[11px] text-[#7C623B] leading-tight mt-0.5">
                            {cfg.shortDesc}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>

                {/* Additional levels in bank (Vận dụng & Vận dụng cao) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {(['application', 'advanced_application'] as const).map((lvl) => {
                    const checked = selectedTypes.includes(lvl);
                    const cfg = QUESTION_LEVEL_CONFIG[lvl];
                    const count = availabilityStats.byType[lvl] || 0;
                    return (
                      <label
                        key={lvl}
                        className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-all ${
                          checked
                            ? 'bg-white border-[#F59E0B] shadow-sm'
                            : 'bg-white/60 border-[#F7E3A3] opacity-75'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleLevelType(lvl)}
                          className="mt-0.5 w-4 h-4 accent-[#F59E0B] rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-semibold text-[#4A3519]">
                              {cfg.iconEmoji} {cfg.label}
                            </span>
                            <span className="text-[11px] font-bold text-[#F59E0B]">
                              {count} câu
                            </span>
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>

                {selectedTypes.length === 0 && (
                  <p className="text-xs text-rose-600 font-medium flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      Bạn đã bỏ chọn tất cả mức độ. Hãy chọn ít nhất 1 mức độ hoặc tắt công tắc lọc ở trên.
                    </span>
                  </p>
                )}
              </div>
            ) : (
              <div className="p-3 rounded-2xl bg-[#FFFDF4] border border-[#F7E3A3] flex items-center gap-2.5 text-xs text-[#7C623B]">
                <Info className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>
                  Bộ lọc mức độ đang <strong className="text-[#4A3519]">TẮT</strong>: Hệ thống lấy tất cả{' '}
                  <strong className="text-[#F59E0B]">{availabilityStats.totalAll} câu hỏi</strong> hợp lệ của nguồn đang chọn.
                </span>
              </div>
            )}
          </div>

          {/* 2. Question Count Selection */}
          {!(examMode === 'comprehensive' && useCustomQuota) && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-[#4A3519]">
                  Số lượng câu hỏi muốn làm
                </label>
                <span className="text-xs text-[#7C623B]">
                  Phù hợp hiện có:{' '}
                  <strong className="text-[#F59E0B]">
                    {availabilityStats.matchingCount} câu
                  </strong>
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {QUESTION_COUNT_PRESETS.map((preset) => {
                  const active = !isCustomCount && questionCount === preset.value;
                  const presetLabel =
                    preset.value === defaultQuestionCount
                      ? `${preset.value} câu (Mặc định)`
                      : preset.label;
                  return (
                    <button
                      key={String(preset.value)}
                      type="button"
                      onClick={() => {
                        setIsCustomCount(false);
                        setQuestionCount(preset.value);
                        setErrorMsg(null);
                      }}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                        active
                          ? 'bg-[#F59E0B] text-white border-[#F59E0B] shadow-sm'
                          : 'bg-[#FFFDF4] text-[#4A3519] border-[#F7E3A3] hover:border-[#FDE08B]'
                      }`}
                    >
                      {presetLabel}
                    </button>
                  );
                })}

                {examMode === 'comprehensive' && (
                  <button
                    type="button"
                    onClick={() => setIsCustomCount(true)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                      isCustomCount
                        ? 'bg-[#F59E0B] text-white border-[#F59E0B] shadow-sm'
                        : 'bg-[#FFFDF4] text-[#4A3519] border-[#F7E3A3] hover:border-[#FDE08B]'
                    }`}
                  >
                    Tùy chỉnh...
                  </button>
                )}
              </div>

              {isCustomCount && (
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={customCountInput}
                    onChange={(e) => setCustomCountInput(e.target.value)}
                    placeholder="Nhập số câu..."
                    className="w-32 px-3 py-1.5 rounded-xl border border-[#FDE08B] text-sm font-bold text-[#4A3519] focus:outline-none focus:border-[#F59E0B]"
                  />
                  <span className="text-xs text-[#7C623B]">câu hỏi</span>
                </div>
              )}
            </div>
          )}

          {/* 3. Shuffle Toggle (Section 4.4) */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FFFDF4] border border-[#F7E3A3]">
            <div className="flex items-center gap-2.5">
              <Shuffle className="w-4 h-4 text-[#F59E0B]" />
              <div>
                <p className="text-xs sm:text-sm font-bold text-[#4A3519]">
                  Xáo trộn thứ tự câu hỏi
                </p>
                <p className="text-[11px] text-[#7C623B]">
                  {shuffle
                    ? 'Đang bật: Mỗi lượt làm bài có thứ tự câu hỏi ngẫu nhiên mới'
                    : 'Đang tắt: Hiển thị theo thứ tự gốc trong ngân hàng'}
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={shuffle}
              aria-label="Xáo trộn thứ tự câu hỏi"
              onClick={() => setShuffle((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                shuffle ? 'bg-[#F59E0B]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                  shuffle ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* 4. Time Limit Badge (30 phút cho mỗi đề 40 hoặc 50 câu) */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FFF8DC]/80 border border-[#FDE08B]">
            <div className="flex items-center gap-2.5">
              <span className="text-base">⏱️</span>
              <div>
                <p className="text-xs sm:text-sm font-bold text-[#4A3519]">
                  Thời gian làm bài: <span className="text-[#D97706]">30 phút (30:00)</span>
                </p>
                <p className="text-[11px] text-[#7C623B]">
                  Áp dụng thống nhất cho mỗi đề 40 câu hoặc 50 câu (đồng hồ đếm ngược, tự động nộp khi hết giờ)
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-xl bg-white border border-[#FDE08B] text-xs font-extrabold text-[#B45309] shrink-0">
              30 phút
            </span>
          </div>

          {/* Validation / Error Message */}
          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Primary Start Exam CTA */}
          <button
            type="button"
            disabled={submitting || chapters.length === 0}
            onClick={() => handleStartExam(undefined, false)}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#D97706] hover:to-[#B45309] text-white font-display font-bold text-base shadow-happy transition-all flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>
              {submitting
                ? 'Đang khởi tạo đề thi...'
                : examMode === 'chapter'
                ? 'Bắt đầu làm bài theo chương 🐣'
                : 'Tạo đề kiểm tra tổng hợp 🐣'}
            </span>
          </button>
        </div>
      </div>

      {/* Shortage Confirmation Modal (Sections 4.3, 5.2, 5.3) */}
      {shortageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl border-2 border-[#FDE08B] max-w-md w-full p-6 shadow-happy-lg space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-[#4A3519]">
                  Thông báo số lượng câu hỏi hiện có
                </h3>
                <p className="text-xs text-[#7C623B]">
                  Không tự tạo câu giả hoặc lấy câu ngoài phạm vi
                </p>
              </div>
            </div>

            <p className="text-sm text-[#4A3519] leading-relaxed">
              {shortageModal.response.message}
            </p>

            {shortageModal.response.shortages &&
              shortageModal.response.shortages.length > 0 && (
                <div className="p-3.5 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] space-y-2">
                  <p className="text-xs font-bold text-[#4A3519]">
                    Chi tiết mức độ bị thiếu so với yêu cầu:
                  </p>
                  <ul className="space-y-1 text-xs text-[#7C623B]">
                    {shortageModal.response.shortages.map((s) => (
                      <li key={s.type} className="flex items-center justify-between">
                        <span>• Mức độ {s.label}:</span>
                        <span>
                          Yêu cầu <strong>{s.requested}</strong> / Hiện có{' '}
                          <strong className="text-[#F59E0B]">{s.available} câu</strong>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            <div className="p-3 rounded-2xl bg-amber-50/90 border border-amber-200 text-xs text-[#4A3519]">
              Số câu thực tế hợp lệ có thể làm ngay:{' '}
              <strong className="text-[#F59E0B] text-sm">
                {shortageModal.response.available_total} câu hỏi
              </strong>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShortageModal(null)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-[#FDE08B] text-xs font-bold text-[#4A3519] hover:bg-[#FFFDF4]"
              >
                Điều chỉnh lại cấu hình
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() =>
                  handleStartExam(
                    shortageModal.pendingPayload.chapter_id,
                    true
                  )
                }
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-white text-xs font-bold shadow-sm"
              >
                Tiếp tục với {shortageModal.response.available_total} câu hiện có
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
