import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Heart, MessageCircle } from 'lucide-react';
import { WaveDivider } from './WaveDivider';

interface TestimonialsSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

const TESTIMONIAL_SLOTS = [
  {
    id: 'slot-1',
    label: 'Avaliação de Tutor · Hospedagem Familiar',
    placeholderQuote:
      'Espaço preparado para exibir depoimentos verdadeiros de tutores que confiaram a estadia do seu cãozinho à Tia Mary.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Cão]',
  },
  {
    id: 'slot-2',
    label: 'Avaliação de Tutor · Diária & Recreação',
    placeholderQuote:
      'Espaço reservado para compartilhar experiências reais de famílias que recebem fotos e notícias diárias do seu melhor amigo.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Cão]',
  },
  {
    id: 'slot-3',
    label: 'Avaliação de Tutor · Cuidado e Carinho',
    placeholderQuote:
      'Área pronta para publicar novas histórias autênticas de carinho, confiança e bem-estar vividas no Hotel da Tia Mary.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Cão]',
  },
];

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="depoimentos"
      className="relative bg-[#4A2311] text-[#FAF1E2] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-18 space-y-4"
        >
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#E6A95C]">
            <span>Depoimentos</span>
            <Heart className="w-4 h-4 fill-[#E6A95C]/30 text-[#E6A95C]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#FAF1E2]">
            Quem conhece o carinho da Tia Mary,{' '}
            <span className="text-[#E6A95C]">confia e recomenda.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF1E2]/85 leading-relaxed">
            Espaços reservados para exibir avaliações reais e verificadas dos tutores atendidos
            pelo Hotel da Tia Mary.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIAL_SLOTS.map((slot, idx) => (
            <motion.article
              key={slot.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-[2rem] border border-[#E6A95C]/20 bg-white/[0.06] p-7 sm:p-8 backdrop-blur-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-1" aria-label="Espaço para avaliação de 5 estrelas">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 text-[#E6A95C] fill-[#E6A95C]"
                        strokeWidth={1.6}
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#E6A95C]/80" strokeWidth={1.6} />
                </div>

                <p className="text-xs font-medium text-[#E6A95C] mb-3">{slot.label}</p>
                <p className="text-sm sm:text-base text-[#FAF1E2]/90 leading-relaxed italic">
                  “{slot.placeholderQuote}”
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full border border-dashed border-[#E6A95C]/65 bg-[#33170A] flex items-center justify-center text-xs font-semibold text-[#E6A95C] shrink-0">
                  Cão
                </div>
                <div>
                  <p className="font-display font-semibold text-base text-[#FAF1E2]">
                    {slot.tutorPlaceholder}
                  </p>
                  <p className="text-xs text-[#FAF1E2]/70">{slot.petPlaceholder}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onOpenWhatsApp('Enviar Depoimento')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#FAF1E2]/90 hover:text-[#E6A95C] transition-colors cursor-pointer py-2"
          >
            <MessageCircle className="w-4 h-4 text-[#E6A95C]" />
            <span>Já hospedou seu cãozinho? Envie seu depoimento pelo WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Warm Caramel Wave into Contact Section */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#9E4F1A" accentLayer accentColor="#E6A95C" />
      </div>
    </section>
  );
};
