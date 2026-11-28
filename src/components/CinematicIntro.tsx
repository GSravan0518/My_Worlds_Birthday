import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/loveStory';

interface CinematicIntroProps {
  onEnter: () => void;
  isOpen: boolean;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onEnter, isOpen }) => {
  const [step, setStep] = useState<number>(1);

  useEffect(() => {
    if (!isOpen) return;
    const t1 = setTimeout(() => setStep(2), 2000);
    const t2 = setTimeout(() => setStep(3), 4200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isOpen]);

  const handleEnterClick = () => {
    onEnter();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#150611] text-center px-4 sm:px-6 overflow-hidden select-none"
        >
          {/* Subtle Burgundy & Rosewood Ambient Orbs */}
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[650px] h-[340px] sm:h-[650px] rounded-full blur-[100px] sm:blur-[160px] opacity-35 pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(168, 55, 96, 0.45) 0%, rgba(56, 14, 33, 0.6) 45%, transparent 75%)'
            }}
          />

          {/* Top Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#240a1d]/85 border border-[#e0a6b7]/25 backdrop-blur-md mb-6 shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#e0a6b7]" />
            <span className="font-cinzel text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] text-[#e0a6b7] uppercase">
              {siteConfig.intro.eyebrow}
            </span>
          </motion.div>

          {/* Star Crest */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-6"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[#e0a6b7]/30 flex items-center justify-center bg-[#290d21]/80 backdrop-blur-xl shadow-[0_0_25px_rgba(224,166,183,0.15)]">
              <Star className="w-5 h-5 text-[#e0a6b7] fill-[#e0a6b7]/20 animate-[pulse_3s_infinite_ease-in-out]" />
            </div>
          </motion.div>

          {/* Sequential Natural Poetic Text Flow */}
          <div className="max-w-2xl sm:max-w-3xl mx-auto min-h-[140px] sm:min-h-[170px] flex flex-col items-center justify-center space-y-3 sm:space-y-4 px-2">
            {/* Step 1 */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-xl sm:text-3xl md:text-4xl text-[#fbf8f5]/90 leading-snug tracking-tight font-normal"
            >
              &ldquo;{siteConfig.intro.line1}&rdquo;
            </motion.p>

            {/* Step 2 */}
            <AnimatePresence>
              {step >= 2 && (
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif text-xl sm:text-3xl md:text-4xl text-[#e8b4c2] leading-snug tracking-tight font-normal"
                >
                  &ldquo;{siteConfig.intro.line2}&rdquo;
                </motion.p>
              )}
            </AnimatePresence>

            {/* Step 3 */}
            <AnimatePresence>
              {step >= 3 && (
                <motion.p
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="font-sans text-[11px] sm:text-sm uppercase tracking-[0.25em] text-[#d48ca0] font-medium pt-3"
                >
                  {siteConfig.intro.line3}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Respect Pill (Reassuring, non-pressuring) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-6 flex items-center gap-2 px-4 py-1 rounded-full bg-[#1e0a19]/70 border border-[#e0a6b7]/20 text-[10px] sm:text-xs font-mono text-[#e0a6b7]/90 tracking-wide"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#e0a6b7]" />
            <span>{siteConfig.intro.respectPill}</span>
          </motion.div>

          {/* Date Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-4 flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs font-mono tracking-widest text-[#fbf8f5]/55 uppercase"
          >
            <span>December 21</span>
            <span className="w-1 h-1 rounded-full bg-[#e0a6b7]" />
            <span>Since December 20, 2021</span>
          </motion.div>

          {/* Button: Open This Birthday Memoir */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 sm:mt-10"
          >
            <button
              onClick={handleEnterClick}
              className="group relative inline-flex items-center gap-2.5 sm:gap-3 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#290d21] via-[#3d1430] to-[#250b1d] text-[#fbf8f5] border border-[#e0a6b7]/35 shadow-[0_8px_30px_rgba(0,0,0,0.6),0_0_20px_rgba(224,166,183,0.15)] hover:border-[#e0a6b7] hover:shadow-[0_12px_35px_rgba(224,166,183,0.3)] hover:scale-105 active:scale-95 transition-all duration-300 ease-out cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#e0a6b7] group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-sans text-xs sm:text-sm font-medium tracking-wider uppercase">
                {siteConfig.intro.buttonText}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#e0a6b7] shadow-[0_0_8px_#e0a6b7]" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
