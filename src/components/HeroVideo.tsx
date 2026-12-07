import React from 'react';
import { MEDIA_ASSETS } from '../assets/media';

export const HeroVideo: React.FC = () => {
  return (
    <section
      id="inicio"
      aria-label="Apresentação em vídeo do Hotel da Tia Mary"
      className="relative w-full aspect-video md:aspect-auto md:h-[100svh] md:min-h-[540px] md:max-h-[1080px] bg-gradient-to-b from-[#4A2311] via-[#3B1B0D] to-[#4A2311] overflow-hidden flex items-center justify-center"
    >
      <video
        src={MEDIA_ASSETS.heroVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-contain block"
      />
    </section>
  );
};
