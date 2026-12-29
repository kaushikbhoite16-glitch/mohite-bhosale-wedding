import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const PETAL_COLORS = [
  'rgba(232, 128, 146, 0.72)', // हलका गुलाबी
  'rgba(163, 36, 44, 0.62)',   // कुंकुम लाल
  'rgba(230, 199, 120, 0.75)', // अँटिक सोनेरी
  'rgba(244, 180, 72, 0.7)',   // झेंडू पिवळा
];

function createPetal(width, height, startTop = false, isBurst = false) {
  return {
    x: isBurst ? width * (0.2 + Math.random() * 0.6) : Math.random() * width,
    y: startTop ? -20 - Math.random() * 80 : Math.random() * height,
    size: 5 + Math.random() * 7,
    speedY: isBurst ? 2.2 + Math.random() * 2.8 : 0.45 + Math.random() * 0.75,
    speedX: isBurst ? (Math.random() - 0.5) * 2.6 : (Math.random() - 0.5) * 0.6,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.04,
    swayOffset: Math.random() * Math.PI * 2,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    isBurst,
  };
}

const PetalCanvas = forwardRef(function PetalCanvas({ active }, ref) {
  const canvasRef = useRef(null);
  const petalsRef = useRef([]);

  useImperativeHandle(ref, () => ({
    burst() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const prefersReduced =
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      for (let i = 0; i < 42; i += 1) {
        petalsRef.current.push(
          createPetal(canvas.width, canvas.height, true, true)
        );
      }
    },
  }));

  useEffect(() => {
    if (!active) return undefined;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const ambientCount = window.innerWidth < 640 ? 14 : 24;
    petalsRef.current = Array.from({ length: ambientCount }, () =>
      createPetal(canvas.width, canvas.height, false, false)
    );

    let rafId;
    let tick = 0;

    const render = () => {
      tick += 0.02;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const list = petalsRef.current;
      for (let i = list.length - 1; i >= 0; i -= 1) {
        const p = list[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(tick + p.swayOffset) * 0.45;
        p.angle += p.spin;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (p.y > canvas.height + 24) {
          if (p.isBurst) {
            list.splice(i, 1);
          } else {
            p.y = -18;
            p.x = Math.random() * canvas.width;
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
});

export default PetalCanvas;
