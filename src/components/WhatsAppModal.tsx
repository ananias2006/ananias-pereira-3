import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle, Check, Copy, PawPrint } from 'lucide-react';
import { AldeiaLogoEmblem } from './AldeiaLogo';

interface WhatsAppModalProps {
  isOpen: boolean;
  presetService?: string;
  onClose: () => void;
}

const PET_SIZES = [
  'Pequeno (até 10kg)',
  'Médio (10 a 25kg)',
  'Grande (25 a 40kg)',
  'Gigante (+40kg)',
];

const SERVICES_LIST = [
  'Hospedagem Familiar',
  'Recreação & Diária',
  'Banho e Cuidado',
  'Rotina & Acompanhamento',
  'Conhecer o Espaço',
  'Enviar Depoimento',
];

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({
  isOpen,
  presetService,
  onClose,
}) => {
  const [tutorName, setTutorName] = useState('');
  const [petName, setPetName] = useState('');
  const [petSize, setPetSize] = useState('Médio (10 a 25kg)');
  const [service, setService] = useState('Hospedagem Familiar');
  const [vaccinesStatus, setVaccinesStatus] = useState('Sim, vacinas em dia');
  const [needsMedication, setNeedsMedication] = useState<'Não' | 'Sim'>('Não');
  const [medicationDetails, setMedicationDetails] = useState('');
  const [observations, setObservations] = useState('');
  const [errors, setErrors] = useState<{ tutorName?: string; petName?: string }>({});
  const [sentConfirmation, setSentConfirmation] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (presetService) {
      setService(presetService);
    }
  }, [presetService]);

  useEffect(() => {
    if (!isOpen) return;
    setSentConfirmation(false);
    setCopied(false);
    setErrors({});

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const buildWhatsAppMessage = () => {
    const lines = [
      'Olá, Tia Mary! Gostaria de saber sobre a hospedagem para o meu cãozinho.',
      '',
      `*Tutor(a):* ${tutorName.trim()}`,
      `*Nome do cão:* ${petName.trim()}`,
      `*Porte:* ${petSize}`,
      `*Interesse:* ${service}`,
      `*Vacinas:* ${vaccinesStatus}`,
      `*Medicação:* ${
        needsMedication === 'Sim'
          ? `Sim${medicationDetails.trim() ? ` — ${medicationDetails.trim()}` : ''}`
          : 'Não precisa tomar remédio'
      }`,
    ];

    if (observations.trim()) {
      lines.push(`*Observações:* ${observations.trim()}`);
    }

    return lines.join('\n');
  };

  const isFormValid = tutorName.trim().length > 0 && petName.trim().length > 0;
  const whatsappUrl = `https://wa.me/5543999300974?text=${encodeURIComponent(
    buildWhatsAppMessage()
  )}`;

  const handleValidateAttempt = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const nextErrors: { tutorName?: string; petName?: string } = {};
    if (!tutorName.trim()) {
      nextErrors.tutorName = 'Informe o seu nome para continuarmos.';
    }
    if (!petName.trim()) {
      nextErrors.petName = 'Informe o nome do seu cãozinho.';
    }

    if (Object.keys(nextErrors).length > 0) {
      e.preventDefault();
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSentConfirmation(true);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#33170A]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#FAF1E2] text-[#33170A] rounded-[2rem] shadow-2xl overflow-hidden my-auto border border-[#33170A]/10"
          >
            {/* Modal Header */}
            <div className="bg-[#4A2311] text-[#FAF1E2] px-6 sm:px-8 py-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <AldeiaLogoEmblem size={44} />
                <div>
                  <h2
                    id="whatsapp-modal-title"
                    className="font-display font-bold text-lg sm:text-xl leading-tight"
                  >
                    Hotel da Tia Mary · WhatsApp
                  </h2>
                  <p className="text-xs sm:text-sm text-[#FAF1E2]/80">
                    Conte um pouco sobre seu melhor amigo antes de iniciarmos a conversa
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar formulário"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#0D7A65] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Body */}
            <div className="p-6 sm:p-8 max-h-[78vh] overflow-y-auto space-y-5">
              {/* Row 1: Tutor Name & Pet Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="tutor-name"
                    className="block text-sm font-semibold text-[#33170A] mb-1.5"
                  >
                    Seu nome *
                  </label>
                  <input
                    id="tutor-name"
                    type="text"
                    value={tutorName}
                    onChange={(e) => {
                      setTutorName(e.target.value);
                      if (errors.tutorName) setErrors((prev) => ({ ...prev, tutorName: undefined }));
                    }}
                    placeholder="Ex.: Mariana Silva"
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#33170A] placeholder:text-[#6B4A35]/55 focus:outline-none focus:ring-2 focus:ring-[#0D7A65] ${
                      errors.tutorName ? 'border-[#9E4F1A]' : 'border-[#33170A]/15'
                    }`}
                  />
                  {errors.tutorName && (
                    <p className="mt-1 text-xs font-medium text-[#9E4F1A]">{errors.tutorName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="pet-name"
                    className="block text-sm font-semibold text-[#33170A] mb-1.5"
                  >
                    Nome do cãozinho *
                  </label>
                  <input
                    id="pet-name"
                    type="text"
                    value={petName}
                    onChange={(e) => {
                      setPetName(e.target.value);
                      if (errors.petName) setErrors((prev) => ({ ...prev, petName: undefined }));
                    }}
                    placeholder="Ex.: Thor, Mel..."
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#33170A] placeholder:text-[#6B4A35]/55 focus:outline-none focus:ring-2 focus:ring-[#0D7A65] ${
                      errors.petName ? 'border-[#9E4F1A]' : 'border-[#33170A]/15'
                    }`}
                  />
                  {errors.petName && (
                    <p className="mt-1 text-xs font-medium text-[#9E4F1A]">{errors.petName}</p>
                  )}
                </div>
              </div>

              {/* Row 2: Service */}
              <div>
                <label
                  htmlFor="service-select"
                  className="block text-sm font-semibold text-[#33170A] mb-1.5"
                >
                  Serviço de interesse
                </label>
                <select
                  id="service-select"
                  value={
                    SERVICES_LIST.includes(service) || service.startsWith('Conhecer:')
                      ? service
                      : 'Hospedagem Familiar'
                  }
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#33170A]/15 text-sm text-[#33170A] focus:outline-none focus:ring-2 focus:ring-[#0D7A65]"
                >
                  {service.startsWith('Conhecer:') && (
                    <option value={service}>{service}</option>
                  )}
                  {SERVICES_LIST.map((srv) => (
                    <option key={srv} value={srv}>
                      {srv}
                    </option>
                  ))}
                </select>
              </div>

              {/* Row 3: Pet Size */}
              <div>
                <span className="block text-sm font-semibold text-[#33170A] mb-1.5">
                  Porte do cãozinho
                </span>
                <div className="flex flex-wrap gap-2">
                  {PET_SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setPetSize(size)}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                        petSize === size
                          ? 'bg-[#4A2311] text-white border-[#4A2311]'
                          : 'bg-white text-[#33170A]/80 border-[#33170A]/15 hover:border-[#0D7A65]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 4: Vaccines & Medications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <span className="block text-sm font-semibold text-[#33170A] mb-1.5">
                    Vacinas em dia?
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {['Sim, vacinas em dia', 'Em atualização / Dúvida'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setVaccinesStatus(status)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          vaccinesStatus === status
                            ? 'bg-[#0D7A65]/15 border-[#0D7A65] text-[#095E4E]'
                            : 'bg-white border-[#33170A]/15 text-[#6B4A35]'
                        }`}
                      >
                        {status === 'Sim, vacinas em dia' ? 'Sim, em dia' : 'Em atualização'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#33170A] mb-1.5">
                    Precisa tomar algum remédio?
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Não', 'Sim'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setNeedsMedication(opt)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          needsMedication === opt
                            ? 'bg-[#0D7A65]/15 border-[#0D7A65] text-[#095E4E]'
                            : 'bg-white border-[#33170A]/15 text-[#6B4A35]'
                        }`}
                      >
                        {opt === 'Sim' ? 'Sim, usa medicação' : 'Não precisa'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Conditional Medication Input */}
              {needsMedication === 'Sim' && (
                <div>
                  <label
                    htmlFor="medication-details"
                    className="block text-sm font-semibold text-[#33170A] mb-1.5"
                  >
                    Qual remédio e horários?
                  </label>
                  <input
                    id="medication-details"
                    type="text"
                    value={medicationDetails}
                    onChange={(e) => setMedicationDetails(e.target.value)}
                    placeholder="Ex.: Nome da medicação, dose e horário"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#0D7A65]/45 text-sm text-[#33170A] placeholder:text-[#6B4A35]/55 focus:outline-none focus:ring-2 focus:ring-[#0D7A65]"
                  />
                </div>
              )}

              {/* Row 5: Observations */}
              <div>
                <label
                  htmlFor="pet-observations"
                  className="block text-sm font-semibold text-[#33170A] mb-1.5"
                >
                  Alguma observação especial?
                </label>
                <textarea
                  id="pet-observations"
                  rows={3}
                  value={observations}
                  onChange={(e) => setObservations(e.target.value)}
                  placeholder="Ex.: Rotina alimentar, alergias, temperamento com outros cães, datas desejadas..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#33170A]/15 text-sm text-[#33170A] placeholder:text-[#6B4A35]/55 focus:outline-none focus:ring-2 focus:ring-[#0D7A65] resize-none"
                />
              </div>

              {/* Confirmation notice if user already clicked */}
              {sentConfirmation && isFormValid && (
                <div className="p-4 rounded-2xl bg-[#E6A95C]/20 border border-[#9E4F1A]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4A2311]">
                    <PawPrint className="w-4 h-4 text-[#0D7A65] shrink-0 mt-0.5" />
                    <span>
                      Mensagem pronta para envio ao WhatsApp <strong>(43) 99930-0974</strong>.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-xs font-semibold text-[#4A2311] border border-[#33170A]/15 hover:bg-[#F3DFC1] transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#0D7A65]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copiado!' : 'Copiar texto'}</span>
                  </button>
                </div>
              )}

              {/* Submit / Direct WhatsApp Link */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-[#6B4A35]">
                  Atendimento direto no WhatsApp: <strong className="tabular-nums">(43) 99930-0974</strong>
                </p>
                <a
                  href={isFormValid ? whatsappUrl : '#whatsapp-enviar'}
                  target={isFormValid ? '_blank' : undefined}
                  rel={isFormValid ? 'noopener noreferrer' : undefined}
                  onClick={handleValidateAttempt}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#0D7A65] hover:bg-[#095E4E] text-white font-bold text-sm sm:text-base rounded-full shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5 text-[#E6A95C]" />
                  <span>Enviar no WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
