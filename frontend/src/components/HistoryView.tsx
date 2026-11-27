import React, { useState, useEffect, useCallback } from 'react';
import {
  History,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  MinusCircle,
  Eye,
  BookOpen,
  Layers,
  ArrowUpDown,
  Play,
  RefreshCw,
  Home,
} from 'lucide-react';
import { ExamAttempt, HistorySummaryItem, Subject } from '../types/quiz';
import { fetchExamHistory, fetchHistoryDetail } from '../services/api';
import { formatDateTime, formatDuration } from '../utils/formatters';
import { ExamResultView } from './ExamResultView';
import { HappyAvatarImg } from './KittyDecorations';

interface HistoryViewProps {
  onGoToExamSetup: () => void;
  onGoHome?: () => void;
  subjects?: Subject[];
  currentSubject?: Subject | null;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  onGoToExamSetup,
  onGoHome,
  subjects = [],
  currentSubject,
}) => {
  const [historyList, setHistoryList] = useState<HistorySummaryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [modeFilter, setModeFilter] = useState<'all' | 'chapter' | 'comprehensive'>('all');
  const [subjectFilter, setSubjectFilter] = useState<number | 'all'>('all');

  const [selectedAttemptDetail, setSelectedAttemptDetail] = useState<ExamAttempt | null>(null);
  const [loadingDetailId, setLoadingDetailId] = useState<string | null>(null);

  const loadHistory = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const list = await fetchExamHistory({
        sort: sortOrder,
        mode: modeFilter,
        subject_id: subjectFilter !== 'all' ? subjectFilter : undefined,
      });
      setHistoryList(list);
    } catch (err: any) {
      setError(err.message || 'Không thể tải danh sách lịch sử làm bài.');
    } finally {
      setLoading(false);
    }
  }, [sortOrder, modeFilter, subjectFilter]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleViewDetail = async (attemptId: string) => {
    try {
      setLoadingDetailId(attemptId);
      setError(null);
      const detail = await fetchHistoryDetail(attemptId);
      setSelectedAttemptDetail(detail);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      setError(err.message || 'Không thể tải chi tiết lần làm bài này.');
    } finally {
      setLoadingDetailId(null);
    }
  };

  // If viewing detail of a specific attempt
  if (selectedAttemptDetail) {
    return (
      <ExamResultView
        attempt={selectedAttemptDetail}
        isFromHistory={true}
        onStartNewExam={onGoToExamSetup}
        onBackToHistory={() => setSelectedAttemptDetail(null)}
        onGoHome={onGoHome}
      />
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header & Filter Controls */}
      <div className="bg-white rounded-3xl border-2 border-[#FDE08B] p-5 sm:p-6 shadow-happy flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF8DC] border border-[#FDE08B] text-[#F59E0B] flex items-center justify-center shrink-0">
            <History className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              {onGoHome && (
                <button
                  type="button"
                  onClick={onGoHome}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFFDF4] hover:bg-[#FDE08B]/40 border border-[#FDE08B] text-xs font-bold text-[#F59E0B] transition-all"
                >
                  <Home className="w-3 h-3" />
                  <span>Về Trang chủ</span>
                </button>
              )}
              <h1 className="font-display font-bold text-xl sm:text-2xl text-[#4A3519] flex items-center gap-2">
                <span>Lịch sử làm bài</span>
                <span className="text-base" aria-hidden="true">
                  🐣
                </span>
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-[#7C623B]">
              Theo dõi tiến bộ qua từng lượt luyện tập và xem lại chi tiết câu đúng, câu sai
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Subject Filter if more than 1 subject */}
          {subjects.length > 1 && (
            <div className="flex items-center bg-[#FFFDF4] p-1 rounded-xl border border-[#F7E3A3] text-xs font-semibold">
              <button
                type="button"
                onClick={() => setSubjectFilter('all')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  subjectFilter === 'all'
                    ? 'bg-[#F59E0B] text-white'
                    : 'text-[#4A3519] hover:bg-[#FDE08B]/30'
                }`}
              >
                Tất cả môn
              </button>
              {subjects.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSubjectFilter(s.id)}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    subjectFilter === s.id
                      ? 'bg-[#F59E0B] text-white'
                      : 'text-[#4A3519] hover:bg-[#FDE08B]/30'
                  }`}
                >
                  {s.icon} {s.name}
                </button>
              ))}
            </div>
          )}

          {/* Mode Filter */}
          <div className="flex items-center bg-[#FFFDF4] p-1 rounded-xl border border-[#F7E3A3] text-xs font-semibold">
            <button
              type="button"
              onClick={() => setModeFilter('all')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                modeFilter === 'all'
                  ? 'bg-[#F59E0B] text-white'
                  : 'text-[#4A3519] hover:bg-[#FDE08B]/30'
              }`}
            >
              Tất cả
            </button>
            <button
              type="button"
              onClick={() => setModeFilter('chapter')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                modeFilter === 'chapter'
                  ? 'bg-[#F59E0B] text-white'
                  : 'text-[#4A3519] hover:bg-[#FDE08B]/30'
              }`}
            >
              Theo chương
            </button>
            <button
              type="button"
              onClick={() => setModeFilter('comprehensive')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                modeFilter === 'comprehensive'
                  ? 'bg-[#F59E0B] text-white'
                  : 'text-[#4A3519] hover:bg-[#FDE08B]/30'
              }`}
            >
              Đề tổng hợp
            </button>
          </div>

          {/* Sort Order Toggle */}
          <button
            type="button"
            onClick={() => setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFDF4] border border-[#FDE08B] text-xs font-bold text-[#4A3519] hover:bg-[#FDE08B]/30 transition-colors"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>{sortOrder === 'desc' ? 'Mới nhất trước' : 'Cũ nhất trước'}</span>
          </button>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-800 flex items-center justify-between gap-4">
          <span>{error}</span>
          <button
            type="button"
            onClick={loadHistory}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Thử lại</span>
          </button>
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-32 rounded-3xl bg-white/70 border border-[#F7E3A3] animate-pulse p-6"
            />
          ))}
        </div>
      ) : historyList.length === 0 ? (
        /* Empty History State (Section 8.1) */
        <div className="bg-white rounded-3xl border-2 border-[#FDE08B] p-10 text-center space-y-4 shadow-happy">
          <div className="w-20 h-20 rounded-3xl bg-[#FFF8DC] border border-[#FDE08B] flex items-center justify-center mx-auto">
            <HappyAvatarImg className="w-16 h-16" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="font-display font-bold text-lg sm:text-xl text-[#4A3519]">
              Bạn chưa có lần làm bài nào trong lịch sử 🐣
            </h2>
            <p className="text-xs sm:text-sm text-[#7C623B]">
              Hãy bắt đầu luyện tập một chương bài học hoặc tạo đề kiểm tra tổng hợp để hệ thống lưu lại kết quả và thống kê tiến độ cho bạn nhé!
            </p>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={onGoToExamSetup}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#D97706] hover:to-[#B45309] text-white font-display font-bold text-sm shadow-happy-sm transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Bắt đầu làm bài 🐣</span>
            </button>
          </div>
        </div>
      ) : (
        /* History Cards List */
        <div className="space-y-4">
          {historyList.map((item) => {
            const isLookingUp = loadingDetailId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border-2 border-[#F7E3A3] hover:border-[#FDE08B] p-5 sm:p-6 shadow-happy-sm transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                {/* Left Info: Mode, Title, Completed Time */}
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FFF8DC] text-[#F59E0B] border border-[#FDE08B]">
                      <span>{item.subject_icon || '💊'}</span>
                      <span>{item.subject_name || 'Dược lý'}</span>
                    </span>

                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FFF8DC] text-[#4A3519] border border-[#FDE08B]">
                      {item.exam_mode === 'chapter' ? (
                        <>
                          <BookOpen className="w-3 h-3 text-[#F59E0B]" />
                          <span>Theo chương</span>
                        </>
                      ) : (
                        <>
                          <Layers className="w-3 h-3 text-[#F59E0B]" />
                          <span>Đề tổng hợp</span>
                        </>
                      )}
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs text-[#7C623B]">
                      <Calendar className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>{formatDateTime(item.completed_at)}</span>
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs text-[#7C623B]">
                      <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>{formatDuration(item.duration_seconds)}</span>
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base sm:text-lg text-[#4A3519]">
                    {item.title}
                  </h3>

                  {/* Counts Pills: Total, Correct, Incorrect, Unanswered */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="px-2.5 py-1 rounded-xl bg-[#FFFDF4] border border-[#F7E3A3] text-xs font-semibold text-[#4A3519]">
                      Tổng: <strong>{item.total_questions} câu</strong>
                    </span>

                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Đúng: {item.correct_count}</span>
                    </span>

                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800">
                      <XCircle className="w-3.5 h-3.5 text-rose-600" />
                      <span>Sai: {item.incorrect_count}</span>
                    </span>

                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-800">
                      <MinusCircle className="w-3.5 h-3.5 text-amber-600" />
                      <span>Bỏ trống: {item.unanswered_count}</span>
                    </span>
                  </div>
                </div>

                {/* Right Info: Score + Accuracy + View Detail CTA */}
                <div className="flex items-center justify-between lg:justify-end gap-4 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#FFF8DC]">
                  <div className="text-left lg:text-right">
                    <div className="flex items-baseline lg:justify-end gap-1.5">
                      <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#F59E0B]">
                        {Number(item.score).toFixed(2)}
                      </span>
                      <span className="text-xs font-bold text-[#7C623B]">/ 10 điểm</span>
                    </div>
                    <p className="text-xs font-semibold text-[#4A3519]">
                      Chính xác: {Number(item.accuracy_percent).toFixed(2)}%
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={isLookingUp}
                    onClick={() => handleViewDetail(item.id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#FFF8DC] hover:bg-[#F59E0B] text-[#4A3519] hover:text-white border border-[#FDE08B] hover:border-[#F59E0B] font-bold text-xs sm:text-sm transition-all shrink-0 disabled:opacity-60"
                  >
                    <Eye className="w-4 h-4" />
                    <span>{isLookingUp ? 'Đang tải...' : 'Xem chi tiết'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
