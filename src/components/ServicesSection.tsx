import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Heart } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

interface ServicesSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  mediaSrc: string;
  mediaAlt: string;
  accentColor: string;
  organicRadius: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'consultas',
    number: '01',
    title: 'Consultas Domiciliares',
    subtitle: 'Avaliação completa no conforto do lar',
    description:
      'Exame clínico detalhado para cães e gatos no ambiente em que eles se sentem mais seguros, com orientação personalizada e sem estresse.',
    mediaSrc: MEDIA_ASSETS.vetConsultaDomiciliar,
    mediaAlt: 'Ilustração editorial de consulta veterinária em domicílio com cão e gato',
    accentColor: '#E2B263',
    organicRadius: 'rounded-[3rem_1.5rem_3.5rem_1.75rem]',
  },
  {
    id: 'vacinas',
    number: '02',
    title: 'Vacinas e Prevenção',
    subtitle: 'Imunização segura em casa',
    description:
      'Protocolo vacinal atualizado para filhotes e adultos, protegendo seu cão ou gato contra as principais doenças com aplicação tranquila no lar.',
    mediaSrc: MEDIA_ASSETS.vetVacinasPrevencao,
    mediaAlt: 'Atendimento veterinário preventivo com filhote e gatinho em mesa residencial',
    accentColor: '#E2B263',
    organicRadius: 'rounded-[1.75rem_3.5rem_1.5rem_3rem]',
  },
  {
    id: 'microchipagem',
    number: '03',
    title: 'Microchipagem',
    subtitle: 'Identificação segura e permanente',
    description:
      'Aplicação rápida e praticamente indolor para garantir a identificação oficial e a segurança do seu cão ou gato em viagens e no dia a dia.',
    mediaSrc: MEDIA_ASSETS.vetMicrochipagemCuidado,
    mediaAlt: 'Cão e gato tranquilos em casa após identificação por microchipagem',
    accentColor: '#E2B263',
    organicRadius: 'rounded-[2.75rem_1.5rem_3rem_2.25rem]',
  },
  {
    id: 'cirurgias',
    number: '04',
    title: 'Cirurgias',
    subtitle: 'Cuidado cirúrgico com responsabilidade',
    description:
      'Avaliação pré-operatória, acompanhamento cirúrgico seguro e suporte completo no pós-operatório para uma recuperação tranquila.',
    mediaSrc: MEDIA_ASSETS.vetCirurgiaRecuperacao,
    mediaAlt: 'Cão e gato descansando confortavelmente em recuperação tranquila',
    accentColor: '#E2B263',
    organicRadius: 'rounded-[1.75rem_3.25rem_1.75rem_3rem]',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="servicos"
      className="relative bg-[#0E2D1D] text-[#FAF5EB] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
    >
      {/* Subtle organic radial glow accents */}
      <div
        className="absolute top-32 -left-32 w-96 h-96 rounded-full bg-[#E2B263]/12 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-40 -right-32 w-96 h-96 rounded-full bg-[#1C5738]/35 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-16 sm:mb-24 space-y-4"
        >
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#E2B263]">
            <span>Nossos Serviços</span>
            <Heart className="w-4 h-4 fill-[#E2B263]/30 text-[#E2B263]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#FAF5EB]">
            Cuidado veterinário completo{' '}
            <span className="text-[#E2B263]">para cães e gatos</span>
          </h2>
          <p className="text-base sm:text-lg text-[#FAF5EB]/85 leading-relaxed">
            Consultas, vacinas, microchipagem e cirurgias com atenção individual e respeito ao bem-estar
            do seu pet em Ponta Grossa - PR.
          </p>
        </motion.div>

        {/* Asymmetric Flowing Service Showcases */}
        <div className="space-y-16 sm:space-y-24">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Media Showcase */}
                <div
                  className={`lg:col-span-7 relative ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${service.organicRadius} shadow-2xl bg-[#071A10] group aspect-[16/11] sm:aspect-[4/3] ring-1 ring-[#E2B263]/20`}
                  >
                    <SmartMedia
                      src={service.mediaSrc}
                      alt={service.mediaAlt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      containerClassName="w-full h-full"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#071A10]/45 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Editorial Copy Column */}
                <div
                  className={`lg:col-span-5 space-y-5 ${
                    isReversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <div className="flex items-center gap-3 text-sm font-semibold tracking-wide text-[#FAF5EB]/80">
                    <span
                      className="font-display text-lg font-bold tabular-nums"
                      style={{ color: service.accentColor }}
                    >
                      {service.number}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.subtitle}</span>
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.125rem] leading-tight text-[#FAF5EB]">
                    {service.title}
                  </h3>

                  <p className="text-base sm:text-lg text-[#FAF5EB]/85 leading-relaxed max-w-[44ch]">
                    {service.description}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenWhatsApp(service.title)}
                      className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-semibold text-[#E2B263] hover:text-white transition-colors duration-150 cursor-pointer py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B263] rounded-lg"
                    >
                      <span>Agendar {service.title}</span>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/15 group-hover:bg-[#E2B263] group-hover:text-[#071A10] text-white transition-colors duration-150">
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Organic Wave into Atendimento Domiciliar */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#EFE1C4" accentLayer accentColor="#E2B263" />
      </div>
    </section>
  );
};
