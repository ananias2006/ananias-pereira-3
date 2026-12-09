import React from 'react';
import { MEDIA_ASSETS } from '../assets/media';

export const HeroVideo: React.FC = () => {
  return (
    <section
      id="inicio"
      aria-label="Apresentação em vídeo da Chama a Vet PG"
      className="relative w-full aspect-video md:aspect-auto md:h-[100svh] md:min-h-[540px] md:max-h-[1080px] bg-gradient-to-b from-[#0E2D1D] via-[#0A2215] to-[#0E2D1D] overflow-hidden flex items-center justify-center"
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
