import React, { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { KITTY_CONFIG } from './HelloKittyMascot';
import { happySound } from '../../utils/happySound';

/* ================== Thông số kỹ thuật bé Bubby ================== */
export const BUBBY_SPRITE_META = {
  name: 'Bubby',
  characterType: '2D Chibi Plush',
  viewDirection: 'Chính diện',
  aspectRatio: '1:1',
  targetSize: { width: 1024, height: 1024 },
  format: 'PNG',
  background: 'Trong suốt',
  pivot: 'Bottom Center',
  sortingLayer: 'Characters',
  assetUrl: '/assets/bubby-chibi.png',
  /** Tỉ lệ gấp đôi Happy lớn (2.0x) theo yêu cầu */
  sizeRatio: 2.0,
} as const;

const BUBBY_MESSAGES = [
  'Búp biiii! 🩷 Bubby bông xù đi dạo cùng bạn nè!',
  'Búp biiii! ✨ Học bài thật giỏi để thi 10 điểm nhó 🩷',
  'Búp biiii! 💕 Cố lên nào, Bubby cổ vũ hết mình luôn!',
];

interface BubbyRuntime {
  x: number;
  y: number;
  dir: 1 | -1;
  phase: number;
  hop: number;
  pauseTimer: number;
  nextPauseIn: number;
  sparkleTimer: number;
}

let globalBubbyState: BubbyRuntime | null = null;
let globalBubbyMsgIdx = 0;

export interface BubbyMascotProps {
  enabled: boolean;
  parentSize: number;
  speedLevel: 'slow' | 'normal' | 'fast';
  cheerTrigger?: number;
}

export const BubbyMascot: React.FC<BubbyMascotProps> = ({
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

  const triggerBubbyCheer = useCallback((playAudio = true) => {
    hopRequestRef.current = true;
    if (playAudio) {
      happySound.playBubbyCall();
    }
    const msg = BUBBY_MESSAGES[globalBubbyMsgIdx % BUBBY_MESSAGES.length];
    globalBubbyMsgIdx++;
    setBubbleMsg(msg);
    if (bubbleTimerRef.current) {
      window.clearTimeout(bubbleTimerRef.current);
    }
    bubbleTimerRef.current = window.setTimeout(() => {
      setBubbleMsg(null);
    }, 3600);
  }, []);

  useEffect(() => {
    if (cheerTrigger > 0 && enabled) {
      triggerBubbyCheer(true);
    }
  }, [cheerTrigger, enabled, triggerBubbyCheer]);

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
    const initSize = Math.round(parentSizeRef.current * BUBBY_SPRITE_META.sizeRatio);

    if (!globalBubbyState) {
      globalBubbyState = {
        x: Math.max(16, Math.min(vw - initSize - 20, vw * 0.14)),
        y: Math.max(80, vh - initSize - 10),
        dir: 1,
        phase: 0,
        hop: 0,
        pauseTimer: 0,
        nextPauseIn: 7.5,
        sparkleTimer: 0,
      };
    }
    const st = globalBubbyState;

    // Pool hạt tim hồng lấp lánh nhẹ quanh bước chân Bubby
    const sparkles: HTMLSpanElement[] = [];
    const icons = ['🩷', '✦', '💕', '✨'];
    for (let i = 0; i < 8; i++) {
      const sp = document.createElement('span');
      sp.className = 'bubby-sparkle';
      sp.style.fontSize = '15px';
      sp.style.pointerEvents = 'none';
      sp.style.zIndex = '34';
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
      const bubbySize = Math.round(parentSizeRef.current * BUBBY_SPRITE_META.sizeRatio);
      const minX = 12;
      const maxX = Math.max(minX + 30, curW - bubbySize - 16);
      // Bubby đi bộ thong thả dọc đáy màn hình như một bé gấu bông khổng lồ
      const floorY = Math.max(80, curH - bubbySize - 8);
      st.y = floorY;

      const baseSpeed =
        speedLevel === 'slow'
          ? KITTY_CONFIG.speedSlow
          : speedLevel === 'fast'
          ? KITTY_CONFIG.speedFast
          : KITTY_CONFIG.speedNormal;
      // Bước đi thong thả êm ái hợp với dáng tròn mũm mĩm to gấp đôi
      const speed = baseSpeed * (curW < 640 ? 0.52 : 0.64);
      const moving = !reduceMotion;

      if (hopRequestRef.current) {
        hopRequestRef.current = false;
        if (st.hop <= 0) st.hop = 0.0001;
      }

      if (moving) {
        if (st.pauseTimer > 0) {
          st.pauseTimer -= dt;
          st.phase += dt * 3.8;
        } else {
          st.nextPauseIn -= dt;
          if (st.nextPauseIn <= 0) {
            st.pauseTimer = 1.0 + Math.random() * 0.7;
            st.nextPauseIn = 8 + Math.random() * 7;
            if (st.hop <= 0) st.hop = 0.0001;
            if (now - lastAmbientAt > 24000 && Math.random() < 0.45) {
              lastAmbientAt = now;
              happySound.playAmbientBubby();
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

          st.phase += dt * 6.8;

          st.sparkleTimer += dt;
          if (st.sparkleTimer >= 1.35) {
            st.sparkleTimer = 0;
            const sp = sparkles[sparkleCursor++ % sparkles.length];
            sp.style.position = 'fixed';
            sp.style.left = `${st.x + bubbySize * (st.dir === 1 ? 0.25 : 0.75)}px`;
            sp.style.top = `${st.y + bubbySize * 0.82}px`;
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
        st.hop += dt / 0.52;
        if (st.hop >= 1) st.hop = 0;
      }

      const isPaused = st.pauseTimer > 0;
      const hopY = st.hop > 0 ? -Math.sin(st.hop * Math.PI) * 26 : 0;
      const strideBob = moving && !isPaused ? -Math.abs(Math.sin(st.phase)) * 8.5 : 0;
      const waddleDeg = moving && !isPaused ? Math.cos(st.phase) * 6.5 : Math.sin(st.phase) * 2.0;
      const leanDeg = st.dir * 2.2;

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

  const bubbySize = Math.round(parentSize * BUBBY_SPRITE_META.sizeRatio);

  return createPortal(
    <div
      ref={layerRef}
      data-kitty-layer
      data-sorting-layer={BUBBY_SPRITE_META.sortingLayer}
      aria-hidden="true"
      className="happy-layer happy-layer-fixed bubby-layer"
      style={{ zIndex: 33 }}
    >
      <div
        ref={wrapRef}
        onClick={() => triggerBubbyCheer(true)}
        title='Nhấn vào bé Bubby để nghe tiếng "Búp biiii!" 🩷'
        className="happy-walker bubby-walker cursor-pointer"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: bubbySize,
          height: bubbySize,
          pointerEvents: 'auto',
        }}
      >
        {bubbleMsg && (
          <div className="absolute -top-11 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-2xl bg-[#FFF5F8] border-2 border-[#F472B6] text-xs font-extrabold text-[#9D174D] shadow-md whitespace-nowrap animate-bounce z-50">
            <span>{bubbleMsg}</span>
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#FFF5F8] border-b-2 border-r-2 border-[#F472B6] rotate-45" />
          </div>
        )}

        <img
          ref={spriteRef}
          src={BUBBY_SPRITE_META.assetUrl}
          alt="Bé Bubby"
          width={bubbySize}
          height={bubbySize}
          draggable={false}
          className="bubby-sprite select-none drop-shadow-[0_10px_14px_rgba(244,114,182,0.28)]"
          style={{
            width: bubbySize,
            height: bubbySize,
            transformOrigin: '50% 100%',
            objectFit: 'contain',
          }}
        />
      </div>
    </div>,
    document.body
  );
};
