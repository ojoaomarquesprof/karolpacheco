# Karol Pacheco Arquitetura

Site institucional e portfólio premium desenvolvido com Next.js App Router, TypeScript, Tailwind CSS, Framer Motion e `next/image`.

## Instalação

```bash
npm install
npm run dev
```

O ambiente local abre em `http://localhost:3000`.

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
```

## Estrutura principal

- `app/`: rotas do App Router, metadata, sitemap e robots.
- `components/`: componentes reutilizáveis da interface.
- `data/site.ts`: dados gerais do site, menu, SEO, WhatsApp, hero, sobre, processo e depoimentos.
- `data/projects.ts`: projetos, slugs, descrições, imagens, galeria e tags.
- `data/services.ts`: serviços, descrições e itens inclusos.
- `public/assets/imported/`: imagens importadas do site atual.

## Edição de conteúdo

Para alterar textos da home, menu, telefone, e-mail, links sociais, depoimentos ou número de WhatsApp, edite `data/site.ts`.

O número do WhatsApp deve ficar somente com dígitos, incluindo DDI e DDD:

```ts
const whatsappNumber = "554391081175";
```

Para adicionar ou editar projetos, use `data/projects.ts`. Cada projeto precisa de `title`, `slug`, `category`, `shortDescription`, `fullDescription`, `image`, `gallery` e `tags`.

Para adicionar ou editar serviços, use `data/services.ts`.

## Imagens

As imagens públicas ficam em `public/assets`. Use caminhos iniciando com `/assets/...`.

Todas as imagens renderizadas no site usam `next/image`; imagens acima da dobra usam `priority`, e as demais seguem carregamento otimizado/lazy por padrão.

## SEO

O projeto configura metadata no App Router, incluindo title, description, keywords, Open Graph e canonical por rota.

As rotas técnicas são geradas por:

- `app/sitemap.ts` em `/sitemap.xml`
- `app/robots.ts` em `/robots.txt`

## Deploy na Vercel

1. Importe o repositório na Vercel.
2. Framework preset: `Next.js`.
3. Build command: `npm run build`.
4. Output directory: padrão do Next.js.
5. Publique o projeto.

Após o deploy, confirme se o domínio final está igual ao valor `site.url` em `data/site.ts`.
