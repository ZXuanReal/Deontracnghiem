/**
 * KittyMovementPath
 * Xây dựng lộ trình di chuyển liên tục (polyline khép kín) men theo đường viền thực tế
 * của các khung giao diện (Header → các Section/Card → Footer → quay về Header).
 * Toàn bộ tọa độ tính theo hệ tọa độ TÀI LIỆU (document), không phụ thuộc vị trí cuộn.
 */

export interface RoutePoint {
  x: number;
  y: number;
  /** Pháp tuyến hướng ra ngoài khung */
  nx: number;
  ny: number;
  /** Độ dài cộng dồn từ điểm xuất phát */
  d: number;
  /** Đánh dấu điểm góc bo (để kích hoạt động tác đổi hướng/nhún) */
  corner?: boolean;
}

export interface KittyRoute {
  points: RoutePoint[];
  length: number;
}

interface DocRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
  radius: number;
}

const ARC_STEPS = 8;
const MIN_WIDTH = 200;
const MIN_HEIGHT = 40;

/** Các selector được ưu tiên làm "đường viền đi dạo" */
const ROUTE_SELECTOR =
  'header, main section, [data-kitty-route], [data-happy-route], main .rounded-3xl.border-2, main .shadow-happy, main .shadow-kitty, footer';

function toDocRect(el: Element, isStickyHeader: boolean): DocRect | null {
  const r = el.getBoundingClientRect();
  if (r.width < MIN_WIDTH || r.height < MIN_HEIGHT) return null;
  const style = getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
    return null;
  }

  const sx = window.scrollX;
  const sy = window.scrollY;
  // Header dạng sticky: luôn neo vị trí gốc ở đầu trang
  const top = isStickyHeader ? 0 : r.top + sy;
  const radius = Math.min(
    parseFloat(style.borderTopLeftRadius) || 24,
    r.width / 2,
    r.height / 2,
    40
  );
  return { left: r.left + sx, top, right: r.right + sx, bottom: top + r.height, radius };
}

/** Thu thập các khung hiển thị thực tế, loại bỏ khung lồng nhau và khung quá nhỏ */
export function collectRouteRects(): DocRect[] {
  const allEls = Array.from(document.querySelectorAll(ROUTE_SELECTOR)).filter(
    (el) => !el.closest('[data-kitty-layer]')
  );

  // Chỉ lấy các container cấp cao nhất trong danh sách (tránh lặp khung con nằm trong khung mẹ)
  const topLevel = allEls.filter(
    (el) => !allEls.some((other) => other !== el && other.tagName !== 'HEADER' && other.contains(el))
  );

  const rects: DocRect[] = [];
  for (const el of topLevel) {
    const isHeader = el.tagName === 'HEADER';
    const sticky = isHeader && getComputedStyle(el).position === 'sticky';
    const rect = toDocRect(el, sticky);
    if (rect) rects.push(rect);
  }

  // Lọc trùng theo vị trí tương tự
  const uniqueRects: DocRect[] = [];
  for (const r of rects) {
    const isDupe = uniqueRects.some(
      (u) =>
        Math.abs(u.top - r.top) < 15 &&
        Math.abs(u.left - r.left) < 15 &&
        Math.abs(u.right - r.right) < 15
    );
    if (!isDupe) uniqueRects.push(r);
  }

  // Sắp xếp thứ tự từ trên xuống dưới trang web
  return uniqueRects.sort((a, b) => a.top - b.top || a.left - b.left);
}

function pushPoint(
  pts: Omit<RoutePoint, 'd'>[],
  x: number,
  y: number,
  nx: number,
  ny: number,
  corner = false
) {
  const last = pts[pts.length - 1];
  if (last && Math.abs(last.x - x) < 0.5 && Math.abs(last.y - y) < 0.5) return;
  pts.push({ x, y, nx, ny, corner });
}

function arc(
  pts: Omit<RoutePoint, 'd'>[],
  cx: number,
  cy: number,
  r: number,
  fromAngle: number,
  toAngle: number
) {
  for (let i = 1; i <= ARC_STEPS; i++) {
    const a = fromAngle + ((toAngle - fromAngle) * i) / ARC_STEPS;
    const nx = Math.cos(a);
    const ny = Math.sin(a);
    pushPoint(pts, cx + nx * r, cy + ny * r, nx, ny, i === Math.floor(ARC_STEPS / 2));
  }
}

/**
 * Đi dọc theo đường viền 1 khung (theo chiều kim đồng hồ)
 * Top-left -> Top edge -> Top-right corner -> Right edge -> Bottom-right corner -> Bottom edge -> Bottom-left corner
 */
function traceRect(pts: Omit<RoutePoint, 'd'>[], r: DocRect, isLast: boolean) {
  const { left: L, top: T, right: R, bottom: B, radius: rad } = r;
  const P = Math.PI;

  // Xuất phát từ cạnh trái gần góc trên (L, T + rad)
  pushPoint(pts, L, T + rad, -1, 0);

  // Góc trên-trái: bo tròn lên cạnh trên
  arc(pts, L + rad, T + rad, rad, P, P * 1.5);

  // Cạnh trên: đi ngang từ trái sang phải
  pushPoint(pts, R - rad, T, 0, -1);

  // Góc trên-phải: bo tròn xuống cạnh phải
  arc(pts, R - rad, T + rad, rad, P * 1.5, P * 2);

  // Cạnh phải: đi dọc xuống
  pushPoint(pts, R, B - rad, 1, 0);

  // Góc dưới-phải: bo tròn sang cạnh đáy
  arc(pts, R - rad, B - rad, rad, 0, P * 0.5);

  // Cạnh đáy: đi ngang sang trái
  pushPoint(pts, L + rad, B, 0, 1);

  // Góc dưới-trái: bo tròn lên cạnh trái
  arc(pts, L + rad, B - rad, rad, P * 0.5, P);

  // Nếu là khung cuối cùng (Footer), đi tiếp lên (L, T + rad) để chuẩn bị nối về đầu trang
  if (isLast) {
    pushPoint(pts, L, T + rad, -1, 0);
  }
}

/** Tạo lộ trình khép kín liên tục: Header → Các khung nội dung → Footer → Nối về Header */
export function buildKittyRoute(rects: DocRect[]): KittyRoute {
  const raw: Omit<RoutePoint, 'd'>[] = [];
  if (rects.length === 0) return { points: [], length: 0 };

  rects.forEach((rect, i) => {
    const isLast = i === rects.length - 1;
    traceRect(raw, rect, isLast);

    const next = rects[i + 1];
    if (next) {
      // Đường nối mượt mà: đi từ góc dưới-trái của khung hiện tại sang góc trên-trái của khung kế tiếp
      pushPoint(raw, rect.left, rect.bottom, -1, 0);
      pushPoint(raw, next.left, next.top + next.radius, -1, 0);
    }
  });

  // Đường nối quay về: từ Footer đi dọc theo lề trái thoáng đãng của trang web ngược lên Header
  const first = rects[0];
  const last = rects[rects.length - 1];
  const minLeft = Math.max(12, Math.min(...rects.map((r) => r.left)) - 28);

  pushPoint(raw, minLeft, last.bottom, -1, 0);
  pushPoint(raw, minLeft, first.top + first.radius, -1, 0);
  pushPoint(raw, first.left, first.top + first.radius, -1, 0);

  let d = 0;
  const points: RoutePoint[] = raw.map((p, i) => {
    if (i > 0) d += Math.hypot(p.x - raw[i - 1].x, p.y - raw[i - 1].y);
    return { ...p, d };
  });
  return { points, length: d };
}

export interface RouteSample {
  x: number;
  y: number;
  nx: number;
  ny: number;
  /** Hướng di chuyển (vector đơn vị) */
  dx: number;
  dy: number;
  index: number;
}

/** Lấy mẫu vị trí tại quãng đường `dist` (tự động lặp vô hạn) */
export function sampleRoute(route: KittyRoute, dist: number, hint = 0): RouteSample {
  const pts = route.points;
  const total = route.length;
  if (total <= 0 || pts.length === 0) {
    return { x: 0, y: 0, nx: 0, ny: -1, dx: 1, dy: 0, index: 0 };
  }

  const d = ((dist % total) + total) % total;

  let i = Math.min(Math.max(hint, 0), pts.length - 2);
  if (pts[i].d > d) i = 0;
  while (i < pts.length - 2 && pts[i + 1].d < d) i++;

  const a = pts[i];
  const b = pts[i + 1] || a;
  const segLen = b.d - a.d || 1;
  const t = Math.max(0, Math.min(1, (d - a.d) / segLen));
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    nx: a.nx + (b.nx - a.nx) * t,
    ny: a.ny + (b.ny - a.ny) * t,
    dx: (b.x - a.x) / segLen,
    dy: (b.y - a.y) / segLen,
    index: i,
  };
}

/** Tìm quãng đường gần nhất với 1 điểm (dùng khi layout thay đổi để tránh nhảy vị trí đột ngột) */
export function nearestDistance(route: KittyRoute, x: number, y: number): number {
  const pts = route.points;
  let best = 0;
  let bestD2 = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const vx = b.x - a.x;
    const vy = b.y - a.y;
    const len2 = vx * vx + vy * vy || 1;
    const t = Math.max(0, Math.min(1, ((x - a.x) * vx + (y - a.y) * vy) / len2));
    const px = a.x + vx * t;
    const py = a.y + vy * t;
    const d2 = (px - x) ** 2 + (py - y) ** 2;
    if (d2 < bestD2) {
      bestD2 = d2;
      best = a.d + (b.d - a.d) * t;
    }
  }
  return best;
}
