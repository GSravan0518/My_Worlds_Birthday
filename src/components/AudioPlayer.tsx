import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { romanticAudio } from '../utils/audioSynth';
import { siteConfig } from '../config/loveStory';

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    const active = romanticAudio.toggle(siteConfig.audio.customAudioUrl);
    setIsPlaying(active);
  };

  return (
    <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center gap-2">
      <button
        onClick={toggleMusic}
        className="group relative flex items-center gap-2 sm:gap-3 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#230c1c]/80 backdrop-blur-xl border border-[#e0a6b7]/25 hover:border-[#e0a6b7]/60 shadow-[0_4px_25px_rgba(0,0,0,0.4)] transition-all duration-300 cursor-pointer"
        title={isPlaying ? "Pause Background Melody" : "Play Background Melody"}
        aria-label="Toggle Background Music"
      >
        <div className="flex items-end gap-1 h-3.5">
          <span
            className={`w-[2px] bg-[#e0a6b7] rounded-full transition-all duration-300 ${
              isPlaying ? 'h-full animate-[pulse_1s_ease-in-out_infinite]' : 'h-1.5 opacity-40'
            }`}
          />
          <span
            className={`w-[2px] bg-[#e0a6b7] rounded-full transition-all duration-300 ${
              isPlaying ? 'h-3/4 animate-[pulse_1.2s_ease-in-out_infinite_0.2s]' : 'h-1.5 opacity-40'
            }`}
          />
          <span
            className={`w-[2px] bg-[#e0a6b7] rounded-full transition-all duration-300 ${
              isPlaying ? 'h-full animate-[pulse_0.9s_ease-in-out_infinite_0.4s]' : 'h-1.5 opacity-40'
            }`}
          />
        </div>

        <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-[#fbf8f5]/80 group-hover:text-white transition-colors">
          {isPlaying ? 'Melody' : 'Play'}
        </span>

        {isPlaying ? (
          <Volume2 className="w-3.5 h-3.5 text-[#e0a6b7]" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-[#fbf8f5]/40" />
        )}
      </button>
    </div>
  );
};
