import React from 'react';
import { motion } from 'motion/react';
import { Home, HeartHandshake, ShieldCheck, Syringe, Clock, Stethoscope } from 'lucide-react';

const DIFFERENTIALS = [
  {
    icon: Home,
    title: 'Zero estresse de transporte',
    description:
      'Ideal para gatos, cães idosos ou ansiosos: o atendimento acontece onde seu pet já se sente seguro.',
  },
  {
    icon: Stethoscope,
    title: 'Atenção calma e individual',
    description:
      'Consulta sem pressa, observando o comportamento real e o ambiente do seu cão ou gato em casa.',
  },
  {
    icon: ShieldCheck,
    title: 'Menor risco de contágio',
    description:
      'Sem contato em salas de espera, protegendo filhotes ainda sem esquema vacinal completo e pets sensíveis.',
  },
  {
    icon: Syringe,
    title: 'Vacinas e microchipagem no lar',
    description:
      'Prevenção completa e identificação eletrônica realizadas com delicadeza e segurança.',
  },
  {
    icon: Clock,
    title: 'Comodidade para sua rotina',
    description:
      'Atendimento agendado em Ponta Grossa - PR no horário que melhor se adapta à sua família.',
  },
  {
    icon: HeartHandshake,
    title: 'Carinho que se vê em cada detalhe',
    description:
      'Cuidado humano, transparente e próximo em todas as etapas da saúde do seu melhor amigo.',
  },
];

export const WhyChooseSection: React.FC = () => {
  return (
    <section className="relative bg-[#E5D2AC]/75 text-[#0E291A] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14 sm:mb-18 space-y-3"
        >
          <span className="inline-block text-sm font-semibold tracking-wide text-[#134229]">
            Por que escolher atendimento domiciliar?
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#0E291A]">
            Cuidar é o que nos move.{' '}
            <span className="text-[#134229]">Conforto e saúde para seu pet em casa.</span>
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
                className="group flex flex-col items-start pt-6 border-t border-[#0E291A]/15"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#0E2D1D] text-[#E2B263] flex items-center justify-center mb-5 transition-transform duration-200 group-hover:-translate-y-1 group-hover:bg-[#134229]">
                  <Icon className="w-6 h-6" strokeWidth={1.7} />
                </div>
                <h3 className="font-display font-bold text-xl text-[#0E291A] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#3C5345] leading-relaxed">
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
