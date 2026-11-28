import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Maximize2, Camera } from 'lucide-react';
import { PhotoLightbox } from './PhotoLightbox';

export const EditorialGallery: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<{
    src: string;
    caption: string;
    subtitle: string;
  } | null>(null);

  const photos = [
    {
      id: 'photo-saree',
      src: '/images/portrait-saree.jpg',
      caption: 'The Elegance You Carry',
      subtitle: 'A smile and grace that has stayed in my heart across the years.',
      tag: 'Timeless Grace'
    },
    {
      id: 'photo-nature',
      src: '/images/outdoor-candid.jpg',
      caption: 'Authentic & Unrehearsed',
      subtitle: 'Surrounded by nature—the girl who shared laughter, sadness, and every quiet moment.',
      tag: 'Natural Beauty'
    }
  ];

  return (
    <section id="gallery" className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Background Subtle Burgundy Aura */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[700px] h-[340px] sm:h-[450px] rounded-full blur-[110px] sm:blur-[160px] opacity-25 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168, 55, 96, 0.35) 0%, transparent 75%)'
        }}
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
          <Camera className="w-3.5 h-3.5" />
          <span>Visual Memories</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#fbf8f5] font-normal tracking-tight"
        >
          Moments That Captured My Heart
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-3 sm:mt-4 font-sans text-xs sm:text-base text-[#fbf8f5]/65 leading-relaxed font-normal px-2"
        >
          From the quiet grace of traditional elegance to ordinary days in nature—the person who walked through our student years beside me.
        </motion.p>
      </div>

      {/* 2-Card Photo Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto">
        {photos.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setSelectedPhoto(item)}
            className="group relative cursor-pointer p-3 sm:p-4 rounded-[32px] sm:rounded-[40px] bg-gradient-to-b from-[#2e0e24]/85 via-[#230c1d]/90 to-[#190714] border border-[#e0a6b7]/25 shadow-[0_15px_45px_rgba(0,0,0,0.6)] hover:border-[#e0a6b7] hover:shadow-[0_20px_60px_rgba(168,55,96,0.25)] hover:-translate-y-1.5 transition-all duration-400 overflow-hidden flex flex-col justify-between"
          >
            {/* Image Container */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[26px] sm:rounded-[32px] bg-[#1a0815]">
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#150512]/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

              {/* Tag Badge */}
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1e0a19]/80 backdrop-blur-md border border-[#e0a6b7]/30 text-[10px] font-mono uppercase tracking-wider text-[#e0a6b7]">
                {item.tag}
              </div>

              {/* Tap to expand pill */}
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1e0a19]/80 backdrop-blur-md border border-[#e0a6b7]/30 text-[10px] font-mono text-[#fbf8f5] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Maximize2 className="w-3 h-3 text-[#e0a6b7]" />
                <span>View Full</span>
              </div>
            </div>

            {/* Caption */}
            <div className="p-4 sm:p-5 text-center">
              <h3 className="font-serif text-xl sm:text-2xl text-[#fbf8f5] font-normal group-hover:text-[#e8b4c2] transition-colors">
                {item.caption}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#fbf8f5]/65 mt-1.5 leading-relaxed font-normal">
                {item.subtitle}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <PhotoLightbox
          isOpen={Boolean(selectedPhoto)}
          onClose={() => setSelectedPhoto(null)}
          imageSrc={selectedPhoto.src}
          caption={selectedPhoto.caption}
          subtitle={selectedPhoto.subtitle}
        />
      )}
    </section>
  );
};
