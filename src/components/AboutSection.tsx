import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Stethoscope, PawPrint } from 'lucide-react';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

interface AboutSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

const HIGHLIGHTS = [
  'Consultas, vacinas, microchipagem e cirurgias para cães e gatos',
  'Atendimento domiciliar em Ponta Grossa - PR com hora marcada',
  'Menos estresse e mais conforto para o seu pet no próprio lar',
  'Acompanhamento próximo da Dra. Franciele G. Naumann da Silva (CRMV/PR 20046)',
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="conheca"
      className="relative bg-[#EFE1C4] text-[#0E291A] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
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
            <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#134229]">
              <span>Dra. Franciele G. Naumann da Silva · CRMV/PR 20046</span>
              <Stethoscope className="w-4 h-4 text-[#134229]" />
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#0E291A]">
              Atendo no conforto{' '}
              <span className="text-[#134229]">do seu lar.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#3C5345] leading-relaxed max-w-[60ch]">
              Sou médica veterinária domiciliar em Ponta Grossa - PR, dedicada a cuidar da saúde de
              cães e gatos com calma, carinho e precisão técnica sem que seu melhor amigo precise
              enfrentar o estresse do transporte ou salas de espera.
            </p>

            <ul className="space-y-3 pt-2">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[#0E291A]/90 text-sm sm:text-base font-medium"
                >
                  <PawPrint className="w-4 h-4 text-[#134229] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenWhatsApp('Consulta Domiciliar')}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#134229] hover:bg-[#0B2B1A] text-[#FAF5EB] font-bold text-sm sm:text-base rounded-full shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B263]"
              >
                <span>Agendar Atendimento em Casa</span>
                <ArrowRight className="w-4 h-4 text-[#E2B263]" />
              </button>
            </div>
          </motion.div>

          {/* Organic Video Showcase of Dra. Franciele */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Organic honey gold & deep green background shapes */}
            <div
              className="absolute -inset-4 sm:-inset-6 bg-[#E2B263]/35 rounded-[3rem_5rem_3.5rem_5rem] -rotate-3 pointer-events-none max-w-sm mx-auto"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-6 -right-4 w-44 h-44 bg-[#134229]/20 rounded-full blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative max-w-[330px] mx-auto">
              <div className="overflow-hidden rounded-[2.25rem_1.5rem_2.5rem_1.5rem] shadow-2xl aspect-[9/16] bg-[#0E2D1D] ring-4 ring-[#FAF5EB]">
                <video
                  src={MEDIA_ASSETS.aboutVetVideo}
                  autoPlay
                  loop
                  muted
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="Dra. Franciele G. Naumann da Silva atendendo cães e gatos"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Organic Wave into Nossos Serviços */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#0E2D1D" accentLayer accentColor="#E2B263" />
      </div>
    </section>
  );
};
