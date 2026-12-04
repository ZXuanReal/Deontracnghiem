import React, { useEffect, useState, useCallback } from 'react';
import { Eye, EyeOff, Compass, Volume2, VolumeX } from 'lucide-react';
import { HappyBadgeIcon } from '../KittyDecorations';
import { HappyDirectionMode, HappyMascot } from './HappyMascot';
import { HappyChicksFlock } from './HappyChicksFlock';
import { ChuchiMascot } from './ChuchiMascot';
import { BubbyMascot } from './BubbyMascot';
import { EllyMascot } from './EllyMascot';
import { happySound, HappySoundVolume } from '../../utils/happySound';

/* ================== Cấu hình kích thước & tốc độ chuẩn cho Happy ================== */
export const KITTY_CONFIG = {
  sizeDesktop: 112,
  sizeTablet: 92,
  sizeMobile: 72,
  speedSlow: 55,
  speedNormal: 90,
  speedFast: 140,
  waveEvery: 12,
  waveDuration: 1.8,
  sparkleEvery: 0.45,
  sparklePool: 8,
};

export type KittyScale = 'small' | 'normal' | 'large';
export type KittyWalkMode = 'bottom' | 'route';

function getMascotSize(scale: KittyScale = 'normal') {
  if (typeof window === 'undefined') return 112;
  const w = window.innerWidth;
  const multiplier = scale === 'small' ? 0.75 : scale === 'large' ? 1.25 : 1.0;
  if (w < 640) return Math.round(KITTY_CONFIG.sizeMobile * multiplier);
  if (w < 1024) return Math.round(KITTY_CONFIG.sizeTablet * multiplier);
  return Math.round(KITTY_CONFIG.sizeDesktop * multiplier);
}

export const HappyMascotController: React.FC = () => {
  // Bật/tắt bé Happy
  const [happyEnabled, setHappyEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('happy_mascot_enabled');
      return saved !== null ? saved === 'true' : true;
    } catch {
      return true;
    }
  });

  // Bật/tắt đàn con 4 bé Happy nhỏ chạy khắp web
  const [flockEnabled, setFlockEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('happy_flock_enabled');
      return saved !== null ? saved === 'true' : true;
    } catch {
      return true;
    }
  });

  // Bật/tắt bé Chuchi (kích thước bằng bé Happy nhỏ nhất)
  const [chuchiEnabled, setChuchiEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('chuchi_mascot_enabled');
      return saved !== null ? saved === 'true' : true;
    } catch {
      return true;
    }
  });

  // Bật/tắt bé Bubby (tỉ lệ gấp đôi Happy lớn, kêu "Búp biiii")
  const [bubbyEnabled, setBubbyEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('bubby_mascot_enabled');
      return saved !== null ? saved === 'true' : true;
    } catch {
      return true;
    }
  });

  // Bật/tắt bé Elly (voi hồng đi bộ, kêu "Eo liiii" & chúc mẹ Ngân xinh đẹp)
  const [ellyEnabled, setEllyEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('elly_mascot_enabled');
      return saved !== null ? saved === 'true' : true;
    } catch {
      return true;
    }
  });

  // Kích thước bé Happy: Nhỏ (84px) | Chuẩn (112px) | To rõ (140px)
  const [sizeScale, setSizeScale] = useState<KittyScale>(() => {
    try {
      const saved = localStorage.getItem('happy_mascot_size') || localStorage.getItem('kitty_mascot_size');
      if (saved === 'small' || saved === 'normal' || saved === 'large') return saved;
      return 'normal';
    } catch {
      return 'normal';
    }
  });

  // Chế độ đi: 'bottom' (Đáy màn hình) | 'route' (Men viền web)
  const [walkMode, setWalkMode] = useState<KittyWalkMode>(() => {
    try {
      const saved = localStorage.getItem('happy_mascot_mode') || localStorage.getItem('kitty_mascot_mode');
      return saved === 'route' ? 'route' : 'bottom';
    } catch {
      return 'bottom';
    }
  });

  // Hướng di chuyển của Happy khi ở chế độ toàn màn hình
  const [happyDirection, setHappyDirection] = useState<HappyDirectionMode>(() => {
    try {
      const saved = localStorage.getItem('happy_mascot_direction');
      if (saved === 'opposite' || saved === 'vertical' || saved === 'diagonal') return saved;
      return 'opposite';
    } catch {
      return 'opposite';
    }
  });

  const [speedLevel, setSpeedLevel] = useState<'slow' | 'normal' | 'fast'>('normal');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => happySound.isEnabled());
  const [ambientSoundEnabled, setAmbientSoundEnabled] = useState<boolean>(() =>
    happySound.isAmbientEnabled()
  );
  const [soundVolume, setSoundVolume] = useState<HappySoundVolume>(() => happySound.getVolume());
  const [controlOpen, setControlOpen] = useState<boolean>(false);
  const [happyCheerCount, setHappyCheerCount] = useState<number>(0);
  const [happyLocateCount, setHappyLocateCount] = useState<number>(0);
  const [flockCheerCount, setFlockCheerCount] = useState<number>(0);
  const [chuchiCheerCount, setChuchiCheerCount] = useState<number>(0);
  const [bubbyCheerCount, setBubbyCheerCount] = useState<number>(0);
  const [ellyCheerCount, setEllyCheerCount] = useState<number>(0);
  const [size, setSize] = useState(() => getMascotSize(sizeScale));

  useEffect(() => {
    const syncSize = () => {
      setSize(getMascotSize(sizeScale));
    };
    syncSize();
    window.addEventListener('resize', syncSize);
    return () => window.removeEventListener('resize', syncSize);
  }, [sizeScale]);

  const handleToggleHappyEnabled = () => {
    setHappyEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('happy_mascot_enabled', String(next));
      } catch {}
      return next;
    });
  };

  const handleToggleFlockEnabled = () => {
    setFlockEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('happy_flock_enabled', String(next));
      } catch {}
      return next;
    });
  };

  const handleToggleChuchiEnabled = () => {
    setChuchiEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('chuchi_mascot_enabled', String(next));
      } catch {}
      return next;
    });
  };

  const handleToggleBubbyEnabled = () => {
    setBubbyEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('bubby_mascot_enabled', String(next));
      } catch {}
      return next;
    });
  };

  const handleToggleEllyEnabled = () => {
    setEllyEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('elly_mascot_enabled', String(next));
      } catch {}
      return next;
    });
  };

  const handleWalkModeChange = (mode: KittyWalkMode) => {
    setWalkMode(mode);
    try {
      localStorage.setItem('happy_mascot_mode', mode);
    } catch {}
  };

  const handleSizeScaleChange = (scale: KittyScale) => {
    setSizeScale(scale);
    try {
      localStorage.setItem('happy_mascot_size', scale);
    } catch {}
    setSize(getMascotSize(scale));
  };

  const handleHappyDirectionChange = (dir: HappyDirectionMode) => {
    setHappyDirection(dir);
    try {
      localStorage.setItem('happy_mascot_direction', dir);
    } catch {}
  };

  const triggerHappyCheer = useCallback(() => {
    setHappyCheerCount((c) => c + 1);
  }, []);

  const triggerHappyLocate = useCallback(() => {
    setHappyLocateCount((c) => c + 1);
  }, []);

  const triggerFlockCheer = useCallback(() => {
    setFlockCheerCount((c) => c + 1);
  }, []);

  const triggerChuchiCheer = useCallback(() => {
    setChuchiCheerCount((c) => c + 1);
  }, []);

  const triggerBubbyCheer = useCallback(() => {
    setBubbyCheerCount((c) => c + 1);
  }, []);

  const triggerEllyCheer = useCallback(() => {
    setEllyCheerCount((c) => c + 1);
  }, []);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    happySound.setEnabled(next);
    if (next) {
      happySound.playHappyChirp();
    }
  };

  const handleToggleAmbientSound = () => {
    const next = !ambientSoundEnabled;
    setAmbientSoundEnabled(next);
    happySound.setAmbientEnabled(next);
    if (next && soundEnabled) {
      happySound.playBabyChickChirp(1, { single: false, gainScale: 0.7 });
    }
  };

  const handleSoundVolumeChange = (vol: HappySoundVolume) => {
    setSoundVolume(vol);
    happySound.setVolume(vol);
    if (soundEnabled) {
      happySound.playHappyChirp();
    }
  };

  return (
    <>
      {/* Đàn 4 bé Happy con nhỏ chạy loanh quanh khắp web */}
      <HappyChicksFlock
        enabled={flockEnabled}
        parentSize={size}
        speedLevel={speedLevel}
        cheerTrigger={flockCheerCount}
      />

      {/* Bé Chuchi (kích thước bằng bé Happy nhỏ nhất, kêu "Chuchi" & chúc mẹ Ngân) */}
      <ChuchiMascot
        enabled={chuchiEnabled}
        parentSize={size}
        speedLevel={speedLevel}
        cheerTrigger={chuchiCheerCount}
      />

      {/* Bé Bubby (tỉ lệ gấp đôi Happy lớn, đi bộ & kêu "Búp biiii") */}
      <BubbyMascot
        enabled={bubbyEnabled}
        parentSize={size}
        speedLevel={speedLevel}
        cheerTrigger={bubbyCheerCount}
      />

      {/* Bé Elly (voi hồng đi bộ, kêu "Eo liiii" & chúc mẹ Ngân xinh đẹp) */}
      <EllyMascot
        enabled={ellyEnabled}
        parentSize={size}
        speedLevel={speedLevel}
        cheerTrigger={ellyCheerCount}
      />

      {/* Nhân vật chủ đạo Happy (2D Chibi 1024x1024, Pivot Bottom Center, Sorting Layer: Characters) */}
      <HappyMascot
        enabled={happyEnabled}
        size={size}
        walkMode={walkMode}
        speedLevel={speedLevel}
        directionMode={happyDirection}
        cheerTrigger={happyCheerCount}
        locateTrigger={happyLocateCount}
      />

      {/* Floating Control Pill góc dưới bên phải màn hình */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
        {controlOpen && (
          <div className="p-4 rounded-3xl bg-white/95 backdrop-blur-md border-2 border-[#FDE08B] shadow-happy-lg w-72 space-y-3 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-[#FEF3C7] pb-2">
              <div className="flex items-center gap-1.5">
                <HappyBadgeIcon className="w-5 h-5" />
                <span className="font-display font-bold text-xs text-[#4A3519]">
                  Happy &amp; Đàn Con 🐣
                </span>
              </div>
              <button
                type="button"
                onClick={() => setControlOpen(false)}
                className="text-xs text-[#7C623B] hover:text-[#D97706] font-bold"
              >
                ✕
              </button>
            </div>

            {/* Bật/Tắt Happy & Đàn con */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#4A3519]">🐣 Happy lớn:</span>
                <button
                  type="button"
                  onClick={handleToggleHappyEnabled}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                    happyEnabled
                      ? 'bg-[#F59E0B] text-white shadow-sm'
                      : 'bg-[#FFFBEB] text-[#7C623B] border border-[#FDE68A]'
                  }`}
                >
                  {happyEnabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  <span>{happyEnabled ? 'Đang bật' : 'Đã tắt'}</span>
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#4A3519]">🐥 Đàn con (4 bé):</span>
                <button
                  type="button"
                  onClick={handleToggleFlockEnabled}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                    flockEnabled
                      ? 'bg-[#F59E0B] text-white shadow-sm'
                      : 'bg-[#FFFBEB] text-[#7C623B] border border-[#FDE68A]'
                  }`}
                >
                  {flockEnabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  <span>{flockEnabled ? 'Đang bật' : 'Đã tắt'}</span>
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#4A3519]">🐧 Bé Chuchi:</span>
                <button
                  type="button"
                  onClick={handleToggleChuchiEnabled}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                    chuchiEnabled
                      ? 'bg-[#8B5CF6] text-white shadow-sm'
                      : 'bg-[#FFFBEB] text-[#7C623B] border border-[#FDE68A]'
                  }`}
                >
                  {chuchiEnabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  <span>{chuchiEnabled ? 'Đang bật' : 'Đã tắt'}</span>
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#4A3519]">🩷 Bé Bubby (x2):</span>
                <button
                  type="button"
                  onClick={handleToggleBubbyEnabled}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                    bubbyEnabled
                      ? 'bg-[#EC4899] text-white shadow-sm'
                      : 'bg-[#FFFBEB] text-[#7C623B] border border-[#FDE68A]'
                  }`}
                >
                  {bubbyEnabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  <span>{bubbyEnabled ? 'Đang bật' : 'Đã tắt'}</span>
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#4A3519]">🐘 Bé Elly:</span>
                <button
                  type="button"
                  onClick={handleToggleEllyEnabled}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                    ellyEnabled
                      ? 'bg-[#F472B6] text-white shadow-sm'
                      : 'bg-[#FFFBEB] text-[#7C623B] border border-[#FDE68A]'
                  }`}
                >
                  {ellyEnabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  <span>{ellyEnabled ? 'Đang bật' : 'Đã tắt'}</span>
                </button>
              </div>
            </div>

            {/* Vị trí đi dạo */}
            {happyEnabled && (
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-[#4A3519]">Vị trí Happy lớn:</span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleWalkModeChange('bottom')}
                    className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all text-center flex items-center justify-center gap-1 ${
                      walkMode === 'bottom'
                        ? 'bg-[#FFF8DC] text-[#B45309] border-2 border-[#F59E0B] shadow-xs'
                        : 'bg-white text-[#7C623B] border border-[#F7E3A3] hover:bg-[#FFFDF4]'
                    }`}
                  >
                    <span>🐣 Đáy màn hình</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleWalkModeChange('route')}
                    className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all text-center flex items-center justify-center gap-1 ${
                      walkMode === 'route'
                        ? 'bg-[#FFF8DC] text-[#B45309] border-2 border-[#F59E0B] shadow-xs'
                        : 'bg-white text-[#7C623B] border border-[#F7E3A3] hover:bg-[#FFFDF4]'
                    }`}
                  >
                    <span>🐾 Men viền web</span>
                  </button>
                </div>
              </div>
            )}

            {/* Hướng di chuyển của bé Happy lớn */}
            {happyEnabled && walkMode === 'bottom' && (
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-[#4A3519]">Hướng di chuyển:</span>
                <div className="grid grid-cols-3 gap-1">
                  {(
                    [
                      { id: 'opposite', label: '↔ Ngang đáy' },
                      { id: 'vertical', label: '↕ Dọc cạnh' },
                      { id: 'diagonal', label: '✦ Chéo tự do' },
                    ] as const
                  ).map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => handleHappyDirectionChange(mode.id)}
                      className={`py-1 px-1 rounded-xl text-[10px] font-bold transition-all leading-tight ${
                        happyDirection === mode.id
                          ? 'bg-[#FFF8DC] text-[#B45309] border border-[#F59E0B] shadow-xs'
                          : 'bg-white text-[#7C623B] border border-[#F7E3A3] hover:bg-[#FFFDF4]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Chỉnh kích thước cả đàn */}
            {(happyEnabled || flockEnabled || chuchiEnabled || bubbyEnabled || ellyEnabled) && (
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-[#4A3519]">Cỡ nhân vật:</span>
                <div className="grid grid-cols-3 gap-1">
                  {(
                    [
                      { id: 'small', label: 'Nhỏ (84px)' },
                      { id: 'normal', label: 'Chuẩn (112px)' },
                      { id: 'large', label: 'To rõ (140px)' },
                    ] as const
                  ).map((scale) => (
                    <button
                      key={scale.id}
                      type="button"
                      onClick={() => handleSizeScaleChange(scale.id)}
                      className={`py-1 px-1 rounded-xl text-[10px] font-bold transition-all leading-tight ${
                        sizeScale === scale.id
                          ? 'bg-[#FFF8DC] text-[#B45309] border border-[#F59E0B] shadow-xs'
                          : 'bg-white text-[#7C623B] border border-[#F7E3A3] hover:bg-[#FFFDF4]'
                      }`}
                    >
                      {scale.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Chỉnh tốc độ */}
            {(happyEnabled || flockEnabled || chuchiEnabled || bubbyEnabled || ellyEnabled) && (
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-[#4A3519]">Tốc độ bước:</span>
                <div className="grid grid-cols-3 gap-1">
                  {(
                    [
                      { id: 'slow', label: 'Chậm' },
                      { id: 'normal', label: 'Vừa' },
                      { id: 'fast', label: 'Nhanh' },
                    ] as const
                  ).map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setSpeedLevel(lvl.id)}
                      className={`py-1 rounded-xl text-[11px] font-bold transition-all ${
                        speedLevel === lvl.id
                          ? 'bg-[#FFF8DC] text-[#B45309] border border-[#F59E0B]'
                          : 'bg-white text-[#7C623B] border border-[#F7E3A3] hover:bg-[#FFFDF4]'
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Âm thanh "Chíp chíp" */}
            <div className="pt-2 border-t border-[#FEF3C7] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#4A3519] flex items-center gap-1">
                  {soundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5 text-[#D97706]" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5 text-[#7C623B]" />
                  )}
                  <span>Tiếng "Chíp chíp":</span>
                </span>
                <button
                  type="button"
                  onClick={handleToggleSound}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                    soundEnabled
                      ? 'bg-[#F59E0B] text-white shadow-sm'
                      : 'bg-[#FFFBEB] text-[#7C623B] border border-[#FDE68A]'
                  }`}
                >
                  <span>{soundEnabled ? 'Đang bật' : 'Đang tắt'}</span>
                </button>
              </div>

              {soundEnabled && (
                <>
                  <div className="grid grid-cols-3 gap-1">
                    {(
                      [
                        { id: 'low', label: 'Nhỏ' },
                        { id: 'medium', label: 'Vừa' },
                        { id: 'high', label: 'To' },
                      ] as const
                    ).map((vol) => (
                      <button
                        key={vol.id}
                        type="button"
                        onClick={() => handleSoundVolumeChange(vol.id)}
                        className={`py-1 rounded-xl text-[11px] font-bold transition-all ${
                          soundVolume === vol.id
                            ? 'bg-[#FFF8DC] text-[#B45309] border border-[#F59E0B]'
                            : 'bg-white text-[#7C623B] border border-[#F7E3A3] hover:bg-[#FFFDF4]'
                        }`}
                      >
                        🔊 {vol.label}
                      </button>
                    ))}
                  </div>

                  <label className="flex items-center justify-between text-[11px] text-[#7C623B] cursor-pointer px-1">
                    <span>Tự kêu chíp khi đàn con nhảy</span>
                    <input
                      type="checkbox"
                      checked={ambientSoundEnabled}
                      onChange={handleToggleAmbientSound}
                      className="w-3.5 h-3.5 accent-[#F59E0B] rounded"
                    />
                  </label>
                </>
              )}
            </div>

            {/* Nút định vị & chào */}
            {(happyEnabled || flockEnabled || chuchiEnabled || bubbyEnabled || ellyEnabled) && (
              <div className="pt-1 flex flex-wrap items-center gap-1.5">
                {happyEnabled && walkMode === 'route' && (
                  <button
                    type="button"
                    onClick={triggerHappyLocate}
                    className="w-full py-1.5 px-2 rounded-xl bg-[#FFFDF4] hover:bg-[#FEF3C7] border border-[#FDE08B] text-[11px] font-bold text-[#B45309] flex items-center justify-center gap-1 transition-all"
                  >
                    <Compass className="w-3 h-3" />
                    <span>Xem bé Happy</span>
                  </button>
                )}
                {happyEnabled && (
                  <button
                    type="button"
                    onClick={triggerHappyCheer}
                    className="flex-1 py-1.5 px-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-white text-[11px] font-bold shadow-sm transition-all"
                  >
                    🐣 Happy
                  </button>
                )}
                {flockEnabled && (
                  <button
                    type="button"
                    onClick={triggerFlockCheer}
                    className="flex-1 py-1.5 px-2 rounded-xl bg-[#FFF8DC] hover:bg-[#FEF3C7] border border-[#F59E0B] text-[#B45309] text-[11px] font-bold shadow-xs transition-all"
                  >
                    🐥 Đàn con
                  </button>
                )}
                {chuchiEnabled && (
                  <button
                    type="button"
                    onClick={triggerChuchiCheer}
                    className="flex-1 py-1.5 px-2 rounded-xl bg-[#F5F3FF] hover:bg-[#EDE9FE] border border-[#A78BFA] text-[#6D28D9] text-[11px] font-bold shadow-xs transition-all"
                  >
                    🐧 Chuchi
                  </button>
                )}
                {bubbyEnabled && (
                  <button
                    type="button"
                    onClick={triggerBubbyCheer}
                    className="flex-1 py-1.5 px-2 rounded-xl bg-[#FDF2F8] hover:bg-[#FCE7F3] border border-[#F472B6] text-[#BE185D] text-[11px] font-bold shadow-xs transition-all"
                  >
                    🩷 Bubby
                  </button>
                )}
                {ellyEnabled && (
                  <button
                    type="button"
                    onClick={triggerEllyCheer}
                    className="flex-1 py-1.5 px-2 rounded-xl bg-[#FFF0F6] hover:bg-[#FCE7F3] border border-[#F472B6] text-[#9D174D] text-[11px] font-bold shadow-xs transition-all"
                  >
                    🐘 Elly
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* Cụm nút góc phải: Bật/Tắt tiếng nhanh + Menu Happy & Đàn con */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleSound}
            title={soundEnabled ? 'Tắt tiếng chíp chíp' : 'Bật tiếng chíp chíp 🐣'}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-full border-2 shadow-happy transition-all hover:scale-105 ${
              soundEnabled
                ? 'bg-[#FFF8DC] border-[#F59E0B] text-[#B45309]'
                : 'bg-white/95 border-[#FDE08B] text-[#7C623B]'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setControlOpen((prev) => !prev)}
            title="Tùy chỉnh Bé Happy, Đàn Con, Chuchi, Bubby & Elly"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 hover:bg-[#FFFBEB] border-2 border-[#FDE08B] shadow-happy text-xs font-bold text-[#4A3519] transition-all hover:scale-105"
          >
            <HappyBadgeIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Happy &amp; Elly</span>
            <span className="text-sm leading-none">🐣🐧🩷🐘</span>
            <span
              className={`w-2 h-2 rounded-full ${
                happyEnabled || flockEnabled || chuchiEnabled || bubbyEnabled || ellyEnabled
                  ? 'bg-emerald-500 animate-pulse'
                  : 'bg-gray-300'
              }`}
            />
          </button>
        </div>
      </div>
    </>
  );
};

// Export alias giữ tương thích với lazy import
export const HelloKittyMascot = HappyMascotController;
