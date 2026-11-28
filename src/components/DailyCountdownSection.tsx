import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, Lock, Unlock, Heart, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { siteConfig } from '../config/loveStory';

export const DailyCountdownSection: React.FC = () => {
  const quotes = siteConfig.dailyQuotes;

  // Compute current date in local time
  const now = new Date();
  const currentMonth = now.getMonth(); // 10 = Nov, 11 = Dec
  const currentDate = now.getDate();

  // Helper to determine if a quote is unlocked
  // Quotes are Nov 27 - Nov 30 (month 10) and Dec 1 - Dec 21 (month 11)
  const isQuoteUnlocked = (quoteDateStr: string) => {
    const [monthName, dayStr] = quoteDateStr.split(' ');
    const day = parseInt(dayStr, 10);
    const targetMonth = monthName === 'Nov' ? 10 : 11;

    if (currentMonth > targetMonth) return true;
    if (currentMonth === targetMonth && currentDate >= day) return true;
    return false;
  };

  // Find index of today's quote (or latest unlocked)
  const todayIndex = quotes.findIndex(q => isQuoteUnlocked(q.date) && !isQuoteUnlocked(quotes[quotes.indexOf(q) + 1]?.date || 'Dec 31'));
  const initialIndex = todayIndex >= 0 ? todayIndex : 0;

  const [selectedIndex, setSelectedIndex] = useState<number>(initialIndex);
  const activeQuote = quotes[selectedIndex];
  const unlocked = isQuoteUnlocked(activeQuote.date);

  return (
    <section id="daily-countdown" className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Background Soft Berry Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[650px] h-[320px] sm:h-[450px] rounded-full blur-[100px] sm:blur-[160px] opacity-25 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168, 55, 96, 0.4) 0%, transparent 75%)' }}
      />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 mb-3 text-xs font-cinzel tracking-[0.25em] uppercase text-[#e0a6b7] font-semibold"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Daily Countdown · Nov 27 to Dec 21</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-3xl sm:text-5xl text-[#fbf8f5] font-normal tracking-tight"
        >
          A Daily Thought for a Precious Soul
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-3 font-sans text-xs sm:text-base text-[#fbf8f5]/65 leading-relaxed font-normal px-2"
        >
          25 days of quiet, heartfelt reminders of how much your existence matters. A new thought unlocks each morning leading up to your birthday.
        </motion.p>
      </div>

      {/* Featured Quote Showcase Card */}
      <div className="relative max-w-2xl mx-auto mb-10">
        <div className="relative p-7 sm:p-12 rounded-[32px] sm:rounded-[40px] bg-[#230c1d]/90 border border-[#e0a6b7]/30 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl">
          {/* Top Status & Date Pill */}
          <div className="flex items-center justify-between pb-5 border-b border-[#e0a6b7]/20 mb-6 sm:mb-8">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[#e0a6b7] font-semibold">
                DAY {selectedIndex + 1} OF 25
              </span>
              <span className="text-[#e0a6b7]/40">·</span>
              <span className="font-sans text-xs text-[#fbf8f5]/70 font-medium">
                {activeQuote.date}
              </span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono border backdrop-blur-md"
              style={{
                borderColor: unlocked ? 'rgba(224, 166, 183, 0.4)' : 'rgba(255, 255, 255, 0.15)',
                backgroundColor: unlocked ? 'rgba(59, 19, 47, 0.6)' : 'rgba(25, 7, 20, 0.6)',
                color: unlocked ? '#e0a6b7' : '#fbf8f5]/40'
              }}
            >
              {unlocked ? (
                <>
                  <Unlock className="w-3 h-3 text-[#e0a6b7]" />
                  <span>Unlocked Today</span>
                </>
              ) : (
                <>
                  <Lock className="w-3 h-3 text-[#fbf8f5]/40" />
                  <span>Unlocks on {activeQuote.date}</span>
                </>
              )}
            </div>
          </div>

          {/* Quote Body */}
          <div className="min-h-[170px] sm:min-h-[190px] flex flex-col justify-center text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeQuote.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="flex flex-col items-center"
              >
                {unlocked ? (
                  <>
                    <p className="font-serif text-xl sm:text-2xl md:text-3xl text-[#fbf8f5] font-normal leading-relaxed mb-4 px-2">
                      &ldquo;{activeQuote.quote}&rdquo;
                    </p>
                    <p className="font-sans text-xs sm:text-sm text-[#e0a6b7]/80 italic max-w-lg">
                      {activeQuote.reflection}
                    </p>
                  </>
                ) : (
                  <div className="py-6 flex flex-col items-center justify-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-[#1b0717] border border-[#e0a6b7]/20 flex items-center justify-center text-[#e0a6b7]/50">
                      <Lock className="w-5 h-5" />
                    </div>
                    <p className="font-serif text-lg text-[#fbf8f5]/60 italic">
                      This thought is quietly resting until {activeQuote.date}...
                    </p>
                    <p className="font-sans text-xs text-[#fbf8f5]/40">
                      Check back on this day to unlock what was written for you.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="mt-8 pt-6 border-t border-[#e0a6b7]/20 flex items-center justify-between">
            <button
              type="button"
              disabled={selectedIndex === 0}
              onClick={() => setSelectedIndex(prev => Math.max(0, prev - 1))}
              className="p-2.5 rounded-full bg-[#1b0717] hover:bg-[#3b132f] disabled:opacity-30 disabled:pointer-events-none text-[#e0a6b7] border border-[#e0a6b7]/25 transition-all cursor-pointer"
              title="Previous Day"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="font-cinzel text-xs uppercase tracking-wider text-[#e0a6b7]/70">
              December 21 Countdown
            </span>

            <button
              type="button"
              disabled={selectedIndex === quotes.length - 1}
              onClick={() => setSelectedIndex(prev => Math.min(quotes.length - 1, prev + 1))}
              className="p-2.5 rounded-full bg-[#1b0717] hover:bg-[#3b132f] disabled:opacity-30 disabled:pointer-events-none text-[#e0a6b7] border border-[#e0a6b7]/25 transition-all cursor-pointer"
              title="Next Day"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 25-Day Calendar Ribbon / Thumbnails */}
      <div className="max-w-4xl mx-auto">
        <p className="font-cinzel text-[11px] uppercase tracking-[0.2em] text-[#e0a6b7] text-center mb-4 font-semibold">
          25-Day Journey Overview
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {quotes.map((q, idx) => {
            const isItemUnlocked = isQuoteUnlocked(q.date);
            const isSelected = idx === selectedIndex;

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`px-3 py-2 rounded-xl text-xs font-mono transition-all duration-300 border cursor-pointer ${
                  isSelected
                    ? 'bg-[#a83760] text-[#fbf8f5] border-[#fbf8f5]/60 shadow-[0_0_15px_rgba(168,55,96,0.5)] scale-105'
                    : isItemUnlocked
                    ? 'bg-[#290d21] text-[#e0a6b7] border-[#e0a6b7]/30 hover:border-[#e0a6b7]'
                    : 'bg-[#180614]/70 text-[#fbf8f5]/30 border-white/10 hover:border-white/20'
                }`}
                title={`${q.date} ${isItemUnlocked ? '(Unlocked)' : '(Locked)'}`}
              >
                <div className="flex items-center gap-1">
                  {isItemUnlocked ? (
                    <Heart className="w-2.5 h-2.5 text-[#e0a6b7]" />
                  ) : (
                    <Lock className="w-2.5 h-2.5 opacity-50" />
                  )}
                  <span>{q.date}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
