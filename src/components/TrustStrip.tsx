import React from 'react';
import { ShieldCheck, Heart, Award, Sparkles, Camera } from 'lucide-react';
import { motion } from 'motion/react';
import { WaveDivider } from './WaveDivider';

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Ambiente Seguro',
    description: 'Supervisionado 24h com atenção e cuidado constantes.',
  },
  {
    icon: Heart,
    title: 'Muito Carinho',
    description: 'Atenção diária e todo o afeto que seu pet merece.',
  },
  {
    icon: Sparkles,
    title: 'Higiene e Conforto',
    description: 'Limpeza contínua e estrutura topo da categoria.',
  },
  {
    icon: Award,
    title: 'Equipe Especializada',
    description: 'Profissionais treinados e apaixonados por cães e gatos.',
  },
  {
    icon: Camera,
    title: 'Fotos e Vídeos Diários',
    description: 'Você acompanha de perto cada momento do seu amigo.',
  },
];

export const TrustStrip: React.FC = () => {
  return (
    <section className="relative bg-[#4E1A74] text-[#FAF5EE] pt-8 sm:pt-12 pb-16 sm:pb-20">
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
                <div className="w-16 h-16 rounded-full border border-[#F6B61D]/65 bg-[#F6B61D]/15 flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105 group-hover:border-[#F6B61D]">
                  <Icon className="w-7 h-7 text-[#F6B61D]" strokeWidth={1.7} />
                </div>
                <h2 className="font-display font-semibold text-base sm:text-lg text-[#FAF5EE] mb-1.5">
                  {item.title}
                </h2>
                <p className="text-sm text-[#FAF5EE]/80 leading-relaxed max-w-[26ch]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Organic transition into Warm Cream */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#FAF5EE" />
      </div>
    </section>
  );
};
