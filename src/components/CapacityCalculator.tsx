import React, { useState } from 'react';
import { Box, Calculator, ArrowRight, Layers, Maximize2, Scale } from 'lucide-react';

interface CapacityCalculatorProps {
  onSelectForQuote: (containerName: string) => void;
}

export const CapacityCalculator: React.FC<CapacityCalculatorProps> = ({ onSelectForQuote }) => {
  const [selectedType, setSelectedType] = useState<'20dry' | '40dry' | '40hc' | '20reefer'>('20dry');

  const containerData = {
    '20dry': {
      name: 'Dry Standard 20 Pés',
      length: '5,90 m',
      width: '2,35 m',
      height: '2,39 m',
      volume: '33,2 m³',
      pbrPallets: 9, // Paletes PBR (1,00m x 1,20m)
      euroPallets: 11, // Paletes Euro (0,80m x 1,20m)
      payload: '28.280 kg',
      idealFor: 'Pequenos estoques, obras civis, almoxarifados e mudanças comerciais compactas.',
    },
    '40dry': {
      name: 'Dry Standard 40 Pés',
      length: '12,03 m',
      width: '2,35 m',
      height: '2,39 m',
      volume: '67,7 m³',
      pbrPallets: 20,
      euroPallets: 25,
      payload: '26.730 kg',
      idealFor: 'Logística de grande volume, galpões industriais provisórios e estoques centralizados.',
    },
    '40hc': {
      name: 'High Cube 40 Pés (+30cm)',
      length: '12,03 m',
      width: '2,35 m',
      height: '2,69 m (Pé-direito alto)',
      volume: '76,4 m³',
      pbrPallets: 20,
      euroPallets: 25,
      payload: '26.580 kg',
      idealFor: 'Projetos de casas/escritórios, mercadorias volumosas empilhadas e maquinários altos.',
    },
    '20reefer': {
      name: 'Reefer Refrigerado 20 Pés',
      length: '5,45 m',
      width: '2,28 m',
      height: '2,26 m',
      volume: '28,3 m³',
      pbrPallets: 8,
      euroPallets: 10,
      payload: '27.400 kg',
      idealFor: 'Câmara fria autônoma para hortifrúti, pescados, carnes e químicos farmacêuticos (-30°C a +30°C).',
    },
  };

  const current = containerData[selectedType];

  return (
    <section className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#141b21] rounded-2xl p-8 lg:p-12 text-white border border-slate-800 shadow-xl overflow-hidden relative">
          {/* Subtle industrial background grid pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left info & Selector */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e12411]">
                <Calculator className="w-4 h-4 text-[#e12411]" />
                <span>Simulador de Capacidade e Cubagem</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Calcule o Espaço Ideal Para a Sua Operação
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed">
                Descubra qual modelo atende exatamente sua necessidade de armazenamento ou carga paletizada. Alterne entre os modelos abaixo:
              </p>

              {/* Selector Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                {(Object.keys(containerData) as Array<keyof typeof containerData>).map((key) => (
                  <button
                    key={key}
                    onClick={() => setSelectedType(key)}
                    className={`px-3 py-2.5 rounded-md text-xs font-bold transition-all text-center border cursor-pointer ${selectedType === key
                        ? 'bg-[#e12411] text-white border-[#e12411] shadow-sm'
                        : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
                      }`}
                  >
                    {key === '20dry' && "20' Dry"}
                    {key === '40dry' && "40' Dry"}
                    {key === '40hc' && "40' High Cube"}
                    {key === '20reefer' && "20' Reefer"}
                  </button>
                ))}
              </div>

              <p className="text-xs text-slate-400 italic">
                <strong className="text-slate-300 not-italic">Recomendação técnica:</strong> {current.idealFor}
              </p>

              <button
                onClick={() => onSelectForQuote(current.name)}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#e12411] hover:bg-[#c01d0c] rounded-md transition-all shadow-md active:scale-[0.98] cursor-pointer"
              >
                <span>Cotar {current.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Right Display Cards */}
            <div className="lg:col-span-6 bg-white/5 backdrop-blur-xs rounded-xl p-6 sm:p-8 border border-white/10">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div>
                  <span className="text-[11px] font-mono text-slate-400 block uppercase">
                    Especificações Internas
                  </span>
                  <h3 className="font-heading text-xl font-bold text-white">
                    {current.name}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-mono font-bold text-[#e12411]">
                    {current.volume}
                  </span>
                  <span className="block text-[10px] text-slate-400 uppercase">Volume Útil</span>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-lg bg-white/5 border border-white/5 space-y-1">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Layers className="w-3.5 h-3.5 text-[#e12411]" />
                    <span>Paletes PBR (1,0x1,2m)</span>
                  </div>
                  <span className="text-lg font-mono font-bold text-white block">
                    Até {current.pbrPallets} un.
                  </span>
                  <span className="text-[11px] text-slate-400">No piso sem empilhamento</span>
                </div>

                <div className="p-3.5 rounded-lg bg-white/5 border border-white/5 space-y-1">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Layers className="w-3.5 h-3.5 text-[#e12411]" />
                    <span>Paletes Euro (0,8x1,2m)</span>
                  </div>
                  <span className="text-lg font-mono font-bold text-white block">
                    Até {current.euroPallets} un.
                  </span>
                  <span className="text-[11px] text-slate-400">Disposição padrão</span>
                </div>

                <div className="p-3.5 rounded-lg bg-white/5 border border-white/5 space-y-1">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Maximize2 className="w-3.5 h-3.5 text-[#e12411]" />
                    <span>Dimensões Internas</span>
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-200 block">
                    {current.length} x {current.width}
                  </span>
                  <span className="text-[11px] text-slate-400">Altura: {current.height}</span>
                </div>

                <div className="p-3.5 rounded-lg bg-white/5 border border-white/5 space-y-1">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Scale className="w-3.5 h-3.5 text-[#e12411]" />
                    <span>Carga Líquida Máxima</span>
                  </div>
                  <span className="text-sm font-mono font-bold text-emerald-400 block">
                    {current.payload}
                  </span>
                  <span className="text-[11px] text-slate-400">Capacidade estrutural</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
