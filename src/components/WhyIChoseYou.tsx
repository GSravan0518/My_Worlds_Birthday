import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Quote } from 'lucide-react';
import { loveStoryConfig } from '../config/loveStory';

export const WhyIChoseYou: React.FC = () => {
  return (
    <section id="why-i-chose-you" className="relative py-28 px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 mb-3 text-xs font-mono tracking-[0.2em] uppercase text-[#fbbf24]"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Heart's Truth</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#fdfbf7] font-normal tracking-tight"
        >
          {loveStoryConfig.quotationsHeading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-4 font-sans text-sm sm:text-base text-[#fdfbf7]/60 leading-relaxed"
        >
          {loveStoryConfig.quotationsSubheading}
        </motion.p>
      </div>

      {/* 6 Original Quotations in Luxury Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {loveStoryConfig.quotations.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="group relative p-8 sm:p-10 rounded-3xl bg-[#120817]/70 border border-[#d4af37]/20 backdrop-blur-xl hover:border-[#fbbf24]/50 shadow-[0_10px_40px_rgba(0,0,0,0.6)] hover:shadow-[0_20px_60px_rgba(212,175,55,0.15)] hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between"
          >
            {/* Corner Decorative Subtle Gold Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#fbbf24]/10 via-transparent to-transparent rounded-tr-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Top Meta Header */}
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#d4af37] px-3 py-1 rounded-full bg-[#1e0a24]/60 border border-[#d4af37]/20">
                0{idx + 1} · {item.theme}
              </span>
              <Quote className="w-5 h-5 text-[#d4af37]/30 group-hover:text-[#fbbf24]/70 transition-colors duration-300" />
            </div>

            {/* The Original Quotation */}
            <blockquote className="my-auto">
              <p className="font-serif italic text-xl sm:text-2xl text-[#fdfbf7] leading-relaxed tracking-wide">
                &ldquo;{item.quote}&rdquo;
              </p>
            </blockquote>

            {/* Context Footer */}
            {item.context && (
              <div className="mt-8 pt-4 border-t border-[#d4af37]/10 flex items-center justify-between text-xs font-mono text-[#fdfbf7]/40 tracking-wider">
                <span>{item.context}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#fbbf24]/60" />
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
};
