import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ConfettiCannonPill: React.FC = () => {
  const fireConfetti = () => {
    try {
      confetti({
        particleCount: 50,
        spread: 80,
        origin: { x: 0.9, y: 0.85 },
        colors: ['#e0a6b7', '#fbf8f5', '#d48ca0', '#a83760', '#ffbed3']
      });
    } catch {}
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      onClick={fireConfetti}
      className="fixed bottom-5 right-5 z-40 px-4 py-2.5 rounded-full bg-[#290d22]/90 hover:bg-[#3b132f] text-[#fbf8f5] border border-[#e0a6b7]/40 shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-md flex items-center gap-2 font-cinzel text-xs uppercase tracking-wider font-semibold cursor-pointer transition-colors"
      title="Tap for Birthday Sparks!"
    >
      <PartyPopper className="w-4 h-4 text-[#e0a6b7] animate-bounce" />
      <span className="hidden sm:inline">Party Sparks</span>
      <Sparkles className="w-3 h-3 text-[#e0a6b7]" />
    </motion.button>
  );
};
