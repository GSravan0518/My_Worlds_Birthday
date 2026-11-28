import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Smile, Sun, Compass, Feather } from 'lucide-react';
import { siteConfig } from '../config/loveStory';

const iconMap = {
  heart: Heart,
  sparkles: Sparkles,
  smile: Smile,
  sun: Sun,
  compass: Compass,
  feather: Feather,
};

export const WhyYouAreSpecial: React.FC = () => {
  const { specialQualitiesHeading, specialQualitiesSubheading, specialQualities } = siteConfig;

  return (
    <section id="why-special" className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Background Subtle Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[700px] h-[340px] sm:h-[450px] rounded-full blur-[110px] sm:blur-[160px] opacity-25 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168, 55, 96, 0.35) 0%, transparent 75%)' }}
      />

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
          <span>The Soul of Our Bond</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#fbf8f5] font-normal tracking-tight"
        >
          {specialQualitiesHeading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-3 sm:mt-4 font-sans text-xs sm:text-base text-[#fbf8f5]/65 leading-relaxed font-normal px-2"
        >
          {specialQualitiesSubheading}
        </motion.p>
      </div>

      {/* Observation Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {specialQualities.map((item, idx) => {
          const IconComponent = iconMap[item.iconName] || Sparkles;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="group relative p-6 sm:p-8 rounded-3xl bg-[#230c1d]/80 border border-[#e0a6b7]/20 backdrop-blur-xl hover:border-[#e0a6b7]/45 shadow-[0_10px_35px_rgba(0,0,0,0.5)] hover:shadow-[0_15px_45px_rgba(168,55,96,0.15)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5 sm:mb-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#311129]/80 border border-[#e0a6b7]/25 flex items-center justify-center text-[#e0a6b7] shadow-[0_0_15px_rgba(224,166,183,0.12)] group-hover:scale-105 group-hover:border-[#e0a6b7] transition-all duration-300">
                    <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="font-cinzel text-[9px] uppercase tracking-widest text-[#e0a6b7]/70">
                      {item.chapter}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#e0a6b7] px-2.5 py-0.5 rounded-full bg-[#2a0e23] border border-[#e0a6b7]/20 mt-1 font-medium">
                      {item.theme}
                    </span>
                  </div>
                </div>

                <h3 className="font-serif text-lg sm:text-2xl text-[#fbf8f5] font-normal mb-2 sm:mb-3 group-hover:text-[#e8b4c2] transition-colors tracking-tight">
                  {item.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-[#fbf8f5]/75 leading-[1.7] font-normal">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 sm:mt-8 pt-4 border-t border-[#e0a6b7]/10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-[#fbf8f5]/45 uppercase tracking-wider">
                <span>Observed In Life</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#e0a6b7]/40 group-hover:bg-[#e0a6b7] transition-colors" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
