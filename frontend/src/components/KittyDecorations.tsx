import React, { useState, useRef, useEffect } from 'react';
import { Home, BookOpen, History, Sparkles, PlayCircle, ChevronDown, Check, GraduationCap } from 'lucide-react';
import { Subject } from '../types/quiz';

export const HappyAvatarImg: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <img
    src="/assets/happy-chibi.png"
    alt="Happy"
    draggable={false}
    className={`object-contain select-none ${className}`}
  />
);

export const HappyBadgeIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Vỏ trứng chấm bi đáng yêu + chú gà Happy nhỏ */}
    <circle cx="32" cy="24" r="16" fill="#FFE047" stroke="#5C3D12" strokeWidth="2.6" />
    {/* Đôi mắt tròn */}
    <circle cx="26" cy="24" r="2.2" fill="#3B250A" />
    <circle cx="38" cy="24" r="2.2" fill="#3B250A" />
    <circle cx="25.3" cy="23.2" r="0.8" fill="#FFFFFF" />
    <circle cx="37.3" cy="23.2" r="0.8" fill="#FFFFFF" />
    {/* Mỏ cam tròn */}
    <ellipse cx="32" cy="27" rx="4.2" ry="3" fill="#FFA726" stroke="#5C3D12" strokeWidth="1.8" />
    {/* Vỏ trứng chấm bi */}
    <path
      d="M14 34L22 40L32 33L42 40L50 34C50 47 42 56 32 56C22 56 14 47 14 34Z"
      fill="#FFFDF7"
      stroke="#5C3D12"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <circle cx="23" cy="46" r="2.1" fill="#FBBF24" />
    <circle cx="32" cy="48" r="2.1" fill="#60A5FA" />
    <circle cx="41" cy="45" r="2.1" fill="#F472B6" />
    <circle cx="28" cy="41" r="1.8" fill="#34D399" />
    <circle cx="37" cy="41" r="1.8" fill="#A78BFA" />
  </svg>
);

// Export alias tương thích ngược (hiển thị hoàn toàn hình tượng Happy)
export const KittyBowSvg = HappyBadgeIcon;
export const KittyMascotSvg = HappyAvatarImg;

export type MainNavTab = 'home' | 'theory' | 'exam' | 'history';

interface NavbarProps {
  activeTab: MainNavTab;
  onSelectTab: (tab: MainNavTab) => void;
  hasInProgressExam: boolean;
  onResumeExam?: () => void;
  subjects?: Subject[];
  currentSubject?: Subject | null;
  onSelectSubject?: (sub: Subject) => void;
}

export const HeaderNavbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  hasInProgressExam,
  onResumeExam,
  subjects = [],
  currentSubject,
  onSelectSubject,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-[#F7E3A3] shadow-happy-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 py-3 flex items-center justify-between gap-3">
        {/* Brand Logo -> Always goes back to Home */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            title="Về Trang chủ Happy Quiz"
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFFBEB] to-[#FDE68A]/80 border border-[#FDE08B] shadow-sm group-hover:scale-105 transition-transform p-1">
              <HappyAvatarImg className="w-10 h-10 animate-float-slow" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#4A3519]">
                  Happy <span className="text-[#D97706]">Quiz</span>
                </span>
                <span className="text-lg" aria-hidden="true">
                  🐣
                </span>
              </div>
              <p className="text-xs text-[#7C623B] hidden sm:flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#F59E0B]" />
                <span>Hệ thống luyện thi trắc nghiệm trực tuyến</span>
              </p>
            </div>
          </button>

          {/* Subject Switcher Badge in Header */}
          {currentSubject && onSelectSubject && (
            <div className="relative hidden md:block" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF8DC] border border-[#FDE08B] text-xs font-bold text-[#4A3519] hover:bg-[#FEF3C7] transition-all shadow-sm"
              >
                <span>{currentSubject.icon || '💊'}</span>
                <span className="text-[#D97706]">Môn:</span>
                <span>{currentSubject.name}</span>
                {subjects.length > 1 && (
                  <ChevronDown className="w-3.5 h-3.5 text-[#D97706] ml-0.5" />
                )}
              </button>

              {dropdownOpen && subjects.length > 1 && (
                <div className="absolute left-0 mt-2 w-56 rounded-2xl bg-white border-2 border-[#FDE08B] shadow-happy-lg p-2 z-50 animate-in fade-in zoom-in-95">
                  <p className="text-[11px] font-bold text-[#7C623B] px-2 py-1 uppercase tracking-wider">
                    Chọn môn học
                  </p>
                  <div className="space-y-1">
                    {subjects.map((sub) => {
                      const isSelected = sub.id === currentSubject.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => {
                            onSelectSubject(sub);
                            setDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all text-left ${
                            isSelected
                              ? 'bg-[#FFF8DC] text-[#B45309] border border-[#FDE08B]'
                              : 'text-[#4A3519] hover:bg-[#FFFDF4]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span>{sub.icon || '📚'}</span>
                            <span>{sub.name}</span>
                          </div>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#D97706]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Main 3-Area Navigation: Trang chủ | Đề kiểm tra | Lịch sử làm bài */}
        <nav className="flex items-center gap-2 sm:gap-3" aria-label="Điều hướng chính">
          {hasInProgressExam && onResumeExam && (
            <button
              type="button"
              onClick={onResumeExam}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200/80 transition-colors"
            >
              <PlayCircle className="w-4 h-4 text-amber-700 animate-pulse" />
              <span>Tiếp tục bài đang làm</span>
            </button>
          )}

          <div className="flex items-center bg-[#FFFDF4] p-1.5 rounded-2xl border border-[#FDE08B]/80">
            <button
              type="button"
              onClick={() => onSelectTab('home')}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'home'
                  ? 'bg-[#F59E0B] text-white shadow-sm'
                  : 'text-[#4A3519] hover:bg-[#FDE68A]/45'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Trang chủ</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('theory')}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'theory'
                  ? 'bg-[#F59E0B] text-white shadow-sm'
                  : 'text-[#4A3519] hover:bg-[#FDE68A]/45'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Học lý thuyết</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('exam')}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'exam'
                  ? 'bg-[#F59E0B] text-white shadow-sm'
                  : 'text-[#4A3519] hover:bg-[#FDE68A]/45'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Đề kiểm tra</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('history')}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'history'
                  ? 'bg-[#F59E0B] text-white shadow-sm'
                  : 'text-[#4A3519] hover:bg-[#FDE68A]/45'
              }`}
            >
              <History className="w-4 h-4" />
              <span>Lịch sử làm bài</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};
