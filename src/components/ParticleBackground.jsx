import React, { useEffect, useRef } from 'react';

const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
const PARTICLE_COUNT = isMobile ? 15 : 30; 

class BokehParticle {
  constructor(w, h, buffer) { 
    this.buffer = buffer;
    this.init(w, h, true); 
  }
  init(w, h, initial = false) {
    this.w = w; this.h = h;
    this.x = Math.random() * w;
    this.y = initial ? Math.random() * h : h + 100;
    this.size = Math.random() * 60 + 20; // Larger, more 'premium' bokeh
    this.speedX = (Math.random() - 0.5) * 0.2;
    this.speedY = -Math.random() * 0.3 - 0.1;
    this.opacity = Math.random() * 0.12 + 0.03;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.y < -100 || this.x < -100 || this.x > this.w + 100) {
      this.init(this.w, this.h, false);
    }
  }
  draw(ctx) {
    ctx.globalAlpha = this.opacity;
    // Draw the pre-rendered buffer instead of calculating gradients
    ctx.drawImage(this.buffer, this.x - this.size, this.y - this.size, this.size * 2, this.size * 2);
    ctx.globalAlpha = 1.0;
  }
}

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    
    // PRE-RENDER BOKEH TEXTURE (Performance Secret)
    const buffer = document.createElement('canvas');
    buffer.width = 100;
    buffer.height = 100;
    const bCtx = buffer.getContext('2d');
    const grad = bCtx.createRadialGradient(50, 50, 0, 50, 50, 50);
    grad.addColorStop(0, 'rgba(226, 183, 110, 1)'); 
    grad.addColorStop(0.5, 'rgba(226, 183, 110, 0.2)');
    grad.addColorStop(1, 'rgba(226, 183, 110, 0)');
    bCtx.fillStyle = grad;
    bCtx.fillRect(0, 0, 100, 100);

    let w, h, beams = [], raf;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      beams = Array.from({ length: PARTICLE_COUNT }, () => new BokehParticle(w, h, buffer));
    };

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < beams.length; i++) {
        beams[i].update();
        beams[i].draw(ctx);
      }
      raf = requestAnimationFrame(loop);
    };

    resize();
    loop();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', top: 0, left: 0,
        width: '100vw', height: '100vh',
        zIndex: 1, pointerEvents: 'none',
        background: 'transparent'
      }}
    />
  );
};

export default ParticleBackground;
