import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Quote, Heart } from 'lucide-react';
import { siteConfig } from '../config/loveStory';

export const InnerFeelings: React.FC = () => {
  const { eyebrow, heading, subheading, quotations } = siteConfig.innerFeelings;

  return (
    <section id="inner-feelings" className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 mb-3 text-xs font-cinzel tracking-[0.25em] uppercase text-[#e0a6b7] font-semibold"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{eyebrow}</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#fbf8f5] font-normal tracking-tight"
        >
          {heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-3 sm:mt-4 font-sans text-xs sm:text-base text-[#fbf8f5]/65 leading-relaxed font-normal px-2"
        >
          {subheading}
        </motion.p>
      </div>

      {/* Quotations in Burgundy Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
        {quotations.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.8, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
            className="group relative p-6 sm:p-10 rounded-3xl bg-[#230c1d]/80 border border-[#e0a6b7]/20 backdrop-blur-xl hover:border-[#e0a6b7]/45 shadow-[0_10px_35px_rgba(0,0,0,0.5)] hover:shadow-[0_15px_45px_rgba(168,55,96,0.15)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Top Meta Header */}
            <div className="flex items-center justify-between mb-5 sm:mb-6">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#e0a6b7] px-3 py-1 rounded-full bg-[#2e1026] border border-[#e0a6b7]/25 font-medium">
                0{idx + 1} · {item.theme}
              </span>
              <Quote className="w-4 h-4 sm:w-5 sm:h-5 text-[#e0a6b7]/35 group-hover:text-[#e0a6b7]/70 transition-colors duration-300" />
            </div>

            {/* The Original Quotation */}
            <blockquote className="my-auto py-2">
              <p className="font-serif text-lg sm:text-xl md:text-2xl text-[#fbf8f5] leading-[1.65] tracking-normal font-normal">
                &ldquo;{item.quote}&rdquo;
              </p>
            </blockquote>

            {/* Context Footer */}
            {item.context && (
              <div className="mt-6 sm:mt-8 pt-4 border-t border-[#e0a6b7]/15 flex items-center justify-between text-xs font-mono text-[#fbf8f5]/45 tracking-wider">
                <span>{item.context}</span>
                <Heart className="w-3.5 h-3.5 text-[#e0a6b7]/40 group-hover:text-[#e0a6b7] transition-colors" />
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
};
