# Majestic Cleaning Services — Atlanta, GA

Website institucional multipágina para a **Majestic Cleaning Services**, construído com **React + Vite + Tailwind CSS v4**, pré-renderização estática de HTML por rota (`scripts/prerender.mjs`) e **Vercel Serverless Function** (`/api/estimate.js`) integrada ao **Resend**.

## Stack e Arquitetura

- **Frontend**: React 19, React Router DOM 7, TypeScript, Tailwind CSS v4, Lucide Icons, Zod.
- **HTML-First na Vercel**: `index.html` na raiz + `scripts/prerender.mjs`, que gera arquivos `.html` estáticos pré-renderizados em `dist/` para todas as rotas (`/`, `/about-us`, `/services`, `/services/*`, `/areas-we-serve`, `/our-work`, `/reviews`, `/faq`, `/contact`, `/privacy-policy`, `/terms`) com `<title>`, `<meta description>`, `<link rel="canonical">`, Open Graph e JSON-LD.
- **Backend Serverless**: `api/estimate.js` (Node.js + `busboy` + `resend`) para recebimento de `multipart/form-data`, validação e sanitização server-side, verificação de assinaturas de imagem, proteção anti-spam e envio real por e-mail com anexos via Resend.
- **Privacidade e Consentimento**: Banner de consentimento de cookies (`CookieBanner`) e configuração granular (`src/lib/consent.ts`) garantindo que GTM, GA4 e Meta Pixel (`src/lib/analytics.ts`) só sejam carregados após consentimento explícito.
- **Modo Claro Exclusivo**: `color-scheme: light` em `:root`, sem dark mode.

## Variáveis de Ambiente

Copie `.env.example` para `.env` (ou configure diretamente no painel da Vercel):

```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
ESTIMATE_TO_EMAIL=info@majesticcleaningatl.com
ESTIMATE_FROM_EMAIL=Majestic Cleaning Services <estimates@majesticcleaningatl.com>

VITE_SITE_URL=https://majesticcleaningatl.com
VITE_GTM_ID=
VITE_GA4_ID=
VITE_META_PIXEL_ID=
```

## Execução Local

```bash
npm install
npm run dev
```

Para testar a função serverless `/api/estimate.js` localmente em conjunto com o frontend, utilize a Vercel CLI:

```bash
npx vercel dev
```

## Scripts Disponíveis

- `npm run dev` — servidor de desenvolvimento Vite
- `npm run build` — build de produção + SSR bundle + pré-renderização estática em `dist/`
- `npm run typecheck` — verificação de tipos TypeScript (`tsc --noEmit`)
- `npm run lint` — verificação ESLint + Prettier
- `npm test` — execução da suíte de testes Vitest
- `npm run format` — formatação automática com Prettier

## Publicação na Vercel

1. Conecte o repositório na Vercel (preset **Vite**, Build Command `npm run build`, Output Directory `dist`).
2. Configure as variáveis de ambiente (`RESEND_API_KEY`, `ESTIMATE_TO_EMAIL`, `ESTIMATE_FROM_EMAIL` e, quando aplicável, `VITE_SITE_URL`, `VITE_GTM_ID`, `VITE_GA4_ID`, `VITE_META_PIXEL_ID`).
3. O arquivo `vercel.json` aplica `cleanUrls: true`, `trailingSlash: false`, reescritas e headers de segurança HTTP automaticamente.
4. No painel da Vercel (**Settings → Domains**), adicione o domínio `majesticcleaningatl.com` (após confirmação/registro) e aponte os registros DNS (`A` / `CNAME`) para emissão automática de SSL.

## Pendências da Cliente (Seção 19)

- [ ] Decisão de titularidade do domínio (pessoa física vs. empresa) e confirmação de registro de `majesticcleaningatl.com`
- [ ] Configuração do e-mail profissional no domínio (ex.: `info@majesticcleaningatl.com`) e verificação de domínio no Resend
- [ ] Textos oficiais em inglês para as 7 páginas de serviço (`src/data/services.ts`)
- [ ] Quantidade de clientes atendidos e status de seguro/licença
- [ ] Lista confirmada de cidades da região metropolitana de Atlanta (`src/data/service-areas.ts`)
- [ ] Fotos reais de Before & After e da galeria Our Work
- [ ] Avaliações reais de clientes (`src/data/reviews.ts`)
- [ ] Links oficiais de Google Business Profile, Facebook e Instagram (`src/data/social-links.ts`)
- [ ] Respostas definitivas do FAQ (`src/data/faq.ts`)
- [ ] Revisão jurídica final de Privacy Policy e Terms & Conditions
- [ ] Logo em SVG/PNG transparente de alta resolução definitivo
- [ ] Confirmação final da paleta Champagne Gold (`#BFA972` / `#6E5A25`)
- [ ] IDs oficiais de GA4, GTM, Search Console, Google Ads e Meta Pixel
