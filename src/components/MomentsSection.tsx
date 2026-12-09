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
    caption: 'Consultas tranquilas ao lado de quem o pet ama',
    src: MEDIA_ASSETS.vetConsultaDomiciliar,
    aspect: 'w-[340px] sm:w-[440px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm2',
    caption: 'Cães e gatos protegidos sem sair de casa',
    src: MEDIA_ASSETS.vetMicrochipagemCuidado,
    aspect: 'w-[310px] sm:w-[380px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm3',
    caption: 'Vacinação e prevenção com delicadeza e carinho',
    src: MEDIA_ASSETS.vetVacinasPrevencao,
    aspect: 'w-[330px] sm:w-[420px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm4',
    caption: 'Recuperação serena e acolhedora no lar',
    src: MEDIA_ASSETS.vetCirurgiaRecuperacao,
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
      className="relative bg-[#EFE1C4] text-[#0E291A] pt-16 sm:pt-24 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#134229]">
            <span>Cuidado que Transforma</span>
            <Heart className="w-4 h-4 fill-[#E2B263]/35 text-[#134229]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#0E291A]">
            Aqui seu pet é da família e{' '}
            <span className="text-[#134229]">recebe amor em cada detalhe.</span>
          </h2>
        </motion.div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#0E291A]/15 bg-[#FAF5EB]/85 hover:bg-white text-sm font-medium text-[#0E291A] transition-colors cursor-pointer whitespace-nowrap"
          aria-pressed={isPaused}
        >
          {isPaused ? (
            <Play className="w-4 h-4 text-[#134229]" />
          ) : (
            <Pause className="w-4 h-4 text-[#0E2D1D]" />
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
              className={`${item.aspect} relative shrink-0 rounded-[2.25rem] overflow-hidden shadow-lg bg-[#0E2D1D] group`}
            >
              <SmartMedia
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                containerClassName="w-full h-full"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#071A10]/90 via-transparent to-transparent opacity-90"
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
        <WaveDivider fill="#0E2D1D" accentLayer accentColor="#E2B263" />
      </div>
    </section>
  );
};
