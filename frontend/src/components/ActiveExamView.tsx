import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  LayoutGrid,
  Sparkles,
  Home,
  ArrowLeft,
} from 'lucide-react';
import { ExamAttempt } from '../types/quiz';
import {
  formatScientificText,
  formatTimerClock,
  QUESTION_LEVEL_CONFIG,
  savePersistedExamState,
  loadPersistedExamState,
  clearPersistedExamState,
} from '../utils/formatters';
import { saveExamProgress, submitExamAttempt } from '../services/api';
import { HappyBadgeIcon } from './KittyDecorations';
import { happySound } from '../utils/happySound';

interface ActiveExamViewProps {
  attempt: ExamAttempt;
  onExamSubmitted: (completedAttempt: ExamAttempt) => void;
  onExitToHome?: () => void;
  onExitToSetup?: () => void;
}

export const ActiveExamView: React.FC<ActiveExamViewProps> = ({
  attempt,
  onExamSubmitted,
  onExitToHome,
  onExitToSetup,
}) => {
  const questions = attempt.questions;
  const totalQuestions = questions.length;

  // Initialize state from localStorage if matching attempt.id, otherwise from attempt payload
  const initialPersisted = useMemo(() => {
    const saved = loadPersistedExamState();
    if (saved && saved.attemptId === attempt.id) {
      return saved;
    }
    return null;
  }, [attempt.id]);

  const [currentIndex, setCurrentIndex] = useState<number>(
    initialPersisted ? Math.min(initialPersisted.currentIndex, totalQuestions - 1) : 0
  );

  // Map of attempt_answer_id -> { selected_option_id, selected_label }
  const [answersMap, setAnswersMap] = useState<
    Record<
      number,
      { selected_option_id: number | null; selected_label: 'A' | 'B' | 'C' | 'D' | null }
    >
  >(() => {
    const base: Record<
      number,
      { selected_option_id: number | null; selected_label: 'A' | 'B' | 'C' | 'D' | null }
    > = {};
    for (const q of questions) {
      base[q.attempt_answer_id] = {
        selected_option_id: q.selected_option_id ?? null,
        selected_label: q.selected_label ?? null,
      };
    }
    if (initialPersisted && initialPersisted.answers) {
      return { ...base, ...initialPersisted.answers };
    }
    return base;
  });

  const [flaggedIds, setFlaggedIds] = useState<number[]>(
    initialPersisted?.flaggedIds ?? []
  );

  const [elapsedSeconds, setElapsedSeconds] = useState<number>(
    initialPersisted?.elapsedSeconds ?? attempt.duration_seconds ?? 0
  );

  // Thời gian quy định cho mỗi đề thi (40 hoặc 50 câu): mặc định 30 phút = 1800 giây
  const timeLimitSeconds = attempt.settings?.time_limit_seconds || 30 * 60;
  const remainingSeconds = Math.max(0, timeLimitSeconds - elapsedSeconds);
  const isLowTime = remainingSeconds <= 5 * 60 && remainingSeconds > 60;
  const isCriticalTime = remainingSeconds <= 60;

  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [autoSubmittedByTimeout, setAutoSubmittedByTimeout] = useState<boolean>(false);

  // Live timer (tăng elapsedSeconds mỗi giây => remainingSeconds đếm ngược từ 30:00 về 00:00)
  useEffect(() => {
    if (isSubmitting) return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isSubmitting]);

  // Persist to localStorage on every state update
  useEffect(() => {
    savePersistedExamState({
      attemptId: attempt.id,
      currentIndex,
      answers: answersMap,
      flaggedIds,
      elapsedSeconds,
      updatedAt: Date.now(),
    });
  }, [attempt.id, currentIndex, answersMap, flaggedIds, elapsedSeconds]);

  const currentQuestion = questions[currentIndex];

  const answeredCount = useMemo(() => {
    return questions.filter(
      (q) => answersMap[q.attempt_answer_id]?.selected_label != null
    ).length;
  }, [questions, answersMap]);

  const unansweredCount = totalQuestions - answeredCount;
  const progressPercent =
    totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  const handleSelectOption = useCallback(
    (optionId: number, label: 'A' | 'B' | 'C' | 'D') => {
      if (!currentQuestion || isSubmitting) return;
      happySound.playSoftTapChirp();
      const ansId = currentQuestion.attempt_answer_id;

      setAnswersMap((prev) => {
        const next = {
          ...prev,
          [ansId]: {
            selected_option_id: optionId,
            selected_label: label,
          },
        };

        // Sync asynchronously to backend
        const payloadList = Object.entries(next).map(([idStr, val]) => ({
          attempt_answer_id: Number(idStr),
          selected_option_id: val.selected_option_id,
          selected_label: val.selected_label,
        }));
        saveExamProgress(attempt.id, payloadList, elapsedSeconds);

        return next;
      });
    },
    [currentQuestion, isSubmitting, attempt.id, elapsedSeconds]
  );

  const toggleFlagCurrent = () => {
    if (!currentQuestion) return;
    const ansId = currentQuestion.attempt_answer_id;
    setFlaggedIds((prev) =>
      prev.includes(ansId) ? prev.filter((id) => id !== ansId) : [...prev, ansId]
    );
  };

  // Keyboard shortcuts (Left/Right arrows to navigate, A/B/C/D to pick option)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showSubmitModal || isSubmitting) return;
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      if (e.key === 'ArrowRight' && currentIndex < totalQuestions - 1) {
        setCurrentIndex((i) => i + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((i) => i - 1);
      } else {
        const upper = e.key.toUpperCase();
        if (['A', 'B', 'C', 'D'].includes(upper) && currentQuestion) {
          const opt = currentQuestion.options.find((o) => o.label === upper);
          if (opt) {
            handleSelectOption(opt.id, opt.label);
          }
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    currentIndex,
    totalQuestions,
    currentQuestion,
    showSubmitModal,
    isSubmitting,
    handleSelectOption,
  ]);

  const handleConfirmSubmit = useCallback(async () => {
    if (isSubmitting) return;
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const formattedAnswers = questions.map((q) => {
        const sel = answersMap[q.attempt_answer_id];
        return {
          attempt_answer_id: q.attempt_answer_id,
          question_id: q.question_id,
          selected_option_id: sel?.selected_option_id ?? null,
          selected_label: sel?.selected_label ?? null,
        };
      });

      const finalDuration = Math.min(elapsedSeconds, timeLimitSeconds);
      const completed = await submitExamAttempt(
        attempt.id,
        formattedAnswers,
        finalDuration
      );
      clearPersistedExamState();
      setShowSubmitModal(false);
      onExamSubmitted(completed);
    } catch (err: any) {
      setSubmitError(
        err.message || 'Không thể nộp bài lúc này. Vui lòng thử lại.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }, [isSubmitting, questions, answersMap, elapsedSeconds, timeLimitSeconds, attempt.id, onExamSubmitted]);

  // Tự động nộp bài khi hết thời gian làm bài 30 phút (remainingSeconds === 0)
  useEffect(() => {
    if (remainingSeconds <= 0 && !isSubmitting && !autoSubmittedByTimeout) {
      setAutoSubmittedByTimeout(true);
      happySound.playHappyChirp();
      handleConfirmSubmit();
    }
  }, [remainingSeconds, isSubmitting, autoSubmittedByTimeout, handleConfirmSubmit]);

  if (!currentQuestion) return null;

  const currentSelection = answersMap[currentQuestion.attempt_answer_id];
  const isCurrentFlagged = flaggedIds.includes(currentQuestion.attempt_answer_id);
  const levelConfig = QUESTION_LEVEL_CONFIG[currentQuestion.question_type] || {
    label: currentQuestion.question_type,
    badgeClass: 'bg-yellow-100 text-yellow-900 border-yellow-300',
    iconEmoji: '🐣',
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-7 space-y-6">
      {/* Quick Back Navigation Bar while in Exam */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {onExitToHome && (
            <button
              type="button"
              onClick={onExitToHome}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white hover:bg-[#FFF8DC] border border-[#FDE08B] text-xs font-bold text-[#4A3519] shadow-sm transition-all"
            >
              <Home className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Về Trang chủ</span>
            </button>
          )}
          {onExitToSetup && (
            <button
              type="button"
              onClick={onExitToSetup}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white hover:bg-[#FFF8DC] border border-[#FDE08B] text-xs font-bold text-[#4A3519] shadow-sm transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Chọn đề khác (Tạm lưu bài này)</span>
            </button>
          )}
        </div>
        <span className="text-xs text-[#7C623B]">
          💡 Đáp án bạn chọn được lưu tự động, có thể quay lại làm tiếp bất cứ lúc nào!
        </span>
      </div>

      {/* Top Luxury Exam Header Bar */}
      <div className="bg-white rounded-3xl border-2 border-[#FDE08B] p-4 sm:p-5 shadow-happy space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FFF8DC] border border-[#FDE08B] flex items-center justify-center shrink-0">
              <HappyBadgeIcon className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FFF8DC] text-[#F59E0B] border border-[#FDE08B]">
                  {attempt.exam_mode === 'chapter'
                    ? '🐣 Luyện tập theo chương'
                    : '✨ Đề kiểm tra tổng hợp'}
                </span>
                <span className="text-xs text-[#7C623B] hidden sm:inline">
                  🐣 Cố lên nhé! Happy cổ vũ bạn đọc kỹ từng câu hỏi nha 🌻
                </span>
              </div>
              <h1 className="font-display font-bold text-base sm:text-xl text-[#4A3519] mt-0.5">
                {attempt.title}
              </h1>
            </div>
          </div>

          {/* Right metrics: Countdown Timer (30:00) + Progress Count + Quick Submit */}
          <div className="flex items-center justify-between sm:justify-end gap-3">
            <div
              title="Thời gian làm bài tối đa: 30 phút (Tự động nộp bài khi hết giờ)"
              className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl border transition-all ${
                isCriticalTime
                  ? 'bg-rose-50 border-rose-400 text-rose-700 animate-pulse'
                  : isLowTime
                  ? 'bg-amber-50 border-amber-400 text-amber-800'
                  : 'bg-[#FFFDF4] border-[#FDE08B] text-[#4A3519]'
              }`}
            >
              <Clock
                className={`w-4 h-4 ${
                  isCriticalTime
                    ? 'text-rose-600'
                    : isLowTime
                    ? 'text-amber-600'
                    : 'text-[#F59E0B]'
                }`}
              />
              <div className="flex items-baseline gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider opacity-80 hidden md:inline">
                  Còn lại:
                </span>
                <span className="font-mono font-extrabold text-sm sm:text-base">
                  {formatTimerClock(remainingSeconds)}
                </span>
                <span className="text-[10px] font-semibold opacity-70">/ 30:00</span>
              </div>
            </div>

            <div className="px-3.5 py-2 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] text-xs sm:text-sm font-bold text-[#4A3519]">
              Câu <span className="text-[#F59E0B]">{currentIndex + 1}</span> / {totalQuestions}
            </div>

            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Nộp bài 🐣</span>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#7C623B]">
            <span className="font-medium">
              Tiến độ hoàn thành: <strong className="text-[#4A3519]">{answeredCount}</strong>/{totalQuestions} câu đã chọn đáp án
            </span>
            <span className="font-bold text-[#F59E0B]">{progressPercent}% 🌻</span>
          </div>
          <div className="w-full h-2.5 bg-[#FFF8DC] rounded-full overflow-hidden border border-[#FDE08B]/60">
            <div
              className="h-full bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Workspace: Left = Active Question Card (8 cols), Right = Question Navigation Grid (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question & Options Area */}
        <div className="lg:col-span-8 bg-white rounded-3xl border-2 border-[#F7E3A3] p-5 sm:p-8 shadow-happy space-y-6">
          {/* Question Header Meta */}
          <div className="flex items-center justify-between gap-2 flex-wrap border-b border-[#FFF8DC] pb-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center justify-center px-3 py-1 rounded-xl bg-[#F59E0B] text-white font-display font-bold text-sm shadow-sm">
                Câu {currentIndex + 1}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold border ${levelConfig.badgeClass}`}
              >
                <span>{levelConfig.iconEmoji}</span>
                <span>{levelConfig.label}</span>
              </span>
              {attempt.exam_mode === 'comprehensive' && (
                <span className="text-xs px-2.5 py-1 rounded-xl bg-[#FFFDF4] text-[#7C623B] border border-[#F7E3A3] truncate max-w-[240px]">
                  {currentQuestion.chapter_name}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={toggleFlagCurrent}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                isCurrentFlagged
                  ? 'bg-amber-100 text-amber-800 border-amber-300 shadow-sm'
                  : 'bg-[#FFFDF4] text-[#7C623B] border-[#F7E3A3] hover:border-[#FDE08B] hover:text-[#4A3519]'
              }`}
            >
              <Flag
                className={`w-3.5 h-3.5 ${
                  isCurrentFlagged ? 'fill-amber-500 text-amber-600' : ''
                }`}
              />
              <span>{isCurrentFlagged ? 'Đã đánh dấu xem lại ⭐' : 'Đánh dấu xem lại'}</span>
            </button>
          </div>

          {/* Question Text */}
          <div className="py-1">
            <p className="text-base sm:text-lg font-semibold text-[#4A3519] leading-relaxed">
              {formatScientificText(currentQuestion.content)}
            </p>
          </div>

          {/* 4 Options A, B, C, D */}
          <div className="space-y-3.5" role="radiogroup" aria-label={`Câu hỏi ${currentIndex + 1}`}>
            {currentQuestion.options.map((opt) => {
              const isSelected = currentSelection?.selected_label === opt.label;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectOption(opt.id, opt.label)}
                  className={`w-full text-left p-4 sm:p-4.5 rounded-2xl border-2 transition-all flex items-start gap-3.5 group ${
                    isSelected
                      ? 'bg-[#FFF8DC] border-[#F59E0B] shadow-sm ring-2 ring-[#FDE08B]/50'
                      : 'bg-white border-[#F7E3A3] hover:border-[#FDE08B] hover:bg-[#FFFDF4]/60'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl font-display font-bold text-sm flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#F59E0B] text-white shadow-sm'
                        : 'bg-[#FFFDF4] text-[#4A3519] border border-[#FDE08B] group-hover:bg-[#FDE08B]/40'
                    }`}
                  >
                    {opt.label}
                  </span>
                  <span
                    className={`flex-1 text-sm sm:text-base leading-relaxed pt-1 ${
                      isSelected ? 'font-semibold text-[#4A3519]' : 'text-[#4A3519]'
                    }`}
                  >
                    {formatScientificText(opt.content)}
                  </span>
                  {isSelected && (
                    <span className="shrink-0 text-[#F59E0B] pt-1 flex items-center gap-1 text-xs font-bold">
                      <span>🐣</span>
                      <CheckCircle2 className="w-5 h-5" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Bottom Prev / Next Navigation Bar */}
          <div className="pt-4 border-t border-[#FFF8DC] flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-[#FDE08B] bg-white hover:bg-[#FFFDF4] text-[#4A3519] font-semibold text-xs sm:text-sm transition-all disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Câu trước</span>
            </button>

            <span className="text-xs text-[#7C623B] hidden sm:inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Mẹo: Dùng phím mũi tên Trái/Phải hoặc phím A, B, C, D</span>
            </span>

            {currentIndex < totalQuestions - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((i) => Math.min(totalQuestions - 1, i + 1))
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold text-xs sm:text-sm shadow-sm transition-all"
              >
                <span>Câu tiếp theo</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Hoàn thành & Nộp bài 🐣</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Sidebar: Quick Question Navigator */}
        <div className="lg:col-span-4 bg-white rounded-3xl border-2 border-[#F7E3A3] p-5 shadow-happy space-y-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between border-b border-[#FFF8DC] pb-3">
            <div className="flex items-center gap-2">
              <LayoutGrid className="w-4 h-4 text-[#F59E0B]" />
              <h2 className="font-display font-bold text-sm sm:text-base text-[#4A3519]">
                Bảng điều hướng câu hỏi
              </h2>
            </div>
            <span className="text-base" aria-hidden="true">
              🐣🌻
            </span>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-3 gap-2 text-[11px] text-[#7C623B]">
            <div className="flex items-center gap-1.5 bg-[#FFFDF4] p-2 rounded-xl border border-[#F7E3A3]">
              <span className="w-3 h-3 rounded-md bg-[#F59E0B] inline-block shrink-0" />
              <span>Đã chọn ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#FFFDF4] p-2 rounded-xl border border-[#F7E3A3]">
              <span className="w-3 h-3 rounded-md bg-white border border-[#FDE08B] inline-block shrink-0" />
              <span>Chưa làm ({unansweredCount})</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#FFFDF4] p-2 rounded-xl border border-[#F7E3A3]">
              <span className="w-3 h-3 rounded-md bg-amber-300 inline-block shrink-0" />
              <span>Đánh dấu ({flaggedIds.length})</span>
            </div>
          </div>

          {/* Question Grid */}
          <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2 max-h-80 overflow-y-auto pr-1">
            {questions.map((q, idx) => {
              const sel = answersMap[q.attempt_answer_id];
              const isAnswered = sel?.selected_label != null;
              const isCurrent = idx === currentIndex;
              const isFlagged = flaggedIds.includes(q.attempt_answer_id);

              return (
                <button
                  key={q.attempt_answer_id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative h-10 rounded-xl font-display font-bold text-xs transition-all flex flex-col items-center justify-center border ${
                    isCurrent
                      ? 'ring-2 ring-[#F59E0B] ring-offset-1 border-[#F59E0B] bg-[#FFF8DC] text-[#F59E0B]'
                      : isAnswered
                      ? 'bg-[#F59E0B] text-white border-[#F59E0B]'
                      : 'bg-[#FFFDF4] text-[#4A3519] border-[#FDE08B]/70 hover:border-[#F59E0B]'
                  }`}
                >
                  <span>{idx + 1}</span>
                  {isAnswered && (
                    <span className="text-[9px] leading-none opacity-90">
                      {sel.selected_label}
                    </span>
                  )}
                  {isFlagged && (
                    <span
                      className="absolute -top-1.5 -right-1.5 text-[10px]"
                      title="Đã đánh dấu xem lại"
                    >
                      🐣
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowSubmitModal(true)}
            className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#D97706] hover:to-[#B45309] text-white font-display font-bold text-sm shadow-happy-sm transition-all flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Nộp bài & Xem điểm 🐣</span>
          </button>
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl border-2 border-[#FDE08B] max-w-md w-full p-6 shadow-happy-lg space-y-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  unansweredCount > 0
                    ? 'bg-amber-100 text-amber-600'
                    : 'bg-amber-100 text-[#D97706]'
                }`}
              >
                {unansweredCount > 0 ? (
                  <AlertCircle className="w-6 h-6" />
                ) : (
                  <CheckCircle2 className="w-6 h-6" />
                )}
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-[#4A3519]">
                  Xác nhận nộp bài kiểm tra 🐣
                </h3>
                <p className="text-xs text-[#7C623B]">
                  Đã làm: {formatTimerClock(elapsedSeconds)} • Thời gian còn lại:{' '}
                  <strong className="text-[#D97706]">{formatTimerClock(remainingSeconds)}</strong> / 30:00
                </p>
              </div>
            </div>

            {unansweredCount > 0 ? (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 space-y-1">
                <p className="font-bold">
                  ⚠️ Bạn vẫn còn {unansweredCount} câu hỏi chưa trả lời!
                </p>
                <p className="text-xs text-amber-800">
                  Các câu bỏ trống sẽ được tính là chưa đúng khi chấm điểm. Bạn có chắc chắn muốn nộp bài ngay không?
                </p>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-[#FFFDF4] border border-[#FDE08B] text-xs sm:text-sm text-[#4A3519]">
                🐣 Tuyệt vời! Bạn đã hoàn thành trả lời tất cả{' '}
                <strong>{totalQuestions}/{totalQuestions} câu hỏi</strong>. Nhấn xác nhận để chấm điểm nhé!
              </div>
            )}

            {flaggedIds.length > 0 && (
              <p className="text-xs text-[#7C623B]">
                🐣 Lưu ý: Bạn đang có <strong>{flaggedIds.length} câu</strong> được đánh dấu xem lại.
              </p>
            )}

            {submitError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {submitError}
              </div>
            )}

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-[#FDE08B] text-xs sm:text-sm font-bold text-[#4A3519] hover:bg-[#FFFDF4]"
              >
                Quay lại làm tiếp
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleConfirmSubmit}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-white text-xs sm:text-sm font-bold shadow-sm disabled:opacity-60"
              >
                {isSubmitting ? 'Đang chấm điểm...' : 'Xác nhận nộp bài 🐣'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
