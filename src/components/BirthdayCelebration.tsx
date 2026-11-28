import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Gift, Star, Cake } from 'lucide-react';
import confetti from 'canvas-confetti';
import { siteConfig } from '../config/loveStory';

export const BirthdayCelebration: React.FC = () => {
  const [hasCelebrated, setHasCelebrated] = useState(false);
  const { date, heading, messageParagraphs, wishesButtonText } = siteConfig.birthday;

  const triggerCelebration = () => {
    setHasCelebrated(true);

    try {
      // Natural rosewood & warm ivory confetti burst (no harsh gold)
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#e0a6b7', '#d48ca0', '#f5ede4', '#a83760', '#fbf8f5']
      });

      setTimeout(() => {
        confetti({
          particleCount: 45,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
          colors: ['#e0a6b7', '#fbf8f5', '#a83760']
        });
        confetti({
          particleCount: 45,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
          colors: ['#e0a6b7', '#fbf8f5', '#a83760']
        });
      }, 250);
    } catch {}
  };

  return (
    <section id="birthday-celebration" className="relative py-24 sm:py-32 px-4 sm:px-6 max-w-5xl mx-auto text-center">
      {/* Background Subtle Burgundy Lighting */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[750px] h-[340px] sm:h-[550px] rounded-full blur-[110px] sm:blur-[170px] opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168, 55, 96, 0.4) 0%, rgba(61, 16, 38, 0.6) 45%, transparent 75%)'
        }}
      />

      <div className="relative">
        {/* Date Badge: December 21 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-[#2a0e23]/85 border border-[#e0a6b7]/35 backdrop-blur-md mb-6 sm:mb-8 shadow-[0_0_25px_rgba(224,166,183,0.15)]"
        >
          <Cake className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#e0a6b7]" />
          <span className="font-cinzel text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#e0a6b7] uppercase">
            {date} · Her Special Day
          </span>
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#e0a6b7]" />
        </motion.div>

        {/* Big Birthday Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#fbf8f5] font-normal tracking-tight leading-[1.18] max-w-4xl mx-auto"
        >
          {heading}
        </motion.h2>

        {/* Birthday Blessing Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-12 max-w-3xl mx-auto p-6 sm:p-12 md:p-16 rounded-[28px] sm:rounded-[36px] bg-[#230c1d]/85 border border-[#e0a6b7]/25 backdrop-blur-2xl shadow-[0_20px_70px_rgba(0,0,0,0.7),0_0_40px_rgba(168,55,96,0.12)] relative overflow-hidden text-left sm:text-center"
        >
          {/* Subtle rosewood ribbon accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#e0a6b7]/60 to-transparent" />

          <div className="space-y-5 sm:space-y-6">
            {messageParagraphs.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 + idx * 0.08 }}
                className={`leading-relaxed ${
                  idx === 0
                    ? 'font-serif text-lg sm:text-2xl text-[#e8b4c2] font-normal leading-[1.65]'
                    : 'font-serif text-base sm:text-xl text-[#fbf8f5]/85 font-normal leading-[1.75]'
                }`}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Interactive Birthday Button */}
          <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-[#e0a6b7]/15 flex flex-col items-center justify-center">
            <button
              onClick={triggerCelebration}
              className="group relative inline-flex items-center gap-2.5 sm:gap-3 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#381127] via-[#521939] to-[#300f22] text-[#fbf8f5] border border-[#e0a6b7]/45 shadow-[0_8px_30px_rgba(0,0,0,0.6),0_0_20px_rgba(224,166,183,0.2)] hover:border-[#e0a6b7] hover:shadow-[0_12px_40px_rgba(224,166,183,0.35)] hover:scale-105 active:scale-95 transition-all duration-300 ease-out cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#e0a6b7] group-hover:rotate-45 transition-transform duration-300" />
              <span className="font-sans text-xs sm:text-sm font-medium tracking-wider uppercase">
                {hasCelebrated ? "A Sincere Wish For You ✨" : wishesButtonText}
              </span>
              <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#e0a6b7] fill-[#e0a6b7]" />
            </button>

            {hasCelebrated && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-serif text-sm sm:text-base text-[#e8b4c2] mt-3 sm:mt-4 font-normal"
              >
                May the year ahead bring warmth, peace, and meaningful horizons.
              </motion.p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
