import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Clock, MessageSquareHeart, Send, CheckCircle2, AlertCircle, X, Sparkles, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { loveStoryConfig } from '../config/loveStory';
import { submitLoveResponse } from '../utils/emailClient';

export const InteractiveResponseSection: React.FC = () => {
  // State for active view / modals
  const [activeView, setActiveView] = useState<'idle' | 'writing' | 'accepted' | 'patience' | 'messageSent'>('idle');
  const [personalMessage, setPersonalMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const [emailConfigured, setEmailConfigured] = useState<boolean | null>(null);

  // Trigger celebration confetti
  const triggerCelebrationConfetti = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#fbbf24', '#f43f5e', '#f472b6', '#ffd166', '#ffffff']
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#fbbf24', '#f43f5e', '#ffffff']
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#fbbf24', '#f472b6', '#ffffff']
        });
      }, 300);
    } catch {}
  };

  // 1. Handle "I Choose You Too"
  const handleChooseYouToo = async () => {
    setIsLoading(true);
    setErrorStatus(null);

    const result = await submitLoveResponse({
      response: "I Choose You Too"
    });

    setIsLoading(false);

    if (result.success) {
      setEmailConfigured(result.configured ?? true);
      triggerCelebrationConfetti();
      setActiveView('accepted');
    } else {
      setErrorStatus(result.error || "Could not deliver your response right now.");
    }
  };

  // 2. Handle "I Need More Time"
  const handleNeedMoreTime = async () => {
    setIsLoading(true);
    setErrorStatus(null);

    const result = await submitLoveResponse({
      response: "I Need More Time"
    });

    setIsLoading(false);

    if (result.success) {
      setEmailConfigured(result.configured ?? true);
      setActiveView('patience');
    } else {
      setErrorStatus(result.error || "Could not deliver your response right now.");
    }
  };

  // 3. Handle Opening the Message Writing Modal
  const handleOpenMessageModal = () => {
    setErrorStatus(null);
    setActiveView('writing');
  };

  // 4. Handle Submitting the Written Message
  const handleSubmitMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorStatus(null);

    const result = await submitLoveResponse({
      response: "I Want to Tell You Something",
      message: personalMessage.trim()
    });

    setIsLoading(false);

    if (result.success) {
      setEmailConfigured(result.configured ?? true);
      setActiveView('messageSent');
      setPersonalMessage('');
    } else {
      setErrorStatus(result.error || "Could not deliver your message right now.");
    }
  };

  return (
    <section id="response-section" className="relative py-28 px-6 max-w-4xl mx-auto">
      {/* Background Soft Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[550px] rounded-full blur-[170px] opacity-25 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(229, 192, 123, 0.4) 0%, rgba(59, 13, 30, 0.6) 60%, transparent 80%)'
        }}
      />

      {/* Main Response Pod */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative p-8 sm:p-14 md:p-16 rounded-[36px] bg-[#120717]/85 border border-[#d4af37]/35 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.85),0_0_50px_rgba(212,175,55,0.18)] text-center overflow-hidden"
      >
        {/* Subtle top border beam highlight */}
        <div className="absolute top-0 left-1/4 right-1/4 h-[1.5px] bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent" />

        {/* Floating Heart Icon */}
        <div className="w-14 h-14 mx-auto mb-8 rounded-full border border-[#fbbf24]/50 bg-[#1e0824] flex items-center justify-center shadow-[0_0_25px_#fbbf24]/25">
          <Heart className="w-6 h-6 text-[#fbbf24] fill-[#fbbf24]/20 animate-[pulse_3s_infinite_ease-in-out]" />
        </div>

        {/* Section Heading */}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#fdfbf7] font-normal tracking-tight mb-8">
          {loveStoryConfig.responseSection.title}
        </h2>

        {/* Emotional Message */}
        <div className="space-y-4 max-w-2xl mx-auto mb-12">
          {loveStoryConfig.responseSection.messageLines.map((line, idx) => (
            <p
              key={idx}
              className={`leading-relaxed tracking-wide ${
                idx === 1
                  ? 'font-serif italic text-2xl sm:text-3xl text-[#f5d07f] font-normal py-1'
                  : 'font-sans text-base sm:text-lg text-[#fdfbf7]/80 font-light'
              }`}
            >
              {line}
            </p>
          ))}
        </div>

        {/* Error notification banner if any */}
        {errorStatus && (
          <div className="mb-8 p-4 rounded-xl bg-red-950/40 border border-red-500/30 text-red-200 text-sm flex items-center justify-center gap-2 max-w-lg mx-auto">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{errorStatus}</span>
          </div>
        )}

        {/* The 3 Interactive Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 max-w-2xl mx-auto">
          {/* Button 1: ❤️ I Choose You Too */}
          <button
            onClick={handleChooseYouToo}
            disabled={isLoading}
            className="group relative w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-3 px-6 py-4 rounded-full bg-gradient-to-r from-[#d97706] via-[#fbbf24] to-[#f59e0b] text-black font-sans font-bold text-sm tracking-wide shadow-[0_10px_30px_rgba(251,191,36,0.4)] hover:shadow-[0_15px_45px_rgba(251,191,36,0.65)] hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-black" />
            ) : (
              <Heart className="w-4 h-4 text-black fill-black" />
            )}
            <span>{loveStoryConfig.responseSection.buttonAcceptText}</span>
          </button>

          {/* Button 2: 🌸 I Need More Time */}
          <button
            onClick={handleNeedMoreTime}
            disabled={isLoading}
            className="group relative w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-3 px-6 py-4 rounded-full bg-[#1c0a22]/70 text-[#fdfbf7] border border-[#d4af37]/35 hover:border-[#fbbf24] hover:bg-[#280c30] shadow-[0_6px_25px_rgba(0,0,0,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 font-sans font-medium text-sm tracking-wide disabled:opacity-50 cursor-pointer"
          >
            <Clock className="w-4 h-4 text-[#fbbf24] group-hover:rotate-45 transition-transform duration-300" />
            <span>{loveStoryConfig.responseSection.buttonPatienceText}</span>
          </button>

          {/* Button 3: 💌 I Want to Tell You Something */}
          <button
            onClick={handleOpenMessageModal}
            disabled={isLoading}
            className="group relative w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-3 px-6 py-4 rounded-full bg-[#1c0a22]/70 text-[#fdfbf7] border border-[#d4af37]/35 hover:border-[#fbbf24] hover:bg-[#280c30] shadow-[0_6px_25px_rgba(0,0,0,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 font-sans font-medium text-sm tracking-wide disabled:opacity-50 cursor-pointer"
          >
            <MessageSquareHeart className="w-4 h-4 text-[#fbbf24] group-hover:scale-110 transition-transform duration-300" />
            <span>{loveStoryConfig.responseSection.buttonMessageText}</span>
          </button>
        </div>
      </motion.div>

      {/* ========================================================================= */}
      {/* MODAL 1: "I CHOOSE YOU TOO" FULL-SCREEN JOYFUL CELEBRATION */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {activeView === 'accepted' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#040207]/90 backdrop-blur-2xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-xl w-full p-8 sm:p-14 rounded-[36px] bg-[#16061c]/95 border border-[#fbbf24]/50 shadow-[0_30px_100px_rgba(0,0,0,0.9),0_0_60px_rgba(251,191,36,0.3)] text-center overflow-hidden"
            >
              <button
                onClick={() => setActiveView('idle')}
                className="absolute top-6 right-6 p-2 rounded-full text-[#fdfbf7]/40 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-20 h-20 mx-auto mb-8 rounded-full border-2 border-[#fbbf24] bg-[#27082c] flex items-center justify-center shadow-[0_0_40px_#fbbf24]/40">
                <Heart className="w-10 h-10 text-[#fbbf24] fill-[#fbbf24]" />
              </div>

              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#fbbf24] mb-3 block">
                ✦ Our Forever Story ✦
              </span>

              <h3 className="font-serif italic text-3xl sm:text-4xl text-[#fdfbf7] leading-relaxed mb-6">
                &ldquo;{loveStoryConfig.responseSection.acceptSuccessMessage}&rdquo;
              </h3>

              <p className="font-sans text-sm sm:text-base text-[#fdfbf7]/75 leading-relaxed max-w-md mx-auto mb-8">
                Thank you for choosing this journey with me. From this day forward, every sunrise is a celebration of us.
              </p>

              {/* Email Delivery Confirmation Status */}
              <div className="p-4 rounded-2xl bg-[#220c29]/70 border border-[#d4af37]/30 text-xs font-mono text-[#f5d07f] flex items-center justify-center gap-2 mb-6">
                <CheckCircle2 className="w-4 h-4 text-[#fbbf24] shrink-0" />
                <span>
                  {emailConfigured
                    ? "Notification delivered to his inbox & heart ❤️"
                    : "Response recorded with love! (Configure SMTP in .env for inbox alert)"}
                </span>
              </div>

              <button
                onClick={() => setActiveView('idle')}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-[#d97706] to-[#fbbf24] text-black font-semibold text-xs uppercase tracking-widest hover:scale-105 transition-transform cursor-pointer"
              >
                Continue Our Story
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* MODAL 2: "I NEED MORE TIME" GENTLE & RESPECTFUL REASSURANCE */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {activeView === 'patience' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#040207]/90 backdrop-blur-2xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-xl w-full p-8 sm:p-12 rounded-[36px] bg-[#14081a]/95 border border-[#d4af37]/40 shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_40px_rgba(212,175,55,0.15)] text-center overflow-hidden"
            >
              <button
                onClick={() => setActiveView('idle')}
                className="absolute top-6 right-6 p-2 rounded-full text-[#fdfbf7]/40 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-16 h-16 mx-auto mb-6 rounded-full border border-[#d4af37]/50 bg-[#1c0822] flex items-center justify-center">
                <Clock className="w-7 h-7 text-[#fbbf24]" />
              </div>

              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#d4af37] mb-3 block">
                ✦ Always Patient · Always Gentle ✦
              </span>

              <h3 className="font-serif italic text-2xl sm:text-3xl text-[#fdfbf7] leading-relaxed mb-6">
                &ldquo;{loveStoryConfig.responseSection.patienceSuccessMessage}&rdquo;
              </h3>

              <p className="font-sans text-sm sm:text-base text-[#fdfbf7]/75 leading-relaxed max-w-md mx-auto mb-8">
                There is zero rush and no expectations. Genuine love doesn't demand on a schedule; it stays beside you, steady and supportive, every step of the way.
              </p>

              {/* Status Note */}
              <div className="p-3.5 rounded-2xl bg-[#1b0922]/80 border border-[#d4af37]/25 text-xs font-mono text-[#f5d07f] flex items-center justify-center gap-2 mb-6">
                <CheckCircle2 className="w-4 h-4 text-[#fbbf24] shrink-0" />
                <span>
                  {emailConfigured
                    ? "Your gentle response has been delivered to him 🕊️"
                    : "Your response is safe in his heart 🕊️"}
                </span>
              </div>

              <button
                onClick={() => setActiveView('idle')}
                className="px-8 py-3 rounded-full border border-[#d4af37]/40 text-[#fdfbf7] text-xs uppercase tracking-widest hover:border-[#fbbf24] hover:bg-[#250a2e] transition-colors cursor-pointer"
              >
                Close With Care
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* MODAL 3: "I WANT TO TELL YOU SOMETHING" MESSAGE WRITING INTERFACE */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {activeView === 'writing' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#040207]/90 backdrop-blur-2xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-xl w-full p-8 sm:p-12 rounded-[36px] bg-[#14081a]/95 border border-[#d4af37]/40 shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_45px_rgba(212,175,55,0.2)] text-left overflow-hidden"
            >
              <button
                onClick={() => setActiveView('idle')}
                className="absolute top-6 right-6 p-2 rounded-full text-[#fdfbf7]/40 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full border border-[#fbbf24]/50 bg-[#1e0824] flex items-center justify-center">
                  <MessageSquareHeart className="w-5 h-5 text-[#fbbf24]" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-[#fdfbf7]">Write Whatever Is In Your Heart</h3>
                  <p className="font-mono text-xs text-[#d4af37] tracking-wider uppercase">Every word from you is a gift</p>
                </div>
              </div>

              {errorStatus && (
                <div className="mb-4 p-3 rounded-xl bg-red-950/40 border border-red-500/30 text-red-200 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                  <span>{errorStatus}</span>
                </div>
              )}

              <form onSubmit={handleSubmitMessage} className="space-y-4">
                <textarea
                  value={personalMessage}
                  onChange={(e) => setPersonalMessage(e.target.value)}
                  placeholder="Tell me what you feel, what you hope for, or anything you wish to say..."
                  rows={5}
                  required
                  maxLength={1500}
                  className="w-full p-4 rounded-2xl bg-[#0a030e]/70 border border-[#d4af37]/30 text-[#fdfbf7] placeholder-[#fdfbf7]/30 font-sans text-sm focus:outline-none focus:border-[#fbbf24] focus:ring-1 focus:ring-[#fbbf24] transition-all duration-300 resize-none"
                />

                <div className="flex items-center justify-between text-xs font-mono text-[#fdfbf7]/40 px-1">
                  <span>{personalMessage.length} / 1500 characters</span>
                  <span>Directly delivered to him</span>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setActiveView('idle')}
                    className="px-5 py-3 rounded-full text-xs font-mono uppercase tracking-wider text-[#fdfbf7]/60 hover:text-white transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isLoading || !personalMessage.trim()}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#d97706] to-[#fbbf24] text-black font-semibold text-xs font-sans uppercase tracking-widest hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-40 cursor-pointer shadow-[0_4px_20px_rgba(251,191,36,0.35)]"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin text-black" />
                    ) : (
                      <Send className="w-3.5 h-3.5 text-black" />
                    )}
                    <span>Send My Message</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* MODAL 4: MESSAGE CONFIRMATION SCREEN */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {activeView === 'messageSent' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#040207]/90 backdrop-blur-2xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-xl w-full p-8 sm:p-12 rounded-[36px] bg-[#16061c]/95 border border-[#fbbf24]/50 shadow-[0_30px_100px_rgba(0,0,0,0.9),0_0_50px_rgba(251,191,36,0.25)] text-center overflow-hidden"
            >
              <button
                onClick={() => setActiveView('idle')}
                className="absolute top-6 right-6 p-2 rounded-full text-[#fdfbf7]/40 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-16 h-16 mx-auto mb-6 rounded-full border border-[#fbbf24] bg-[#220726] flex items-center justify-center shadow-[0_0_30px_#fbbf24]/30">
                <Sparkles className="w-7 h-7 text-[#fbbf24]" />
              </div>

              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#fbbf24] mb-3 block">
                ✦ Delivered With Love ✦
              </span>

              <h3 className="font-serif italic text-2xl sm:text-3xl text-[#fdfbf7] leading-relaxed mb-4">
                &ldquo;Your message has been sent with love.&rdquo;
              </h3>

              <p className="font-sans text-sm sm:text-base text-[#fdfbf7]/75 leading-relaxed max-w-md mx-auto mb-8">
                Thank you for sharing your heart with me. I will cherish every single word you wrote.
              </p>

              <button
                onClick={() => setActiveView('idle')}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-[#d97706] to-[#fbbf24] text-black font-semibold text-xs uppercase tracking-widest hover:scale-105 transition-transform cursor-pointer"
              >
                Return to Our Story
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
