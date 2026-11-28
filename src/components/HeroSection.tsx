import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Heart } from 'lucide-react';
import { loveStoryConfig } from '../config/loveStory';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center text-center px-6 pt-24 pb-16">
      {/* Decorative Brand Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#18091a]/60 border border-[#d4af37]/25 backdrop-blur-md mb-8 shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#fbbf24] shadow-[0_0_8px_#fbbf24]" />
        <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#e5c07b] uppercase">
          {loveStoryConfig.projectName}
        </span>
      </motion.div>

      {/* Main Emotional Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#fdfbf7] font-normal leading-[1.08] tracking-tight max-w-5xl mx-auto"
      >
        Among billions of people,{' '}
        <span className="block mt-2 italic bg-gradient-to-r from-[#ffffff] via-[#f5d07f] to-[#fbbf24] bg-clip-text text-transparent">
          my heart found you.
        </span>
      </motion.h1>

      {/* Poetic Sub-headline */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 max-w-xl mx-auto space-y-1 text-base sm:text-lg md:text-xl font-light text-[#fdfbf7]/75 leading-relaxed font-sans"
      >
        <p>Not because you were perfect,</p>
        <p className="font-serif italic text-xl sm:text-2xl text-[#f5d07f]">
          but because you became my favorite person.
        </p>
      </motion.div>

      {/* Interactive Heart Touchpoint */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-10"
      >
        <button
          onClick={(e) => {
            const btn = e.currentTarget;
            btn.classList.add('scale-125');
            setTimeout(() => btn.classList.remove('scale-125'), 300);
          }}
          className="group relative w-12 h-12 rounded-full border border-[#d4af37]/30 bg-[#160a1a]/50 flex items-center justify-center hover:border-[#fbbf24] hover:bg-[#200b24] shadow-[0_0_20px_rgba(212,175,55,0.15)] transition-all duration-300 cursor-pointer"
          title="Tap to feel the heartbeat"
          aria-label="Heartbeat"
        >
          <Heart className="w-5 h-5 text-[#fbbf24] group-hover:scale-110 transition-transform duration-300 fill-[#fbbf24]/10 group-hover:fill-[#fbbf24]/30" />
        </button>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#counter"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="mt-14 inline-flex flex-col items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-[#fdfbf7]/40 hover:text-[#fbbf24] transition-colors duration-300 group"
      >
        <span>{loveStoryConfig.hero.scrollHint}</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-[#fbbf24]/60 group-hover:text-[#fbbf24]" />
      </motion.a>
    </section>
  );
};
