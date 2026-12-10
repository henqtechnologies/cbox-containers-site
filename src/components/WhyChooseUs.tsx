import React from 'react';
import { Award, Truck, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const highlights = [
    {
      icon: <Award className="w-6 h-6 text-[#e12411]" />,
      title: 'Venda para Todo o Brasil',
      description: 'Logística abrangente para empresas e produtores.',
    },
    {
      icon: <Truck className="w-6 h-6 text-[#e12411]" />,
      title: 'Diversidade de Modelos',
      description: 'Containers Dry, Reefer, High Cube e Módulos para suprir qualquer necessidade de armazenagem.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#e12411]" />,
      title: 'Qualidade',
      description: 'Containers de qualidade e conservação em perfeito estado para uso imediato.',
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-[#e12411]" />,
      title: 'Agilidade e Transparência',
      description: 'Suporte na escolha do container ideal para atender às necessidades da sua operação.',
    },
  ];

  return (
    <section id="sobre" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e12411] mb-2">
            <span>Quem Somos</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-600">CBOX Containers</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#141b21] tracking-tight mb-4 text-balance">
            Sobre a CBOX Containers
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
            A CBOX Containers atua no mercado de vendas de containers e atuamos em todo o Brasil. Oferecemos soluções eficientes, duráveis e seguras para armazenamento e módulos sob medida.
          </p>
        </div>

        {/* 4 Destaques em Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-white hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="p-3 bg-white border border-slate-200 rounded-lg inline-flex items-center justify-center mb-4 shadow-2xs">
                  {item.icon}
                </div>

                <h3 className="font-heading text-base font-bold text-[#141b21] mb-2">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center gap-2 text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#e12411] shrink-0" />
                <span>CBOX Containers</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
