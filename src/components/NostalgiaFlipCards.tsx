import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Laugh, Shield, Sparkles, RotateCw } from 'lucide-react';
import { siteConfig } from '../config/loveStory';

const iconMap = {
  book: BookOpen,
  graduation: GraduationCap,
  laugh: Laugh,
  shield: Shield
};

export const NostalgiaFlipCards: React.FC = () => {
  const [flippedCards, setFlippedCards] = useState<{ [key: string]: boolean }>({});

  const toggleCard = (id: string) => {
    setFlippedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="nostalgia" className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Background Subtle Berry Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[700px] h-[340px] sm:h-[450px] rounded-full blur-[110px] sm:blur-[160px] opacity-25 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168, 55, 96, 0.4) 0%, transparent 75%)' }}
      />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 mb-3 text-xs font-cinzel tracking-[0.25em] uppercase text-[#e0a6b7] font-semibold"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Memory Game</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#fbf8f5] font-normal tracking-tight"
        >
          {siteConfig.nostalgiaHeading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-3 sm:mt-4 font-sans text-xs sm:text-base text-[#fbf8f5]/65 leading-relaxed font-normal px-2"
        >
          {siteConfig.nostalgiaSubheading}
        </motion.p>
      </div>

      {/* Interactive 3D Flip Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {siteConfig.nostalgiaCards.map((card, idx) => {
          const Icon = iconMap[card.iconName] || Sparkles;
          const isFlipped = Boolean(flippedCards[card.id]);

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.08 }}
              className="h-[310px] [perspective:1000px] cursor-pointer"
              onClick={() => toggleCard(card.id)}
            >
              <div
                className={`relative w-full h-full rounded-[30px] transition-transform duration-700 [transform-style:preserve-3d] shadow-[0_12px_40px_rgba(0,0,0,0.5)] ${
                  isFlipped ? '[transform:rotateY(180deg)]' : ''
                }`}
              >
                {/* FRONT OF CARD */}
                <div className="absolute inset-0 w-full h-full rounded-[30px] p-6 bg-gradient-to-b from-[#2e0e24]/90 via-[#230c1d]/95 to-[#190714] border border-[#e0a6b7]/25 [backface-visibility:hidden] flex flex-col justify-between hover:border-[#e0a6b7]/60 transition-colors">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-[#3b132f] border border-[#e0a6b7]/30 flex items-center justify-center text-[#e0a6b7] shadow-[0_0_15px_rgba(224,166,183,0.15)]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#e0a6b7] px-2.5 py-0.5 rounded-full bg-[#1b0717] border border-[#e0a6b7]/20">
                        {card.frontTag}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl text-[#fbf8f5] font-normal mb-1">
                      {card.frontTitle}
                    </h3>
                    <p className="font-sans text-xs text-[#e0a6b7]/80">
                      {card.frontSubtitle}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#e0a6b7]/15 flex items-center justify-between text-[11px] font-mono text-[#fbf8f5]/50 group-hover:text-[#e0a6b7]">
                    <span>Tap to flip</span>
                    <RotateCw className="w-3.5 h-3.5 text-[#e0a6b7]" />
                  </div>
                </div>

                {/* BACK OF CARD (Flipped 180deg) */}
                <div className="absolute inset-0 w-full h-full rounded-[30px] p-6 bg-gradient-to-b from-[#3a122e] via-[#2a0e23] to-[#1e0819] border border-[#e0a6b7]/50 [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col justify-between text-left">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#e0a6b7]" />
                      <span className="font-cinzel text-[10px] tracking-widest text-[#e0a6b7] uppercase font-semibold">
                        Memory Unlocked
                      </span>
                    </div>

                    <h4 className="font-serif text-lg text-[#fbf8f5] mb-3">
                      {card.backTitle}
                    </h4>

                    <p className="font-sans text-xs sm:text-sm text-[#fbf8f5]/85 leading-relaxed font-normal">
                      {card.backContent}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#e0a6b7]/20 flex items-center justify-between text-[10px] font-mono text-[#e0a6b7]">
                    <span>Tap to flip back</span>
                    <RotateCw className="w-3.5 h-3.5 text-[#e0a6b7]" />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
