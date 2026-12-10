import React, { useId } from 'react';
import { Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { QuoteForm } from './QuoteForm';

interface ContactSectionProps {
  initialContainerType?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialContainerType }) => {
  const formHeadingId = useId();

  return (
    <section id="contato" className="py-20 lg:py-24 bg-[#141b21] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e12411] mb-2">
            <span>Atendimento Rápido e Direto</span>
            <span className="text-slate-500">·</span>
            <span className="text-slate-300">CBOX Containers</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Solicite seu Orçamento
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Preencha o formulário abaixo ou fale diretamente com nossa equipe comercial para cotar seu container com entrega em todo o Brasil.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Formulário Simples de Contato / Orçamento */}
          <div className="md:col-span-7 bg-white text-[#141b21] rounded-lg p-6 sm:p-10 shadow-xl border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#e12411] block mb-1.5">
                  Orçamento Rápido
                </span>
                <h3 id={formHeadingId} className="font-heading text-2xl font-extrabold text-[#141b21]">
                  Envie seus dados
                </h3>
              </div>

              <QuoteForm
                headingId={formHeadingId}
                initialContainerType={initialContainerType}
              />
            </div>
          </div>

          {/* Canais de Atendimento Info Box */}
          <div className="md:col-span-5 bg-[#1a232b] rounded-lg p-8 border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="font-heading text-xl font-bold text-white border-b border-slate-700 pb-4 mb-6">
                Canais de Atendimento
              </h3>

              <div className="space-y-6 text-sm text-slate-300">
                {/* WhatsApp Comercial (+5527993111694) */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-emerald-500/10 text-emerald-500 rounded mt-0.5">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="block text-white font-semibold mb-1">WhatsApp Comercial</strong>
                    <div className="flex flex-col items-start gap-1">
                      <a
                        href="https://wa.me/5527998130287?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-300 hover:text-emerald-400 underline transition-colors py-0.5"
                      >
                        (27) 99813-0287
                      </a>
                      <a
                        href="https://wa.me/5527993111694?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-300 hover:text-emerald-400 underline transition-colors py-0.5"
                      >
                        (27) 99311-1694
                      </a>

                    </div>
                  </div>
                </div>

                {/* Email (comercial@cboxcontainers.com.br) */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-[#e12411]/10 text-[#e12411] rounded mt-0.5">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="block text-white font-semibold mb-0.5">E-mail Comercial</strong>
                    <a
                      href="mailto:comercial@cboxcontainers.com.br"
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      cboxcontainersadm@gmail.com
                    </a>
                  </div>
                </div>

                {/* Endereço (Arraial do Cabo - RJ/Atendimento em todo o Brasil) */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-[#e12411]/10 text-[#e12411] rounded mt-0.5">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="block text-white font-semibold mb-0.5">Localização e Cobertura</strong>
                    <span>Vitória - ES / Atendimento em todo o Brasil</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Garantia de Qualidade CBOX Containers */}
            <div className="mt-8 pt-4 border-t border-slate-800 text-xs text-slate-300 space-y-2">
              <div className="flex items-center gap-2 text-[#e12411] font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Garantia de Qualidade CBOX Containers</span>
              </div>
              <p className="leading-relaxed text-slate-400">
                Containers inspecionados com laudo técnico e entrega com logística para todo o Brasil.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
