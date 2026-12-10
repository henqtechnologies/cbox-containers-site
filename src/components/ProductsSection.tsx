import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { ContainerProduct } from '../types';
import { ProductModal } from './ProductModal';
import { ArrowRight, Check, Ruler } from 'lucide-react';

interface ProductsSectionProps {
  onOpenQuoteModal: (productName?: string) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({ onOpenQuoteModal }) => {
  const [selectedProductForModal, setSelectedProductForModal] = useState<ContainerProduct | null>(null);

  return (
    <section id="containers" className="py-16 lg:py-24 bg-[#f8f9fa] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e12411] mb-2">
            <span>Venda Direta em Todo o Brasil</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-600">CBOX Containers</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#141b21] tracking-tight mb-4 text-balance">
            Nossos Containers para Venda
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Trabalhamos com a venda de containers marítimos e modulares de todos os tipos para todo o território nacional.
          </p>
        </div>

        {/* Centered Cards Container */}
        <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="group grow-0 basis-full sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)] min-w-0 bg-white rounded-lg border border-slate-200 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col overflow-hidden"
            >
              {/* Product Visual Container */}
              <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                <img
                  src={product.image}
                  alt={`Container ${product.name}`}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute bottom-3 left-3 right-3 text-xs text-white/95 font-semibold flex items-center justify-between">
                  <span>{product.sizes}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#141b21] mb-2 group-hover:text-[#e12411] transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                    {product.purpose}
                  </p>

                  <ul className="space-y-1.5 mb-5 text-xs text-slate-700">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#e12411] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
                  <a
                    href={`https://wa.me/5527993111694?text=${encodeURIComponent(`Olá, gostaria de solicitar um orçamento para o ${product.name}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#e12411] hover:bg-[#c01d0c] rounded-md transition-all shadow-xs cursor-pointer text-center"
                  >
                    <span>Solicitar Orçamento</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedProductForModal(product)}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-[#141b21] bg-slate-100 hover:bg-[#141b21] hover:text-white border border-slate-300 hover:border-[#141b21] rounded-md transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141b21]"
                  >
                    <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ver tamanho</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProductForModal && (
        <ProductModal
          product={selectedProductForModal}
          onClose={() => setSelectedProductForModal(null)}
          onSelectForQuote={onOpenQuoteModal}
        />
      )}
    </section>
  );
};
