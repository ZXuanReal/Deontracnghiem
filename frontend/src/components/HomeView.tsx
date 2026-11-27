import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Layers,
  History,
  Sparkles,
  Play,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
import { Chapter, HistorySummaryItem, Subject } from '../types/quiz';
import { fetchExamHistory } from '../services/api';
import { QUESTION_LEVEL_CONFIG } from '../utils/formatters';
import { HappyAvatarImg, HappyBadgeIcon } from './KittyDecorations';

interface HomeViewProps {
  subjects: Subject[];
  currentSubject: Subject | null;
  onSelectSubject: (sub: Subject) => void;
  chapters: Chapter[];
  loadingChapters: boolean;
  hasInProgressExam: boolean;
  onResumeExam: () => void;
  onDiscardInProgressExam: () => void;
  onNavigateToExam: (mode?: 'chapter' | 'comprehensive', chapterId?: number) => void;
  onQuickStartChapterExam?: (chapterId: number) => void;
  onNavigateToHistory: () => void;
  onNavigateToTheory?: () => void;
  onRefreshSubjects?: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  subjects,
  currentSubject,
  onSelectSubject,
  chapters,
  loadingChapters,
  hasInProgressExam,
  onResumeExam,
  onDiscardInProgressExam,
  onNavigateToExam,
  onQuickStartChapterExam,
  onNavigateToHistory,
  onNavigateToTheory,
}) => {
  const [recentHistory, setRecentHistory] = useState<HistorySummaryItem[]>([]);

  useEffect(() => {
    fetchExamHistory({ sort: 'desc', subject_id: currentSubject?.id })
      .then((list) => setRecentHistory(list))
      .catch(() => {});
  }, [currentSubject?.id]);

  const totalQuestionsInBank = chapters.reduce(
    (sum, ch) => sum + ch.total_questions,
    0
  );
  const chapterQuestionCount = currentSubject?.code === 'thuoc' ? 50 : 40;

  const highestScore =
    recentHistory.length > 0
      ? Math.max(...recentHistory.map((h) => Number(h.score || 0)))
      : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Happy Sunny Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A]/80 border-2 border-[#FDE08B] p-6 sm:p-10 shadow-happy">
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/92 border border-[#FDE08B] text-xs font-bold text-[#D97706] shadow-sm">
              <span>🐣 Happy Sunny Quiz</span>
              <span>•</span>
              <span>Đang mở: Môn {currentSubject?.name || 'Dược lý'} {currentSubject?.icon || '💊'}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#4A3519] leading-tight">
              Ôn thi trắc nghiệm cùng{' '}
              <span className="text-[#D97706]">Happy!</span> 🐣
            </h1>

            <p className="text-sm sm:text-base text-[#7C623B] leading-relaxed">
              Toàn bộ ngân hàng câu hỏi môn <strong className="text-[#4A3519]">{currentSubject?.name || 'Dược lý'}</strong> được đóng gói hoàn chỉnh, chuẩn hóa 4 mức độ nhận thức (Nhận biết, Thông hiểu, Vận dụng, Vận dụng cao), chấm điểm tự động và giải thích chi tiết.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigateToExam('chapter')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#D97706] hover:to-[#B45309] text-white font-display font-bold text-sm sm:text-base shadow-happy transition-all"
              >
                <BookOpen className="w-5 h-5" />
                <span>Luyện theo chương {currentSubject?.name} 🐣</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateToExam('comprehensive')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-[#FFFDF4] text-[#4A3519] border-2 border-[#F59E0B] font-display font-bold text-sm sm:text-base shadow-sm transition-all"
              >
                <Layers className="w-5 h-5 text-[#D97706]" />
                <span>Thi đề tổng hợp 40 câu ✨</span>
              </button>

              {onNavigateToTheory && (
                <button
                  type="button"
                  onClick={onNavigateToTheory}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#FFF8DC] hover:bg-[#FEF3C7] text-[#B45309] border-2 border-[#FDE08B] font-display font-bold text-sm sm:text-base shadow-xs transition-all"
                >
                  <GraduationCap className="w-5 h-5 text-[#D97706]" />
                  <span>Học lý thuyết Thuốc YHCT (Bài 1 → Bài 5) 📖</span>
                </button>
              )}
            </div>
          </div>

          {/* Mascot & Quick Stats Card */}
          <div className="w-full max-w-xs bg-white/95 backdrop-blur rounded-3xl border-2 border-[#FDE08B] p-6 shadow-happy text-center space-y-4 shrink-0">
            <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-[#FFFBEB] to-[#FDE68A]/70 border-2 border-[#FDE08B] flex items-center justify-center shadow-sm p-1.5">
              <HappyAvatarImg className="w-20 h-20 animate-float-slow" />
            </div>
            <div>
              <p className="font-display font-bold text-base text-[#4A3519]">
                Môn: {currentSubject?.name || 'Dược lý'} {currentSubject?.icon || '💊'}
              </p>
              <p className="text-xs text-[#7C623B]">
                {currentSubject?.description || 'Ngân hàng câu hỏi trắc nghiệm chuẩn hóa'}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-center">
              <div className="p-3 rounded-2xl bg-[#FFFDF4] border border-[#F7E3A3]">
                <p className="font-display font-extrabold text-xl text-[#D97706]">
                  {chapters.length}
                </p>
                <p className="text-[11px] font-semibold text-[#7C623B]">
                  Chương bài học
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-[#FFFDF4] border border-[#F7E3A3]">
                <p className="font-display font-extrabold text-xl text-[#D97706]">
                  {totalQuestionsInBank}
                </p>
                <p className="text-[11px] font-semibold text-[#7C623B]">
                  Câu trắc nghiệm
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-[#FFFDF4] border border-[#F7E3A3]">
                <p className="font-display font-extrabold text-xl text-[#4A3519]">
                  {recentHistory.length}
                </p>
                <p className="text-[11px] font-semibold text-[#7C623B]">
                  Lần đã làm bài
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-[#FFFDF4] border border-[#F7E3A3]">
                <p className="font-display font-extrabold text-xl text-emerald-600">
                  {highestScore !== null ? highestScore.toFixed(1) : '—'}
                </p>
                <p className="text-[11px] font-semibold text-[#7C623B]">
                  Điểm cao nhất
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active In-Progress Exam Banner (if any) */}
      {hasInProgressExam && (
        <section className="rounded-3xl bg-white border-2 border-[#F59E0B] p-5 sm:p-6 shadow-happy flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF8DC] text-[#D97706] flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base sm:text-lg text-[#4A3519]">
                Bạn đang có một bài kiểm tra chưa nộp! 🐣
              </h2>
              <p className="text-xs sm:text-sm text-[#7C623B]">
                Hệ thống đã lưu lại toàn bộ các câu trả lời bạn đã chọn. Bạn muốn làm tiếp hay tạo đề mới?
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={onDiscardInProgressExam}
              className="px-4 py-2.5 rounded-xl border border-[#FDE08B] text-xs font-bold text-[#7C623B] hover:text-[#4A3519] hover:bg-[#FFFDF4]"
            >
              Tạo đề mới
            </button>
            <button
              type="button"
              onClick={onResumeExam}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-white text-xs sm:text-sm font-bold shadow-sm"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Tiếp tục làm bài</span>
            </button>
          </div>
        </section>
      )}

      {/* Subject Selection Area */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display font-bold text-xl text-[#4A3519] flex items-center gap-2">
            <span>Danh mục Môn học</span>
            <span className="text-base">📚</span>
          </h2>
          <p className="text-xs text-[#7C623B]">
            Chọn môn học để xem chương và bắt đầu luyện tập.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((sub) => {
            const isSelected = currentSubject?.id === sub.id;
            return (
              <div
                key={sub.id}
                onClick={() => onSelectSubject(sub)}
                className={`cursor-pointer rounded-3xl p-5 border-2 transition-all flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-white border-[#F59E0B] shadow-happy ring-4 ring-[#FDE68A]/55'
                    : 'bg-white/85 border-[#F7E3A3] hover:border-[#FDE08B] hover:bg-white'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{sub.icon || '💊'}</span>
                    {isSelected && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B]">
                        Đang chọn 🌻
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#4A3519]">
                    {sub.name}
                  </h3>
                  <p className="text-xs text-[#7C623B] line-clamp-2">
                    {sub.description || 'Ngân hàng câu hỏi trắc nghiệm ôn tập'}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#FEF3C7] text-xs">
                  <span className="font-semibold text-[#7C623B]">
                    {sub.total_chapters} chương • <strong className="text-[#D97706]">{sub.total_questions} câu</strong>
                  </span>
                  <span className="text-[#D97706] font-bold inline-flex items-center gap-1">
                    <span>Luyện tập</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3 Quick Action Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div
          onClick={() => onNavigateToExam('chapter')}
          className="cursor-pointer group bg-white rounded-3xl border-2 border-[#F7E3A3] hover:border-[#F59E0B] p-6 shadow-happy-sm transition-all space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF8DC] text-[#D97706] flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <HappyBadgeIcon className="w-7 h-7 opacity-90 group-hover:scale-110 transition-transform" />
          </div>
          <h3 className="font-display font-bold text-lg text-[#4A3519]">
            1. Luyện tập theo chương
          </h3>
          <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
            Chọn từng chương bài học của môn {currentSubject?.name}, bật/tắt chế độ lọc câu hỏi Nhận biết &amp; Thông hiểu, hoặc ôn trọn bộ {chapterQuestionCount} câu của chương.
          </p>
          <div className="pt-1 inline-flex items-center gap-1 text-xs font-bold text-[#D97706] group-hover:translate-x-1 transition-transform">
            <span>Vào chọn chương ngay</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        <div
          onClick={() => onNavigateToExam('comprehensive')}
          className="cursor-pointer group bg-white rounded-3xl border-2 border-[#F7E3A3] hover:border-[#F59E0B] p-6 shadow-happy-sm transition-all space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF8DC] text-[#D97706] flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <HappyBadgeIcon className="w-7 h-7 opacity-90 group-hover:scale-110 transition-transform" />
          </div>
          <h3 className="font-display font-bold text-lg text-[#4A3519]">
            2. Làm đề tổng hợp
          </h3>
          <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
            Bốc câu hỏi ngẫu nhiên cân bằng từ tất cả các chương của môn {currentSubject?.name} hoặc cấu hình cơ cấu 15 Nhận biết, 10 Thông hiểu, 10 Vận dụng, 5 Vận dụng cao.
          </p>
          <div className="pt-1 inline-flex items-center gap-1 text-xs font-bold text-[#D97706] group-hover:translate-x-1 transition-transform">
            <span>Tạo đề tổng hợp ngay</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        <div
          onClick={onNavigateToHistory}
          className="cursor-pointer group bg-white rounded-3xl border-2 border-[#F7E3A3] hover:border-[#F59E0B] p-6 shadow-happy-sm transition-all space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF8DC] text-[#D97706] flex items-center justify-center">
              <History className="w-6 h-6" />
            </div>
            <HappyBadgeIcon className="w-7 h-7 opacity-90 group-hover:scale-110 transition-transform" />
          </div>
          <h3 className="font-display font-bold text-lg text-[#4A3519]">
            3. Xem lại lịch sử &amp; giải thích
          </h3>
          <p className="text-xs sm:text-sm text-[#7C623B] leading-relaxed">
            Xem lại điểm số, tỷ lệ chính xác, lọc câu đúng/sai/bỏ trống và đọc lời giải thích chi tiết của từng lần làm bài trước đó.
          </p>
          <div className="pt-1 inline-flex items-center gap-1 text-xs font-bold text-[#D97706] group-hover:translate-x-1 transition-transform">
            <span>Mở lịch sử làm bài</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </section>

      {/* Chapter List of Current Subject */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display font-bold text-xl text-[#4A3519] flex items-center gap-2 flex-wrap">
              <span>Hệ thống Đề thi theo Chương – Môn {currentSubject?.name || 'Châm cứu 1'}</span>
              <span className="text-base">{currentSubject?.icon || '🌻'}</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B]">
                {chapters.length} chương = {chapters.length} đề ({totalQuestionsInBank} câu)
              </span>
            </h2>
            <p className="text-xs text-[#7C623B]">
              Mỗi chương là 1 đề kiểm tra tiêu chuẩn gồm {chapterQuestionCount} câu trắc nghiệm • <strong>Thời gian làm bài: 30 phút / đề</strong>. Nhấn &ldquo;Làm ngay Đề&rdquo; để vào thi ngay!
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateToExam('chapter')}
            className="text-xs font-bold text-[#D97706] hover:underline flex items-center gap-1 shrink-0"
          >
            <span>Tùy chỉnh bộ lọc chi tiết</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {loadingChapters ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-32 rounded-3xl bg-white/70 border border-[#F7E3A3] animate-pulse p-5"
              />
            ))}
          </div>
        ) : chapters.length === 0 ? (
          <div className="p-8 bg-white rounded-3xl border border-[#FDE08B] text-center text-xs text-[#7C623B]">
            Môn này hiện chưa có câu hỏi. Bạn có thể nạp câu hỏi cho môn học này bất kỳ lúc nào!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {chapters.map((ch, idx) => (
              <div
                key={ch.id}
                className="bg-white rounded-3xl border-2 border-[#F7E3A3] hover:border-[#F59E0B] p-5 shadow-happy-sm flex flex-col justify-between gap-4 transition-all"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B]">
                      Đề số {idx + 1} • {ch.total_questions} câu • ⏱️ 30 phút
                    </span>
                    <span className="text-xs text-[#7C623B]">Đủ 4 mức độ nhận thức</span>
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519]">
                    {ch.name}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(
                      [
                        'recognition',
                        'understanding',
                        'application',
                        'advanced_application',
                      ] as const
                    ).map((lvl) => (
                      <span
                        key={lvl}
                        className="text-[11px] px-2 py-0.5 rounded-lg bg-[#FFFDF4] text-[#7C623B] border border-[#F7E3A3]"
                      >
                        {QUESTION_LEVEL_CONFIG[lvl].iconEmoji}{' '}
                        {QUESTION_LEVEL_CONFIG[lvl].label}:{' '}
                        <strong className="text-[#4A3519]">
                          {ch.counts_by_type[lvl] || 0}
                        </strong>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[#FEF3C7] pt-3">
                  <button
                    type="button"
                    onClick={() => onNavigateToExam('chapter', ch.id)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#FFFDF4] hover:bg-[#FEF3C7] text-[#4A3519] border border-[#FDE08B] text-xs font-semibold transition-all"
                  >
                    <span>Tùy chỉnh lọc</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onQuickStartChapterExam
                        ? onQuickStartChapterExam(ch.id)
                        : onNavigateToExam('chapter', ch.id)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-white text-xs font-bold shadow-sm transition-all"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Làm ngay Đề {idx + 1} ({ch.total_questions} câu) 🐣</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
