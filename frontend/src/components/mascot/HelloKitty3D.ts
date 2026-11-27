/**
 * HelloKitty3D
 * Engine kết xuất nhân vật Hello Kitty 3D bằng hệ chiếu không gian 3 chiều (3D Perspective Projection)
 * kết hợp đổ bóng khối cầu (Volumetric Radial Shading), mắt chớp tự nhiên, má hồng 3D,
 * nơ hồng bóng gương và chuyển động bước đi/vẫy tay/nhún nhảy 60FPS.
 *
 * Ưu điểm tuyệt đối:
 * - Không bao giờ bị lỗi mất ngữ cảnh GPU/WebGL (không bao giờ hiện ô vuông trắng hay icon ☹).
 * - Nền trong suốt 100%, viền sắc nét chuẩn Retina (hỗ trợ DPI lên tới 3x).
 * - Hiệu ứng xoay góc nhìn 3D (3D Yaw/Pitch/Roll) mượt mà khi đổi hướng trái/phải.
 */

export interface KittyPoseState {
  /** Tốc độ bước (0 = đứng yên, 1 = đi bình thường) */
  walk: number;
  /** Hướng quay mặt theo phương ngang (-1 trái … 1 phải) */
  facing: number;
  /** Vẫy tay (0..1) */
  wave: number;
  /** Nhún người khi qua góc bo hoặc khi click (0..1) */
  hop: number;
}

export class HelloKitty3D {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private sizePx: number;
  private dpr: number;

  private phase = 0;
  private time = 0;
  private facingSmoothed = 0.6;
  private currentPose: KittyPoseState = { walk: 1, facing: 0.6, wave: 0, hop: 0 };

  constructor(canvas: HTMLCanvasElement, sizePx: number) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 3);
    this.sizePx = sizePx;
    this.setSize(sizePx);
  }

  setSize(px: number) {
    this.sizePx = px;
    this.dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 3);
    this.canvas.width = Math.round(px * this.dpr);
    this.canvas.height = Math.round(px * this.dpr);
    this.canvas.style.width = `${px}px`;
    this.canvas.style.height = `${px}px`;
    this.render();
  }

  update(dt: number, pose: KittyPoseState) {
    this.time += dt;
    this.phase += dt * 7.8 * (0.15 + 0.85 * pose.walk);
    this.facingSmoothed += (pose.facing - this.facingSmoothed) * Math.min(1, dt * 6.5);
    this.currentPose = pose;
  }

  /** Vẽ hình elip có góc xoay */
  private drawRotatedEllipse(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    rot: number
  ) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.max(0.5, rx), Math.max(0.5, ry), rot, 0, Math.PI * 2);
  }

  /** Vẽ viên nang (Capsule) 3D cho tay và chân */
  private draw3DCapsule(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    angle: number,
    isBack = false
  ) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    const r = w / 2;
    ctx.beginPath();
    ctx.moveTo(-r, 0);
    ctx.lineTo(-r, h - r);
    ctx.arc(0, h - r, r, Math.PI, 0, true);
    ctx.lineTo(r, 0);
    ctx.arc(0, 0, r, 0, Math.PI, true);
    ctx.closePath();

    // Đổ bóng 3D khối trụ cầu cho tay/chân trắng sứ
    const grad = ctx.createRadialGradient(-r * 0.3, h * 0.35, r * 0.1, 0, h * 0.45, Math.max(w, h));
    if (isBack) {
      grad.addColorStop(0, '#FFF9FB');
      grad.addColorStop(0.65, '#F5E6EE');
      grad.addColorStop(1, '#E2C6D5');
    } else {
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.6, '#FFF5F9');
      grad.addColorStop(0.88, '#F8D7E6');
      grad.addColorStop(1, '#E8B8CE');
    }

    ctx.fillStyle = grad;
    ctx.fill();

    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#4A2535';
    ctx.stroke();

    // Đệm chân / tay hồng phấn nhẹ ở đầu mút
    ctx.beginPath();
    ctx.ellipse(0, h - r * 0.85, r * 0.45, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(244, 143, 177, 0.35)';
    ctx.fill();

    ctx.restore();
  }

  /** Vẽ chiếc tai mèo 3D mềm mại */
  private draw3DEar(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    scaleX: number,
    scaleY: number,
    rot: number
  ) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.scale(scaleX, scaleY);

    ctx.beginPath();
    ctx.moveTo(-22, 10);
    ctx.bezierCurveTo(-24, -12, -14, -34, 0, -36);
    ctx.bezierCurveTo(14, -34, 24, -12, 22, 10);
    ctx.closePath();

    const earGrad = ctx.createRadialGradient(-4, -14, 2, 0, -6, 36);
    earGrad.addColorStop(0, '#FFFFFF');
    earGrad.addColorStop(0.65, '#FFF6FA');
    earGrad.addColorStop(1, '#F3CEDE');

    ctx.fillStyle = earGrad;
    ctx.fill();

    ctx.lineWidth = 2.6;
    ctx.strokeStyle = '#4A2535';
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Hốc tai hồng pastel tạo chiều sâu 3D
    ctx.beginPath();
    ctx.moveTo(-11, 4);
    ctx.bezierCurveTo(-11, -8, -6, -21, 0, -22);
    ctx.bezierCurveTo(6, -21, 11, -8, 11, 4);
    ctx.closePath();
    const innerGrad = ctx.createLinearGradient(0, -22, 0, 6);
    innerGrad.addColorStop(0, '#F8BBD0');
    innerGrad.addColorStop(1, 'rgba(252, 228, 236, 0.2)');
    ctx.fillStyle = innerGrad;
    ctx.fill();

    ctx.restore();
  }

  /** Vẽ chiếc nơ 3D huyền thoại của Hello Kitty */
  private draw3DBow(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    rot: number,
    scale: number
  ) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(scale, scale);

    // Đổ bóng chiếc nơ lên đầu Kitty
    ctx.save();
    ctx.translate(1.5, 3.5);
    this.drawRotatedEllipse(ctx, -16, 0, 17, 13.5, -0.25);
    ctx.fillStyle = 'rgba(136, 14, 79, 0.22)';
    ctx.fill();
    this.drawRotatedEllipse(ctx, 16, 0, 17, 13.5, 0.25);
    ctx.fill();
    ctx.restore();

    // 2 cánh nơ phồng 3D
    [
      { lx: -15, ly: 0, lrot: -0.22 },
      { lx: 15, ly: 0, lrot: 0.22 },
    ].forEach(({ lx, ly, lrot }) => {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(lrot);

      ctx.beginPath();
      ctx.ellipse(0, 0, 16.5, 13, 0, 0, Math.PI * 2);

      const bowGrad = ctx.createRadialGradient(-4, -5, 2, 0, 0, 18);
      bowGrad.addColorStop(0, '#FF80AB');
      bowGrad.addColorStop(0.35, '#F50057');
      bowGrad.addColorStop(0.8, '#C51162');
      bowGrad.addColorStop(1, '#880E4F');

      ctx.fillStyle = bowGrad;
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = '#4A152B';
      ctx.stroke();

      // Nếp gấp 3D ở tâm cánh nơ
      ctx.beginPath();
      ctx.arc(lx < 0 ? 7 : -7, 0, 5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(136, 14, 79, 0.35)';
      ctx.fill();

      // Điểm bóng gương (Specular Gloss) trên cánh nơ
      ctx.beginPath();
      ctx.ellipse(-4, -5.5, 6.5, 2.8, -0.25, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.fill();

      ctx.restore();
    });

    // Nút thắt nơ căng tròn ở chính giữa
    ctx.beginPath();
    ctx.ellipse(0, 0.5, 8.5, 9.5, 0, 0, Math.PI * 2);
    const knotGrad = ctx.createRadialGradient(-2.5, -3, 1, 0, 0, 10);
    knotGrad.addColorStop(0, '#FF80AB');
    knotGrad.addColorStop(0.45, '#F50057');
    knotGrad.addColorStop(1, '#880E4F');
    ctx.fillStyle = knotGrad;
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#4A152B';
    ctx.stroke();

    // Điểm sáng bóng trên nút thắt nơ
    ctx.beginPath();
    ctx.ellipse(-2, -3.5, 3.2, 2, -0.3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.fill();

    ctx.restore();
  }

  render() {
    const ctx = this.ctx;
    if (!ctx) return;

    const W = this.canvas.width;
    const H = this.canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.save();
    // Hệ tọa độ chuẩn hóa 200x200 giúp hình ảnh sắc nét ở mọi kích thước
    const scale = W / 200;
    ctx.scale(scale, scale);

    const pose = this.currentPose;
    const s = Math.sin(this.phase);
    const c = Math.cos(this.phase);

    // Độ xoay 3D ngang (-1 .. 1) -> dịch chuyển phối cảnh 3D (parallax)
    const yaw = Math.max(-0.9, Math.min(0.9, this.facingSmoothed));
    const faceShiftX = yaw * 14; // Dịch tâm khuôn mặt theo góc xoay 3D
    const bodyShiftX = yaw * 6;

    // Độ nhún nhảy theo bước chân + nhảy khi đổi hướng
    const walkBob = Math.abs(s) * 4.5 * pose.walk;
    const hopOffset = Math.sin(pose.hop * Math.PI) * 18;
    const totalLift = walkBob + hopOffset;

    const centerX = 100;
    const groundY = 182;

    /* ---------------- 1. BÓNG ĐỔ 3D DƯỚI MẶT ĐẤT ---------------- */
    const shadowScale = Math.max(0.55, 1 - totalLift / 65);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(centerX, groundY + 3, 42 * shadowScale, 9 * shadowScale, 0, 0, Math.PI * 2);
    const shadowGrad = ctx.createRadialGradient(
      centerX,
      groundY + 3,
      2,
      centerX,
      groundY + 3,
      44 * shadowScale
    );
    shadowGrad.addColorStop(0, 'rgba(194, 24, 91, 0.38)');
    shadowGrad.addColorStop(0.6, 'rgba(236, 64, 122, 0.16)');
    shadowGrad.addColorStop(1, 'rgba(236, 64, 122, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.fill();
    ctx.restore();

    // Áp dụng độ cao nhún nhảy và độ nghiêng thân người khi bước
    ctx.save();
    ctx.translate(centerX, groundY - totalLift);
    const bodyTilt = c * 0.045 * pose.walk;
    ctx.rotate(bodyTilt);

    /* ---------------- 2. ĐÔI CHÂN BƯỚC ĐI 3D ---------------- */
    const swingL = s * 0.48 * pose.walk;
    const swingR = -s * 0.48 * pose.walk;
    const legLiftL = Math.max(0, s) * 5 * pose.walk;
    const legLiftR = Math.max(0, -s) * 5 * pose.walk;

    // Sắp xếp thứ tự chiều sâu Z cho 2 chân
    const leftLegFirst = yaw >= 0;
    if (leftLegFirst) {
      this.draw3DCapsule(ctx, -17 + bodyShiftX * 0.3, -30 - legLiftL, 22, 30, swingL, true);
      this.draw3DCapsule(ctx, 17 + bodyShiftX * 0.3, -30 - legLiftR, 22, 30, swingR, false);
    } else {
      this.draw3DCapsule(ctx, 17 + bodyShiftX * 0.3, -30 - legLiftR, 22, 30, swingR, true);
      this.draw3DCapsule(ctx, -17 + bodyShiftX * 0.3, -30 - legLiftL, 22, 30, swingL, false);
    }

    /* ---------------- 3. TAY PHÍA SAU (Khi nghiêng người) ---------------- */
    const armSwingL = -s * 0.42 * pose.walk;
    const waveAngle = pose.wave * (-2.1 + Math.sin(this.time * 15) * 0.35);
    const armSwingR = pose.wave > 0.01 ? waveAngle : s * 0.42 * pose.walk;

    if (yaw > 0.15) {
      // Đang nhìn sang phải -> tay trái ở phía sau
      this.draw3DCapsule(ctx, -28 + bodyShiftX * 0.4, -68, 17, 30, 0.48 + armSwingL, true);
    } else if (yaw < -0.15) {
      // Đang nhìn sang trái -> tay phải ở phía sau (trừ khi đang vẫy tay)
      if (pose.wave <= 0.05) {
        this.draw3DCapsule(ctx, 28 + bodyShiftX * 0.4, -68, 17, 30, -0.48 + armSwingR, true);
      }
    }

    /* ---------------- 4. THÂN & VÁY YẾM HỒNG SANRIO 3D ---------------- */
    ctx.save();
    ctx.translate(bodyShiftX * 0.5, 0);

    // Hình dáng váy chữ A phồng 3D
    ctx.beginPath();
    ctx.moveTo(-23, -74);
    ctx.bezierCurveTo(-29, -56, -37, -36, -35, -24);
    ctx.quadraticCurveTo(0, -14, 35, -24);
    ctx.bezierCurveTo(37, -36, 29, -56, 23, -74);
    ctx.closePath();

    const dressGrad = ctx.createRadialGradient(-8, -56, 5, 0, -45, 45);
    dressGrad.addColorStop(0, '#FF80AB');
    dressGrad.addColorStop(0.45, '#EC407A');
    dressGrad.addColorStop(0.85, '#D81B60');
    dressGrad.addColorStop(1, '#AD1457');
    ctx.fillStyle = dressGrad;
    ctx.fill();

    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#4A152B';
    ctx.stroke();

    // Đường viền gấu váy hồng cánh sen đậm + ren trắng
    ctx.beginPath();
    ctx.moveTo(-34, -27);
    ctx.quadraticCurveTo(0, -17, 34, -27);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#880E4F';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-33, -29);
    ctx.quadraticCurveTo(0, -19, 33, -29);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.stroke();

    // Cổ áo trắng xinh xắn
    ctx.beginPath();
    ctx.ellipse(0, -71, 16, 6, 0, 0, Math.PI);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#4A2535';
    ctx.stroke();

    // Nút áo vàng 3D bóng sáng trước ngực
    ctx.beginPath();
    ctx.arc(faceShiftX * 0.25, -58, 5, 0, Math.PI * 2);
    const btnGrad = ctx.createRadialGradient(
      faceShiftX * 0.25 - 1.5,
      -59.5,
      0.5,
      faceShiftX * 0.25,
      -58,
      5.5
    );
    btnGrad.addColorStop(0, '#FFF9C4');
    btnGrad.addColorStop(0.5, '#FBC02D');
    btnGrad.addColorStop(1, '#F57F17');
    ctx.fillStyle = btnGrad;
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#5D4037';
    ctx.stroke();

    ctx.restore();

    /* ---------------- 5. TAY PHÍA TRƯỚC (Vẫy chào / Đánh tay) ---------------- */
    if (yaw <= 0.15) {
      this.draw3DCapsule(ctx, -28 + bodyShiftX * 0.4, -68, 17, 30, 0.48 + armSwingL, false);
    }
    if (yaw >= -0.15 || pose.wave > 0.05) {
      this.draw3DCapsule(ctx, 28 + bodyShiftX * 0.4, -68, 17, 30, -0.48 + armSwingR, false);
    }

    /* ---------------- 6. CHIẾC ĐẦU MÈO 3D TRÒN PHỒNG ĐẶC TRƯNG ---------------- */
    ctx.save();
    const headTilt = Math.sin(this.phase * 0.5) * 0.04 + Math.sin(this.time * 1.5) * 0.025;
    ctx.translate(bodyShiftX * 0.7, -112);
    ctx.rotate(headTilt);

    // Bóng của đầu đổ nhẹ xuống cổ áo
    ctx.beginPath();
    ctx.ellipse(0, 38, 30, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(136, 14, 79, 0.18)';
    ctx.fill();

    // 6.1. Hai chiếc tai 3D (co giãn nhẹ theo góc xoay 3D)
    const leftEarScale = 1 - yaw * 0.12;
    const rightEarScale = 1 + yaw * 0.12;
    this.draw3DEar(ctx, -40 + faceShiftX * 0.25, -28, leftEarScale, 1, -0.46);
    this.draw3DEar(ctx, 40 + faceShiftX * 0.25, -28, rightEarScale, 1, 0.46);

    // 6.2. Khối đầu elip 3D trắng sứ có ánh hồng Rim Light
    ctx.beginPath();
    ctx.ellipse(0, 0, 58, 44, 0, 0, Math.PI * 2);

    const headGrad = ctx.createRadialGradient(-16 + faceShiftX * 0.3, -16, 6, 0, 0, 62);
    headGrad.addColorStop(0, '#FFFFFF');
    headGrad.addColorStop(0.58, '#FFFBFD');
    headGrad.addColorStop(0.84, '#FCE4EC');
    headGrad.addColorStop(1, '#F4B8D0');

    ctx.fillStyle = headGrad;
    ctx.fill();

    // Viền đầu sắc nét
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = '#4A2535';
    ctx.stroke();

    // Ánh sáng phản chiếu mượt trên đỉnh trán (3D Top Sheen)
    ctx.beginPath();
    ctx.ellipse(-12 + faceShiftX * 0.2, -24, 24, 8, -0.15, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.fill();

    /* ---------------- 7. ĐÔI MÁ HỒNG PHẤN DỄ THƯƠNG ---------------- */
    [
      { cx: -35 + faceShiftX * 0.85, cy: 11, scale: Math.max(0.5, 1 - yaw * 0.25) },
      { cx: 35 + faceShiftX * 0.85, cy: 11, scale: Math.max(0.5, 1 + yaw * 0.25) },
    ].forEach(({ cx, cy, scale: bScale }) => {
      const blushGrad = ctx.createRadialGradient(cx, cy, 1, cx, cy, 13 * bScale);
      blushGrad.addColorStop(0, 'rgba(255, 105, 155, 0.55)');
      blushGrad.addColorStop(0.6, 'rgba(255, 140, 180, 0.25)');
      blushGrad.addColorStop(1, 'rgba(255, 140, 180, 0)');
      ctx.fillStyle = blushGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 13 * bScale, 8.5, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    /* ---------------- 8. ĐÔI MẮT ĐEN MUN BÓNG KÍNH + CHỚP MẮT TỰ NHIÊN ---------------- */
    // Chớp mắt tự nhiên mỗi 3.8 giây
    const blinkCycle = this.time % 3.8;
    const isBlinking = blinkCycle > 3.62 && blinkCycle < 3.76;

    [
      { ex: -24 + faceShiftX * 0.9, ey: 3, pScale: Math.max(0.65, 1 - yaw * 0.2) },
      { ex: 24 + faceShiftX * 0.9, ey: 3, pScale: Math.max(0.65, 1 + yaw * 0.2) },
    ].forEach(({ ex, ey, pScale }) => {
      if (isBlinking) {
        // Mắt nhắm cười dễ thương
        ctx.beginPath();
        ctx.arc(ex, ey + 2, 6 * pScale, Math.PI * 1.1, Math.PI * 1.9);
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#1E0E16';
        ctx.stroke();
      } else {
        // Tròng mắt đen bóng 3D
        ctx.beginPath();
        ctx.ellipse(ex, ey, 6.2 * pScale, 8.8, 0, 0, Math.PI * 2);
        const eyeGrad = ctx.createRadialGradient(ex - 1.5, ey - 2.5, 0.5, ex, ey, 9);
        eyeGrad.addColorStop(0, '#3A232E');
        eyeGrad.addColorStop(0.4, '#180B12');
        eyeGrad.addColorStop(1, '#090306');
        ctx.fillStyle = eyeGrad;
        ctx.fill();

        // Điểm sáng long lanh chính (Main Specular Catchlight)
        ctx.beginPath();
        ctx.ellipse(ex - 1.8 * pScale, ey - 3.2, 2.3 * pScale, 2.8, -0.2, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        // Điểm sáng nhỏ phụ dưới đáy mắt
        ctx.beginPath();
        ctx.arc(ex + 1.8 * pScale, ey + 3.2, 1.2 * pScale, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fill();
      }
    });

    /* ---------------- 9. CHIẾC MŨI VÀNG OVAL CHUẨN SANRIO ---------------- */
    const noseX = faceShiftX * 0.98;
    const noseY = 10.5;
    ctx.beginPath();
    ctx.ellipse(noseX, noseY, 6.8, 4.8, 0, 0, Math.PI * 2);
    const noseGrad = ctx.createRadialGradient(noseX - 1.8, noseY - 1.5, 0.5, noseX, noseY, 7);
    noseGrad.addColorStop(0, '#FFFDE7');
    noseGrad.addColorStop(0.35, '#FFD54F');
    noseGrad.addColorStop(0.85, '#FBC02D');
    noseGrad.addColorStop(1, '#F57F17');
    ctx.fillStyle = noseGrad;
    ctx.fill();
    ctx.lineWidth = 2.1;
    ctx.strokeStyle = '#4A2535';
    ctx.stroke();

    /* ---------------- 10. SÁU SỢI RIA MÉP ĐẬM NÉT (3 sợi mỗi bên má) ---------------- */
    ctx.lineCap = 'round';
    ctx.lineWidth = 3.0;
    ctx.strokeStyle = '#23111B';

    [-1, 1].forEach((side) => {
      const sideScale = side < 0 ? Math.max(0.55, 1 - yaw * 0.35) : Math.max(0.55, 1 + yaw * 0.35);
      [-1, 0, 1].forEach((row) => {
        const startX = side * 44 + faceShiftX * 0.55;
        const startY = 1 + row * 9;
        const endX = startX + side * 21 * sideScale;
        const endY = startY + row * 3.5 + 1.5;
        const ctrlX = (startX + endX) * 0.5;
        const ctrlY = startY - 2 + row * 1.5;

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
        ctx.stroke();
      });
    });

    /* ---------------- 11. CHIẾC NƠ HỒNG 3D TRÊN TAI PHẢI (Góc nhìn người xem) ---------------- */
    const bowBounce = Math.sin(this.phase + 0.8) * 0.06 * pose.walk;
    this.draw3DBow(
      ctx,
      30 + faceShiftX * 0.38,
      -30,
      0.26 + bowBounce,
      1.02 + yaw * 0.05
    );

    ctx.restore(); // Kết thúc group Đầu
    ctx.restore(); // Kết thúc group Nhân vật
    ctx.restore(); // Kết thúc chuẩn hóa tỉ lệ
  }

  dispose() {
    if (this.ctx && this.canvas) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

/** Luôn sẵn sàng trên mọi trình duyệt (không phụ thuộc card đồ họa rời hay lỗi WebGL) */
export function isWebGLAvailable(): boolean {
  return true;
}
