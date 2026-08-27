# Landing Page - Maria Luiza Munhoz

Landing page institucional desenvolvida em Next.js para apresentação da
advogada Maria Luiza Munhoz, suas áreas de atuação e canais de contato.

## Requisitos

- Node.js 20 ou superior
- npm 10 ou superior

## Execução local

```bash
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

## Validação

```bash
npm run check
npm run build
```

## Estrutura principal

```text
src/
├── app/          # Rota, layout, metadata, sitemap e robots
├── assets/       # Ícones importados pelos componentes
├── components/   # Seções e componentes reutilizáveis
├── config/       # Dados institucionais e canais oficiais
├── content/      # Conteúdo estruturado da landing page
└── styles/       # Tokens, mixins e estilos globais
```

Os elementos visuais estáticos utilizados diretamente por URL ficam em
`public/images`.
