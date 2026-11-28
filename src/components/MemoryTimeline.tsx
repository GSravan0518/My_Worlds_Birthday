import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Sparkles } from 'lucide-react';
import { loveStoryConfig } from '../config/loveStory';

export const MemoryTimeline: React.FC = () => {
  return (
    <section id="timeline" className="relative py-28 px-6 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 mb-3 text-xs font-mono tracking-[0.2em] uppercase text-[#fbbf24]"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Our Journey</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#fdfbf7] font-normal tracking-tight"
        >
          {loveStoryConfig.timelineHeading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-4 font-sans text-sm sm:text-base text-[#fdfbf7]/60 leading-relaxed"
        >
          {loveStoryConfig.timelineSubheading}
        </motion.p>
      </div>

      {/* Timeline Tree */}
      <div className="relative">
        {/* Center Vertical Gold Line */}
        <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-[#fbbf24] via-[#d4af37]/40 to-transparent pointer-events-none" />

        <div className="space-y-12 sm:space-y-16">
          {loveStoryConfig.memories.map((mem, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={mem.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.9, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                  isEven ? 'sm:flex-row-reverse' : ''
                }`}
              >
                {/* Node Center Marker */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border border-[#fbbf24] bg-[#09030c] flex items-center justify-center shadow-[0_0_15px_#fbbf24]/30 z-10">
                  <Sparkles className="w-3.5 h-3.5 text-[#fbbf24]" />
                </div>

                {/* Content Card */}
                <div className="ml-12 sm:ml-0 sm:w-1/2 sm:px-10">
                  <div className="p-6 sm:p-8 rounded-3xl bg-[#130717]/80 border border-[#d4af37]/25 backdrop-blur-xl hover:border-[#fbbf24]/50 shadow-[0_8px_30px_rgba(0,0,0,0.6)] hover:shadow-[0_15px_45px_rgba(212,175,55,0.15)] transition-all duration-300">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs uppercase tracking-widest text-[#fbbf24] font-medium">
                        {mem.date}
                      </span>
                      <span className="font-mono text-[10px] text-[#fdfbf7]/40 uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-[#d4af37]/15">
                        {mem.tag}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl text-[#fdfbf7] mb-2 font-normal">
                      {mem.title}
                    </h3>

                    <p className="font-sans text-sm text-[#fdfbf7]/70 leading-relaxed">
                      {mem.description}
                    </p>

                    {mem.image && (
                      <div className="mt-4 rounded-xl overflow-hidden border border-[#d4af37]/20">
                        <img src={mem.image} alt={mem.title} className="w-full h-48 object-cover" />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
