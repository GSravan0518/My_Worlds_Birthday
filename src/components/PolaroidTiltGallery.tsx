import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Maximize2, RotateCw, Heart } from 'lucide-react';
import { siteConfig } from '../config/loveStory';
import { PhotoLightbox } from './PhotoLightbox';

export const PolaroidTiltGallery: React.FC = () => {
  const [flippedCards, setFlippedCards] = useState<{ [key: string]: boolean }>({});
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  const toggleFlip = (id: string) => {
    setFlippedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="gallery" className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Background Subtle Berry Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[650px] h-[340px] sm:h-[450px] rounded-full blur-[110px] sm:blur-[160px] opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168, 55, 96, 0.4) 0%, transparent 75%)' }}
      />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 mb-3 text-xs font-cinzel tracking-[0.25em] uppercase text-[#e0a6b7] font-semibold"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Polaroid Wall</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#fbf8f5] font-normal tracking-tight"
        >
          {siteConfig.polaroids.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-3 sm:mt-4 font-sans text-xs sm:text-base text-[#fbf8f5]/65 leading-relaxed font-normal px-2"
        >
          {siteConfig.polaroids.subheading}
        </motion.p>
      </div>

      {/* Polaroid Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14 max-w-4xl mx-auto items-center">
        {siteConfig.polaroids.items.map((item, idx) => {
          const isFlipped = Boolean(flippedCards[item.id]);

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: idx * 0.15 }}
              className="flex justify-center"
            >
              <div 
                className="w-full max-w-[340px] sm:max-w-[370px] h-[500px] sm:h-[530px] [perspective:1200px]"
                style={{
                  transform: `rotate(${item.rotation}deg)`
                }}
              >
                <div
                  className={`relative w-full h-full rounded-2xl transition-transform duration-700 [transform-style:preserve-3d] shadow-[0_20px_50px_rgba(0,0,0,0.6)] cursor-pointer ${
                    isFlipped ? '[transform:rotateY(180deg)]' : ''
                  }`}
                  onClick={() => toggleFlip(item.id)}
                >
                  {/* FRONT: Authentic Polaroid Frame */}
                  <div className="absolute inset-0 w-full h-full rounded-2xl p-4 sm:p-5 pb-6 sm:pb-7 bg-[#fbf8f5] text-[#190714] border border-[#e0a6b7]/30 [backface-visibility:hidden] flex flex-col justify-between select-none">
                    {/* Washi tape visual decoration */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#d48ca0]/35 backdrop-blur-sm border border-white/40 shadow-sm -rotate-2 rounded-xs pointer-events-none" />

                    {/* Image Container with high contrast border */}
                    <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-[#240a1d] shadow-inner group">
                      <img
                        src={item.image}
                        alt={item.caption}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />

                      {/* Pill Badge */}
                      <span className="absolute top-2.5 left-2.5 font-cinzel text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#1b0717]/80 text-[#fbf8f5] backdrop-blur-md border border-[#e0a6b7]/30">
                        {item.tag}
                      </span>

                      {/* Zoom trigger icon */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxImage({ src: item.image, alt: item.caption, caption: item.caption });
                        }}
                        className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-[#1b0717]/80 hover:bg-[#a83760] text-[#fbf8f5] flex items-center justify-center transition-colors shadow-md border border-white/20"
                        title="View Fullscreen"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Polaroid Bottom Caption area */}
                    <div className="pt-3 flex items-center justify-between">
                      <div>
                        <h3 className="font-serif text-lg sm:text-xl text-[#2e0e24] font-medium leading-tight">
                          {item.caption}
                        </h3>
                        <p className="font-sans text-[11px] text-[#63304a] mt-0.5">
                          Tap card to reveal the note on back
                        </p>
                      </div>

                      <div className="flex items-center gap-1 text-[#a83760] text-xs font-medium">
                        <RotateCw className="w-3.5 h-3.5 animate-spin-slow" />
                        <span>Flip</span>
                      </div>
                    </div>
                  </div>

                  {/* BACK: Handwritten Note */}
                  <div className="absolute inset-0 w-full h-full rounded-2xl p-6 sm:p-7 bg-[#290d22] text-[#fbf8f5] border-2 border-[#e0a6b7]/40 [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col justify-between select-none shadow-[inset_0_0_40px_rgba(0,0,0,0.5)]">
                    {/* Header */}
                    <div>
                      <div className="flex items-center justify-between pb-3 border-b border-[#e0a6b7]/20 mb-5">
                        <span className="font-cinzel text-[10px] uppercase tracking-[0.2em] text-[#e0a6b7] font-semibold flex items-center gap-1.5">
                          <Heart className="w-3 h-3 text-[#e0a6b7]" />
                          Handwritten Memory
                        </span>
                        <span className="text-[10px] text-[#fbf8f5]/50 font-mono">
                          {item.tag}
                        </span>
                      </div>

                      <h4 className="font-serif text-xl sm:text-2xl text-[#fbf8f5] font-normal mb-3">
                        {item.caption}
                      </h4>

                      <p className="font-serif italic text-base sm:text-lg text-[#fbf8f5]/90 leading-relaxed font-light">
                        &ldquo;{item.handwrittenNote}&rdquo;
                      </p>
                    </div>

                    {/* Footer */}
                    <div className="pt-4 border-t border-[#e0a6b7]/20 flex items-center justify-between">
                      <span className="font-cinzel text-[10px] uppercase tracking-wider text-[#e0a6b7]/80">
                        December 21 · Birthday Gift
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFlip(item.id);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs text-[#e0a6b7] hover:text-[#fbf8f5] transition-colors"
                      >
                        <RotateCw className="w-3 h-3" />
                        <span>Flip back</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox for Zoom */}
      {lightboxImage && (
        <PhotoLightbox
          isOpen={Boolean(lightboxImage)}
          onClose={() => setLightboxImage(null)}
          imageSrc={lightboxImage.src}
          caption={lightboxImage.caption || ''}
          subtitle="Captured in memories we cherish"
        />
      )}
    </section>
  );
};
