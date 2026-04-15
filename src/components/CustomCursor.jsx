import React, { useEffect, useRef } from 'react';

const PARTICLE_COUNT = 80; // Performance balanced sparkle count

const CustomCursor = () => {
  const ringRef = useRef(null);

  const canvasRef = useRef(null);
  const mouse = useRef({ x: -100, y: -100 });
  const lastMouse = useRef({ x: -100, y: -100 });
  const rafId = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });

    // PRE-RENDER ORANGE SPARK TEXTURE
    const sparkBuffer = document.createElement('canvas');
    sparkBuffer.width = 20;
    sparkBuffer.height = 20;
    const sCtx = sparkBuffer.getContext('2d');
    const grad = sCtx.createRadialGradient(10, 10, 0, 10, 10, 10);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.4, 'rgba(255, 106, 0, 0.8)'); // Premium Orange
    grad.addColorStop(1, 'rgba(230, 90, 0, 0)');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 20, 20);

    let w, h;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    class Spark {
      constructor() { this.init(0, 0, 0, 0, true); }
      init(x, y, vx, vy, initial = false) {
        this.x = x; this.y = y;
        this.vx = vx; this.vy = vy;
        this.life = initial ? 0 : 1.0;
        this.size = Math.random() * 5 + 2;
      }
      update() {
        if (this.life <= 0) return;
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.15;
        this.vx *= 0.98;
        this.life -= 0.025;
      }
      draw() {
        if (this.life <= 0) return;
        ctx.globalAlpha = this.life;
        const s = this.size * this.life;
        ctx.drawImage(sparkBuffer, this.x - s, this.y - s, s * 2, s * 2);
      }
    }

    const pPool = Array.from({ length: PARTICLE_COUNT }, () => new Spark());

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      const dx = e.clientX - lastMouse.current.x;
      const dy = e.clientY - lastMouse.current.y;
      const speed = Math.sqrt(dx * dx + dy * dy);

      if (speed > 3) {
        let spawned = 0;
        for (const p of pPool) {
          if (spawned >= 2) break;
          if (p.life <= 0) {
            p.init(e.clientX, e.clientY, (Math.random() - 0.5) * 2 + dx * 0.05, (Math.random() - 0.5) * 2 + dy * 0.05, false);
            spawned++;
          }
        }
      }
      lastMouse.current = { x: e.clientX, y: e.clientY };
    };

    const onClick = () => {
      let spawned = 0;
      for (const p of pPool) {
        if (spawned >= 15) break;
        if (p.life <= 0) {
          const angle = (spawned / 15) * Math.PI * 2;
          const force = 4 + Math.random() * 4;
          p.init(mouse.current.x, mouse.current.y, Math.cos(angle) * force, Math.sin(angle) * force, false);
          spawned++;
        }
      }
    };

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < pPool.length; i++) {
        pPool[i].update();
        pPool[i].draw();
      }

      const lerpX = mouse.current.x;
      const lerpY = mouse.current.y;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${lerpX - 16}px, ${lerpY - 16}px, 0)`;
      }

      rafId.current = requestAnimationFrame(loop);
    };

    const onEnter = () => ringRef.current?.classList.add('cursor-hover');
    const onLeave = () => ringRef.current?.classList.remove('cursor-hover');

    const updateInteractions = () => {
      const interactives = document.querySelectorAll('button, a, .filter-pill, .service-card-reveal, .service-card-inner');
      interactives.forEach(el => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };

    resize();
    loop();
    updateInteractions();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onClick);

    const observer = new MutationObserver(updateInteractions);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onClick);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{
          position: 'fixed', top: 0, left: 0,
          width: '32px', height: '32px',
          border: '1.5px solid var(--accent-gold)', borderRadius: '50%',
          pointerEvents: 'none', zIndex: 10001,
          willChange: 'transform'
        }}
      />
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed', inset: 0,
          width: '100%', height: '100%',
          pointerEvents: 'none', zIndex: 10000
        }}
      />
    </>
  );
};

export default CustomCursor;
