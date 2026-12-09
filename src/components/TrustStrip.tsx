import React from 'react';
import { Stethoscope, Syringe, Cpu, Scissors, Home } from 'lucide-react';
import { motion } from 'motion/react';
import { WaveDivider } from './WaveDivider';

const TRUST_ITEMS = [
  {
    icon: Stethoscope,
    title: 'Consultas Domiciliares',
    description: 'Avaliação clínica completa sem tirar seu pet de casa.',
  },
  {
    icon: Syringe,
    title: 'Vacinas e Prevenção',
    description: 'Imunização atualizada e segura para cães e gatos.',
  },
  {
    icon: Cpu,
    title: 'Microchipagem',
    description: 'Identificação eletrônica rápida, segura e definitiva.',
  },
  {
    icon: Scissors,
    title: 'Cirurgias',
    description: 'Procedimentos cirúrgicos com todo cuidado e segurança.',
  },
  {
    icon: Home,
    title: 'Ponta Grossa - PR',
    description: 'Atendimento no conforto do seu lar com hora marcada.',
  },
];

export const TrustStrip: React.FC = () => {
  return (
    <section className="relative bg-[#0E2D1D] text-[#FAF5EB] pt-8 sm:pt-12 pb-16 sm:pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {TRUST_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full border border-[#E2B263]/65 bg-[#E2B263]/15 flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105 group-hover:border-[#E2B263]">
                  <Icon className="w-7 h-7 text-[#E2B263]" strokeWidth={1.7} />
                </div>
                <h2 className="font-display font-semibold text-base sm:text-lg text-[#FAF5EB] mb-1.5">
                  {item.title}
                </h2>
                <p className="text-sm text-[#FAF5EB]/80 leading-relaxed max-w-[26ch]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Organic transition into Warm Parchment Sand */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#EFE1C4" accentLayer accentColor="#E2B263" />
      </div>
    </section>
  );
};
