import React, { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { HAPPY_SPRITE_META } from './HappyMascot';
import { KITTY_CONFIG } from './HelloKittyMascot';
import { happySound } from '../../utils/happySound';

interface ChickSpec {
  id: string;
  name: string;
  sizeRatio: number;
  speedRatio: number;
  startXRatio: number;
  startYRatio: number;
  startAngle: number;
  phaseOffset: number;
  hueFilter: string;
}

const CHICK_SPECS: ChickSpec[] = [
  {
    id: 'chick-1',
    name: 'Bé Chíp',
    sizeRatio: 0.56,
    speedRatio: 0.92,
    startXRatio: 0.22,
    startYRatio: 0.72,
    startAngle: -0.55,
    phaseOffset: 0.4,
    hueFilter: 'brightness(1.03)',
  },
  {
    id: 'chick-2',
    name: 'Bé Bông',
    sizeRatio: 0.50,
    speedRatio: 1.05,
    startXRatio: 0.76,
    startYRatio: 0.34,
    startAngle: 2.35,
    phaseOffset: 1.9,
    hueFilter: 'saturate(1.06)',
  },
  {
    id: 'chick-3',
    name: 'Bé Nắng',
    sizeRatio: 0.46,
    speedRatio: 0.84,
    startXRatio: 0.16,
    startYRatio: 0.30,
    startAngle: 0.45,
    phaseOffset: 3.3,
    hueFilter: 'brightness(1.05) saturate(1.04)',
  },
  {
    id: 'chick-4',
    name: 'Bé Mật',
    sizeRatio: 0.42,
    speedRatio: 1.12,
    startXRatio: 0.82,
    startYRatio: 0.68,
    startAngle: -2.4,
    phaseOffset: 4.8,
    hueFilter: 'saturate(1.08)',
  },
];

const CHICK_CHIRPS = [
  'Chíp chíp! 🐣',
  'Đợi em với! 🐥',
  'Cố lên nha! 💛',
  'Điểm 10 nà! ⭐',
  'Vui quá đi! ✨',
  'Học giỏi nha! 🌻',
  'Tự tin lên! ⚡',
  'Cưng quá trời! 🥚',
];

interface ChickRuntime {
  x: number;
  y: number;
  angle: number;
  turnRate: number;
  turnTimer: number;
  phase: number;
  hop: number;
  pauseTimer: number;
  nextPauseIn: number;
  sparkleTimer: number;
}

// Lưu trạng thái toàn cục để đàn con không bị reset vị trí khi chuyển tab
let globalFlockState: ChickRuntime[] | null = null;

export interface HappyChicksFlockProps {
  enabled: boolean;
  parentSize: number;
  speedLevel: 'slow' | 'normal' | 'fast';
  cheerTrigger?: number;
}

export const HappyChicksFlock: React.FC<HappyChicksFlockProps> = ({
  enabled,
  parentSize,
  speedLevel,
  cheerTrigger = 0,
}) => {
  const layerRef = useRef<HTMLDivElement>(null);
  const wrapRefs = useRef<Array<HTMLDivElement | null>>([]);
  const spriteRefs = useRef<Array<HTMLImageElement | null>>([]);
  const hopRequestsRef = useRef<boolean[]>(CHICK_SPECS.map(() => false));

  const parentSizeRef = useRef(parentSize);
  parentSizeRef.current = parentSize;

  const [chirps, setChirps] = useState<Record<string, string>>({});
  const chirpTimersRef = useRef<Record<string, number>>({});

  const triggerChickChirp = useCallback((idx: number, customMsg?: string) => {
    const spec = CHICK_SPECS[idx];
    if (!spec) return;
    hopRequestsRef.current[idx] = true;
    happySound.playBabyChickChirp(idx);
    const msg =
      customMsg || CHICK_CHIRPS[Math.floor(Math.random() * CHICK_CHIRPS.length)];
    setChirps((prev) => ({ ...prev, [spec.id]: msg }));
    window.clearTimeout(chirpTimersRef.current[spec.id]);
    chirpTimersRef.current[spec.id] = window.setTimeout(() => {
      setChirps((prev) => {
        const next = { ...prev };
        delete next[spec.id];
        return next;
      });
    }, 2800);
  }, []);

  // Khi bấm nút "Gọi đàn con" -> cả 4 bé lần lượt nhảy lên kêu chíp chíp
  useEffect(() => {
    if (cheerTrigger > 0 && enabled) {
      const timeouts: number[] = [];
      CHICK_SPECS.forEach((_, idx) => {
        const tid = window.setTimeout(() => {
          triggerChickChirp(idx);
        }, idx * 140);
        timeouts.push(tid);
      });
      return () => timeouts.forEach((t) => window.clearTimeout(t));
    }
  }, [cheerTrigger, enabled, triggerChickChirp]);

  useEffect(() => {
    return () => {
      Object.values(chirpTimersRef.current).forEach((t) => window.clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const layer = layerRef.current;
    if (!layer) return;

    const reduceMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduceMotion = reduceMotionMq.matches;
    const onMotionPref = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
    };
    reduceMotionMq.addEventListener('change', onMotionPref);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const minTop = 84;

    // Khởi tạo trạng thái lần đầu cho đàn 4 bé Happy con
    if (!globalFlockState || globalFlockState.length !== CHICK_SPECS.length) {
      globalFlockState = CHICK_SPECS.map((spec, idx) => {
        const s = Math.max(36, Math.round(parentSizeRef.current * spec.sizeRatio));
        const x = Math.max(16, Math.min(vw - s - 16, vw * spec.startXRatio));
        const y = Math.max(minTop, Math.min(vh - s - 24, vh * spec.startYRatio));
        return {
          x,
          y,
          angle: spec.startAngle,
          turnRate: (idx % 2 === 0 ? 1 : -1) * 0.45,
          turnTimer: 1.5 + idx * 0.7,
          phase: spec.phaseOffset,
          hop: 0,
          pauseTimer: 0,
          nextPauseIn: 5 + idx * 2.2,
          sparkleTimer: idx * 0.25,
        };
      });
    }
    const flock = globalFlockState;

    // Pool hạt sáng nhỏ cho cả đàn
    const sparklePool: HTMLSpanElement[] = [];
    const icons = ['✦', '⭐', '💛', '✨'];
    for (let i = 0; i < 12; i++) {
      const sp = document.createElement('span');
      sp.className = 'happy-sparkle';
      sp.style.fontSize = '9px';
      sp.textContent = icons[i % icons.length];
      layer.appendChild(sp);
      sparklePool.push(sp);
    }
    let sparkleCursor = 0;

    let rafId = 0;
    let prev = performance.now();
    let lastAmbientChirpAt = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;

      const curW = window.innerWidth;
      const curH = window.innerHeight;
      const baseSpeed =
        speedLevel === 'slow'
          ? KITTY_CONFIG.speedSlow
          : speedLevel === 'fast'
          ? KITTY_CONFIG.speedFast
          : KITTY_CONFIG.speedNormal;
      const speedScale = curW < 640 ? 0.76 : 0.92;
      const moving = !reduceMotion;

      for (let i = 0; i < CHICK_SPECS.length; i++) {
        const spec = CHICK_SPECS[i];
        const st = flock[i];
        const wrap = wrapRefs.current[i];
        const sprite = spriteRefs.current[i];
        if (!wrap || !sprite) continue;

        const chickSize = Math.max(36, Math.round(parentSizeRef.current * spec.sizeRatio));
        const minX = 12;
        const maxX = Math.max(minX + 40, curW - chickSize - 16);
        const minY = 84;
        const maxY = Math.max(minY + 40, curH - chickSize - 18);

        if (hopRequestsRef.current[i]) {
          hopRequestsRef.current[i] = false;
          if (st.hop <= 0) st.hop = 0.0001;
          // Xoay nhẹ sang hướng mới tinh nghịch khi bị chọc
          st.angle += (Math.random() - 0.5) * 1.4;
        }

        if (moving) {
          // Thỉnh thoảng bé dừng lại nhún nhảy một cái rồi chạy tiếp
          if (st.pauseTimer > 0) {
            st.pauseTimer -= dt;
            st.phase += dt * 4.5;
          } else {
            st.nextPauseIn -= dt;
            if (st.nextPauseIn <= 0) {
              st.pauseTimer = 0.55 + Math.random() * 0.45;
              st.nextPauseIn = 6.5 + Math.random() * 6.5;
              if (st.hop <= 0) st.hop = 0.0001;
              st.turnRate = (Math.random() - 0.5) * 1.8;
              // Thỉnh thoảng 1 bé trong đàn khẽ kêu "chíp chíp" êm nhẹ (tối đa 1 lần mỗi ~16s)
              if (now - lastAmbientChirpAt > 16000 && Math.random() < 0.6) {
                lastAmbientChirpAt = now;
                happySound.playAmbientChirp(i);
              }
            }

            // Đổi góc lượn mượt mà để chạy loanh quanh tự nhiên khắp web
            st.turnTimer -= dt;
            if (st.turnTimer <= 0) {
              st.turnRate = (Math.random() - 0.5) * 1.55;
              st.turnTimer = 1.4 + Math.random() * 2.2;
            }
            st.angle += st.turnRate * dt;

            // Đẩy nhẹ ra xa nhau để đàn con tản đều khắp màn hình, không đè lên nhau
            let sepX = 0;
            let sepY = 0;
            for (let j = 0; j < flock.length; j++) {
              if (i === j) continue;
              const other = flock[j];
              const dx = st.x - other.x;
              const dy = st.y - other.y;
              const dist = Math.hypot(dx, dy);
              const safeDist = chickSize * 1.55;
              if (dist > 0.01 && dist < safeDist) {
                const push = (safeDist - dist) / safeDist;
                sepX += (dx / dist) * push;
                sepY += (dy / dist) * push;
              }
            }

            const v = baseSpeed * speedScale * spec.speedRatio;
            let vx = Math.cos(st.angle) * v + sepX * 55;
            let vy = Math.sin(st.angle) * v + sepY * 55;

            st.x += vx * dt;
            st.y += vy * dt;

            // Nảy mượt khi chạm 4 mép màn hình
            let bounced = false;
            if (st.x <= minX) {
              st.x = minX;
              vx = Math.abs(vx);
              bounced = true;
            } else if (st.x >= maxX) {
              st.x = maxX;
              vx = -Math.abs(vx);
              bounced = true;
            }

            if (st.y <= minY) {
              st.y = minY;
              vy = Math.abs(vy);
              bounced = true;
            } else if (st.y >= maxY) {
              st.y = maxY;
              vy = -Math.abs(vy);
              bounced = true;
            }

            if (bounced) {
              st.angle = Math.atan2(vy, vx) + (Math.random() - 0.5) * 0.35;
              if (st.hop <= 0) st.hop = 0.0001;
            }

            st.phase += dt * (9.5 + spec.speedRatio * 2.2);

            // Hạt lấp lánh nhẹ phía sau đàn con
            st.sparkleTimer += dt;
            if (st.sparkleTimer >= 1.05 + i * 0.15) {
              st.sparkleTimer = 0;
              const sp = sparklePool[sparkleCursor++ % sparklePool.length];
              sp.style.position = 'fixed';
              sp.style.left = `${st.x + chickSize * 0.5 - Math.cos(st.angle) * chickSize * 0.38}px`;
              sp.style.top = `${st.y + chickSize * 0.72}px`;
              sp.animate(
                [
                  { opacity: 0, transform: 'translate(-50%,-50%) scale(0.35)' },
                  { opacity: 0.85, transform: 'translate(-50%,-80%) scale(1)', offset: 0.3 },
                  { opacity: 0, transform: 'translate(-50%,-135%) scale(0.5)' },
                ],
                { duration: 950, easing: 'ease-out' }
              );
            }
          }
        }

        if (st.hop > 0) {
          st.hop += dt / 0.42;
          if (st.hop >= 1) st.hop = 0;
        }

        const isPaused = st.pauseTimer > 0;
        const hopY = st.hop > 0 ? -Math.sin(st.hop * Math.PI) * 14 : 0;
        const strideBob = moving && !isPaused ? -Math.abs(Math.sin(st.phase)) * 4.5 : 0;
        const tiltDeg = moving && !isPaused ? Math.cos(st.phase) * 7 : Math.sin(st.phase) * 2.5;
        const leanDeg = Math.cos(st.angle) * 4;

        const stretchWave = moving && !isPaused ? Math.abs(Math.sin(st.phase)) : 0;
        const hopStretch = st.hop > 0 ? Math.sin(st.hop * Math.PI) * 0.14 : 0;
        const scaleY = 1 + stretchWave * 0.065 + hopStretch - (1 - stretchWave) * 0.03;
        const scaleX = 1 - stretchWave * 0.045 - hopStretch * 0.6 + (1 - stretchWave) * 0.03;

        wrap.style.transform = `translate3d(${st.x.toFixed(2)}px, ${(
          st.y +
          hopY +
          strideBob
        ).toFixed(2)}px, 0)`;

        sprite.style.transform = `rotate(${(tiltDeg + leanDeg).toFixed(
          2
        )}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      reduceMotionMq.removeEventListener('change', onMotionPref);
      sparklePool.forEach((sp) => sp.remove());
    };
  }, [enabled, speedLevel]);

  if (!enabled) return null;

  return createPortal(
    <div
      ref={layerRef}
      data-kitty-layer
      data-sorting-layer={HAPPY_SPRITE_META.sortingLayer}
      aria-hidden="true"
      className="happy-layer happy-layer-fixed happy-flock-layer"
    >
      {CHICK_SPECS.map((spec, idx) => {
        const chickSize = Math.max(36, Math.round(parentSize * spec.sizeRatio));
        const msg = chirps[spec.id];
        return (
          <div
            key={spec.id}
            ref={(el) => {
              wrapRefs.current[idx] = el;
            }}
            onClick={() => triggerChickChirp(idx)}
            title={`Nhấn vào ${spec.name} (đàn con Happy)! 🐣`}
            className="happy-walker happy-chick-walker cursor-pointer"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: chickSize,
              height: chickSize,
              pointerEvents: 'auto',
            }}
          >
            {msg && (
              <div className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-xl bg-[#FFFBEB] border border-[#F59E0B] text-[10px] font-bold text-[#78350F] shadow-sm whitespace-nowrap animate-bounce z-50">
                <span>{msg}</span>
              </div>
            )}
            <img
              ref={(el) => {
                spriteRefs.current[idx] = el;
              }}
              src={HAPPY_SPRITE_META.assetUrl}
              alt={spec.name}
              width={chickSize}
              height={chickSize}
              draggable={false}
              className="happy-sprite select-none"
              style={{
                width: chickSize,
                height: chickSize,
                transformOrigin: '50% 100%',
                objectFit: 'contain',
                filter: spec.hueFilter,
              }}
            />
          </div>
        );
      })}
    </div>,
    document.body
  );
};
