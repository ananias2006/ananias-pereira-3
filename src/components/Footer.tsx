import React from 'react';
import { Phone, MessageCircle, Instagram } from 'lucide-react';
import { AldeiaLogoEmblem } from './AldeiaLogo';

interface FooterProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWhatsApp }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#361054] text-[#FAF5EE] pt-10 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <AldeiaLogoEmblem size={56} />
              <div>
                <p className="font-display font-bold text-2xl text-[#F6B61D] leading-tight tracking-tight">
                  AMOY
                </p>
                <p className="text-xs font-semibold text-[#FAF5EE] tracking-wide">
                  Creche e Hotel
                </p>
              </div>
            </div>
            <p className="text-sm text-[#FAF5EE]/80 leading-relaxed max-w-[38ch]">
              Cuidamos do seu pet como se fosse da nossa família, com segurança, diversão e amor
              todos os dias.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-sm text-[#F6B61D] tracking-wide">
              Links Rápidos
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF5EE]/85">
              <li>
                <a href="#inicio" className="hover:text-[#F6B61D] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#conheca" className="hover:text-[#F6B61D] transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#F6B61D] transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#espaco" className="hover:text-[#F6B61D] transition-colors">
                  Nossa Estrutura
                </a>
              </li>
              <li>
                <a href="#momentos" className="hover:text-[#F6B61D] transition-colors">
                  Galeria
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#F6B61D] transition-colors">
                  Depoimentos
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display font-semibold text-sm text-[#F6B61D] tracking-wide">
              Contato & Redes
            </h3>
            <div className="space-y-3 text-sm text-[#FAF5EE]/85">
              <a
                href="tel:+554192923282"
                className="flex items-center gap-3 hover:text-[#F6B61D] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F6B61D] shrink-0" />
                <span className="tabular-nums font-medium">(41) 9292-3282</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="flex items-center gap-3 hover:text-[#F6B61D] transition-colors cursor-pointer text-left"
              >
                <MessageCircle className="w-4 h-4 text-[#F6B61D] shrink-0" />
                <span>WhatsApp · Fale Conosco</span>
              </button>

              <div className="flex items-center gap-3 text-[#FAF5EE]/80">
                <Instagram className="w-4 h-4 text-[#F6B61D] shrink-0" />
                <span>Instagram · @amoycrechehotel</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF5EE]/65">
          <p>© {currentYear} Amoy Creche e Hotel. Todos os direitos reservados.</p>
          <p>Cuidado, diversão e amor para cães e gatos.</p>
        </div>
      </div>
    </footer>
  );
};
