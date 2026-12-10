import React from 'react';
import { Truck, Warehouse, PartyPopper, Home, Key, ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  onOpenQuoteModal: (serviceName?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenQuoteModal }) => {
  const servicesList = [
    {
      id: 'locacao-venda',
      title: 'Locação e Venda de Containers',
      icon: <Key className="w-6 h-6 text-[#e12411]" />,
      description: 'Opções flexíveis de aluguel mensal ou compra definitiva com entrega rápida para todo o Brasil.',
    },
    {
      id: 'projetos-especiais',
      title: 'Projetos Especiais',
      icon: <Home className="w-6 h-6 text-[#e12411]" />,
      description: 'Casas, lojas, escolas e hotéis construídos em container com arquitetura modular sob medida.',
    },
    {
      id: 'servicos-munck',
      title: 'Serviços de Munck',
      icon: <Truck className="w-6 h-6 text-[#e12411]" />,
      description: 'Transporte, movimentação e içamento técnico de containers e máquinas pesadas com segurança.',
    },
    {
      id: 'self-storage',
      title: 'Self Storage (Itaperuna)',
      icon: <Warehouse className="w-6 h-6 text-[#e12411]" />,
      description: 'Boxes privativos de 33m³ com vigilância e segurança 24h para guardados residenciais e comerciais.',
    },
    {
      id: 'estruturas-eventos',
      title: 'Estruturas para Eventos',
      icon: <PartyPopper className="w-6 h-6 text-[#e12411]" />,
      description: 'Ambulatórios, bilheterias, camarins e banheiros climatizados em container para grandes eventos.',
    },
  ];

  return (
    <section id="servicos" className="py-20 lg:py-28 bg-[#f8f9fa] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e12411] mb-2">
            <span>Soluções Completas</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-600">SSG Containers</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#141b21] tracking-tight mb-4 text-balance">
            Serviços Complementares
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Oferecemos suporte logístico completo, módulos customizados e locação de infraestrutura para suprir todas as demandas do seu negócio.
          </p>
        </div>

        {/* 5-Item Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-lg border border-slate-200 p-6 flex flex-col justify-between hover:shadow-md hover:border-slate-300 transition-all duration-200"
            >
              <div>
                <div className="p-3 bg-slate-100 rounded-lg inline-flex items-center justify-center mb-4">
                  {service.icon}
                </div>

                <h3 className="font-heading text-lg font-bold text-[#141b21] mb-2">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <button
                onClick={() => onOpenQuoteModal(`Serviço: ${service.title}`)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-[#141b21] bg-slate-100 hover:bg-[#e12411] hover:text-white rounded-md transition-colors cursor-pointer"
              >
                <span>Solicitar Orçamento</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
