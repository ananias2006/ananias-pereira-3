import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Pause, Play, Heart } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

interface MomentItem {
  id: string;
  caption: string;
  src: string;
  aspect: string;
}

const MOMENTS: MomentItem[] = [
  {
    id: 'm1',
    caption: 'Corrida feliz no quintal ensolarado',
    src: MEDIA_ASSETS.tiaMaryRecreacaoJardim,
    aspect: 'w-[340px] sm:w-[440px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm2',
    caption: 'Soneca tranquila e confortável como em casa',
    src: MEDIA_ASSETS.tiaMaryDescansoSuite,
    aspect: 'w-[310px] sm:w-[380px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm3',
    caption: 'Companhia carinhosa e sorrisos todos os dias',
    src: MEDIA_ASSETS.tiaMaryContatoCaes,
    aspect: 'w-[330px] sm:w-[420px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm4',
    caption: 'Brincadeiras e amizades ao ar livre',
    src: MEDIA_ASSETS.serviceDaycareSocial,
    aspect: 'w-[330px] sm:w-[420px] h-[360px] sm:h-[420px]',
  },
];

export const MomentsSection: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const halfTrack = [...MOMENTS, ...MOMENTS];
  const trackItems = [...halfTrack, ...halfTrack];

  return (
    <section
      id="momentos"
      className="relative bg-[#FAF1E2] text-[#33170A] pt-16 sm:pt-24 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#9E4F1A]">
            <span>Momentos Especiais</span>
            <Heart className="w-4 h-4 fill-[#B85F22]/25 text-[#9E4F1A]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#33170A]">
            Felicidade e conforto que{' '}
            <span className="text-[#0D7A65]">dão vontade de guardar.</span>
          </h2>
        </motion.div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#33170A]/15 bg-white/85 hover:bg-white text-sm font-medium text-[#33170A] transition-colors cursor-pointer whitespace-nowrap"
          aria-pressed={isPaused}
        >
          {isPaused ? (
            <Play className="w-4 h-4 text-[#0D7A65]" />
          ) : (
            <Pause className="w-4 h-4 text-[#4A2311]" />
          )}
          <span>{isPaused ? 'Retomar galeria' : 'Pausar galeria'}</span>
        </button>
      </div>

      {/* Smooth Horizontal Marquee Gallery */}
      <div className="marquee-wrapper relative w-full overflow-hidden py-2">
        <div className={`animate-marquee gap-5 sm:gap-7 px-3 ${isPaused ? 'paused' : ''}`}>
          {trackItems.map((item, idx) => (
            <figure
              key={`${item.id}-${idx}`}
              className={`${item.aspect} relative shrink-0 rounded-[2.25rem] overflow-hidden shadow-lg bg-[#4A2311] group`}
            >
              <SmartMedia
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                containerClassName="w-full h-full"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#33170A]/90 via-transparent to-transparent opacity-90"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white text-sm sm:text-base font-medium leading-snug">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Wave into Depoimentos */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#4A2311" accentLayer accentColor="#E6A95C" />
      </div>
    </section>
  );
};
