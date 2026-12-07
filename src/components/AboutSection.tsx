import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Heart, PawPrint } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

interface AboutSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

const HIGHLIGHTS = [
  'Hospedagem familiar exclusiva para cães, sem gaiolas',
  'Atenção individual, carinho e companhia o dia todo',
  'Rotina de alimentação, passeios, brincadeiras e descanso',
  'Fotos e vídeos diários para você acompanhar seu amigo',
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="conheca"
      className="relative bg-[#FAF1E2] text-[#33170A] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#9E4F1A]">
              <span>Hospedagem para Cães Tia Mary</span>
              <Heart className="w-4 h-4 fill-[#B85F22]/25 text-[#9E4F1A]" />
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#33170A]">
              Um lar cheio de carinho{' '}
              <span className="text-[#0D7A65]">para o seu melhor amigo.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#6B4A35] leading-relaxed max-w-[60ch]">
              No Hotel da Tia Mary, seu cãozinho é recebido como parte da família. Oferecemos um
              ambiente seguro, tranquilo e acolhedor, com atenção individual, lazer ao ar livre e
              conforto como em casa para você viajar ou trabalhar sem preocupações.
            </p>

            <ul className="space-y-3 pt-2">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[#33170A]/90 text-sm sm:text-base font-medium"
                >
                  <PawPrint className="w-4 h-4 text-[#0D7A65] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenWhatsApp('Conhecer o Espaço')}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#0D7A65] hover:bg-[#095E4E] text-white font-bold text-sm sm:text-base rounded-full shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A2311]"
              >
                <span>Agendar uma Visita</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </motion.div>

          {/* Organic Photo Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Organic honey gold & teal background shapes */}
            <div
              className="absolute -inset-4 sm:-inset-6 bg-[#E6A95C]/30 rounded-[3rem_5rem_3.5rem_5rem] -rotate-3 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-6 -right-4 w-44 h-44 bg-[#0D7A65]/15 rounded-full blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative max-w-md mx-auto">
              <div className="overflow-hidden rounded-[2.25rem_1.5rem_2.5rem_1.5rem] shadow-xl aspect-[4/5] bg-[#F3DFC1] ring-4 ring-[#FAF1E2]">
                <SmartMedia
                  src={MEDIA_ASSETS.aboutTiaMary}
                  alt="Tia Mary abraçando com carinho um cãozinho salsicha em casa"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  containerClassName="w-full h-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Organic Wave into Nossos Serviços */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#4A2311" accentLayer accentColor="#E6A95C" />
      </div>
    </section>
  );
};
