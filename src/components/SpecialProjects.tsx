import React from 'react';
import { SPECIAL_PROJECTS } from '../data/products';
import { ArrowRight, CheckCircle2, Clock, Sparkles, Compass, Shield, Wrench } from 'lucide-react';

interface SpecialProjectsProps {
  onOpenQuoteModal: (projectType?: string) => void;
}

export const SpecialProjects: React.FC<SpecialProjectsProps> = ({ onOpenQuoteModal }) => {
  return (
    <section id="projetos" className="py-20 lg:py-28 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e12411] mb-2">
              <Compass className="w-4 h-4 text-[#e12411]" />
              <span>Construção Modular Inteligente</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#141b21] tracking-tight mb-4 text-balance">
              Containers para Construção Civil e Arquitetura
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Soluções em containers modulares para construção civil com mobilidade, rapidez e redução de custos. Transformamos estruturas robustas de aço Corten em espaços habitacionais e comerciais com design contemporâneo e sustentável.
            </p>
          </div>

          {/* Key Differentiator Callout Box */}
          <div className="lg:max-w-md bg-slate-50 border border-slate-200 rounded-lg p-5">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-[#e12411]/10 text-[#e12411] rounded-md shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-sm font-bold text-[#141b21] mb-1">
                  Diferencial CBOX Engenharia
                </strong>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Acompanhamento da obra até a finalização com parceiros arquitetos e engenheiros civis especializados. Projetos entregues com laudo elétrico, hidrossanitário e isolamento termoacústico certificado.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Showcase Banner */}
        <div className="relative rounded-xl overflow-hidden mb-14 border border-slate-200 shadow-sm bg-[#141b21]">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px]">
            <div className="lg:col-span-7 relative min-h-[260px] lg:min-h-full">
              <img
                src="/src/assets/images/modular_container_project_1790462913587.jpg"
                alt="Projeto de arquitetura modular em container CBOX"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black/60 via-transparent to-transparent" />
            </div>

            <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-center text-white">
              <span className="text-xs font-bold uppercase tracking-wider text-[#e12411] mb-2">
                Construção Off-Site Ágil
              </span>
              <h3 className="font-heading text-2xl font-bold text-white mb-3">
                Até 40% de economia e obra entregue em semanas
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-6 leading-relaxed">
                Fabricação 100% industrializada e controlada em fábrica, livre de intempéries, desperdício de materiais e atrasos comuns da alvenaria tradicional.
              </p>

              <div className="space-y-2.5 text-xs text-slate-200 mb-8">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#e12411] shrink-0" />
                  <span>Isolamento térmico e acústico com lã de rocha de alta densidade</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#e12411] shrink-0" />
                  <span>Instalações elétricas em conformidade com NBR 5410</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#e12411] shrink-0" />
                  <span>Estrutura autoportante, empilhável e totalmente relocalizável</span>
                </div>
              </div>

              <div>
                <button
                  onClick={() => onOpenQuoteModal('Projeto Especial de Construção Civil')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#e12411] hover:bg-[#c01d0c] rounded-md transition-all shadow-sm cursor-pointer"
                >
                  <span>Quero um Projeto Especial</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Modular Applications Grid */}
        <div className="mb-14">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-6">
            Aplicações Modulares Prontas e Customizadas
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPECIAL_PROJECTS.map((project) => (
              <div
                key={project.id}
                className="bg-[#f8f9fa] rounded-lg border border-slate-200 p-6 flex flex-col hover:border-slate-300 transition-all hover:bg-slate-50"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h4 className="font-heading font-bold text-lg text-[#141b21]">
                    {project.title}
                  </h4>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 shrink-0 font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#e12411]" />
                    <span>{project.leadTime}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 mb-5 leading-relaxed">
                  {project.description}
                </p>

                <ul className="space-y-2 text-xs text-slate-700 mb-6 mt-auto">
                  {project.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e12411] mt-1.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onOpenQuoteModal(`Projeto: ${project.title}`)}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-bold uppercase tracking-wider text-[#141b21] bg-white hover:bg-[#141b21] hover:text-white border border-slate-200 rounded-md transition-colors cursor-pointer"
                >
                  <span>Cotar este Modelo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {/* Custom Consultation Card */}
            <div className="bg-[#141b21] text-white rounded-lg p-6 flex flex-col justify-between border border-slate-800">
              <div>
                <span className="text-[10px] font-bold tracking-wider uppercase text-[#e12411] block mb-1">
                  Sob Medida
                </span>
                <h4 className="font-heading font-bold text-lg text-white mb-2">
                  Tem uma planta ou ideia única?
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  Nossa equipe de engenharia e arquitetura desenvolve projetos sob medida a partir de layouts em CAD, BIM ou croqui.
                </p>
              </div>

              <button
                onClick={() => onOpenQuoteModal('Projeto Customizado Sob Medida')}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#e12411] hover:bg-[#c01d0c] rounded-md transition-colors cursor-pointer"
              >
                <span>Falar com Arquiteto CBOX</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Strategic CTA at the end of Special Projects */}
        <div className="bg-slate-100 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-200">
          <div>
            <h4 className="font-heading font-bold text-base sm:text-lg text-[#141b21]">
              Quer construir de forma sustentável, rápida e com valor garantido?
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Solicite agora o estudo de viabilidade para sua casa, loja ou escritório modular.
            </p>
          </div>
          <button
            onClick={() => onOpenQuoteModal('Projeto Especial de Arquitetura')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#e12411] hover:bg-[#c01d0c] rounded-md transition-all whitespace-nowrap cursor-pointer shrink-0"
          >
            <span>Solicite Orçamento</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
