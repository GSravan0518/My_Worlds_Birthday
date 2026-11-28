import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show on desktop devices with fine pointer (not on mobile/touch)
    if (window.matchMedia('(pointer: coarse)').matches) return;

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Smooth lerp animation for the trailing ring
    let animId: number;
    let rx = ringPos.x;
    let ry = ringPos.y;

    const loop = () => {
      rx += (pos.x - rx) * 0.16;
      ry += (pos.y - ry) * 0.16;
      setRingPos({ x: rx, y: ry });
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest('button') ||
        target?.closest('a') ||
        target?.closest('.interactive-card') ||
        target?.closest('input') ||
        target?.closest('textarea')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animId);
    };
  }, [pos.x, pos.y]);

  if (!isVisible) return null;

  return (
    <>
      {/* Center point in dusty rosewood */}
      <div
        className="fixed w-1.5 h-1.5 bg-[#e0a6b7] rounded-full pointer-events-none z-[999999] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_8px_#e0a6b7]"
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      />
      {/* Outer subtle ring in wine/rosewood */}
      <div
        className={`fixed border border-[#d48ca0]/40 rounded-full pointer-events-none z-[999998] -translate-x-1/2 -translate-y-1/2 transition-[width,height,border-color,background] duration-300 ease-out ${
          isHovered ? 'w-14 h-14 border-[#e0a6b7] bg-[#e0a6b7]/10' : 'w-8 h-8'
        }`}
        style={{ left: `${ringPos.x}px`, top: `${ringPos.y}px` }}
      />
    </>
  );
};
