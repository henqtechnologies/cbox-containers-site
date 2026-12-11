import { ContainerProduct } from '../types';
import containerDryImage from '../assets/images/container-dry.jpeg';
import containerReeferImage from '../assets/images/container-reefer.jpg';
import highCubeImage from '../assets/images/dry_high_cube_container_1790462895045.jpg';

export const PRODUCTS: ContainerProduct[] = [
  {
    id: 'container-dry',
    name: 'Container Dry (20\' e 40\')',
    category: 'padrao',
    sizes: "20' e 40' pés",
    dimensions: {
      length: '6,05m (20ft) / 12,19m (40ft)',
      width: '2,44m',
      height: '2,59m',
      volume: '33,2 m³ (20ft) / 67,7 m³ (40ft)',
      tareWeight: '2.200 kg / 3.750 kg',
      maxPayload: 'Até 28.000 kg',
    },
    purpose: 'Armazenamento seguro de ferramentas, estoques e equipamentos secos.',
    differential: 'Estrutura em aço Corten resistente e 100% estanque.',
    features: [
      'Estrutura reforçada anticorrosiva',
      'Portas duplas com travas de segurança',
      'Piso naval tratado',
    ],
    image: containerDryImage,
  },
  {
    id: 'container-reefer',
    name: 'Container Reefer (Refrigerado)',
    category: 'refrigerado',
    sizes: "20' e 40' pés",
    dimensions: {
      length: '6,05m (20ft) / 12,19m (40ft)',
      width: '2,44m',
      height: '2,59m / 2,89m',
      volume: '28,3 m³ / 67,5 m³',
      tareWeight: '3.080 kg / 4.480 kg',
      maxPayload: 'Até 29.000 kg',
    },
    purpose: 'Para cargas que exigem controle rigoroso de temperatura (-30°C a +30°C).',
    differential: 'Isolamento térmico em poliuretano e revestimento interno em inox sanitário.',
    features: [
      'Maquinário elétrico automatizado',
      'Piso em alumínio canaletado (T-Bar)',
      'Ideal para alimentos e fármacos',
    ],
    image: containerReeferImage,
  },
  {
    id: 'container-high-cube',
    name: 'Container High Cube (40\' HC)',
    category: 'padrao',
    sizes: "40' HC",
    dimensions: {
      length: '12,19m',
      width: '2,44m',
      height: '2,89m (+30cm de altura)',
      volume: '76,4 m³',
      tareWeight: '3.900 kg',
      maxPayload: 'Até 26.500 kg',
    },
    purpose: 'Maior volume útil e altura livre para mercadorias volumosas e projetos modulares.',
    differential: '30cm a mais de pé-direito livre (2,69m internos).',
    features: [
      'Pé-direito alto estendido',
      'Excelente cubicagem útil',
      'Perfeito para escritórios e moradia',
    ],
    image: highCubeImage,
  },

];
