import React from 'react';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

export const HeroVideo: React.FC = () => {
  return (
    <section
      id="inicio"
      aria-label="Apresentação em vídeo da Amoy Creche e Hotel"
      className="relative w-full aspect-video md:aspect-auto md:h-[100svh] md:min-h-[540px] md:max-h-[1080px] bg-gradient-to-b from-[#591F82] via-[#4D1972] to-[#3B1159] overflow-hidden flex items-center justify-center"
    >
      <video
        src={MEDIA_ASSETS.heroVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-contain md:object-cover md:object-center block"
      />

      {/* Seamless organic bottom transition into the royal purple trust band */}
      <div className="absolute -bottom-[1px] left-0 right-0 z-10 pointer-events-none">
        <WaveDivider fill="#4E1A74" accentLayer accentColor="#F6B61D" />
      </div>
    </section>
  );
};
