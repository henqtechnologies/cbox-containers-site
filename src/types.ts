export interface ContainerProduct {
  id: string;
  name: string;
  category: 'padrao' | 'refrigerado' | 'especial';
  sizes: string;
  dimensions: {
    length: string;
    width: string;
    height: string;
    volume: string;
    tareWeight: string;
    maxPayload: string;
  };
  purpose: string;
  differential: string;
  features: string[];
  image: string;
}

export interface QuoteFormData {
  name: string;
  company?: string;
  email: string;
  phone: string;
  interestType: string; // 'Aluguel de Container' | 'Venda de Container' | 'Projetos Especiais' | 'Self Storage' | 'Outros'
  containerType?: string; // 'Dry 20 pés' | 'Dry 40 pés' | etc.
  message?: string;
  sendViaWhatsApp: boolean;
}
