import React from 'react';
import { ContainerProduct } from '../types';
import { X, Check, ArrowRight, ShieldCheck, Box, Scale, Ruler } from 'lucide-react';

interface ProductModalProps {
  product: ContainerProduct | null;
  onClose: () => void;
  onSelectForQuote: (productName: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onSelectForQuote,
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-[#141b21] text-white">
          <div>
            <span className="text-xs font-bold text-[#e12411] uppercase tracking-wider block">
              Ficha Técnica de Venda
            </span>
            <h3 className="font-heading text-xl font-bold text-white">
              Container {product.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white transition-colors rounded-md hover:bg-white/10"
            aria-label="Fechar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Main Visual & Summary */}
          <div className="flex flex-col sm:flex-row gap-5 items-center bg-slate-50 p-4 rounded-md border border-slate-200/80">
            <img
              src={product.image}
              alt={product.name}
              className="w-full sm:w-44 h-28 object-cover rounded-md border border-slate-200"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-1 text-sm text-slate-700">
              <p>
                <strong className="text-slate-900">Tamanhos Disponíveis:</strong> {product.sizes}
              </p>
              <p>
                <strong className="text-slate-900">Estado de Conservação:</strong> Cargo Worthy (CW) / IICL 5 & 6
              </p>
              <p className="text-xs text-slate-600 leading-relaxed pt-1">
                {product.differential}
              </p>
            </div>
          </div>

          {/* Technical Specifications Grid */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
              <Ruler className="w-4 h-4 text-[#e12411]" />
              <span>Dimensões e Capacidades Técnicas</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="p-3 bg-white border border-slate-200 rounded-md">
                <span className="text-xs text-slate-500 block">Comprimento</span>
                <span className="font-semibold text-slate-900 font-mono">{product.dimensions.length}</span>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-md">
                <span className="text-xs text-slate-500 block">Largura</span>
                <span className="font-semibold text-slate-900 font-mono">{product.dimensions.width}</span>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-md">
                <span className="text-xs text-slate-500 block">Altura Livre</span>
                <span className="font-semibold text-slate-900 font-mono">{product.dimensions.height}</span>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-md">
                <span className="text-xs text-slate-500 block">Volume Útil</span>
                <span className="font-semibold text-slate-900 font-mono">{product.dimensions.volume}</span>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-md">
                <span className="text-xs text-slate-500 block">Tara (Peso Próprio)</span>
                <span className="font-semibold text-slate-900 font-mono">{product.dimensions.tareWeight}</span>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-md">
                <span className="text-xs text-slate-500 block">Carga Útil Máxima</span>
                <span className="font-semibold text-slate-900 font-mono">{product.dimensions.maxPayload}</span>
              </div>
            </div>
          </div>

          {/* Destaques construtivos */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#e12411]" />
              <span>Garantias e Padrões Construtivos</span>
            </h4>
            <ul className="space-y-2 text-sm text-slate-700">
              {product.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#e12411] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            Venda direta com nota fiscal e laudo técnico de estanqueidade.
          </p>
          <button
            onClick={() => {
              onClose();
              onSelectForQuote(product.name);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#e12411] hover:bg-[#c01d0c] rounded-md transition-all shadow-sm cursor-pointer"
          >
            <span>Tenho Interesse neste Modelo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
