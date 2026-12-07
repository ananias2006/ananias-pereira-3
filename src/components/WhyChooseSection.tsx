import React from 'react';
import { motion } from 'motion/react';
import { Home, UserCheck, Sun, ShieldCheck, HeartHandshake, Camera } from 'lucide-react';

const DIFFERENTIALS = [
  {
    icon: Home,
    title: 'Ambiente familiar e acolhedor',
    description:
      'Seu cãozinho fica dentro de casa, cercado de conforto, carinho e tranquilidade desde a chegada.',
  },
  {
    icon: UserCheck,
    title: 'Atenção individualizada',
    description:
      'Respeitamos a personalidade, o porte, a idade e as preferências particulares de cada cão.',
  },
  {
    icon: Sun,
    title: 'Lazer e socialização segura',
    description:
      'Brincadeiras monitoradas no quintal e momentos de alegria equilibrados com descanso.',
  },
  {
    icon: ShieldCheck,
    title: 'Segurança em tempo integral',
    description:
      'Áreas protegidas, pisos seguros e supervisão atenta para você viajar com total tranquilidade.',
  },
  {
    icon: HeartHandshake,
    title: 'Carinho em cada detalhe',
    description:
      'Acompanhamos cada refeição, passeio, medicação e soneca com dedicação verdadeira.',
  },
  {
    icon: Camera,
    title: 'Notícias e fotos diárias',
    description:
      'Enviamos atualizações pelo WhatsApp para você ver de perto como seu melhor amigo está feliz.',
  },
];

export const WhyChooseSection: React.FC = () => {
  return (
    <section className="relative bg-[#F3DFC1]/75 text-[#33170A] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14 sm:mb-18 space-y-3"
        >
          <span className="inline-block text-sm font-semibold tracking-wide text-[#9E4F1A]">
            Por que escolher o Hotel da Tia Mary?
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#33170A]">
            Um lar cheio de carinho{' '}
            <span className="text-[#0D7A65]">para seu cãozinho se sentir em casa.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {DIFFERENTIALS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col items-start pt-6 border-t border-[#33170A]/12"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#4A2311] text-[#E6A95C] flex items-center justify-center mb-5 transition-transform duration-200 group-hover:-translate-y-1 group-hover:bg-[#0D7A65] group-hover:text-white">
                  <Icon className="w-6 h-6" strokeWidth={1.7} />
                </div>
                <h3 className="font-display font-bold text-xl text-[#33170A] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#6B4A35] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
