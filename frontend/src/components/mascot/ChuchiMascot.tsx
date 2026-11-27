import React, { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { KITTY_CONFIG } from './HelloKittyMascot';
import { happySound } from '../../utils/happySound';

/* ================== Thông số kỹ thuật bé Chuchi ================== */
export const CHUCHI_SPRITE_META = {
  name: 'Chuchi',
  count: 1,
  characterType: '2D Chibi',
  viewDirection: 'Chính diện',
  aspectRatio: '1:1',
  targetSize: { width: 1024, height: 1024 },
  format: 'PNG',
  background: 'Trong suốt',
  pivot: 'Bottom Center',
  pixelsPerUnit: 100,
  sortingLayer: 'Characters',
  assetUrl: '/assets/chuchi-chibi.png',
  /** Kích thước bằng bé Happy nhỏ nhất (Bé Mật = 42% kích thước Happy lớn) */
  sizeRatio: 0.42,
} as const;

const CHUCHI_WISHES = [
  'Chuchi! Chúc mẹ Ngân thi tốt 🐧💛',
  'Chuchi! Iem bé của baba học bài ngoann nhó 🐧✨',
];

interface ChuchiSpec {
  id: string;
  label: string;
  startXRatio: number;
  startYRatio: number;
  startAngle: number;
  speedRatio: number;
  phaseOffset: number;
}

const CHUCHI_SPECS: ChuchiSpec[] = [
  {
    id: 'chuchi-1',
    label: 'Bé Chuchi',
    startXRatio: 0.52,
    startYRatio: 0.62,
    startAngle: -0.95,
    speedRatio: 0.94,
    phaseOffset: 1.2,
  },
];

interface ChuchiRuntime {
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

let globalChuchiFlock: ChuchiRuntime[] | null = null;
let globalWishIdx = 0;

export interface ChuchiMascotProps {
  enabled: boolean;
  parentSize: number;
  speedLevel: 'slow' | 'normal' | 'fast';
  cheerTrigger?: number;
}

export const ChuchiMascot: React.FC<ChuchiMascotProps> = ({
  enabled,
  parentSize,
  speedLevel,
  cheerTrigger = 0,
}) => {
  const layerRef = useRef<HTMLDivElement>(null);
  const wrapRefs = useRef<Array<HTMLDivElement | null>>([]);
  const spriteRefs = useRef<Array<HTMLImageElement | null>>([]);
  const hopRequestsRef = useRef<boolean[]>(CHUCHI_SPECS.map(() => false));

  const parentSizeRef = useRef(parentSize);
  parentSizeRef.current = parentSize;

  const [wishMessages, setWishMessages] = useState<Record<string, string>>({});
  const wishTimersRef = useRef<Record<string, number>>({});

  const triggerSingleChuchiWish = useCallback(
    (idx: number, playAudio = true) => {
      const spec = CHUCHI_SPECS[idx];
      if (!spec) return;
      hopRequestsRef.current[idx] = true;
      if (playAudio) {
        happySound.playChuchiCall();
      }
      const msg = CHUCHI_WISHES[globalWishIdx % CHUCHI_WISHES.length];
      globalWishIdx++;
      setWishMessages((prev) => ({ ...prev, [spec.id]: msg }));
      window.clearTimeout(wishTimersRef.current[spec.id]);
      wishTimersRef.current[spec.id] = window.setTimeout(() => {
        setWishMessages((prev) => {
          const next = { ...prev };
          delete next[spec.id];
          return next;
        });
      }, 3600);
    },
    []
  );

  // Khi bấm nút "🐧 Chuchi" trong menu -> cả 10 bé nhảy tung tăng, 3 bé kêu luân phiên cho vui tai không bị ồn
  useEffect(() => {
    if (cheerTrigger > 0 && enabled) {
      const timeouts: number[] = [];
      CHUCHI_SPECS.forEach((_, idx) => {
        const tid = window.setTimeout(() => {
          const shouldSpeak = idx === 0 || idx === 3 || idx === 6;
          if (idx < 4) {
            triggerSingleChuchiWish(idx, shouldSpeak);
          } else {
            hopRequestsRef.current[idx] = true;
            if (shouldSpeak) {
              happySound.playChuchiCall(0.8);
            }
          }
        }, idx * 90);
        timeouts.push(tid);
      });
      return () => timeouts.forEach((t) => window.clearTimeout(t));
    }
  }, [cheerTrigger, enabled, triggerSingleChuchiWish]);

  useEffect(() => {
    return () => {
      Object.values(wishTimersRef.current).forEach((t) => window.clearTimeout(t));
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
    const initSize = Math.max(36, Math.round(parentSizeRef.current * CHUCHI_SPRITE_META.sizeRatio));

    if (!globalChuchiFlock || globalChuchiFlock.length !== CHUCHI_SPECS.length) {
      globalChuchiFlock = CHUCHI_SPECS.map((spec, idx) => ({
        x: Math.max(14, Math.min(vw - initSize - 16, vw * spec.startXRatio)),
        y: Math.max(86, Math.min(vh - initSize - 20, vh * spec.startYRatio)),
        angle: spec.startAngle,
        turnRate: (idx % 2 === 0 ? 1 : -1) * 0.48,
        turnTimer: 1.2 + (idx % 4) * 0.65,
        phase: spec.phaseOffset,
        hop: 0,
        pauseTimer: 0,
        nextPauseIn: 5 + idx * 1.4,
        sparkleTimer: idx * 0.2,
      }));
    }
    const flock = globalChuchiFlock;

    // Pool hạt sáng chung cho cả 10 bé Chuchi (tối ưu hiệu năng 60FPS)
    const sparkles: HTMLSpanElement[] = [];
    const icons = ['✦', '💕', '⭐', '🐧'];
    for (let i = 0; i < 16; i++) {
      const sp = document.createElement('span');
      sp.className = 'chuchi-sparkle';
      sp.textContent = icons[i % icons.length];
      layer.appendChild(sp);
      sparkles.push(sp);
    }
    let sparkleCursor = 0;

    let rafId = 0;
    let prev = performance.now();
    let lastAmbientAt = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;

      const curW = window.innerWidth;
      const curH = window.innerHeight;
      const chuchiSize = Math.max(
        36,
        Math.round(parentSizeRef.current * CHUCHI_SPRITE_META.sizeRatio)
      );
      const minX = 12;
      const maxX = Math.max(minX + 40, curW - chuchiSize - 14);
      const minY = 84;
      const maxY = Math.max(minY + 40, curH - chuchiSize - 18);

      const baseSpeed =
        speedLevel === 'slow'
          ? KITTY_CONFIG.speedSlow
          : speedLevel === 'fast'
          ? KITTY_CONFIG.speedFast
          : KITTY_CONFIG.speedNormal;
      const speedScale = curW < 640 ? 0.75 : 0.92;
      const moving = !reduceMotion;

      for (let i = 0; i < CHUCHI_SPECS.length; i++) {
        const spec = CHUCHI_SPECS[i];
        const st = flock[i];
        const wrap = wrapRefs.current[i];
        const sprite = spriteRefs.current[i];
        if (!wrap || !sprite) continue;

        if (hopRequestsRef.current[i]) {
          hopRequestsRef.current[i] = false;
          if (st.hop <= 0) st.hop = 0.0001;
          st.angle += (Math.random() - 0.5) * 1.4;
        }

        if (moving) {
          if (st.pauseTimer > 0) {
            st.pauseTimer -= dt;
            st.phase += dt * 4.8;
          } else {
            st.nextPauseIn -= dt;
            if (st.nextPauseIn <= 0) {
              st.pauseTimer = 0.55 + Math.random() * 0.45;
              st.nextPauseIn = 7 + Math.random() * 7;
              if (st.hop <= 0) st.hop = 0.0001;
              st.turnRate = (Math.random() - 0.5) * 1.8;
              if (now - lastAmbientAt > 20000 && Math.random() < 0.45) {
                lastAmbientAt = now;
                happySound.playAmbientChuchi();
              }
            }

            st.turnTimer -= dt;
            if (st.turnTimer <= 0) {
              st.turnRate = (Math.random() - 0.5) * 1.6;
              st.turnTimer = 1.4 + Math.random() * 2.2;
            }
            st.angle += st.turnRate * dt;

            // Tản nhẹ ra khỏi các bé Chuchi khác để 10 bé chạy đều khắp màn hình
            let sepX = 0;
            let sepY = 0;
            const safeDist = chuchiSize * 1.45;
            for (let j = 0; j < flock.length; j++) {
              if (i === j) continue;
              const other = flock[j];
              const dx = st.x - other.x;
              const dy = st.y - other.y;
              const dist = Math.hypot(dx, dy);
              if (dist > 0.01 && dist < safeDist) {
                const push = (safeDist - dist) / safeDist;
                sepX += (dx / dist) * push;
                sepY += (dy / dist) * push;
              }
            }

            const speed = baseSpeed * speedScale * spec.speedRatio;
            let vx = Math.cos(st.angle) * speed + sepX * 60;
            let vy = Math.sin(st.angle) * speed + sepY * 60;

            st.x += vx * dt;
            st.y += vy * dt;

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

            st.phase += dt * (9.5 + spec.speedRatio * 2.0);

            st.sparkleTimer += dt;
            if (st.sparkleTimer >= 1.9 + (i % 3) * 0.35) {
              st.sparkleTimer = 0;
              const sp = sparkles[sparkleCursor++ % sparkles.length];
              sp.style.position = 'fixed';
              sp.style.left = `${st.x + chuchiSize * 0.5 - Math.cos(st.angle) * chuchiSize * 0.35}px`;
              sp.style.top = `${st.y + chuchiSize * 0.72}px`;
              sp.animate(
                [
                  { opacity: 0, transform: 'translate(-50%,-50%) scale(0.35)' },
                  { opacity: 0.85, transform: 'translate(-50%,-85%) scale(1.0)', offset: 0.3 },
                  { opacity: 0, transform: 'translate(-50%,-135%) scale(0.5)' },
                ],
                { duration: 950, easing: 'ease-out' }
              );
            }
          }
        }

        if (st.hop > 0) {
          st.hop += dt / 0.44;
          if (st.hop >= 1) st.hop = 0;
        }

        const isPaused = st.pauseTimer > 0;
        const hopY = st.hop > 0 ? -Math.sin(st.hop * Math.PI) * 14 : 0;
        const strideBob = moving && !isPaused ? -Math.abs(Math.sin(st.phase)) * 4.2 : 0;
        const waddleDeg = moving && !isPaused ? Math.cos(st.phase) * 7.5 : Math.sin(st.phase) * 2.5;
        const leanDeg = Math.cos(st.angle) * 3.5;

        const stretchWave = moving && !isPaused ? Math.abs(Math.sin(st.phase)) : 0;
        const hopStretch = st.hop > 0 ? Math.sin(st.hop * Math.PI) * 0.14 : 0;
        const scaleY = 1 + stretchWave * 0.065 + hopStretch - (1 - stretchWave) * 0.03;
        const scaleX = 1 - stretchWave * 0.045 - hopStretch * 0.6 + (1 - stretchWave) * 0.03;

        wrap.style.transform = `translate3d(${st.x.toFixed(2)}px, ${(
          st.y +
          hopY +
          strideBob
        ).toFixed(2)}px, 0)`;

        sprite.style.transform = `rotate(${(waddleDeg + leanDeg).toFixed(
          2
        )}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      reduceMotionMq.removeEventListener('change', onMotionPref);
      sparkles.forEach((sp) => sp.remove());
    };
  }, [enabled, speedLevel]);

  if (!enabled) return null;

  const chuchiSize = Math.max(36, Math.round(parentSize * CHUCHI_SPRITE_META.sizeRatio));

  return createPortal(
    <div
      ref={layerRef}
      data-kitty-layer
      data-sorting-layer={CHUCHI_SPRITE_META.sortingLayer}
      aria-hidden="true"
      className="happy-layer happy-layer-fixed chuchi-layer"
    >
      {CHUCHI_SPECS.map((spec, idx) => {
        const msg = wishMessages[spec.id];
        return (
          <div
            key={spec.id}
            ref={(el) => {
              wrapRefs.current[idx] = el;
            }}
            onClick={() => triggerSingleChuchiWish(idx, true)}
            title={`Nhấn vào ${spec.label} để nghe tiếng "Chuchi!" và nhận lời chúc! 🐧`}
            className="happy-walker chuchi-walker cursor-pointer"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: chuchiSize,
              height: chuchiSize,
              pointerEvents: 'auto',
            }}
          >
            {msg && (
              <div className="absolute -top-11 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-2xl bg-[#FFFDF7] border-2 border-[#A78BFA] text-[11px] font-bold text-[#4A3519] shadow-md whitespace-nowrap animate-bounce z-50">
                <span>{msg}</span>
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#FFFDF7] border-b-2 border-r-2 border-[#A78BFA] rotate-45" />
              </div>
            )}

            <img
              ref={(el) => {
                spriteRefs.current[idx] = el;
              }}
              src={CHUCHI_SPRITE_META.assetUrl}
              alt={spec.label}
              width={chuchiSize}
              height={chuchiSize}
              draggable={false}
              className="chuchi-sprite select-none"
              style={{
                width: chuchiSize,
                height: chuchiSize,
                transformOrigin: '50% 100%',
                objectFit: 'contain',
              }}
            />
          </div>
        );
      })}
    </div>,
    document.body
  );
};
