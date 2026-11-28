import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, RefreshCw, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { siteConfig } from '../config/loveStory';

export const JoyDispenser: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const truths = siteConfig.joyDispenser.truths;
  const currentTruth = truths[currentIndex];

  const handleNext = () => {
    // Micro confetti blast from the dispenser button
    try {
      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#e0a6b7', '#fbf8f5', '#d48ca0', '#a83760', '#ffbed3']
      });
    } catch {}

    setCurrentIndex((prev) => (prev + 1) % truths.length);
  };

  return (
    <section id="joy" className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-4xl mx-auto">
      {/* Background Soft Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] h-[320px] sm:h-[450px] rounded-full blur-[100px] sm:blur-[160px] opacity-25 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168, 55, 96, 0.45) 0%, transparent 75%)' }}
      />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 mb-3 text-xs font-cinzel tracking-[0.25em] uppercase text-[#e0a6b7] font-semibold"
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Interactive Mood Booster</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-3xl sm:text-5xl text-[#fbf8f5] font-normal tracking-tight"
        >
          {siteConfig.joyDispenser.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-3 font-sans text-xs sm:text-base text-[#fbf8f5]/65 leading-relaxed font-normal"
        >
          {siteConfig.joyDispenser.subheading}
        </motion.p>
      </div>

      {/* Interactive Dispenser Card Machine */}
      <div className="relative max-w-xl mx-auto">
        <div className="relative p-6 sm:p-10 rounded-[32px] sm:rounded-[36px] bg-[#230c1d]/90 border border-[#e0a6b7]/30 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-md">
          {/* Card Counter Top Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-[#e0a6b7]/20 mb-6 sm:mb-8">
            <span className="font-mono text-xs text-[#e0a6b7] tracking-wider font-semibold">
              TRUTH #{currentIndex + 1} OF {truths.length}
            </span>

            {/* Quick dots navigation */}
            <div className="flex items-center gap-1.5">
              {truths.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === currentIndex ? 'w-6 bg-[#e0a6b7]' : 'w-2 bg-[#e0a6b7]/30 hover:bg-[#e0a6b7]/60'
                  }`}
                  aria-label={`Go to truth ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Animated Truth Display */}
          <div className="min-h-[200px] sm:min-h-[220px] flex flex-col justify-center text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTruth.id}
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="flex flex-col items-center"
              >
                {/* Big Joy Emoji */}
                <span className="text-4xl sm:text-5xl mb-4 select-none filter drop-shadow-md">
                  {currentTruth.emoji}
                </span>

                {/* Truth Title */}
                <h3 className="font-serif text-2xl sm:text-3xl text-[#fbf8f5] font-normal mb-3">
                  {currentTruth.title}
                </h3>

                {/* Truth Description */}
                <p className="font-sans text-sm sm:text-base text-[#fbf8f5]/85 leading-relaxed font-light max-w-md">
                  {currentTruth.text}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Big Action Button */}
          <div className="mt-8 pt-6 border-t border-[#e0a6b7]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-[#e0a6b7]/70 font-sans">
              Tap anytime for another smile!
            </span>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleNext}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-[#a83760] to-[#7d2444] text-[#fbf8f5] font-cinzel text-xs font-semibold uppercase tracking-wider shadow-[0_4px_20px_rgba(168,55,96,0.35)] hover:shadow-[0_4px_25px_rgba(168,55,96,0.55)] border border-[#e0a6b7]/40 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{siteConfig.joyDispenser.buttonLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
