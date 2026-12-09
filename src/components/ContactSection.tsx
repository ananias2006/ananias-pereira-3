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
      className="relative bg-[#E5D2AC] text-[#0E291A] pt-12 sm:pt-16 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Happy Dog & Cat Visual Framed in Organic Forest/Parchment Backdrop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <div
                className="absolute -inset-3 bg-[#E2B263] rounded-[3.25rem_2.25rem_3.75rem_2.5rem] rotate-2 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-1 bg-[#0E2D1D] rounded-[3rem_2rem_3.5rem_2.25rem] -rotate-2 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2.75rem_1.75rem_3.25rem_2rem] aspect-[4/3] shadow-2xl bg-[#0E2D1D]">
                <SmartMedia
                  src={MEDIA_ASSETS.contactPetsHome}
                  alt="Cão Golden Retriever e gato descansando tranquilos no sofá de casa"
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
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[3rem] leading-[1.08] text-[#0E291A]">
              Atendimento veterinário no conforto do seu lar.
            </h2>

            <p className="text-base sm:text-xl text-[#3C5345] font-medium leading-relaxed max-w-[48ch] mx-auto lg:mx-0">
              Agende consultas, vacinas, microchipagem ou cirurgias em Ponta Grossa - PR com a
              Dra. Franciele G. Naumann da Silva (CRMV/PR 20046).
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-2">
              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#134229] hover:bg-[#071A10] text-[#FAF5EB] font-bold text-sm sm:text-base tracking-wide rounded-full shadow-xl transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E2D1D]"
              >
                <MessageCircle className="w-5 h-5 text-[#E2B263]" />
                <span>CHAMAR NO WHATSAPP</span>
              </button>

              <a
                href="tel:+554299388172"
                className="inline-flex items-center gap-2.5 text-base sm:text-lg font-bold text-[#0E291A] hover:text-[#134229] transition-colors py-2 whitespace-nowrap"
              >
                <Phone className="w-5 h-5 text-[#134229]" />
                <span className="tabular-nums">(42) 9938-8172</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Organic Wave into Footer */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#071A10" accentLayer accentColor="#0E2D1D" />
      </div>
    </section>
  );
};
