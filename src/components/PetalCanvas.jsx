import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

/**
 * ऑफस्क्रीन कॅनव्हासवर नैसर्गिक गुलाब, झेंडू व मोगऱ्याच्या फुलांचे उच्च-गुणवत्तेचे स्प्राईट्स तयार करतो
 * (साध्या अंडाकृती आकारांऐवजी खऱ्या पाकळ्यांसारखी रचना आणि सूक्ष्म छायांकन)
 */
function buildBotanicalSprites() {
  const sprites = [];

  // 1. Soft Crimson Rose Petal (गुलाबाची पाकळी)
  const makeRosePetal = (lightColor, midColor, darkColor) => {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const g = c.getContext('2d');
    g.translate(32, 32);

    const grad = g.createRadialGradient(-4, -8, 2, 0, 2, 26);
    grad.addColorStop(0, lightColor);
    grad.addColorStop(0.55, midColor);
    grad.addColorStop(1, darkColor);

    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, 22);
    g.bezierCurveTo(-20, 14, -24, -8, -10, -20);
    g.bezierCurveTo(-4, -24, -1, -18, 0, -16);
    g.bezierCurveTo(1, -18, 4, -24, 10, -20);
    g.bezierCurveTo(24, -8, 20, 14, 0, 22);
    g.closePath();
    g.fill();

    // Subtle botanical petal veins
    g.strokeStyle = 'rgba(255, 245, 240, 0.22)';
    g.lineWidth = 0.8;
    g.beginPath();
    g.moveTo(0, 18);
    g.quadraticCurveTo(-4, 0, -7, -14);
    g.moveTo(0, 18);
    g.quadraticCurveTo(5, 1, 8, -13);
    g.stroke();

    return c;
  };

  // 2. Natural Marigold Petal (झेंडूची पाकळी)
  const makeMarigoldPetal = (bright, deep) => {
    const c = document.createElement('canvas');
    c.width = 56;
    c.height = 56;
    const g = c.getContext('2d');
    g.translate(28, 28);

    const grad = g.createLinearGradient(0, -20, 0, 20);
    grad.addColorStop(0, bright);
    grad.addColorStop(0.7, deep);
    grad.addColorStop(1, '#9E5312');

    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, 20);
    g.bezierCurveTo(-11, 10, -13, -6, -8, -16);
    g.quadraticCurveTo(-3, -22, 0, -18);
    g.quadraticCurveTo(3, -22, 8, -16);
    g.bezierCurveTo(13, -6, 11, 10, 0, 20);
    g.closePath();
    g.fill();

    return c;
  };

  // 3. Delicate Jasmine Blossom (मोगऱ्याचे नाजूक फूल)
  const makeJasmine = () => {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const g = c.getContext('2d');
    g.translate(32, 32);

    for (let i = 0; i < 5; i += 1) {
      g.save();
      g.rotate((i * Math.PI * 2) / 5);
      const pGrad = g.createLinearGradient(0, 0, 0, -22);
      pGrad.addColorStop(0, '#EFE4CE');
      pGrad.addColorStop(0.45, '#FFFDF8');
      pGrad.addColorStop(1, '#FAF5E8');
      g.fillStyle = pGrad;
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(-7, -8, -6, -20, 0, -23);
      g.bezierCurveTo(6, -20, 7, -8, 0, 0);
      g.fill();
      g.strokeStyle = 'rgba(184, 147, 71, 0.25)';
      g.lineWidth = 0.6;
      g.stroke();
      g.restore();
    }

    g.fillStyle = '#D4B46A';
    g.beginPath();
    g.arc(0, 0, 3.2, 0, Math.PI * 2);
    g.fill();
    return c;
  };

  sprites.push(makeRosePetal('#DF8A94', '#B5424F', '#7A1B25'));
  sprites.push(makeRosePetal('#C96470', '#962936', '#5E1119'));
  sprites.push(makeRosePetal('#E8B4BC', '#C97B87', '#8F3F4C'));
  sprites.push(makeMarigoldPetal('#E2A33E', '#C47721'));
  sprites.push(makeMarigoldPetal('#D4902F', '#AD6117'));
  sprites.push(makeJasmine());

  return sprites;
}

function createPetal(width, height, spriteCount, startTop = false, isBurst = false) {
  const spriteIndex = isBurst
    ? Math.floor(Math.random() * spriteCount)
    : Math.floor(Math.random() * spriteCount);

  return {
    x: isBurst ? width * (0.18 + Math.random() * 0.64) : Math.random() * width,
    y: startTop ? -28 - Math.random() * 110 : Math.random() * height,
    size: 13 + Math.random() * 10,
    speedY: isBurst ? 1.8 + Math.random() * 2.2 : 0.48 + Math.random() * 0.62,
    driftX: isBurst ? (Math.random() - 0.5) * 1.9 : (Math.random() - 0.5) * 0.35,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.022,
    breezePhase: Math.random() * Math.PI * 2,
    breezeFreq: 0.55 + Math.random() * 0.6,
    tumblePhase: Math.random() * Math.PI * 2,
    tumbleSpeed: 0.018 + Math.random() * 0.025,
    baseAlpha: isBurst ? 0.8 : 0.44 + Math.random() * 0.28,
    spriteIndex,
    isBurst,
  };
}

const PetalCanvas = forwardRef(function PetalCanvas({ active }, ref) {
  const canvasRef = useRef(null);
  const petalsRef = useRef([]);
  const spritesRef = useRef([]);

  useImperativeHandle(ref, () => ({
    burst() {
      const canvas = canvasRef.current;
      if (!canvas || spritesRef.current.length === 0) return;
      const prefersReduced =
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      for (let i = 0; i < 34; i += 1) {
        petalsRef.current.push(
          createPetal(canvas.width, canvas.height, spritesRef.current.length, true, true)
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

    spritesRef.current = buildBotanicalSprites();

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    // Restrained, tasteful floral density so text remains effortless to read
    const ambientCount = window.innerWidth < 640 ? 10 : 16;
    petalsRef.current = Array.from({ length: ambientCount }, () =>
      createPetal(canvas.width, canvas.height, spritesRef.current.length, false, false)
    );

    let rafId;
    let t = 0;

    const render = () => {
      t += 0.016;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const list = petalsRef.current;
      const sprites = spritesRef.current;

      for (let i = list.length - 1; i >= 0; i -= 1) {
        const p = list[i];
        p.y += p.speedY;
        p.x += p.driftX + Math.sin(t * p.breezeFreq + p.breezePhase) * 0.42;
        p.angle += p.spin;
        p.tumblePhase += p.tumbleSpeed;

        // Soft fade near top entry & bottom exit
        let edgeAlpha = 1;
        if (p.y < 30) edgeAlpha = Math.max(0, (p.y + 20) / 50);
        else if (p.y > canvas.height - 90) {
          edgeAlpha = Math.max(0, (canvas.height - p.y) / 90);
        }

        const flutterScale = 0.52 + 0.48 * Math.abs(Math.cos(p.tumblePhase));
        const sprite = sprites[p.spriteIndex];

        if (sprite && edgeAlpha > 0.02) {
          ctx.save();
          ctx.globalAlpha = p.baseAlpha * edgeAlpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.scale(flutterScale, 1);
          ctx.drawImage(sprite, -p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }

        if (p.y > canvas.height + 24) {
          if (p.isBurst) {
            list.splice(i, 1);
          } else {
            p.y = -24 - Math.random() * 60;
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
