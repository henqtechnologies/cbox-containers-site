import React from 'react';
import { Logo } from './Logo';
import { Mail, MapPin, MessageCircle, ArrowRight, Instagram, Facebook } from 'lucide-react';

interface FooterProps {
  onOpenQuoteModal: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const whatsappUrl = "https://wa.me/5527993111694?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20de%20container.";

  return (
    <footer className="bg-[#0e1318] text-slate-300 border-t border-slate-800">
      {/* Pre-footer Strategic CTA Strip */}
      <div className="bg-[#141b21] border-b border-slate-800 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="font-heading text-2xl font-bold text-white mb-1">
              Pronto para comprar seu container com quem entende do assunto?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              A CBOX Containers atua no mercado de vendas de containers e atuamos em todo o Brasil. Trabalhamos
              com os principais modelos. Quer construir, montar um escritório, ou qualquer tipo de estrutura modular.
              Entre em contato e SOLICITE SEU ORÇAMENTO.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#e12411] hover:bg-[#c01d0c] rounded-md transition-all shadow-md shrink-0 cursor-pointer"
          >
            <span>Solicite Orçamento</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Corporate Overview */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-start">
              <Logo variant="vertical" theme="light" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pr-4">
              A CBOX Containers atua no mercado de vendas de containers e atuamos em todo o Brasil.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com/cboxcontainersvendas/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da CBOX Containers"
                title="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#141b21] border border-slate-800 text-slate-300 hover:text-white hover:border-[#e12411] hover:bg-[#e12411] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61595759740590&locale=pt_BR"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook da CBOX Containers"
                title="Facebook"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#141b21] border border-slate-800 text-slate-300 hover:text-white hover:border-[#e12411] hover:bg-[#e12411] transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#containers" className="hover:text-white transition-colors">
                  Containers
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-white transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-white transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Products Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white">
              Modelos de Containers
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>Container Dry (20' e 40' pés)</li>
              <li>Container Reefer (Refrigerado)</li>
              <li>Container High Cube (40' HC)</li>

            </ul>
          </div>

          {/* Contact and Operational Logistics */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white">
              Canais de Atendimento
            </h4>
            <div className="space-y-3 text-slate-300">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-500 fill-current shrink-0" />
                <div className="flex flex-col items-start gap-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 transition-colors"
                  >
                    WhatsApp (orçamento): +55 27 99311-1694
                  </a>
                  <a
                    href="https://wa.me/5527998130287"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 transition-colors"
                  >
                    Telefone alternativo: +55 27 99813-0287
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#e12411] shrink-0" />
                <a href="mailto:cboxcontainersadm@gmail.com" className="hover:text-white transition-colors">
                  cboxcontainersadm@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2 pt-1 text-slate-400">
                <MapPin className="w-4 h-4 text-[#e12411] shrink-0 mt-0.5" />
                <span>
                  Vitória - ES/Atendimento em todo o Brasil
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-[11px] text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © 2026 CBOX Containers. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-400">
            <a
              href="/politica-de-privacidade.html"
              className="hover:text-white underline underline-offset-2 transition-colors"
            >
              Política de Privacidade
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/aviso-de-privacidade.html"
              className="hover:text-white underline underline-offset-2 transition-colors"
            >
              Aviso de Privacidade
            </a>
            <span aria-hidden="true">·</span>
            <span>Atendimento em Todo o Brasil</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
