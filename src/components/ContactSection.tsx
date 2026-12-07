import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Phone } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

interface ContactSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="contato"
      className="relative bg-[#9E4F1A] text-white pt-12 sm:pt-16 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Happy Dogs Visual Framed in Organic Honey/Chocolate Backdrop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <div
                className="absolute -inset-3 bg-[#E6A95C] rounded-[3.25rem_2.25rem_3.75rem_2.5rem] rotate-2 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-1 bg-[#4A2311] rounded-[3rem_2rem_3.5rem_2.25rem] -rotate-2 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2.75rem_1.75rem_3.25rem_2rem] aspect-[4/3] shadow-2xl bg-[#4A2311]">
                <SmartMedia
                  src={MEDIA_ASSETS.tiaMaryContatoCaes}
                  alt="Golden Retriever e Corgi sorrindo juntos no sofá do Hotel da Tia Mary"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  containerClassName="w-full h-full"
                />
              </div>
            </div>
          </motion.div>

          {/* CTA Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[3rem] leading-[1.08] text-white">
              Um lar cheio de carinho para o seu melhor amigo.
            </h2>

            <p className="text-base sm:text-xl text-[#FAF1E2] leading-relaxed max-w-[48ch] mx-auto lg:mx-0">
              Fale com a Tia Mary pelo WhatsApp e garanta a reserva do seu cãozinho.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-2">
              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#0D7A65] hover:bg-[#095E4E] text-white font-bold text-sm sm:text-base tracking-wide rounded-full shadow-xl transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF1E2]"
              >
                <MessageCircle className="w-5 h-5 text-[#E6A95C]" />
                <span>FALAR PELO WHATSAPP</span>
              </button>

              <a
                href="tel:+5543999300974"
                className="inline-flex items-center gap-2.5 text-base sm:text-lg font-bold text-white hover:text-[#FAF1E2] transition-colors py-2 whitespace-nowrap"
              >
                <Phone className="w-5 h-5 text-[#E6A95C]" />
                <span className="tabular-nums">(43) 99930-0974</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Organic Wave into Footer */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#33170A" accentLayer accentColor="#4A2311" />
      </div>
    </section>
  );
};
