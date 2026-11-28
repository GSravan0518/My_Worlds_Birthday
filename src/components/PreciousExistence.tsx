import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Maximize2, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/loveStory';
import { PhotoLightbox } from './PhotoLightbox';

export const PreciousExistence: React.FC = () => {
  const { heading, paragraphs, respectCallout } = siteConfig.preciousExistence;
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section id="precious-existence" className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Background Subtle Burgundy Aura */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[750px] h-[340px] sm:h-[600px] rounded-full blur-[110px] sm:blur-[180px] opacity-25 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168, 55, 96, 0.4) 0%, rgba(56, 14, 33, 0.5) 50%, transparent 75%)'
        }}
      />

      {/* Decorative Eyebrow */}
      <div className="text-center mb-10 sm:mb-14">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#290d21]/80 border border-[#e0a6b7]/25 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.3)] mb-4"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#e0a6b7]" />
          <span className="font-cinzel text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] text-[#e0a6b7] uppercase">
            {siteConfig.preciousExistence.eyebrow}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#fbf8f5] font-normal leading-[1.18] tracking-tight max-w-4xl mx-auto"
        >
          {heading}
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="w-16 sm:w-20 h-px bg-gradient-to-r from-transparent via-[#e0a6b7]/60 to-transparent mx-auto mt-6"
        />
      </div>

      {/* 2-Column Luxury Editorial Spread (Portrait + Sincere Honest Confession) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
        {/* Left Column: Her Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          <div
            onClick={() => setLightboxOpen(true)}
            className="group relative cursor-pointer w-full max-w-[340px] sm:max-w-[380px] p-2.5 sm:p-3 rounded-[32px] sm:rounded-[40px] bg-gradient-to-b from-[#3d142d]/80 via-[#240c1e]/90 to-[#190714] border border-[#e0a6b7]/30 shadow-[0_20px_60px_rgba(0,0,0,0.7),0_0_40px_rgba(168,55,96,0.2)] hover:border-[#e0a6b7] transition-all duration-500 overflow-hidden"
          >
            {/* Arched image container */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[26px] sm:rounded-[34px] bg-[#1a0815]">
              <img
                src="/images/portrait-saree.jpg"
                alt="Her Timeless Grace in Saree"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#150512]/85 via-transparent to-transparent opacity-65 group-hover:opacity-40 transition-opacity" />

              {/* Tap to expand pill */}
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1e0a19]/80 backdrop-blur-md border border-[#e0a6b7]/30 text-[10px] font-mono text-[#fbf8f5] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Maximize2 className="w-3 h-3 text-[#e0a6b7]" />
                <span>View Full</span>
              </div>
            </div>

            {/* Editorial Caption Tag */}
            <div className="p-4 text-center">
              <p className="font-serif text-lg sm:text-xl text-[#fbf8f5] font-normal">
                A Grace That Lingers
              </p>
              <p className="font-cinzel text-[10px] tracking-[0.25em] uppercase text-[#e0a6b7] mt-1 font-semibold">
                Intermediate · B.Tech · Today
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Honest Confession Editorial Card */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <div className="relative p-6 sm:p-10 md:p-12 rounded-[28px] sm:rounded-[36px] bg-[#230c1d]/85 border border-[#e0a6b7]/20 backdrop-blur-xl shadow-[0_15px_50px_rgba(0,0,0,0.5)] space-y-5 text-left">
            {paragraphs.map((para, idx) => {
              const isHighlight = idx === 3 || idx === paragraphs.length - 2;
              return (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 + idx * 0.05 }}
                  className={`leading-relaxed ${
                    isHighlight
                      ? 'font-serif text-lg sm:text-2xl text-[#e8b4c2] font-normal pt-1'
                      : 'font-sans text-sm sm:text-base md:text-lg text-[#fbf8f5]/85 font-normal leading-[1.8]'
                  }`}
                >
                  {para}
                </motion.p>
              );
            })}

            {/* Respect Callout Banner */}
            <div className="mt-6 pt-5 border-t border-[#e0a6b7]/15 flex items-center gap-3 text-xs sm:text-sm font-sans text-[#e0a6b7] italic">
              <ShieldCheck className="w-4 h-4 shrink-0 text-[#e0a6b7]" />
              <span>{respectCallout}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <PhotoLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        imageSrc="/images/portrait-saree.jpg"
        caption="A Grace That Lingers"
        subtitle="Captured In Silk · The Girl Who Stood By Me Through Intermediate & B.Tech"
      />
    </section>
  );
};
