import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Flame, RefreshCw, Star, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { siteConfig } from '../config/loveStory';

export const BirthdayCandleBlow: React.FC = () => {
  const [isBlown, setIsBlown] = useState(false);
  const { heading, instruction, celebrationTitle, celebrationText } = siteConfig.candleSection;

  const handleBlowCandle = () => {
    if (isBlown) return;
    setIsBlown(true);

    try {
      // Massive 3-phase fireworks burst
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.55 },
        colors: ['#e0a6b7', '#fbf8f5', '#d48ca0', '#a83760', '#ffd7e6']
      });

      setTimeout(() => {
        confetti({
          particleCount: 60,
          angle: 60,
          spread: 70,
          origin: { x: 0.1, y: 0.65 },
          colors: ['#e0a6b7', '#ffd7e6', '#ffffff']
        });
        confetti({
          particleCount: 60,
          angle: 120,
          spread: 70,
          origin: { x: 0.9, y: 0.65 },
          colors: ['#e0a6b7', '#ffd7e6', '#ffffff']
        });
      }, 300);

      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 120,
          origin: { y: 0.4 },
          colors: ['#e0a6b7', '#fbf8f5', '#a83760', '#ffbed3']
        });
      }, 600);
    } catch {}
  };

  const resetCandle = () => {
    setIsBlown(false);
  };

  return (
    <section id="candle" className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-4xl mx-auto text-center">
      {/* Background Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[650px] h-[340px] sm:h-[550px] rounded-full blur-[110px] sm:blur-[170px] opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168, 55, 96, 0.45) 0%, transparent 75%)' }}
      />

      <div className="relative p-6 sm:p-12 md:p-16 rounded-[32px] sm:rounded-[40px] bg-[#230c1d]/90 border border-[#e0a6b7]/30 shadow-[0_20px_70px_rgba(0,0,0,0.7)]">
        {/* Title */}
        <span className="font-cinzel text-xs uppercase tracking-[0.25em] text-[#e0a6b7] mb-2 block font-semibold">
          Interactive Birthday Tradition
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl text-[#fbf8f5] font-normal tracking-tight mb-4">
          {heading}
        </h2>
        <p className="font-sans text-xs sm:text-sm text-[#fbf8f5]/70 max-w-md mx-auto mb-10">
          {!isBlown ? instruction : "Your wish has been released into the cosmos! ✨"}
        </p>

        {/* The Interactive Candle Container */}
        <div className="flex flex-col items-center justify-center my-6">
          <div
            onClick={handleBlowCandle}
            className={`relative cursor-pointer transition-transform duration-300 ${
              !isBlown ? 'hover:scale-110 active:scale-95' : ''
            }`}
            title={!isBlown ? "Click to blow out the candle!" : "Candle is blown!"}
          >
            {/* Animated Flame */}
            <AnimatePresence>
              {!isBlown ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{
                    scale: [1, 1.15, 0.95, 1.1, 1],
                    opacity: 1
                  }}
                  exit={{ scale: 0, opacity: 0, y: -20 }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "easeInOut"
                  }}
                  className="relative flex flex-col items-center"
                >
                  <div className="w-8 h-12 rounded-full bg-gradient-to-t from-[#ff8c42] via-[#ffda79] to-[#ffffff] shadow-[0_0_35px_#ff9f43,0_0_60px_#ff5252] flex items-center justify-center">
                    <Flame className="w-5 h-5 text-[#fffa65] animate-pulse" />
                  </div>
                  {/* Wick */}
                  <div className="w-1 h-3 bg-[#3d142d]" />
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center mb-4"
                >
                  <span className="text-3xl animate-bounce">💨✨</span>
                  <span className="font-mono text-[10px] text-[#e0a6b7] uppercase tracking-widest mt-1">
                    Blown With Joy
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Candle Body */}
            <div className="w-10 sm:w-12 h-20 sm:h-24 rounded-2xl bg-gradient-to-b from-[#e0a6b7] via-[#a83760] to-[#3a0d24] border border-[#fbf8f5]/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col items-center justify-between p-2">
              <Star className="w-3.5 h-3.5 text-[#fbf8f5]/60" />
              <div className="w-full h-0.5 bg-white/20 rounded-full" />
              <Heart className="w-3.5 h-3.5 text-[#fbf8f5]/60" />
            </div>

            {/* Candle Base Plate */}
            <div className="w-24 sm:w-28 h-3 rounded-full bg-[#1e0a19] border border-[#e0a6b7]/40 shadow-[0_4px_15px_rgba(0,0,0,0.6)] mt-1" />
          </div>

          {/* Blow CTA Button (For mobile friendly tap) */}
          {!isBlown ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBlowCandle}
              className="mt-8 px-6 py-2.5 rounded-full bg-[#3b132f] border border-[#e0a6b7]/50 text-xs sm:text-sm font-sans font-medium text-[#fbf8f5] shadow-[0_0_20px_rgba(224,166,183,0.2)] hover:border-[#e0a6b7] cursor-pointer transition-all"
            >
              Blow Candle & Make A Wish 🎂✨
            </motion.button>
          ) : (
            <div className="mt-8 flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-5 rounded-2xl bg-[#2e0e24]/90 border border-[#e0a6b7]/40 max-w-lg mx-auto shadow-[0_10px_35px_rgba(0,0,0,0.6)]"
              >
                <h4 className="font-serif text-xl sm:text-2xl text-[#fbf8f5] mb-2 font-normal">
                  {celebrationTitle}
                </h4>
                <p className="font-sans text-xs sm:text-sm text-[#e8b4c2] leading-relaxed">
                  {celebrationText}
                </p>
              </motion.div>

              <button
                onClick={resetCandle}
                className="mt-4 inline-flex items-center gap-2 text-xs font-mono text-[#fbf8f5]/60 hover:text-[#e0a6b7] transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Light the candle again</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
