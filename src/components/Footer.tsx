import React from 'react';
import { Phone, MessageCircle, Heart } from 'lucide-react';
import { AldeiaLogoEmblem } from './AldeiaLogo';

interface FooterProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWhatsApp }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#33170A] text-[#FAF1E2] pt-10 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <AldeiaLogoEmblem size={56} />
              <div>
                <p className="font-display font-bold text-2xl text-[#E6A95C] leading-tight tracking-tight">
                  Hotel da Tia Mary
                </p>
                <p className="text-xs font-semibold text-[#FAF1E2]/90 tracking-wide">
                  Hospedagem para Cães
                </p>
              </div>
            </div>
            <p className="text-sm text-[#FAF1E2]/80 leading-relaxed max-w-[38ch]">
              Um lar cheio de carinho para o seu melhor amigo. Hospedagem com amor, cuidado, atenção
              individual e conforto como em casa.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-sm text-[#E6A95C] tracking-wide">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF1E2]/85">
              <li>
                <a href="#inicio" className="hover:text-[#E6A95C] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#conheca" className="hover:text-[#E6A95C] transition-colors">
                  Sobre a Tia Mary
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#E6A95C] transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#espaco" className="hover:text-[#E6A95C] transition-colors">
                  Nosso Espaço
                </a>
              </li>
              <li>
                <a href="#momentos" className="hover:text-[#E6A95C] transition-colors">
                  Momentos Especiais
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#E6A95C] transition-colors">
                  Depoimentos
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display font-semibold text-sm text-[#E6A95C] tracking-wide">
              Contato Direto
            </h3>
            <div className="space-y-3 text-sm text-[#FAF1E2]/85">
              <a
                href="tel:+5543999300974"
                className="flex items-center gap-3 hover:text-[#E6A95C] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E6A95C] shrink-0" />
                <span className="tabular-nums font-medium">(43) 99930-0974</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="flex items-center gap-3 hover:text-[#E6A95C] transition-colors cursor-pointer text-left"
              >
                <MessageCircle className="w-4 h-4 text-[#34D399] shrink-0" />
                <span>WhatsApp · Atendimento Personalizado</span>
              </button>

              <div className="flex items-center gap-3 text-[#FAF1E2]/80">
                <Heart className="w-4 h-4 text-[#E6A95C] shrink-0" />
                <span>Hospedagem Familiar para Cães</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF1E2]/65">
          <p>© {currentYear} Hotel da Tia Mary. Todos os direitos reservados.</p>
          <p>Hospedagem com amor, cuidado e carinho.</p>
        </div>
      </div>
    </footer>
  );
};
