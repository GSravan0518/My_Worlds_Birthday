import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';

interface PhotoLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  caption: string;
  subtitle?: string;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  isOpen,
  onClose,
  imageSrc,
  caption,
  subtitle
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0e040c]/90 backdrop-blur-xl cursor-zoom-out select-none"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-[#240c1e]/80 border border-[#e0a6b7]/30 text-[#fbf8f5] hover:bg-[#3d142d] transition-colors cursor-pointer z-10"
            aria-label="Close photo preview"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-xl max-h-[85vh] w-full flex flex-col items-center p-4 sm:p-6 rounded-[32px] bg-[#230c1d]/90 border border-[#e0a6b7]/35 shadow-[0_25px_80px_rgba(0,0,0,0.85)] cursor-default overflow-hidden"
          >
            <div className="relative w-full overflow-hidden rounded-[24px] max-h-[65vh] flex items-center justify-center bg-[#150512]">
              <img
                src={imageSrc}
                alt={caption}
                className="w-full h-auto max-h-[65vh] object-contain rounded-[24px]"
              />
            </div>

            <div className="mt-4 text-center">
              <p className="font-serif text-lg sm:text-xl text-[#fbf8f5] font-normal">
                {caption}
              </p>
              {subtitle && (
                <p className="font-sans text-xs sm:text-sm text-[#e0a6b7] mt-1 font-normal">
                  {subtitle}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
