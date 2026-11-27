import React, { useState, useEffect, useCallback } from 'react';
import { Subject, Chapter, ExamAttempt } from './types/quiz';
import { fetchSubjects, fetchChapters, fetchExamAttempt, generateExam } from './services/api';
import {
  loadPersistedExamState,
  clearPersistedExamState,
} from './utils/formatters';
import { HeaderNavbar, HappyBadgeIcon, MainNavTab } from './components/KittyDecorations';
import { HomeView } from './components/HomeView';
import { ExamSetupView } from './components/ExamSetupView';
import { ActiveExamView } from './components/ActiveExamView';
import { ExamResultView } from './components/ExamResultView';
import { HistoryView } from './components/HistoryView';
import { TheoryView } from './components/TheoryView';
// Tải lười nhân vật chủ đạo Happy
const HappyMascotController = React.lazy(() =>
  import('./components/mascot/HelloKittyMascot').then((m) => ({ default: m.HappyMascotController }))
);

type ExamStage = 'setup' | 'taking' | 'result';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MainNavTab>('home');
  const [examStage, setExamStage] = useState<ExamStage>('setup');
  const [presetExamMode, setPresetExamMode] = useState<'chapter' | 'comprehensive'>('chapter');
  const [presetChapterId, setPresetChapterId] = useState<number | null>(null);

  // Danh sách các môn học
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [currentSubject, setCurrentSubject] = useState<Subject | null>(null);

  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loadingChapters, setLoadingChapters] = useState<boolean>(true);
  const [chapterError, setChapterError] = useState<string | null>(null);

  const [currentAttempt, setCurrentAttempt] = useState<ExamAttempt | null>(null);
  const [inProgressAttempt, setInProgressAttempt] = useState<ExamAttempt | null>(null);

  // Tải danh sách môn học
  const loadSubjectsData = useCallback(async () => {
    try {
      const list = await fetchSubjects();
      setSubjects(list);
      if (list.length > 0) {
        setCurrentSubject((prev) => {
          if (prev && list.some((s) => s.id === prev.id)) {
            return list.find((s) => s.id === prev.id) || prev;
          }
          // Ưu tiên chọn môn Châm cứu 1 mặc định để thấy ngay 9 chương (9 đề - 360 câu) vừa cập nhật
          const chamCuu = list.find((s) => s.code === 'cham-cuu1');
          const duocLy = list.find((s) => s.code === 'duoc-ly');
          return chamCuu || duocLy || list[0];
        });
      }
    } catch (err: any) {
      console.error('Không thể tải danh sách môn học:', err);
    }
  }, []);

  useEffect(() => {
    loadSubjectsData();
  }, [loadSubjectsData]);

  // Tải danh sách chương theo môn học đang chọn
  const loadChaptersData = useCallback(async (subjectId?: number | null) => {
    try {
      setLoadingChapters(true);
      setChapterError(null);
      const targetId = subjectId !== undefined ? subjectId : currentSubject?.id;
      const data = await fetchChapters(targetId);
      setChapters(data);
    } catch (err: any) {
      setChapterError(
        err.message || 'Không thể kết nối đến máy chủ để tải danh sách chương.'
      );
    } finally {
      setLoadingChapters(false);
    }
  }, [currentSubject?.id]);

  useEffect(() => {
    if (currentSubject) {
      loadChaptersData(currentSubject.id);
    } else {
      loadChaptersData();
    }
  }, [currentSubject, loadChaptersData]);

  const handleSelectSubject = (subj: Subject) => {
    setCurrentSubject(subj);
    loadChaptersData(subj.id);
  };

  // Restore in-progress exam from localStorage if available
  useEffect(() => {
    const persisted = loadPersistedExamState();
    if (persisted?.attemptId) {
      fetchExamAttempt(persisted.attemptId)
        .then((attempt) => {
          if (attempt.status === 'in_progress') {
            setInProgressAttempt(attempt);
          } else {
            clearPersistedExamState();
          }
        })
        .catch(() => {
          clearPersistedExamState();
        });
    }
  }, []);

  const handleGoHome = () => {
    setActiveTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToExamSetup = (
    mode: 'chapter' | 'comprehensive' = 'chapter',
    chapterId?: number
  ) => {
    setPresetExamMode(mode);
    if (chapterId !== undefined) {
      setPresetChapterId(chapterId);
    }
    setActiveTab('exam');
    setExamStage('setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickStartChapterExam = async (chapterId: number, subjectOverride?: Subject) => {
    const targetSub = subjectOverride || currentSubject;
    try {
      const res = await generateExam({
        subject_id: targetSub?.id,
        exam_mode: 'chapter',
        chapter_id: chapterId,
        filter_enabled: false,
        selected_types: [],
        question_count: targetSub?.code === 'thuoc' ? 50 : 40,
        shuffle: true,
      });
      if (res.status === 'created' && res.attempt) {
        handleExamStarted(res.attempt);
      } else {
        handleNavigateToExamSetup('chapter', chapterId);
      }
    } catch {
      handleNavigateToExamSetup('chapter', chapterId);
    }
  };

  const handleExamStarted = (attempt: ExamAttempt) => {
    setCurrentAttempt(attempt);
    setInProgressAttempt(attempt);
    setActiveTab('exam');
    setExamStage('taking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExamSubmitted = (completedAttempt: ExamAttempt) => {
    setCurrentAttempt(completedAttempt);
    setInProgressAttempt(null);
    setActiveTab('exam');
    setExamStage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartNewExam = () => {
    setActiveTab('exam');
    setExamStage('setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeInProgress = () => {
    if (inProgressAttempt) {
      setCurrentAttempt(inProgressAttempt);
      setActiveTab('exam');
      setExamStage('taking');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDiscardInProgress = () => {
    clearPersistedExamState();
    setInProgressAttempt(null);
    setCurrentAttempt(null);
    setActiveTab('exam');
    setExamStage('setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Khi người dùng nhấn vào thanh điều hướng phía trên (Trang chủ | Đề kiểm tra | Lịch sử làm bài)
  const handleSelectTab = (tab: MainNavTab) => {
    setActiveTab(tab);
    if (tab === 'exam') {
      // Đưa về màn hình thiết lập / chọn đề kiểm tra (bài đang làm dở vẫn được lưu tạm an toàn)
      setExamStage('setup');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF4] text-[#4A3519]">
      <React.Suspense fallback={null}>
        <HappyMascotController />
      </React.Suspense>
      <HeaderNavbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        hasInProgressExam={
          Boolean(inProgressAttempt) &&
          !(activeTab === 'exam' && examStage === 'taking')
        }
        onResumeExam={handleResumeInProgress}
        subjects={subjects}
        currentSubject={currentSubject}
        onSelectSubject={handleSelectSubject}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            chapters={chapters}
            loadingChapters={loadingChapters}
            hasInProgressExam={Boolean(inProgressAttempt)}
            onResumeExam={handleResumeInProgress}
            onDiscardInProgressExam={handleDiscardInProgress}
            onNavigateToExam={handleNavigateToExamSetup}
            onQuickStartChapterExam={handleQuickStartChapterExam}
            onNavigateToHistory={() => handleSelectTab('history')}
            onNavigateToTheory={() => handleSelectTab('theory')}
            subjects={subjects}
            currentSubject={currentSubject}
            onSelectSubject={handleSelectSubject}
            onRefreshSubjects={loadSubjectsData}
          />
        )}

        {activeTab === 'theory' && (
          <TheoryView
            subjects={subjects}
            currentSubject={currentSubject}
            chapters={chapters}
            onSelectSubject={handleSelectSubject}
            onStartChapterExam={handleQuickStartChapterExam}
            onGoToExamSetup={() => handleNavigateToExamSetup('chapter')}
          />
        )}

        {activeTab === 'history' && (
          <HistoryView
            onGoToExamSetup={() => handleNavigateToExamSetup('chapter')}
            onGoHome={handleGoHome}
            subjects={subjects}
            currentSubject={currentSubject}
          />
        )}

        {activeTab === 'exam' && (
          <>
            {examStage === 'setup' && (
              <ExamSetupView
                chapters={chapters}
                loadingChapters={loadingChapters}
                chapterError={chapterError}
                onRetryChapters={() => loadChaptersData(currentSubject?.id)}
                onExamStarted={handleExamStarted}
                hasInProgressExam={Boolean(inProgressAttempt)}
                onResumeExam={handleResumeInProgress}
                initialMode={presetExamMode}
                initialChapterId={presetChapterId}
                onGoHome={handleGoHome}
                subjects={subjects}
                currentSubject={currentSubject}
                onSelectSubject={handleSelectSubject}
              />
            )}

            {examStage === 'taking' && currentAttempt && (
              <ActiveExamView
                attempt={currentAttempt}
                onExamSubmitted={handleExamSubmitted}
                onExitToHome={handleGoHome}
                onExitToSetup={() => setExamStage('setup')}
              />
            )}

            {examStage === 'result' && currentAttempt && (
              <ExamResultView
                attempt={currentAttempt}
                isFromHistory={false}
                onStartNewExam={handleStartNewExam}
                onGoHome={handleGoHome}
              />
            )}
          </>
        )}
      </main>

      <footer className="mt-12 border-t border-[#F7E3A3] bg-white/85 py-5 px-4 text-center text-xs text-[#7C623B]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-semibold text-[#4A3519]">
            <HappyBadgeIcon className="w-5 h-5" />
            <span>Happy Quiz 🐣 – Ôn thi trắc nghiệm hiệu quả mỗi ngày</span>
          </div>
          <p>
            Thiết kế tối ưu khả năng đọc câu hỏi • Lưu lịch sử &amp; đáp án chi tiết 🌻
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
