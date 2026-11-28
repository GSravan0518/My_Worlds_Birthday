import React from 'react';
import { motion } from 'framer-motion';
import { Feather, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/loveStory';

export const TheLetter: React.FC = () => {
  const { eyebrow, title, paragraphs, closing } = siteConfig.letter;

  return (
    <section id="the-letter" className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-4xl mx-auto">
      {/* Background Subtle Burgundy Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[650px] h-[320px] sm:h-[550px] rounded-full blur-[110px] sm:blur-[160px] opacity-25 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(140, 38, 77, 0.45) 0%, rgba(45, 12, 28, 0.5) 50%, transparent 75%)'
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative p-6 sm:p-12 md:p-16 rounded-[28px] sm:rounded-[36px] bg-[#220c1d]/85 border border-[#e0a6b7]/25 backdrop-blur-2xl shadow-[0_20px_70px_rgba(0,0,0,0.7),0_0_40px_rgba(168,55,96,0.12)] text-left sm:text-center"
      >
        {/* Top Floating Quill Emblem */}
        <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-6 sm:mb-8 rounded-full border border-[#e0a6b7]/40 bg-[#2f1027] flex items-center justify-center shadow-[0_0_20px_rgba(224,166,183,0.15)]">
          <Feather className="w-5 h-5 text-[#e0a6b7]" />
        </div>

        {/* Eyebrow */}
        <p className="font-cinzel text-xs tracking-[0.25em] uppercase text-[#e0a6b7] mb-3 text-center">
          {eyebrow}
        </p>

        {/* Section Heading */}
        <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-[#fbf8f5] font-normal tracking-tight mb-8 sm:mb-12 text-center">
          {title}
        </h2>

        {/* Letter Body */}
        <div className="space-y-5 sm:space-y-6 max-w-2xl mx-auto">
          {paragraphs.map((paragraph, idx) => {
            const isNoPressure = paragraph.includes('not to pressure you');
            const isBirthday = paragraph === 'Happy Birthday.';
            const isClosingHighlight = paragraph.includes('sacred place in my life');

            return (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.05 }}
                className={`leading-relaxed tracking-normal ${
                  isNoPressure
                    ? 'font-serif text-lg sm:text-2xl text-[#e8b4c2] py-2 font-normal text-left sm:text-center bg-[#2e0e24]/60 p-4 rounded-2xl border border-[#e0a6b7]/20'
                    : isBirthday
                    ? 'font-serif text-xl sm:text-3xl text-[#e0a6b7] pt-3 font-normal text-center'
                    : isClosingHighlight
                    ? 'font-serif text-lg sm:text-xl text-[#fbf8f5] pb-2 font-normal'
                    : 'font-serif text-base sm:text-lg md:text-xl text-[#fbf8f5]/85 font-normal leading-[1.8]'
                }`}
              >
                {paragraph}
              </motion.p>
            );
          })}
        </div>

        {/* Reassurance Badge */}
        <div className="mt-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1e0a19]/70 border border-[#e0a6b7]/25 text-xs text-[#e0a6b7]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#e0a6b7]" />
          <span>No expectations · Your comfort always comes first</span>
        </div>

        {/* Closing Signature */}
        <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-[#e0a6b7]/15 text-center">
          <p className="font-serif text-sm sm:text-base text-[#e0a6b7] font-normal">
            {closing}
          </p>
          <p className="font-sans text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#fbf8f5]/80 mt-1">
            {siteConfig.senderName}
          </p>
        </div>
      </motion.div>
    </section>
  );
};
