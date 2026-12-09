import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, Heart, ArrowRight } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { MEDIA_ASSETS } from '../assets/media';

interface SpacesSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

interface SpaceGalleryItem {
  id: string;
  category: string;
  title: string;
  description: string;
  src: string;
  spanClass: string;
}

const SPACES: SpaceGalleryItem[] = [
  {
    id: 'consulta-sala',
    category: 'Atendimento em domicílio',
    title: 'Consultas no Conforto do Lar',
    description: 'Avaliação calma no sofá ou cantinho preferido do seu cão ou gato, evitando o estresse do trajeto.',
    src: MEDIA_ASSETS.vetConsultaDomiciliar,
    spanClass: 'lg:col-span-7 aspect-[16/10]',
  },
  {
    id: 'bem-estar-lar',
    category: 'Cuidado carinhoso',
    title: 'Sem Estresse no Transporte',
    description: 'Seu melhor amigo permanece no ambiente que conhece enquanto recebe atenção veterinária completa.',
    src: MEDIA_ASSETS.contactPetsHome,
    spanClass: 'lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:h-full',
  },
  {
    id: 'vacinacao-casa',
    category: 'Prevenção contínua',
    title: 'Vacinação em Casa',
    description: 'Aplicação tranquila de vacinas importadas e orientações preventivas para todas as idades.',
    src: MEDIA_ASSETS.vetVacinasPrevencao,
    spanClass: 'lg:col-span-4 aspect-[4/3] lg:aspect-[4/4]',
  },
  {
    id: 'microchip-lar',
    category: 'Proteção e identificação',
    title: 'Microchipagem Segura',
    description: 'Procedimento rápido com registro completo para maior segurança da sua família pet.',
    src: MEDIA_ASSETS.vetMicrochipagemCuidado,
    spanClass: 'lg:col-span-4 aspect-[4/3] lg:aspect-[4/4]',
  },
  {
    id: 'recuperacao-lar',
    category: 'Pós-operatório acompanhado',
    title: 'Acompanhamento Cirúrgico',
    description: 'Orientação detalhada antes e depois da cirurgia para uma recuperação serena em casa.',
    src: MEDIA_ASSETS.vetCirurgiaRecuperacao,
    spanClass: 'lg:col-span-4 aspect-[4/3] lg:aspect-[4/4]',
  },
];

export const SpacesSection: React.FC<SpacesSectionProps> = ({ onOpenWhatsApp }) => {
  const [selectedItem, setSelectedItem] = useState<SpaceGalleryItem | null>(null);

  return (
    <section id="espaco" className="relative bg-[#EFE1C4] text-[#0E291A] pt-14 sm:pt-20 pb-20 sm:pb-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-18 space-y-4"
        >
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#134229]">
            <span>Atendimento Domiciliar</span>
            <Heart className="w-4 h-4 fill-[#E2B263]/35 text-[#134229]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#0E291A]">
            Cuidado de excelência{' '}
            <span className="text-[#134229]">onde seu pet se sente seguro</span>
          </h2>
          <p className="text-base sm:text-lg text-[#3C5345] leading-relaxed">
            Em Ponta Grossa - PR, levo atendimento veterinário com carinho e atenção individual
            diretamente até a sua casa.
          </p>
        </motion.div>

        {/* Sophisticated Editorial Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {SPACES.map((space, idx) => (
            <motion.div
              key={space.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
              className={`${space.spanClass} relative group`}
            >
              <button
                type="button"
                onClick={() => setSelectedItem(space)}
                className="w-full h-full block text-left relative overflow-hidden rounded-[2rem] bg-[#0E2D1D] shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134229]"
                aria-label={`Ampliar foto de ${space.title}`}
              >
                <SmartMedia
                  src={space.src}
                  alt={space.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  containerClassName="w-full h-full min-h-[260px]"
                />

                {/* Measured Contrast Scrim */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#071A10]/92 via-[#071A10]/25 to-transparent transition-opacity duration-300"
                  aria-hidden="true"
                />

                {/* Zoom affordance */}
                <span
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  aria-hidden="true"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>

                {/* Caption */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <span className="block text-xs sm:text-sm font-medium text-[#E2B263] mb-1">
                    {space.category}
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-1.5">
                    {space.title}
                  </h3>
                  <p className="text-sm text-white/85 leading-relaxed line-clamp-2 max-w-[42ch]">
                    {space.description}
                  </p>
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Section Action */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => onOpenWhatsApp('Consulta Domiciliar')}
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#134229] hover:bg-[#071A10] text-[#FAF5EB] font-semibold text-sm sm:text-base rounded-full shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B263]"
          >
            <span>Solicitar Visita Domiciliar</span>
            <ArrowRight className="w-4 h-4 text-[#E2B263]" />
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#071A10]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#0E2D1D] rounded-[2rem] overflow-hidden shadow-2xl border border-[#E2B263]/20"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Fechar visualização"
                className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-[#071A10]/85 hover:bg-[#E2B263] hover:text-[#071A10] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/10] max-h-[68vh] w-full bg-[#071A10]">
                <SmartMedia
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0E2D1D] text-[#FAF5EB]">
                <div>
                  <span className="text-xs font-semibold text-[#E2B263]">{selectedItem.category}</span>
                  <h3 className="font-display font-bold text-2xl mt-0.5">{selectedItem.title}</h3>
                  <p className="text-sm sm:text-base text-[#FAF5EB]/85 mt-1 max-w-[55ch]">
                    {selectedItem.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedItem.title;
                    setSelectedItem(null);
                    onOpenWhatsApp(`Interesse: ${title}`);
                  }}
                  className="shrink-0 px-6 py-3 rounded-full bg-[#E2B263] hover:bg-[#D19E4D] text-[#071A10] text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Falar no WhatsApp
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
