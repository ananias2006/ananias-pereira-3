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
    label: 'Avaliação de Tutor · Consulta Domiciliar',
    placeholderQuote:
      'Espaço reservado para depoimentos reais de tutores de Ponta Grossa - PR que escolheram o atendimento tranquilo em casa.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Pet]',
  },
  {
    id: 'slot-2',
    label: 'Avaliação de Tutor · Vacinas e Microchipagem',
    placeholderQuote:
      'Espaço pronto para compartilhar histórias de famílias que mantiveram vacinas e microchipagem em dia no conforto do lar.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Pet]',
  },
  {
    id: 'slot-3',
    label: 'Avaliação de Tutor · Cirurgias e Acompanhamento',
    placeholderQuote:
      'Área reservada para publicar avaliações verdadeiras sobre o carinho, a atenção e a dedicação da Dra. Franciele.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Pet]',
  },
];

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="depoimentos"
      className="relative bg-[#0E2D1D] text-[#FAF5EB] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-18 space-y-4"
        >
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#E2B263]">
            <span>Depoimentos</span>
            <Heart className="w-4 h-4 fill-[#E2B263]/30 text-[#E2B263]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#FAF5EB]">
            Confiança construída{' '}
            <span className="text-[#E2B263]">em cada visita.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF5EB]/85 leading-relaxed">
            Espaços reservados para exibir avaliações reais e verificadas dos tutores atendidos
            pela Dra. Franciele (@chamaavetpg).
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
              className="flex flex-col justify-between rounded-[2rem] border border-[#E2B263]/20 bg-white/[0.06] p-7 sm:p-8 backdrop-blur-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-1" aria-label="Espaço para avaliação de 5 estrelas">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 text-[#E2B263] fill-[#E2B263]"
                        strokeWidth={1.6}
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#E2B263]/80" strokeWidth={1.6} />
                </div>

                <p className="text-xs font-medium text-[#E2B263] mb-3">{slot.label}</p>
                <p className="text-sm sm:text-base text-[#FAF5EB]/90 leading-relaxed italic">
                  “{slot.placeholderQuote}”
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full border border-dashed border-[#E2B263]/65 bg-[#071A10] flex items-center justify-center text-xs font-semibold text-[#E2B263] shrink-0">
                  Pet
                </div>
                <div>
                  <p className="font-display font-semibold text-base text-[#FAF5EB]">
                    {slot.tutorPlaceholder}
                  </p>
                  <p className="text-xs text-[#FAF5EB]/70">{slot.petPlaceholder}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onOpenWhatsApp('Enviar Depoimento')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#FAF5EB]/90 hover:text-[#E2B263] transition-colors cursor-pointer py-2"
          >
            <MessageCircle className="w-4 h-4 text-[#E2B263]" />
            <span>Já foi atendido? Envie sua avaliação pelo WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Warm Parchment Wave into Contact Section */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#E5D2AC" accentLayer accentColor="#E2B263" />
      </div>
    </section>
  );
};
