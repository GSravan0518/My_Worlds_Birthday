import React, { useEffect, useRef } from 'react';

export const BackgroundAtmosphere: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    window.addEventListener('resize', handleResize);

    interface Star {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      alpha: number;
      twinkleSpeed: number;
    }

    let stars: Star[] = [];

    const initStars = () => {
      stars = [];
      const isMobile = width < 640;
      const count = isMobile ? 25 : Math.min(Math.floor((width * height) / 16000), 50);
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 1.2 + 0.3,
          speedY: Math.random() * -0.15 - 0.03,
          speedX: Math.random() * 0.12 - 0.06,
          alpha: Math.random() * 0.6 + 0.2,
          twinkleSpeed: Math.random() * 0.015 + 0.008
        });
      }
    };

    initStars();

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.y += star.speedY;
        star.x += star.speedX;
        star.alpha += star.twinkleSpeed;

        if (star.y < -10) {
          star.y = height + 10;
          star.x = Math.random() * width;
        }

        const currentAlpha = Math.abs(Math.sin(star.alpha)) * 0.5 + 0.15;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 218, 226, ${currentAlpha})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Deep Burgundy & Rosewood Ambient Glows (GPU-friendly radial gradients with zero filter blur) */}
      <div 
        className="absolute -top-[10%] left-[5%] w-[450px] sm:w-[650px] h-[450px] sm:h-[650px] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(140, 38, 77, 0.4) 0%, rgba(77, 16, 43, 0.15) 45%, transparent 70%)'
        }}
      />
      <div 
        className="absolute top-[35%] -right-[10%] w-[400px] sm:w-[580px] h-[400px] sm:h-[580px] rounded-full opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(168, 55, 96, 0.35) 0%, rgba(45, 12, 28, 0.15) 50%, transparent 70%)'
        }}
      />
      <div 
        className="absolute -bottom-[10%] left-[15%] w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] rounded-full opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(92, 22, 53, 0.35) 0%, rgba(31, 8, 20, 0.15) 50%, transparent 70%)'
        }}
      />

      {/* Subtle Natural Canvas Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />
    </div>
  );
};
