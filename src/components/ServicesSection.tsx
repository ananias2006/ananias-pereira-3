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
    id: 'hospedagem',
    number: '01',
    title: 'Hospedagem Familiar',
    subtitle: 'Conforto como em casa',
    description:
      'Seu cãozinho descansa dentro de casa, em caminhas confortáveis e com acompanhamento carinhoso de perto durante toda a estadia.',
    mediaSrc: MEDIA_ASSETS.serviceHospedagemSuite,
    mediaAlt: 'Cão dormindo tranquilo em caminha aconchegante no Hotel da Tia Mary',
    accentColor: '#E6A95C',
    organicRadius: 'rounded-[3rem_1.5rem_3.5rem_1.75rem]',
  },
  {
    id: 'recreacao',
    number: '02',
    title: 'Recreação & Diária',
    subtitle: 'Lazer e diversão com segurança',
    description:
      'Brincadeiras ao ar livre em quintal seguro e cercado, socialização tranquila e atividades para gastar energia com alegria.',
    mediaSrc: MEDIA_ASSETS.tiaMaryRecreacaoJardim,
    mediaAlt: 'Cães brincando felizes no quintal ensolarado do Hotel da Tia Mary',
    accentColor: '#34D399',
    organicRadius: 'rounded-[1.75rem_3.5rem_1.5rem_3rem]',
  },
  {
    id: 'banho',
    number: '03',
    title: 'Banho e Cuidado',
    subtitle: 'Higiene suave e carinho',
    description:
      'Cuidados de higiene e banho com todo carinho e paciência, deixando seu melhor amigo cheiroso e relaxado para voltar para casa.',
    mediaSrc: MEDIA_ASSETS.tiaMaryBanhoCuidado,
    mediaAlt: 'Cãozinho enrolado em toalha macia após banho carinhoso',
    accentColor: '#E6A95C',
    organicRadius: 'rounded-[2.75rem_1.5rem_3rem_2.25rem]',
  },
  {
    id: 'rotina',
    number: '04',
    title: 'Rotina & Acompanhamento',
    subtitle: 'Atenção individualizada',
    description:
      'Respeitamos os horários de alimentação, medicações e descanso de cada hóspede, enviando fotos e notícias todos os dias.',
    mediaSrc: MEDIA_ASSETS.tiaMaryDescansoSuite,
    mediaAlt: 'Cães descansando confortavelmente em caminhas no Hotel da Tia Mary',
    accentColor: '#34D399',
    organicRadius: 'rounded-[1.75rem_3.25rem_1.75rem_3rem]',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="servicos"
      className="relative bg-[#4A2311] text-[#FAF1E2] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
    >
      {/* Subtle organic radial glow accents */}
      <div
        className="absolute top-32 -left-32 w-96 h-96 rounded-full bg-[#E6A95C]/12 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-40 -right-32 w-96 h-96 rounded-full bg-[#0D7A65]/18 blur-3xl pointer-events-none"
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
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#E6A95C]">
            <span>Nossos Serviços</span>
            <Heart className="w-4 h-4 fill-[#E6A95C]/30 text-[#E6A95C]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#FAF1E2]">
            Hospedagem com <span className="text-[#E6A95C]">amor, cuidado e carinho</span>
          </h2>
          <p className="text-base sm:text-lg text-[#FAF1E2]/85 leading-relaxed">
            Cada detalhe pensado para que seu cãozinho se sinta amado, seguro e feliz todos os dias.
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
                    className={`relative overflow-hidden ${service.organicRadius} shadow-2xl bg-[#33170A] group aspect-[16/11] sm:aspect-[4/3] ring-1 ring-[#E6A95C]/15`}
                  >
                    <SmartMedia
                      src={service.mediaSrc}
                      alt={service.mediaAlt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      containerClassName="w-full h-full"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#33170A]/45 via-transparent to-transparent pointer-events-none"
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
                  <div className="flex items-center gap-3 text-sm font-semibold tracking-wide text-[#FAF1E2]/80">
                    <span
                      className="font-display text-lg font-bold tabular-nums"
                      style={{ color: service.accentColor }}
                    >
                      {service.number}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.subtitle}</span>
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.125rem] leading-tight text-[#FAF1E2]">
                    {service.title}
                  </h3>

                  <p className="text-base sm:text-lg text-[#FAF1E2]/85 leading-relaxed max-w-[44ch]">
                    {service.description}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenWhatsApp(service.title)}
                      className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-semibold text-[#E6A95C] hover:text-white transition-colors duration-150 cursor-pointer py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6A95C] rounded-lg"
                    >
                      <span>Consultar sobre {service.title}</span>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/15 group-hover:bg-[#0D7A65] text-white transition-colors duration-150">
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

      {/* Organic Wave into Nosso Espaço */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#FAF1E2" accentLayer accentColor="#E6A95C" />
      </div>
    </section>
  );
};
