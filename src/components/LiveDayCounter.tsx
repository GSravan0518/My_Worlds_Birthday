import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { siteConfig } from '../config/loveStory';
import { calculateElapsedSince, DateStats } from '../utils/dateCounter';

export const LiveDayCounter: React.FC = () => {
  const [stats, setStats] = useState<DateStats>(() =>
    calculateElapsedSince(siteConfig.startDate)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setStats(calculateElapsedSince(siteConfig.startDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="journey-counter" className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Background Subtle Burgundy Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[700px] h-[320px] sm:h-[350px] rounded-full blur-[110px] sm:blur-[150px] opacity-25 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168, 55, 96, 0.35) 0%, transparent 70%)' }}
      />

      <div className="relative text-center">
        {/* Section Label: Since December 20, 2021 */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 mb-4 text-xs font-cinzel tracking-[0.25em] uppercase text-[#e0a6b7] font-semibold"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>{siteConfig.journey.sinceText}</span>
        </motion.div>

        {/* Big Live Total Days Counter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="my-4 sm:my-6"
        >
          <div className="inline-block relative">
            <span className="font-sans font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-[#fbf8f5] tracking-tight">
              {stats.totalDaysFormatted}
            </span>
            <span className="font-sans text-xl sm:text-3xl md:text-4xl text-[#e0a6b7] font-semibold ml-2 sm:ml-3 tracking-normal">
              + days
            </span>
          </div>

          <p className="mt-3 sm:mt-4 font-serif text-lg sm:text-2xl text-[#e8b4c2] max-w-xl mx-auto leading-relaxed font-normal px-2">
            &ldquo;{siteConfig.journey.tagline}&rdquo;
          </p>
        </motion.div>

        {/* Breakdown: Years, Months, Days, Hours, Mins, Secs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-8 sm:mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 sm:gap-4 max-w-4xl mx-auto"
        >
          {[
            { value: stats.years, label: 'Years' },
            { value: stats.months, label: 'Months' },
            { value: stats.days, label: 'Days' },
            { value: stats.hours, label: 'Hours' },
            { value: stats.minutes, label: 'Minutes' },
            { value: stats.seconds, label: 'Seconds' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-3 sm:p-4 rounded-2xl bg-[#240c1e]/75 border border-[#e0a6b7]/20 backdrop-blur-md shadow-[0_4px_25px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center hover:border-[#e0a6b7]/50 transition-colors duration-300"
            >
              <span className="font-mono text-xl sm:text-3xl font-semibold text-[#fbf8f5]">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="font-mono text-[9px] sm:text-xs uppercase tracking-widest text-[#e0a6b7] mt-1 font-medium">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Journey Timeline (Intermediate to B.Tech) */}
        <div className="mt-20 sm:mt-24 text-left max-w-3xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <h3 className="font-serif text-2xl sm:text-4xl text-[#fbf8f5] font-normal tracking-tight">
              {siteConfig.journey.timelineHeading}
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#fbf8f5]/60 mt-2 font-normal px-2">
              {siteConfig.journey.timelineSubheading}
            </p>
          </div>

          <div className="relative pl-6 sm:pl-12 border-l border-[#e0a6b7]/25 space-y-8 sm:space-y-10">
            {siteConfig.journey.milestones.map((milestone, idx) => (
              <motion.div
                key={milestone.id}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.08 }}
                className="relative group"
              >
                {/* Timeline node */}
                <span className="absolute -left-[31px] sm:-left-[53px] top-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#1e0a19] border-2 border-[#e0a6b7] shadow-[0_0_10px_#e0a6b7]" />

                <div className="p-5 sm:p-8 rounded-2xl bg-[#230c1d]/75 border border-[#e0a6b7]/15 backdrop-blur-lg group-hover:border-[#e0a6b7]/40 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-cinzel text-[10px] tracking-widest uppercase text-[#e0a6b7]/70">
                        {milestone.period}
                      </span>
                      <span className="text-[#e0a6b7]/40 font-mono text-xs">·</span>
                      <span className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-[#e0a6b7] font-medium">
                        {milestone.date}
                      </span>
                    </div>
                    <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-[#fbf8f5]/40 px-2.5 py-0.5 rounded-full bg-white/5">
                      {milestone.tag}
                    </span>
                  </div>

                  <h4 className="font-serif text-lg sm:text-2xl text-[#fbf8f5] mb-2 font-normal">
                    {milestone.title}
                  </h4>

                  <p className="font-sans text-xs sm:text-sm text-[#fbf8f5]/75 font-normal leading-[1.75]">
                    {milestone.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
