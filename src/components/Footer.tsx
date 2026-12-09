import React from 'react';
import { Phone, MessageCircle, Instagram, MapPin } from 'lucide-react';
import { AldeiaLogoEmblem } from './AldeiaLogo';

interface FooterProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWhatsApp }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#071A10] text-[#FAF5EB] pt-10 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <AldeiaLogoEmblem size={56} />
              <div>
                <p className="font-display font-bold text-xl text-[#E2B263] leading-tight tracking-tight">
                  Dra. Franciele G. Naumann da Silva
                </p>
                <p className="text-xs font-semibold text-[#FAF5EB]/90 tracking-wide">
                  CRMV/PR 20046 · Veterinária Domiciliar
                </p>
              </div>
            </div>
            <p className="text-sm text-[#FAF5EB]/80 leading-relaxed max-w-[40ch]">
              Consultas, vacinas, microchipagem e cirurgias para cães e gatos no conforto do seu
              lar em Ponta Grossa - PR.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-sm text-[#E2B263] tracking-wide">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF5EB]/85">
              <li>
                <a href="#inicio" className="hover:text-[#E2B263] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#conheca" className="hover:text-[#E2B263] transition-colors">
                  Sobre Mim
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#E2B263] transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#espaco" className="hover:text-[#E2B263] transition-colors">
                  Atendimento Domiciliar
                </a>
              </li>
              <li>
                <a href="#momentos" className="hover:text-[#E2B263] transition-colors">
                  Cuidados
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#E2B263] transition-colors">
                  Depoimentos
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display font-semibold text-sm text-[#E2B263] tracking-wide">
              Contato & Atendimento
            </h3>
            <div className="space-y-3 text-sm text-[#FAF5EB]/85">
              <a
                href="tel:+554299388172"
                className="flex items-center gap-3 hover:text-[#E2B263] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E2B263] shrink-0" />
                <span className="tabular-nums font-medium">(42) 9938-8172</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="flex items-center gap-3 hover:text-[#E2B263] transition-colors cursor-pointer text-left"
              >
                <MessageCircle className="w-4 h-4 text-[#E2B263] shrink-0" />
                <span>WhatsApp · Agendamento Domiciliar</span>
              </button>

              <div className="flex items-center gap-3 text-[#FAF5EB]/85">
                <Instagram className="w-4 h-4 text-[#E2B263] shrink-0" />
                <span>Instagram · @chamaavetpg</span>
              </div>

              <div className="flex items-center gap-3 text-[#FAF5EB]/80">
                <MapPin className="w-4 h-4 text-[#E2B263] shrink-0" />
                <span>Ponta Grossa - PR · Atendimento no lar</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF5EB]/65">
          <p>© {currentYear} chamaavetpg · Dra. Franciele G. Naumann da Silva (CRMV/PR 20046).</p>
          <p>Veterinária domiciliar em Ponta Grossa - PR.</p>
        </div>
      </div>
    </footer>
  );
};
