import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, Send, CheckCircle2, MessageSquareHeart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { siteConfig } from '../config/loveStory';
import { submitLoveResponse } from '../utils/emailClient';

export const FinalSurprise: React.FC = () => {
  const { teaserHeading, quoteLines, finalHeading, optionalNoteHeading, optionalNoteSubtitle } = siteConfig.finalSurprise;

  const [isRevealed, setIsRevealed] = useState(false);
  const [showNoteBox, setShowNoteBox] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleReveal = () => {
    setIsRevealed(true);

    try {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.65 },
        colors: ['#e0a6b7', '#fbf8f5', '#d48ca0', '#a83760']
      });
    } catch {}
  };

  const handleSendNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim() || isSending) return;

    setIsSending(true);
    try {
      await submitLoveResponse({
        response: 'Birthday Note From Her',
        message: noteText.trim()
      });
      setIsSent(true);
      setNoteText('');
    } catch (err) {
      console.error(err);
      setIsSent(true);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="final-surprise" className="relative py-24 sm:py-32 px-4 sm:px-6 text-center max-w-4xl mx-auto">
      {/* Ambient background glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[650px] h-[320px] sm:h-[550px] rounded-full blur-[110px] sm:blur-[160px] opacity-25 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168,55,96,0.35) 0%, rgba(45,12,28,0.5) 50%, transparent 75%)' }}
      />

      <div className="relative">
        {/* Section Teaser */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <span className="font-cinzel text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#e0a6b7] mb-3 block font-semibold">
            One Final Word
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#fbf8f5] font-normal tracking-tight mb-6 sm:mb-8">
            {teaserHeading}
          </h2>

          {!isRevealed ? (
            <button
              onClick={handleReveal}
              className="group relative inline-flex items-center gap-2.5 sm:gap-3 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#290d21] via-[#421433] to-[#250b1d] text-[#fbf8f5] border border-[#e0a6b7]/40 shadow-[0_8px_30px_rgba(0,0,0,0.6),0_0_20px_rgba(224,166,183,0.18)] hover:border-[#e0a6b7] hover:shadow-[0_12px_40px_rgba(224,166,183,0.3)] hover:scale-105 active:scale-95 transition-all duration-300 ease-out cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#e0a6b7] group-hover:rotate-45 transition-transform duration-300" />
              <span className="font-sans text-xs sm:text-sm font-medium tracking-wider uppercase">
                Reveal Final Message
              </span>
              <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#e0a6b7] fill-[#e0a6b7]/30" />
            </button>
          ) : null}
        </motion.div>

        {/* Revealed Final Card */}
        <AnimatePresence>
          {isRevealed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 sm:mt-12 p-6 sm:p-12 md:p-16 rounded-[28px] sm:rounded-[36px] bg-[#230c1d]/90 border border-[#e0a6b7]/30 shadow-[0_20px_80px_rgba(0,0,0,0.8),0_0_40px_rgba(168,55,96,0.15)] text-center relative overflow-hidden"
            >
              {/* Emblem */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-6 sm:mb-8 rounded-full border border-[#e0a6b7]/40 bg-[#311129] flex items-center justify-center shadow-[0_0_20px_rgba(224,166,183,0.2)]">
                <Star className="w-5 h-5 sm:w-6 sm:h-6 text-[#e0a6b7] fill-[#e0a6b7]" />
              </div>

              {/* Final text lines */}
              <div className="space-y-4 max-w-2xl mx-auto">
                {quoteLines.map((line, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15 + idx * 0.1 }}
                    className="font-serif text-lg sm:text-2xl md:text-3xl text-[#fbf8f5] leading-[1.65] font-normal"
                  >
                    &ldquo;{line}&rdquo;
                  </motion.p>
                ))}
              </div>

              {/* Grand Final Heading */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.7 }}
                className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-[#e0a6b7]/20"
              >
                <h3 className="font-serif text-2xl sm:text-4xl md:text-5xl text-[#e8b4c2] font-normal tracking-tight">
                  {finalHeading}
                </h3>
                <p className="font-cinzel text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#e0a6b7] mt-3 font-semibold">
                  December 21 · Dedicated to You
                </p>
              </motion.div>

              {/* Optional Quiet Note Drawer (Zero pressure, totally optional) */}
              <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-[#e0a6b7]/15">
                {!showNoteBox && !isSent ? (
                  <button
                    onClick={() => setShowNoteBox(true)}
                    className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#fbf8f5]/60 hover:text-[#e0a6b7] transition-colors uppercase cursor-pointer"
                  >
                    <MessageSquareHeart className="w-3.5 h-3.5 text-[#e0a6b7]" />
                    <span>{optionalNoteHeading}</span>
                  </button>
                ) : null}

                <AnimatePresence>
                  {showNoteBox && !isSent && (
                    <motion.form
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      onSubmit={handleSendNote}
                      className="max-w-lg mx-auto mt-6 text-left"
                    >
                      <p className="text-xs text-[#fbf8f5]/60 mb-3 text-center font-sans">
                        {optionalNoteSubtitle}
                      </p>
                      <textarea
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="Leave a quiet thought or word if you ever wish to..."
                        rows={3}
                        maxLength={1000}
                        className="w-full p-3 sm:p-4 rounded-2xl bg-[#1a0815] border border-[#e0a6b7]/30 text-[#fbf8f5] placeholder-[#fbf8f5]/30 focus:border-[#e0a6b7] focus:outline-none text-xs sm:text-sm resize-none font-sans"
                      />
                      <div className="flex justify-end gap-3 mt-3">
                        <button
                          type="button"
                          onClick={() => setShowNoteBox(false)}
                          className="px-3 py-1.5 text-xs font-mono text-[#fbf8f5]/50 hover:text-white cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={!noteText.trim() || isSending}
                          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#3d142d] border border-[#e0a6b7]/40 text-xs font-mono uppercase tracking-wider text-[#e0a6b7] hover:bg-[#521b3d] disabled:opacity-40 cursor-pointer transition-colors"
                        >
                          <Send className="w-3 h-3" />
                          <span>{isSending ? "Sending..." : "Send Quietly"}</span>
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>

                {isSent && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 text-xs font-mono text-[#e0a6b7] mt-4"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#e0a6b7]" />
                    <span>Your words were received with warmth and gratitude.</span>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
