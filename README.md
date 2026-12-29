# CBOX Containers — Site Institucional e Catálogo de Venda

Landing page institucional e catálogo de containers da **CBOX Containers**, desenvolvida para apresentar os modelos disponíveis para venda, especificações técnicas e canais diretos de orçamento com atendimento em todo o Brasil.

## Principais Funcionalidades

- **Banner Principal (`Hero`)**: apresentação da empresa, destaques comerciais e acesso rápido ao catálogo e atendimento.
- **Catálogo de Containers (`ProductsSection` & `ProductModal`)**: exibição centralizada dos modelos disponíveis (**Container Dry 20' e 40'**, **Container Reefer Refrigerado** e **Container High Cube 40' HC**), com botão **"Ver tamanho"** abrindo a ficha técnica completa (dimensões, volume útil, tara e carga máxima).
- **Formulário de Orçamento (`QuoteForm`, `ContactSection` e `QuoteModal`)**: formulário acessível com validação pós-interação, disponível tanto na seção `#contato` quanto no modal acionado pelo cabeçalho e pela ficha técnica dos produtos, gerando mensagens pré-preenchidas para envio via WhatsApp ou e-mail.
- **Canais de Atendimento (`ContactSection`, `Footer` e `FloatingWhatsApp`)**: WhatsApp para orçamento (`(27) 99311-1694`) e telefone alternativo (`(27) 99813-0287`), além de e-mail (`comercial@cboxcontainers.com.br`) e botão flutuante de atendimento.

## Tecnologias Utilizadas

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (ícones)

## Estrutura Principal

```text
src/
├── App.tsx                       # Composição das seções e controle do modal de orçamento
├── index.css                     # Estilos globais, utilitários de acessibilidade e validação
├── types.ts                      # Interfaces TypeScript (ContainerProduct, etc.)
├── data/
│   └── products.ts               # Dados e dimensões dos modelos de containers
└── components/
    ├── Navbar.tsx                # Cabeçalho fixo com navegação e CTA
    ├── Hero.tsx                  # Banner inicial
    ├── ProductsSection.tsx       # Cards de produtos
    ├── ProductModal.tsx          # Modal com ficha técnica e dimensões
    ├── WhyChooseUs.tsx           # Seção institucional "Sobre a CBOX Containers"
    ├── ContactSection.tsx        # Seção de contato e canais de atendimento
    ├── QuoteForm.tsx             # Formulário compartilhado de orçamento
    ├── QuoteModal.tsx            # Modal nativo (<dialog>) com formulário de orçamento
    ├── Footer.tsx                # Rodapé
    └── FloatingWhatsApp.tsx      # Botão flutuante do WhatsApp
```

## Como Executar Localmente

**Pré-requisitos:** Node.js e npm.

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento (porta `3000`):
   ```bash
   npm run dev
   ```
3. Para gerar o build de produção:
   ```bash
   npm run build
   ```
4. Para visualizar o build localmente ou verificar tipos TypeScript:
   ```bash
   npm run preview
   npm run lint
   ```
