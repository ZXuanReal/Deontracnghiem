import React, { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  KittyRoute,
  buildKittyRoute,
  collectRouteRects,
  nearestDistance,
  sampleRoute,
} from './kittyMovementPath';
import { KITTY_CONFIG, KittyWalkMode } from './HelloKittyMascot';
import { happySound } from '../../utils/happySound';

/* ================== Thông số kỹ thuật chuẩn nhân vật Happy ================== */
export const HAPPY_SPRITE_META = {
  name: 'Happy',
  characterType: '2D Chibi',
  viewDirection: 'Chính diện',
  aspectRatio: '1:1',
  targetSize: { width: 1024, height: 1024 },
  format: 'PNG',
  background: 'Trong suốt',
  pivot: 'Bottom Center',
  pixelsPerUnit: 100,
  sortingLayer: 'Characters',
  assetUrl: '/assets/happy-chibi.png',
} as const;

export type HappyDirectionMode = 'opposite' | 'vertical' | 'diagonal';

/** Vị trí đáy bàn chân trong khung 1024x1024 (khớp với FEET_RATIO của Kitty) */
const HAPPY_FEET_RATIO = 0.94;

// Trạng thái toàn cục giúp Happy không bị reset vị trí khi chuyển trang / re-render
let globalHappyBottomX: number | null = null;
let globalHappyBottomDir = -1; // Mặc định đi NGƯỢC HƯỚNG với Kitty (Kitty đi +1, Happy đi -1)
let globalHappyVerticalY: number | null = null;
let globalHappyVerticalDir = -1;
let globalHappyDiagX: number | null = null;
let globalHappyDiagY: number | null = null;
let globalHappyDiagVx = -0.78;
let globalHappyDiagVy = -0.62;
let globalHappyRouteDist: number | null = null;

const HAPPY_CHEER_MESSAGES = [
  'Chíp chíp! Happy chúc bạn ôn thi thật vui và điểm 10 nha! 🐣✨',
  'Cố lên nào! Happy luôn đồng hành và cổ vũ bạn đó! 💛🌻',
  'Đọc kỹ câu hỏi, bình tĩnh tự tin, bạn làm được mà! 🌟',
  'Mỗi câu đúng là thêm một bước tới thành công! 🐥💫',
  'Happy đang tiếp năng lượng vàng rực rỡ cho bạn nè! ⚡🐣',
  'Học chăm chỉ cùng Happy nha, nhất định sẽ đạt điểm cao! 🌻',
];

export interface HappyMascotProps {
  enabled: boolean;
  size: number;
  walkMode: KittyWalkMode;
  speedLevel: 'slow' | 'normal' | 'fast';
  directionMode: HappyDirectionMode;
  cheerTrigger?: number;
  locateTrigger?: number;
}

export const HappyMascot: React.FC<HappyMascotProps> = ({
  enabled,
  size,
  walkMode,
  speedLevel,
  directionMode,
  cheerTrigger = 0,
  locateTrigger = 0,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLImageElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  const sizeRef = useRef(size);
  sizeRef.current = size;

  const [bubbleMessage, setBubbleMessage] = useState<string | null>(null);
  const bubbleMessageRef = useRef<string | null>(null);
  bubbleMessageRef.current = bubbleMessage;

  const bubbleTimerRef = useRef<number | undefined>();
  const hopTriggerRef = useRef<boolean>(false);

  const triggerCheer = useCallback(() => {
    const randomMsg =
      HAPPY_CHEER_MESSAGES[Math.floor(Math.random() * HAPPY_CHEER_MESSAGES.length)];
    setBubbleMessage(randomMsg);
    hopTriggerRef.current = true;
    happySound.playHappyChirp();
    window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => {
      setBubbleMessage(null);
    }, 4000);
  }, []);

  useEffect(() => {
    if (cheerTrigger > 0 && enabled) {
      triggerCheer();
    }
  }, [cheerTrigger, enabled, triggerCheer]);

  useEffect(() => {
    if (locateTrigger > 0 && enabled) {
      if (walkMode === 'route' && wrapRef.current) {
        const rect = wrapRef.current.getBoundingClientRect();
        const targetY = window.scrollY + rect.top - window.innerHeight / 2;
        window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
      }
      triggerCheer();
    }
  }, [locateTrigger, enabled, walkMode, triggerCheer]);

  useEffect(() => {
    return () => {
      window.clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const wrap = wrapRef.current;
    const sprite = spriteRef.current;
    const layer = layerRef.current;
    if (!wrap || !sprite || !layer) return;

    const reduceMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduceMotion = reduceMotionMq.matches;

    const initS = sizeRef.current;
    const initMinX = 16;
    const initMaxX = Math.max(initMinX + 60, window.innerWidth - initS - 120);

    // Khởi tạo vị trí bên phải đi sang trái (ngược hoàn toàn hướng Kitty)
    if (globalHappyBottomX === null) {
      globalHappyBottomX = initMaxX;
      globalHappyBottomDir = -1;
    }
    if (globalHappyVerticalY === null) {
      globalHappyVerticalY = Math.max(100, window.innerHeight - initS - 40);
      globalHappyVerticalDir = -1;
    }
    if (globalHappyDiagX === null || globalHappyDiagY === null) {
      globalHappyDiagX = Math.max(initMinX + 40, initMaxX - 40);
      globalHappyDiagY = Math.max(110, window.innerHeight - initS - 90);
    }

    let bottomX = Math.min(initMaxX, Math.max(initMinX, globalHappyBottomX));
    let bottomDir = globalHappyBottomDir;
    let verticalY = globalHappyVerticalY;
    let verticalDir = globalHappyVerticalDir;
    let diagX = globalHappyDiagX;
    let diagY = globalHappyDiagY;
    let diagVx = globalHappyDiagVx;
    let diagVy = globalHappyDiagVy;

    /* ------------------------------ Route Observer (Ngược chiều Kitty) ------------------------------ */
    let route: KittyRoute = { points: [], length: 0 };
    let distance = globalHappyRouteDist ?? 0;
    let segHint = 0;
    let lastPos = { x: 0, y: 0 };
    let rebuildTimer: number | undefined;

    const rebuild = () => {
      if (walkMode !== 'route') return;
      const rects = collectRouteRects();
      const next = buildKittyRoute(rects);
      if (next.length < 50) return;
      const hadRoute = route.length > 0;
      route = next;
      if (hadRoute) {
        distance = nearestDistance(route, lastPos.x, lastPos.y);
      } else if (globalHappyRouteDist !== null && globalHappyRouteDist > 0) {
        distance = ((globalHappyRouteDist % route.length) + route.length) % route.length;
      } else {
        // Bắt đầu từ phía đối diện Kitty (nửa vòng lộ trình) và đi ngược chiều kim đồng hồ
        const midY = window.scrollY + window.innerHeight * 0.4;
        const targetRect =
          rects.find((r) => r.top >= midY - 120) || rects[rects.length - 1] || rects[0];
        const baseDist = nearestDistance(route, targetRect.right - 50, targetRect.top);
        distance = (baseDist + route.length * 0.5) % route.length;
      }
      segHint = 0;
    };

    const scheduleRebuild = () => {
      if (walkMode !== 'route') return;
      window.clearTimeout(rebuildTimer);
      rebuildTimer = window.setTimeout(rebuild, 150);
    };

    const ro = new ResizeObserver(scheduleRebuild);
    ro.observe(document.body);
    const main = document.querySelector('main');
    if (main) ro.observe(main);
    const mo = new MutationObserver(scheduleRebuild);
    mo.observe(main || document.body, { childList: true, subtree: true });

    const onResize = () => {
      scheduleRebuild();
    };
    window.addEventListener('resize', onResize);

    const onMotionPref = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
    };
    reduceMotionMq.addEventListener('change', onMotionPref);
    document.fonts?.ready.then(scheduleRebuild).catch(() => {});

    /* ------------------------------ Sparkle pool vàng ấm cho Happy ------------------------------ */
    const sparkles: HTMLSpanElement[] = [];
    const happyIcons = ['✦', '⭐', '💛', '🐣'];
    for (let i = 0; i < KITTY_CONFIG.sparklePool; i++) {
      const sp = document.createElement('span');
      sp.className = 'happy-sparkle';
      sp.textContent = happyIcons[i % happyIcons.length];
      layer.appendChild(sp);
      sparkles.push(sp);
    }
    let sparkleIdx = 0;
    let sparkleTimer = 0;

    /* -------------------------- Animation Controller -------------------------- */
    let phase = Math.PI * 0.5; // Lệch pha bước nhảy so với Kitty cho sinh động
    let hop = 0;
    let lastCorner = -1;
    let rafId = 0;
    let prev = performance.now();

    if (walkMode === 'route') {
      rebuild();
    }

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;

      const S = sizeRef.current;
      const baseSpeed =
        speedLevel === 'slow'
          ? KITTY_CONFIG.speedSlow
          : speedLevel === 'fast'
          ? KITTY_CONFIG.speedFast
          : KITTY_CONFIG.speedNormal;
      const speed = window.innerWidth < 640 ? baseSpeed * 0.8 : baseSpeed;
      const moving = !reduceMotion;

      if (hopTriggerRef.current) {
        hopTriggerRef.current = false;
        if (hop <= 0) hop = 0.0001;
      }

      if (moving) {
        phase += dt * 8.4;
      }

      if (hop > 0) {
        hop += dt / 0.48;
        if (hop >= 1) hop = 0;
      }

      const hopY = hop > 0 ? -Math.sin(hop * Math.PI) * 18 : 0;
      const strideBob = moving ? -Math.abs(Math.sin(phase)) * 6 : 0;
      const tiltDeg = moving ? Math.cos(phase) * 5.5 : 0;

      // Hiệu ứng co giãn 2D Chibi mượt quanh tâm Bottom Center
      const stretchWave = moving ? Math.abs(Math.sin(phase)) : 0;
      const hopStretch = hop > 0 ? Math.sin(hop * Math.PI) * 0.12 : 0;
      const scaleY = 1 + stretchWave * 0.055 + hopStretch - (1 - stretchWave) * 0.03;
      const scaleX = 1 - stretchWave * 0.04 - hopStretch * 0.6 + (1 - stretchWave) * 0.03;

      let horizontalBias = 0;
      let sparkX = 0;
      let sparkY = 0;
      let sparkFixed = true;

      if (walkMode === 'route') {
        // ================== CHẾ ĐỘ MEN VIỀN WEB: ĐI NGƯỢC CHIỀU KIM ĐỒNG HỒ SO VỚI KITTY ==================
        if (route.length === 0) return;
        if (moving) {
          distance -= speed * dt;
          if (distance < 0) {
            distance = ((distance % route.length) + route.length) % route.length;
          }
          globalHappyRouteDist = distance;
        }
        const p = sampleRoute(route, distance, segHint);
        if (p.index !== segHint && route.points[p.index]?.corner && p.index !== lastCorner) {
          lastCorner = p.index;
          if (hop <= 0) hop = 0.0001;
        }
        segHint = p.index;
        lastPos = { x: p.x, y: p.y };

        const docW = document.documentElement.scrollWidth;
        const cx = Math.max(S / 2, Math.min(docW - S / 2, p.x));
        const cy = p.y;
        const left = cx - S / 2;
        const top = cy - S * HAPPY_FEET_RATIO + hopY + strideBob;

        wrap.style.position = 'absolute';
        wrap.style.bottom = 'auto';
        wrap.style.top = '0px';
        wrap.style.left = '0px';
        wrap.style.transform = `translate3d(${left.toFixed(2)}px, ${top.toFixed(2)}px, 0)`;

        // Do đi ngược chiều, hướng di chuyển thực tế là -p.dx
        horizontalBias = -p.dx;
        sparkFixed = false;
        sparkX = Math.max(8, Math.min(docW - 8, cx - (horizontalBias >= 0 ? 1 : -1) * S * 0.42));
        sparkY = cy - S * 0.28;
      } else if (directionMode === 'vertical') {
        // ================== CHẾ ĐỘ ĐI DỌC CẠNH MÀN HÌNH (TRỤC VUÔNG GÓC VỚI KITTY) ==================
        const minY = 90;
        const maxY = Math.max(minY + 80, window.innerHeight - S - 24);
        const edgeX = 14;

        if (moving) {
          verticalY += verticalDir * speed * 0.85 * dt;
          if (verticalY >= maxY) {
            verticalY = maxY;
            verticalDir = -1;
            if (hop <= 0) hop = 0.0001;
          } else if (verticalY <= minY) {
            verticalY = minY;
            verticalDir = 1;
            if (hop <= 0) hop = 0.0001;
          }
          globalHappyVerticalY = verticalY;
          globalHappyVerticalDir = verticalDir;
        }

        const swayX = moving ? Math.sin(phase * 0.5) * 4 : 0;
        wrap.style.position = 'fixed';
        wrap.style.bottom = 'auto';
        wrap.style.top = '0px';
        wrap.style.left = '0px';
        wrap.style.transform = `translate3d(${(edgeX + swayX).toFixed(2)}px, ${(
          verticalY +
          hopY +
          strideBob * 0.6
        ).toFixed(2)}px, 0)`;

        horizontalBias = 0.25;
        sparkFixed = true;
        sparkX = edgeX + S * 0.5 + (Math.random() - 0.5) * 16;
        sparkY = verticalY + (verticalDir > 0 ? 12 : S - 10);
      } else if (directionMode === 'diagonal') {
        // ================== CHẾ ĐỘ DI CHUYỂN CHÉO TỰ DO KHẮP MÀN HÌNH ==================
        const minX = 16;
        const maxX = Math.max(minX + 60, window.innerWidth - S - 24);
        const minY = 92;
        const maxY = Math.max(minY + 60, window.innerHeight - S - 24);

        if (moving) {
          diagX += diagVx * speed * 0.9 * dt;
          diagY += diagVy * speed * 0.9 * dt;

          if (diagX >= maxX) {
            diagX = maxX;
            diagVx = -Math.abs(diagVx);
            if (hop <= 0) hop = 0.0001;
          } else if (diagX <= minX) {
            diagX = minX;
            diagVx = Math.abs(diagVx);
            if (hop <= 0) hop = 0.0001;
          }

          if (diagY >= maxY) {
            diagY = maxY;
            diagVy = -Math.abs(diagVy);
            if (hop <= 0) hop = 0.0001;
          } else if (diagY <= minY) {
            diagY = minY;
            diagVy = Math.abs(diagVy);
            if (hop <= 0) hop = 0.0001;
          }

          globalHappyDiagX = diagX;
          globalHappyDiagY = diagY;
          globalHappyDiagVx = diagVx;
          globalHappyDiagVy = diagVy;
        }

        wrap.style.position = 'fixed';
        wrap.style.bottom = 'auto';
        wrap.style.top = '0px';
        wrap.style.left = '0px';
        wrap.style.transform = `translate3d(${diagX.toFixed(2)}px, ${(
          diagY +
          hopY +
          strideBob * 0.6
        ).toFixed(2)}px, 0)`;

        horizontalBias = diagVx;
        sparkFixed = true;
        sparkX = diagX + S * 0.5 - diagVx * S * 0.4;
        sparkY = diagY + S * 0.65 - diagVy * S * 0.3;
      } else {
        // ================== CHẾ ĐỘ MẶC ĐỊNH: ĐI NGƯỢC HƯỚNG VỚI KITTY Ở ĐÁY MÀN HÌNH ==================
        const minX = 16;
        const maxX = Math.max(minX + 60, window.innerWidth - S - 120);

        if (moving) {
          bottomX += bottomDir * speed * dt;
          if (bottomX >= maxX) {
            bottomX = maxX;
            bottomDir = -1;
            if (hop <= 0) hop = 0.0001;
          } else if (bottomX <= minX) {
            bottomX = minX;
            bottomDir = 1;
            if (hop <= 0) hop = 0.0001;
          }
          globalHappyBottomX = bottomX;
          globalHappyBottomDir = bottomDir;
        }

        wrap.style.position = 'fixed';
        wrap.style.top = 'auto';
        wrap.style.bottom = '12px';
        wrap.style.left = '0px';
        wrap.style.transform = `translate3d(${bottomX.toFixed(2)}px, ${(
          hopY + strideBob
        ).toFixed(2)}px, 0)`;

        horizontalBias = bottomDir;
        sparkFixed = true;
        sparkX = bottomX + (bottomDir > 0 ? -6 : S + 6) + (Math.random() - 0.5) * 12;
        sparkY = window.innerHeight - (18 + Math.random() * 20);
      }

      // Cập nhật transform nhân vật 2D Chibi theo Pivot Bottom Center (50% 100%)
      const leanDeg = horizontalBias * 3.5;
      const cheerBounce = bubbleMessageRef.current ? Math.sin(now * 0.015) * 3 : 0;
      sprite.style.transform = `rotate(${(tiltDeg + leanDeg + cheerBounce).toFixed(
        2
      )}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;

      // Hạt lấp lánh màu vàng ấm theo bước chân Happy
      if (moving) {
        sparkleTimer += dt;
        if (sparkleTimer >= KITTY_CONFIG.sparkleEvery * 1.1) {
          sparkleTimer = 0;
          const sp = sparkles[sparkleIdx++ % sparkles.length];
          sp.style.position = sparkFixed ? 'fixed' : 'absolute';
          sp.style.bottom = 'auto';
          sp.style.left = `${sparkX}px`;
          sp.style.top = `${sparkY}px`;
          sp.animate(
            [
              { opacity: 0, transform: 'translate(-50%,-50%) scale(0.4)' },
              { opacity: 0.95, transform: 'translate(-50%,-75%) scale(1.1)', offset: 0.3 },
              { opacity: 0, transform: 'translate(-50%,-135%) scale(0.55)' },
            ],
            { duration: 1150, easing: 'ease-out' }
          );
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(rebuildTimer);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener('resize', onResize);
      reduceMotionMq.removeEventListener('change', onMotionPref);
      sparkles.forEach((s) => s.remove());
    };
  }, [enabled, walkMode, speedLevel, directionMode]);

  if (!enabled) return null;

  return createPortal(
    <div
      ref={layerRef}
      data-kitty-layer
      data-sorting-layer={HAPPY_SPRITE_META.sortingLayer}
      aria-hidden="true"
      className={walkMode === 'bottom' ? 'kitty-layer kitty-layer-fixed happy-layer' : 'kitty-layer happy-layer'}
    >
      <div
        ref={wrapRef}
        onClick={triggerCheer}
        title="Nhấn vào bé Happy để nhận lời chúc! 🐣"
        className="kitty-walker happy-walker group cursor-pointer"
        style={{ width: size, height: size, pointerEvents: 'auto' }}
      >
        {/* Bóng thoại nhỏ xinh của Happy */}
        {bubbleMessage && (
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-2xl bg-[#FFFBEB] border-2 border-[#F59E0B] text-[11px] font-bold text-[#78350F] shadow-md whitespace-nowrap animate-bounce z-50">
            <span>{bubbleMessage}</span>
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#FFFBEB] border-b-2 border-r-2 border-[#F59E0B] rotate-45" />
          </div>
        )}

        {/* Nhân vật 2D Chibi Happy (1024x1024 PNG trong suốt, Pivot Bottom Center) */}
        <img
          ref={spriteRef}
          src={HAPPY_SPRITE_META.assetUrl}
          alt={HAPPY_SPRITE_META.name}
          width={size}
          height={size}
          draggable={false}
          className="happy-sprite select-none"
          style={{
            width: size,
            height: size,
            transformOrigin: '50% 100%',
            objectFit: 'contain',
          }}
        />
      </div>
    </div>,
    document.body
  );
};
