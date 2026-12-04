import React, { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { KITTY_CONFIG } from './HelloKittyMascot';
import { happySound } from '../../utils/happySound';

/* ================== Thông số kỹ thuật bé Elly ================== */
export const ELLY_SPRITE_META = {
  name: 'Elly',
  characterType: '2D Chibi Plush Elephant',
  viewDirection: 'Chính diện',
  aspectRatio: '1:1',
  targetSize: { width: 1024, height: 1024 },
  format: 'PNG',
  background: 'Trong suốt',
  pivot: 'Bottom Center',
  sortingLayer: 'Characters',
  assetUrl: '/assets/elly-chibi.png',
  sizeRatio: 1.2,
} as const;

const ELLY_MESSAGES = [
  'Eo liiii! 🐘🩷 Chúc mẹ Ngân xinh đẹp ôn bài thật ngoan, nhớ bài siêu lâu nhó!',
  'Eo liiii! ✨ Mẹ Ngân xinh đẹp cố lên nào, Elly cổ vũ mẹ thi đạt điểm thật cao!',
  'Eo liiii! 💕 Ôn bài chăm chỉ rồi nghỉ ngơi chút nha mẹ Ngân xinh đẹp, thi thật tốt nhé!',
  'Eo liiii! 🌸 Mẹ Ngân của Elly vừa xinh đẹp vừa giỏi, vào phòng thi là auto 10 điểm luôn!',
  'Eo liiii! 🎀 Chúc mẹ Ngân xinh đẹp bình tĩnh, tự tin, làm bài thi thật suôn sẻ và xuất sắc!',
];

interface EllyRuntime {
  x: number;
  y: number;
  dir: 1 | -1;
  phase: number;
  hop: number;
  pauseTimer: number;
  nextPauseIn: number;
  sparkleTimer: number;
}

let globalEllyState: EllyRuntime | null = null;
let globalEllyMsgIdx = 0;

export interface EllyMascotProps {
  enabled: boolean;
  parentSize: number;
  speedLevel: 'slow' | 'normal' | 'fast';
  cheerTrigger?: number;
}

export const EllyMascot: React.FC<EllyMascotProps> = ({
  enabled,
  parentSize,
  speedLevel,
  cheerTrigger = 0,
}) => {
  const layerRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLImageElement>(null);
  const hopRequestRef = useRef<boolean>(false);

  const parentSizeRef = useRef(parentSize);
  parentSizeRef.current = parentSize;

  const [bubbleMsg, setBubbleMsg] = useState<string | null>(null);
  const bubbleTimerRef = useRef<number | null>(null);

  const triggerEllyCheer = useCallback((playAudio = true) => {
    hopRequestRef.current = true;
    if (playAudio) {
      happySound.playEllyCall();
    }
    const msg = ELLY_MESSAGES[globalEllyMsgIdx % ELLY_MESSAGES.length];
    globalEllyMsgIdx++;
    setBubbleMsg(msg);
    if (bubbleTimerRef.current) {
      window.clearTimeout(bubbleTimerRef.current);
    }
    bubbleTimerRef.current = window.setTimeout(() => {
      setBubbleMsg(null);
    }, 4200);
  }, []);

  useEffect(() => {
    if (cheerTrigger > 0 && enabled) {
      triggerEllyCheer(true);
    }
  }, [cheerTrigger, enabled, triggerEllyCheer]);

  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current) {
        window.clearTimeout(bubbleTimerRef.current);
      }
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
    const initSize = Math.round(parentSizeRef.current * ELLY_SPRITE_META.sizeRatio);

    if (!globalEllyState) {
      globalEllyState = {
        x: Math.max(16, Math.min(vw - initSize - 20, vw * 0.72)),
        y: Math.max(80, vh - initSize - 8),
        dir: -1,
        phase: 0.9,
        hop: 0,
        pauseTimer: 0,
        nextPauseIn: 6.5,
        sparkleTimer: 0,
      };
    }
    const st = globalEllyState;

    // Pool hạt tim & voi hồng lấp lánh quanh bước chân Elly
    const sparkles: HTMLSpanElement[] = [];
    const icons = ['🐘', '🩷', '✨', '💕'];
    for (let i = 0; i < 8; i++) {
      const sp = document.createElement('span');
      sp.className = 'elly-sparkle';
      sp.style.fontSize = '14px';
      sp.style.pointerEvents = 'none';
      sp.style.zIndex = '35';
      sp.style.opacity = '0';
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

      const wrap = wrapRef.current;
      const sprite = spriteRef.current;
      if (!wrap || !sprite) return;

      const curW = window.innerWidth;
      const curH = window.innerHeight;
      const ellySize = Math.round(parentSizeRef.current * ELLY_SPRITE_META.sizeRatio);
      const minX = 12;
      const maxX = Math.max(minX + 30, curW - ellySize - 16);
      const floorY = Math.max(80, curH - ellySize - 8);
      st.y = floorY;

      const baseSpeed =
        speedLevel === 'slow'
          ? KITTY_CONFIG.speedSlow
          : speedLevel === 'fast'
          ? KITTY_CONFIG.speedFast
          : KITTY_CONFIG.speedNormal;
      const speed = baseSpeed * (curW < 640 ? 0.62 : 0.78);
      const moving = !reduceMotion;

      if (hopRequestRef.current) {
        hopRequestRef.current = false;
        if (st.hop <= 0) st.hop = 0.0001;
      }

      if (moving) {
        if (st.pauseTimer > 0) {
          st.pauseTimer -= dt;
          st.phase += dt * 4.0;
        } else {
          st.nextPauseIn -= dt;
          if (st.nextPauseIn <= 0) {
            st.pauseTimer = 1.0 + Math.random() * 0.7;
            st.nextPauseIn = 7 + Math.random() * 6;
            if (st.hop <= 0) st.hop = 0.0001;
            if (now - lastAmbientAt > 26000 && Math.random() < 0.45) {
              lastAmbientAt = now;
              happySound.playAmbientElly();
            }
          }

          st.x += st.dir * speed * dt;
          if (st.x <= minX) {
            st.x = minX;
            st.dir = 1;
            if (st.hop <= 0) st.hop = 0.0001;
          } else if (st.x >= maxX) {
            st.x = maxX;
            st.dir = -1;
            if (st.hop <= 0) st.hop = 0.0001;
          }

          st.phase += dt * 7.4;

          st.sparkleTimer += dt;
          if (st.sparkleTimer >= 1.25) {
            st.sparkleTimer = 0;
            const sp = sparkles[sparkleCursor++ % sparkles.length];
            sp.style.position = 'fixed';
            sp.style.left = `${st.x + ellySize * (st.dir === 1 ? 0.25 : 0.75)}px`;
            sp.style.top = `${st.y + ellySize * 0.82}px`;
            sp.animate(
              [
                { opacity: 0, transform: 'translate(-50%,-40%) scale(0.4)' },
                { opacity: 0.9, transform: 'translate(-50%,-100%) scale(1.1)', offset: 0.35 },
                { opacity: 0, transform: 'translate(-50%,-170%) scale(0.6)' },
              ],
              { duration: 1100, easing: 'ease-out' }
            );
          }
        }
      }

      if (st.hop > 0) {
        st.hop += dt / 0.5;
        if (st.hop >= 1) st.hop = 0;
      }

      const isPaused = st.pauseTimer > 0;
      const hopY = st.hop > 0 ? -Math.sin(st.hop * Math.PI) * 28 : 0;
      const strideBob = moving && !isPaused ? -Math.abs(Math.sin(st.phase)) * 8.0 : 0;
      const waddleDeg = moving && !isPaused ? Math.cos(st.phase) * 6.0 : Math.sin(st.phase) * 1.8;
      const leanDeg = st.dir * 2.0;

      const stretchWave = moving && !isPaused ? Math.abs(Math.sin(st.phase)) : 0;
      const hopStretch = st.hop > 0 ? Math.sin(st.hop * Math.PI) * 0.12 : 0;
      const scaleY = 1 + stretchWave * 0.055 + hopStretch - (1 - stretchWave) * 0.025;
      const scaleX = (1 - stretchWave * 0.04 - hopStretch * 0.5 + (1 - stretchWave) * 0.025) * st.dir;

      wrap.style.transform = `translate3d(${st.x.toFixed(2)}px, ${(
        st.y +
        hopY +
        strideBob
      ).toFixed(2)}px, 0)`;

      sprite.style.transform = `rotate(${(waddleDeg + leanDeg).toFixed(
        2
      )}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      reduceMotionMq.removeEventListener('change', onMotionPref);
      sparkles.forEach((sp) => sp.remove());
    };
  }, [enabled, speedLevel]);

  if (!enabled) return null;

  const ellySize = Math.round(parentSize * ELLY_SPRITE_META.sizeRatio);

  return createPortal(
    <div
      ref={layerRef}
      data-kitty-layer
      data-sorting-layer={ELLY_SPRITE_META.sortingLayer}
      aria-hidden="true"
      className="happy-layer happy-layer-fixed elly-layer"
      style={{ zIndex: 34 }}
    >
      <div
        ref={wrapRef}
        onClick={() => triggerEllyCheer(true)}
        title='Nhấn vào bé Elly để nghe tiếng "Eo liiii!" và lời chúc mẹ Ngân 🐘🩷'
        className="happy-walker elly-walker cursor-pointer"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: ellySize,
          height: ellySize,
          pointerEvents: 'auto',
        }}
      >
        {bubbleMsg && (
          <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-max max-w-[260px] sm:max-w-md text-center px-3.5 py-2 rounded-2xl bg-[#FFF0F6] border-2 border-[#F472B6] text-xs font-extrabold text-[#9D174D] shadow-md leading-snug animate-bounce z-50">
            <span>{bubbleMsg}</span>
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#FFF0F6] border-b-2 border-r-2 border-[#F472B6] rotate-45" />
          </div>
        )}

        <img
          ref={spriteRef}
          src={ELLY_SPRITE_META.assetUrl}
          alt="Bé Elly"
          width={ellySize}
          height={ellySize}
          draggable={false}
          className="elly-sprite select-none drop-shadow-[0_10px_14px_rgba(244,114,182,0.3)]"
          style={{
            width: ellySize,
            height: ellySize,
            transformOrigin: '50% 100%',
            objectFit: 'contain',
          }}
        />
      </div>
    </div>,
    document.body
  );
};
