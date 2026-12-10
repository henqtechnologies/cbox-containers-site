import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductsSection } from './components/ProductsSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { QuoteModal } from './components/QuoteModal';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedProductForQuote, setSelectedProductForQuote] = useState<string | undefined>(undefined);

  const handleOpenQuoteModal = (productName?: string) => {
    setSelectedProductForQuote(productName);
    setIsQuoteModalOpen(true);
  };

  const handleCloseQuoteModal = () => {
    setIsQuoteModalOpen(false);
    setSelectedProductForQuote(undefined);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#141b21] flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* 1. Header Fixo (Sticky Navbar) */}
      <Navbar onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 2. Seção Hero (Dobra Principal) */}
        <Hero onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* 3. Seção "Nossos Containers" (Cards Explicativos) */}
        <ProductsSection onOpenQuoteModal={handleOpenQuoteModal} />

        {/* 4. Seção "Sobre a CBOX Containers" */}
        <WhyChooseUs />

        {/* 5. Seção "Contato / Solicite Orçamento" */}
        <ContactSection initialContainerType={selectedProductForQuote} />
      </main>

      {/* 6. Footer (Rodapé Simples) */}
      <Footer onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Elementos Flutuantes e Modal Interativo */}
      <FloatingWhatsApp />

      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={handleCloseQuoteModal}
        preselectedProduct={selectedProductForQuote}
      />
    </div>
  );
}
