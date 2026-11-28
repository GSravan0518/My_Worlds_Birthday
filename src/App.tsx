import React, { useState } from 'react';
import { BackgroundAtmosphere } from './components/BackgroundAtmosphere';
import { CustomCursor } from './components/CustomCursor';
import { CinematicIntro } from './components/CinematicIntro';
import { PreciousExistence } from './components/PreciousExistence';
import { DailyCountdownSection } from './components/DailyCountdownSection';
import { PolaroidTiltGallery } from './components/PolaroidTiltGallery';
import { NostalgiaFlipCards } from './components/NostalgiaFlipCards';
import { JoyDispenser } from './components/JoyDispenser';
import { InnerFeelings } from './components/InnerFeelings';
import { LiveDayCounter } from './components/LiveDayCounter';
import { BirthdayCandleBlow } from './components/BirthdayCandleBlow';
import { BirthdayCelebration } from './components/BirthdayCelebration';
import { TheLetter } from './components/TheLetter';
import { FinalSurprise } from './components/FinalSurprise';
import { ConfettiCannonPill } from './components/ConfettiCannonPill';
import { siteConfig } from './config/loveStory';

export const App: React.FC = () => {
  const [isIntroOpen, setIsIntroOpen] = useState(true);

  return (
    <div className="relative min-h-screen bg-[#170713] text-[#fbf8f5] selection:bg-[#a34365] selection:text-[#fbf8f5] overflow-x-hidden font-sans">
      {/* Background Atmosphere (Velvet Burgundy Glows + Subtle Natural Stardust Canvas) */}
      <BackgroundAtmosphere />

      {/* Desktop Magnetic Custom Cursor */}
      <CustomCursor />

      {/* Floating Corner Birthday Confetti Popper */}
      <ConfettiCannonPill />

      {/* 1. Fullscreen Cinematic Intro (Quiet, No Music, Respectful Assurance) */}
      <CinematicIntro 
        isOpen={isIntroOpen} 
        onEnter={() => setIsIntroOpen(false)} 
      />

      {/* Main Experience Flow */}
      <main className="relative z-10 w-full overflow-hidden">
        {/* 2. An Appreciation of You: The Honest Sincere Reality & Her Saree Portrait */}
        <PreciousExistence />

        {/* 3. The 25-Day Daily Countdown: Pure Emotion & Appreciation (Nov 27 to Dec 21) */}
        <DailyCountdownSection />

        {/* 4. Visual Memories: Interactive 3D Polaroid Wall (Saree & Nature Photos) */}
        <PolaroidTiltGallery />

        {/* 5. Moments We Shared Along The Way (3D Memory Flip Cards) */}
        <NostalgiaFlipCards />

        {/* 6. The Joy Dispenser (Genuine Reasons Having Her Around Is A Blast) */}
        <JoyDispenser />

        {/* 7. Words Kept Close (Honest Thoughts Spoken With Sincerity) */}
        <InnerFeelings />

        {/* 8. A Journey Worth Remembering (Live Day Counter Since Dec 20, 2021) */}
        <LiveDayCounter />

        {/* 9. Make a Birthday Wish (Interactive Candle Blowing & Cosmic Fireworks) */}
        <BirthdayCandleBlow />

        {/* 10. Celebrating the Person You Are (Birthday Wishes for December 21) */}
        <BirthdayCelebration />

        {/* 11. A Letter I Wanted You To Have (Honest, Unconditional, Zero Pressure) */}
        <TheLetter />

        {/* 12. Final Surprise & Optional Note / Roast Box */}
        <FinalSurprise />
      </main>

      {/* Editorial Luxury Footer */}
      <footer className="relative z-10 py-12 sm:py-16 text-center border-t border-[#e0a6b7]/15 px-4 sm:px-6">
        <p className="font-serif text-base sm:text-lg text-[#e0a6b7] mb-2 font-normal">
          &ldquo;Your existence brings something truly precious into this world.&rdquo;
        </p>
        <p className="font-cinzel text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#fbf8f5]/40 mt-2 font-semibold">
          {siteConfig.projectName} · Dedicated to December 21 · Pure Appreciation & Respect
        </p>
      </footer>
    </div>
  );
};

export default App;
