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
  mediaType: 'image' | 'video';
  mediaSrc: string;
  mediaAlt: string;
  accentColor: string;
  organicRadius: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'creche',
    number: '01',
    title: 'Creche & Day Care',
    subtitle: 'Energia positiva todos os dias',
    description:
      'Um espaço seguro e divertido para seu pet gastar energia, socializar e fazer novos amigos com supervisão constante.',
    mediaType: 'image',
    mediaSrc: MEDIA_ASSETS.serviceDaycareSocial,
    mediaAlt: 'Cães brincando ao ar livre na Creche da Amoy',
    accentColor: '#F6B61D',
    organicRadius: 'rounded-[3rem_1.5rem_3.5rem_1.75rem]',
  },
  {
    id: 'hotel',
    number: '02',
    title: 'Hotel & Hospedagem',
    subtitle: 'Descanso tranquilo e acolhedor',
    description:
      'Hospedagem confortável com todo o cuidado, carinho e rotina que seu pet já conhece para noites tranquilas.',
    mediaType: 'image',
    mediaSrc: MEDIA_ASSETS.serviceHospedagemSuite,
    mediaAlt: 'Suíte aconchegante do Hotel na Amoy Creche e Hotel',
    accentColor: '#FACC15',
    organicRadius: 'rounded-[1.75rem_3.5rem_1.5rem_3rem]',
  },
  {
    id: 'banho-tosa',
    number: '03',
    title: 'Banho e Tosa',
    subtitle: 'Higiene completa e bem-estar',
    description:
      'Higiene completa com profissionais qualificados, produtos suaves e muito amor para deixar seu amigo renovado.',
    mediaType: 'image',
    mediaSrc: MEDIA_ASSETS.serviceBanhoTosa,
    mediaAlt: 'Banho e cuidados de higiene na Amoy Creche e Hotel',
    accentColor: '#F6B61D',
    organicRadius: 'rounded-[2.75rem_1.5rem_3rem_2.25rem]',
  },
  {
    id: 'adestramento',
    number: '04',
    title: 'Adestramento & Atividades',
    subtitle: 'Estímulo positivo e equilíbrio',
    description:
      'Atividades educativas e recreação orientada para estimular o desenvolvimento e o comportamento feliz.',
    mediaType: 'image',
    mediaSrc: MEDIA_ASSETS.serviceAdestramento,
    mediaAlt: 'Sessão de adestramento positivo no jardim da Amoy',
    accentColor: '#FACC15',
    organicRadius: 'rounded-[1.75rem_3.25rem_1.75rem_3rem]',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="servicos"
      className="relative bg-[#4E1A74] text-[#FAF5EE] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
    >
      {/* Subtle organic radial glow accents */}
      <div
        className="absolute top-32 -left-32 w-96 h-96 rounded-full bg-[#F6B61D]/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-40 -right-32 w-96 h-96 rounded-full bg-[#6B259E]/35 blur-3xl pointer-events-none"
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
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#F6B61D]">
            <span>Nossos Serviços</span>
            <Heart className="w-4 h-4 fill-[#F6B61D]/30 text-[#F6B61D]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#FAF5EE]">
            Tudo o que <span className="text-[#F6B61D]">seu pet</span> precisa em um só lugar
          </h2>
          <p className="text-base sm:text-lg text-[#FAF5EE]/85 leading-relaxed">
            Experiências pensadas com respeito ao ritmo, à alegria e ao conforto de cada hóspede.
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
                    className={`relative overflow-hidden ${service.organicRadius} shadow-2xl bg-[#361054] group aspect-[16/11] sm:aspect-[4/3] ring-1 ring-white/10`}
                  >
                    {service.mediaType === 'video' ? (
                      <video
                        src={service.mediaSrc}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        aria-label={service.mediaAlt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <SmartMedia
                        src={service.mediaSrc}
                        alt={service.mediaAlt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        containerClassName="w-full h-full"
                      />
                    )}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#361054]/50 via-transparent to-transparent pointer-events-none"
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
                  <div className="flex items-center gap-3 text-sm font-semibold tracking-wide text-[#FAF5EE]/80">
                    <span
                      className="font-display text-lg font-bold tabular-nums"
                      style={{ color: service.accentColor }}
                    >
                      {service.number}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.subtitle}</span>
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.125rem] leading-tight text-[#FAF5EE]">
                    {service.title}
                  </h3>

                  <p className="text-base sm:text-lg text-[#FAF5EE]/85 leading-relaxed max-w-[44ch]">
                    {service.description}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenWhatsApp(service.title)}
                      className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-semibold text-[#F6B61D] hover:text-white transition-colors duration-150 cursor-pointer py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B61D] rounded-lg"
                    >
                      <span>Saiba mais sobre {service.title}</span>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/15 group-hover:bg-[#F6B61D] group-hover:text-[#2B0E42] text-white transition-colors duration-150">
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
        <WaveDivider fill="#FAF5EE" />
      </div>
    </section>
  );
};
