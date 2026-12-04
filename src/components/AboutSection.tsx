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
  'Creche e hotel para cães e gatos com supervisão constante',
  'Atividades diárias, socialização segura e muito carinho',
  'Acompanhamento de rotina, alimentação e medicações',
  'Estrutura completa e acolhedora pensada para o bem-estar',
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="conheca"
      className="relative bg-[#FAF5EE] text-[#2B0E42] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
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
            <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#6B259E]">
              <span>Sobre a Amoy Creche e Hotel</span>
              <Heart className="w-4 h-4 fill-[#F6B61D]/35 text-[#6B259E]" />
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#2B0E42]">
              Cuidado, diversão e amor enquanto você fica{' '}
              <span className="text-[#6B259E]">tranquilo.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#5D456E] leading-relaxed max-w-[60ch]">
              Na Amoy Creche e Hotel, cada detalhe é pensado para oferecer segurança, carinho e
              estrutura que seu pet merece. Um ambiente preparado para que cães e gatos aproveitem
              cada dia com alegria e acolhimento.
            </p>

            <ul className="space-y-3 pt-2">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[#2B0E42]/90 text-sm sm:text-base font-medium"
                >
                  <PawPrint className="w-4 h-4 text-[#6B259E] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenWhatsApp('Conhecer o Espaço')}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#F6B61D] hover:bg-[#E0A10C] text-[#2B0E42] font-bold text-sm sm:text-base rounded-full shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4E1A74]"
              >
                <span>Agendar uma Visita</span>
                <ArrowRight className="w-4 h-4 text-[#2B0E42]" />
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
            {/* Organic marigold & royal purple background shapes */}
            <div
              className="absolute -inset-4 sm:-inset-6 bg-[#F6B61D]/25 rounded-[3rem_5rem_3.5rem_5rem] -rotate-3 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-6 -right-4 w-44 h-44 bg-[#6B259E]/20 rounded-full blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative max-w-md mx-auto">
              <div className="overflow-hidden rounded-[2.25rem_1.5rem_2.5rem_1.5rem] shadow-xl aspect-[4/5] bg-[#F2E9DC] ring-4 ring-[#FAF5EE]">
                <SmartMedia
                  src={MEDIA_ASSETS.aboutLabradorKiss}
                  alt="Carinho com cãozinho feliz no pátio da Amoy Creche e Hotel"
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
        <WaveDivider fill="#4E1A74" accentLayer accentColor="#F6B61D" />
      </div>
    </section>
  );
};
