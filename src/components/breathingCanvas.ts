/**
 * 호흡 파동 배경 캔버스
 * - 느린 들숨·날숨 주기(약 10초)에 맞춰 동심원 수면 파동과 은은한 빛 입자가 유영합니다.
 * - prefers-reduced-motion 환경에서는 정적인 수묵 광원만 한 번 렌더링합니다.
 */
export function mountBreathingCanvas(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rafId = 0;
  let width = 0;
  let height = 0;
  let dpr = 1;

  interface Mote {
    x: number;
    y: number;
    r: number;
    vx: number;
    vy: number;
    phase: number;
    hueShift: number;
  }

  const motes: Mote[] = Array.from({ length: 28 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 41) % 100) / 100,
    r: 1.2 + (i % 4) * 0.85,
    vx: (((i % 7) - 3) * 0.000035),
    vy: -0.00004 - (i % 5) * 0.000018,
    phase: i * 0.9,
    hueShift: i % 3,
  }));

  let pointerX = 0.5;
  let pointerY = 0.38;
  let smoothX = 0.5;
  let smoothY = 0.38;

  const resize = () => {
    const rect = canvas.parentElement?.getBoundingClientRect();
    width = rect ? rect.width : window.innerWidth;
    height = rect ? rect.height : window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!width || !height) return;
    pointerX = Math.min(0.85, Math.max(0.15, e.clientX / width));
    pointerY = Math.min(0.75, Math.max(0.15, e.clientY / height));
  };

  const renderFrame = (timeMs: number) => {
    const t = timeMs * 0.001;
    const isDusk = document.documentElement.getAttribute('data-theme') === 'dusk';

    smoothX += (pointerX - smoothX) * 0.025;
    smoothY += (pointerY - smoothY) * 0.025;

    ctx.clearRect(0, 0, width, height);

    // 10초 호흡 주기 (0 -> 1 -> 0)
    const breath = 0.5 - 0.5 * Math.cos((t * Math.PI * 2) / 10);

    const cx = width * (0.5 + (smoothX - 0.5) * 0.08);
    const cy = height * (0.42 + (smoothY - 0.38) * 0.06);
    const baseRadius = Math.min(width, height) * (0.24 + breath * 0.055);

    // 부드러운 중심 아우라
    const aura = ctx.createRadialGradient(cx, cy, baseRadius * 0.08, cx, cy, baseRadius * 2.1);
    if (isDusk) {
      aura.addColorStop(0, `rgba(114, 232, 220, ${0.085 + breath * 0.035})`);
      aura.addColorStop(0.48, `rgba(43, 98, 138, ${0.07 + breath * 0.02})`);
      aura.addColorStop(1, 'rgba(13, 22, 36, 0)');
    } else {
      aura.addColorStop(0, `rgba(98, 178, 182, ${0.11 + breath * 0.04})`);
      aura.addColorStop(0.5, `rgba(24, 69, 115, ${0.045 + breath * 0.015})`);
      aura.addColorStop(1, 'rgba(247, 244, 238, 0)');
    }
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, width, height);

    // 수면 호흡 동심원 4겹
    for (let i = 0; i < 4; i++) {
      const ripplePhase = ((t * 0.09 + i * 0.25) % 1);
      const r = baseRadius * (0.52 + ripplePhase * 1.45);
      const alpha = Math.sin(ripplePhase * Math.PI) * (isDusk ? 0.14 : 0.13);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = isDusk
        ? `rgba(141, 218, 219, ${alpha.toFixed(4)})`
        : `rgba(34, 88, 116, ${alpha.toFixed(4)})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // 유영하는 미세 빛 입자
    for (const m of motes) {
      if (!reducedMotion) {
        m.x = (m.x + m.vx + 1) % 1;
        m.y = (m.y + m.vy + 1) % 1;
      }
      const px = m.x * width;
      const py = m.y * height;
      const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 0.7 + m.phase));
      ctx.beginPath();
      ctx.arc(px, py, m.r, 0, Math.PI * 2);
      if (isDusk) {
        ctx.fillStyle =
          m.hueShift === 0
            ? `rgba(134, 248, 224, ${(0.22 * twinkle).toFixed(3)})`
            : m.hueShift === 1
              ? `rgba(254, 130, 192, ${(0.14 * twinkle).toFixed(3)})`
              : `rgba(216, 230, 245, ${(0.18 * twinkle).toFixed(3)})`;
      } else {
        ctx.fillStyle =
          m.hueShift === 0
            ? `rgba(54, 136, 146, ${(0.18 * twinkle).toFixed(3)})`
            : m.hueShift === 1
              ? `rgba(182, 112, 144, ${(0.11 * twinkle).toFixed(3)})`
              : `rgba(24, 69, 115, ${(0.13 * twinkle).toFixed(3)})`;
      }
      ctx.fill();
    }

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  };

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  renderFrame(1800);

  return () => {
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onPointerMove);
  };
}
