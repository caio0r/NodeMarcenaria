# Site de Marcenaria

Stack: Next.js 14 (App Router) + TypeScript + Tailwind CSS.

## Requisitos
- Node.js 18+ (recomendado 20 LTS)
- npm 9+

## Como rodar localmente
1) Instalar dependências
```bash
npm install
```

2) Ambiente de desenvolvimento
```bash
npm run dev
# Acesse: http://localhost:3000
```

3) Build de produção
```bash
npm run build
npm start
```

## Estrutura de pastas
- `src/app` — páginas e layout (App Router)
- `src/components` — componentes reutilizáveis (Header, Footer, Catálogo, etc.)
- `src/data` — dados estáticos do catálogo (categorias e projetos)
- `public/` — (opcional) imagens próprias, caso não use URLs externas

## Configurações rápidas (branding e contato)
- Nome/branding no cabeçalho: `src/components/Header.tsx`
- Texto do herói/botão: `src/app/page.tsx`
- Contatos e rodapé: `src/components/Footer.tsx`
- SEO básico (título/descrição/OG): `src/app/layout.tsx`
- WhatsApp do botão flutuante e CTA:
  - `src/app/page.tsx` → constante `whatsappPhone`
  - `src/components/WhatsAppButton.tsx` → prop `phoneE164`
  - Formato E.164 (ex.: `5599999999999`)

## Catálogo: como editar
Arquivos em `src/data/`:
- `categories.ts`
  - Estrutura: `{ id: string; label: string }[]`
  - O `id` é usado para relacionar projetos a categorias
- `projects.ts`
  - Estrutura do item:
    ```ts
    type Project = {
      id: string;
      title: string;
      shortDescription: string;
      categoryId: string; // deve existir em categories.ts
      imageUrl: string;   // URL externa ou caminho em /public
      tags: string[];
    }
    ```
  - Para usar imagens próprias, coloque o arquivo em `public/` e use `"/minha-imagem.jpg"` em `imageUrl`.
  - Este projeto usa por padrão para algumas categorias:
    - `public/images/closet.jpg`
    - `public/images/lavanderia.jpg`
    - `public/images/banheiro.jpg`
    Substitua esses arquivos para trocar as imagens do catálogo.

## Estilos/tema
- Tailwind CSS em `src/app/globals.css` e classes utilitárias nos componentes
- Configuração do Tailwind: `tailwind.config.ts`

## Deploy (Vercel recomendado)
1) Suba o código para um repositório (GitHub/GitLab)
2) Na Vercel, importe o repositório
3) Build padrão: `npm run build` (Next.js 14)
4) Variáveis de ambiente: não há obrigatórias neste projeto
5) Opcional: configure domínio próprio

## Manutenção e upgrades
### Lint
```bash
npm run lint
```

### Atualização de dependências (seguras)
```bash
npm outdated
npm update
```

### Atualização ampla (avaliar breaking changes)
```bash
npx npm-check-updates -u
npm install
```

Após upgrades, valide:
```bash
npm run build
npm run dev
```

## Troubleshooting (Windows)
- Erro: `Cannot find module ... node_modules/next/dist/bin/next`
  1) Apague a pasta `node_modules` e `package-lock.json`
  2) Rode `npm cache clean --force`
  3) Instale de novo: `npm install`
- PowerShell não mostra saída com `| cat`: execute os scripts sem pipe, por exemplo `npm run lint` diretamente.

## Roadmap sugerido
- Formulário de contato (Formspree/Resend)
- Migrar imagens para `next/image` (se fizer, configurar domínios remotos em `next.config.ts`)
- CMS (Contentful/Hygraph/Sanity) para tornar o catálogo editável via painel
- Testes e2e com Playwright

---
Qualquer manutenção comum (novos projetos, textos, contatos) pode ser feita apenas editando arquivos em `src/data` e `src/components` e publicando novamente na Vercel.
