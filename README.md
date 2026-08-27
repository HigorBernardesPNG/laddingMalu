# Landing Page - Maria Luiza Munhoz

Landing page institucional em Next.js, reconstruída com base no layout visual aprovado para desktop e mobile.

## Stack

- Next.js 15
- React 19
- TypeScript
- SCSS Modules
- Fontsource (Inter + Playfair Display)

## SEO preservado e organizado

- Metadata do Next.js
- canonical
- robots.txt dinâmico
- sitemap.xml dinâmico
- Open Graph e Twitter Card
- JSON-LD com `LegalService`
- arquivo de verificação do Google em `public/`
- conteúdo semântico com `header`, `main`, `section`, `h1/h2/h3` e `footer`

## Execução local

```bash
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

## Validação antes do deploy

```bash
npm run check
npm run build
```

## Estrutura

```text
src/
├── app/          # rota, layout, metadata, sitemap e robots
├── assets/       # ícones usados pelos componentes
├── components/   # seções da landing page
├── config/       # dados institucionais e links oficiais
├── content/      # conteúdo estruturado
└── styles/       # tokens, mixins e estilos globais
```

Imagens utilizadas pela landing page ficam em `public/images`.
