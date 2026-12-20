import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Truck } from 'lucide-react';
import heroPortImage from '../assets/images/hero_port_containers_1790462884744.jpg';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  return (
    <section id="inicio" className="relative bg-[#141b21] text-white overflow-hidden">
      {/* Background Image with Dark Industrial Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroPortImage}
          alt="Terminal portuário e pátio logístico de containers CBOX Containers"
          className="w-full h-full object-cover object-[62%_center] sm:object-center opacity-90"
          referrerPolicy="no-referrer"
          loading="eager"
          fetchPriority="high"
          decoding="sync"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141b21]/85 via-[#141b21]/55 to-[#141b21]/25" />
        <div className="absolute inset-0 bg-radial at-top-left from-transparent via-transparent to-[#141b21]/45" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="max-w-3xl">
          {/* Category kicker */}
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e12411] mb-4">
            <span className="inline-block w-2.5 h-2.5 bg-[#e12411] rounded-xs"></span>
            <span>Venda de Containers em Todo o Brasil</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-300 font-medium">CBOX Containers</span>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] mb-6 text-balance">
            Venda de Containers com <span className="text-[#e12411]">Qualidade Garantida</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed mb-8 max-w-2xl">
            A CBOX Containers atua no mercado de vendas de containers e atuamos em todo o Brasil. Encontre o container ideal para armazenagem, obras ou projetos especiais.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
            <a
              href="https://wa.me/5527993111694?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20de%20venda%20de%20container."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white bg-[#e12411] hover:bg-[#c01d0c] rounded-md transition-all shadow-lg hover:shadow-[#e12411]/25 active:scale-[0.99] text-center"
            >
              <span>Solicite Orçamento</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#containers"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white bg-[#141b21]/90 hover:bg-[#1f2933] border border-slate-600 hover:border-slate-400 rounded-md transition-all text-center cursor-pointer"
            >
              <span>Ver Containers</span>
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-slate-700/60 text-xs text-slate-300">
            <div className="flex items-center gap-2.5">
              <Truck className="w-5 h-5 text-[#e12411] shrink-0" />
              <div>
                <strong className="block text-white font-semibold">Atuamos em todo o Brasil</strong>
                <span className="text-slate-400">Vitória - ES</span>
              </div>
            </div>


            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#e12411] shrink-0" />
              <div>
                <strong className="block text-white font-semibold">Qualidade Garantida</strong>
                <span className="text-slate-400">Inspeção Completa</span>
              </div>
            </div>



            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#e12411] shrink-0" />
              <div>
                <strong className="block text-white font-semibold">Venda Direta</strong>
                <span className="text-slate-400">Sem Intermediários</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Strategic CTA Bar */}
      <div className="bg-[#0e1318] border-y border-slate-800 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center md:text-left">
            <span className="hidden sm:inline-flex p-2 bg-[#e12411]/10 text-[#e12411] rounded">
              <Truck className="w-5 h-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">
                Venda de containers marítimos e modulares para todo o Brasil
              </p>
              <p className="text-xs text-slate-400">
                Vitória - ES / Atendimento em todo o Brasil.
              </p>
            </div>
          </div>
          <a
            href="https://wa.me/5527993111694?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20de%20container."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#e12411] hover:bg-[#c01d0c] rounded-md transition-all shadow-sm shrink-0 cursor-pointer"
          >
            <span>Solicite Orçamento</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
