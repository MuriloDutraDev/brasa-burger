# Brasa Burger

![Apresentação da Brasa Burger](public/images/og/brasa-burger-og.webp)

Landing page conceitual para uma hamburgueria artesanal em Canoas, desenvolvida como projeto de portfólio. A experiência combina direção de arte cinematográfica, cardápio filtrável e conversão direta pelo WhatsApp.

## Demonstração

O deploy público ainda não foi realizado. Após publicar, substitua este trecho pela URL definitiva e atualize o domínio em `index.html`, `public/robots.txt` e `public/sitemap.xml` caso ele seja diferente de `https://brasaburger.vercel.app/`.

## Objetivo

Apresentar uma marca gastronômica fictícia com alto impacto visual, destacar seus produtos e permitir que o visitante inicie um pedido rapidamente pelo WhatsApp.

## Tecnologias

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Funcionalidades

- Layout responsivo e mobile-first
- Cardápio com filtros acessíveis
- Links personalizados para WhatsApp
- Navegação por âncoras
- Menu mobile com gerenciamento de foco
- Animações compatíveis com movimento reduzido
- SEO técnico e dados estruturados
- Open Graph e Twitter Card
- Imagens WebP responsivas
- Fallback para imagens de produtos

## Estrutura

```text
src/
├── assets/       # Fontes e imagens locais
├── components/   # UI, cards, layout e animações
├── constants/    # Empresa, rotas e sistema de movimento
├── data/         # Produtos, navegação e depoimentos
├── hooks/        # Comportamentos reutilizáveis
├── sections/     # Seções da landing page
├── styles/       # Tokens, tipografia e texturas
└── utils/        # WhatsApp, moeda e classes
```

## Execução local

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run lint
npm run build
npm run preview
```

Os ativos sociais podem ser recriados com:

```bash
npm run assets:generate
```

## Decisões de design

- Preto e carvão dominam a interface.
- Laranja é reservado para ações e pontos de calor.
- Bebas Neue cria títulos condensados e expressivos.
- Manrope mantém textos e interfaces legíveis.
- Fotografias gastronômicas usam iluminação quente e alto contraste.

## Otimizações

- Fontes WOFF2 locais com `font-display: swap`.
- Preload somente da fonte de destaque da primeira dobra.
- Hero WebP priorizada e produtos com `srcSet`, `sizes` e lazy loading.
- Dimensões e proporções reservadas para reduzir CLS.
- Animações limitadas a transformações e opacidade.
- Metadados, JSON-LD, sitemap e robots configurados.

## Publicação na Vercel

1. Envie o projeto para um repositório no GitHub.
2. Importe o repositório na Vercel.
3. Selecione o preset **Vite**.
4. Use `npm run build` como comando de build.
5. Use `dist` como diretório de saída.
6. Use `npm install` como comando de instalação.
7. Depois do deploy, confirme o domínio canônico e execute Lighthouse em mobile e desktop.

## Aviso

Brasa Burger é uma marca fictícia criada exclusivamente para fins de portfólio. Marca, endereço, telefone, produtos e avaliações são demonstrativos.

## Créditos

Conceito, design e desenvolvimento produzidos para o projeto Brasa Burger. Fotografias gastronômicas foram criadas digitalmente para esta apresentação.
