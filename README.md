# A Tela do Reino

Site de devocionais e reflexões cristãs — **https://ateladoreino.com**. Feito com [Astro](https://astro.build) (site estático) e hospedado na Vercel.

## Comandos

| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências |
| `npm run dev` | Servidor local em `http://localhost:4321` |
| `npm run build` | Gera o site estático em `./dist/` |
| `npm run preview` | Serve o `./dist/` localmente |

Requer Node 22.12 ou superior (veja `.nvmrc`).

## Estrutura

```text
├── public/                 arquivos servidos como estão
│   ├── ads.txt             autorização do AdSense
│   ├── robots.txt
│   ├── favicon.svg
│   └── og-default.svg      imagem padrão de compartilhamento
├── src/
│   ├── config.ts           nome, URL, e-mail e IDs do AdSense
│   ├── content.config.ts   schema das coleções "blog" e "estudos"
│   ├── content/blog/*.md   uma reflexão por arquivo
│   ├── content/estudos/*.md   um estudo de porção da Torá por arquivo (menu "Estudos", /estudos)
│   │                          (`npm run pdf -- <slug>` gera public/estudos/<slug>.pdf, o "Baixar em PDF")
│   ├── components/         Header, Footer, PostList, AdSlot
│   ├── layouts/BaseLayout.astro   <head>, SEO, Open Graph, script do AdSense
│   ├── pages/              rotas (/, /blog, /estudos, /sobre, /contato, /privacidade, /termos, /rss.xml)
│   ├── styles/global.css   estilos do site (claro/escuro)
│   └── utils/posts.ts      leitura/ordenação dos posts e formatação de data
├── astro.config.mjs        site + sitemap
└── package.json
```

## Como publicar uma nova reflexão

Crie `src/content/blog/<slug>.md` (o nome do arquivo vira a URL `/blog/<slug>`):

```md
---
title: "Título do post"
description: "Resumo de 1–2 frases (vira meta description)."
pubDate: 2026-11-04
category: "Oração"
tags: ["oração", "fé"]
---

Texto em Markdown…
```

Campos opcionais: `updatedDate` (só altere quando o texto mudar de verdade) e `draft: true` (não publica).

## Publicação agendada

O site é estático, então a data de publicação funciona assim:

1. O post fica em `src/content/blog/` com `pubDate` no futuro, por exemplo `2026-11-09T07:00:00-03:00`. Enquanto a data não chega, ele **não entra** no build (nem na lista, no sitemap ou no RSS).
2. O workflow [`publicacao-agendada.yml`](.github/workflows/publicacao-agendada.yml) roda todo dia às 07:43 e às 11:53 (Brasília). Ele consulta `scripts/posts-agendados.mjs`: se existe um post com data vencida que ainda não aparece no sitemap do site no ar, cria um commit vazio e faz push.
3. O push dispara o deploy da Vercel, que gera o site já com o post.

Para agendar um novo post, basta criar o arquivo com a data futura e fazer push. Para testar sem esperar: `SHOW_SCHEDULED=1 npm run build` gera um build com todos os posts agendados (**não publique esse build**), e `AGORA_ISO=2026-11-09T12:00:00Z node scripts/posts-agendados.mjs` simula outra data. Também dá para rodar o workflow manualmente na aba Actions (opção "forçar" cria um deploy mesmo sem post vencido).

Observação: o repositório é público, então o texto dos posts agendados pode ser lido no GitHub antes da data de publicação.

## Imagens dos posts

As ilustrações são vetoriais (SVG) em `art/<slug>.svg` e viram PNG 1200×630 em `public/images/posts/`:

```bash
npm run images
```

Para um post novo: crie `art/<slug>.svg`, rode `npm run images` e preencha `image` e `imageAlt` (texto alternativo descritivo) no frontmatter. A mesma imagem é usada no topo do post e no compartilhamento (Open Graph). Posts sem `image` usam `public/og-default.png`.

## Iscas (guias grátis em PDF)

Cada guia troca o e-mail do leitor por um PDF e o inscreve na newsletter. O catálogo fica em
`src/data/iscas.json`: o fim de cada artigo mostra a isca do campo `isca` do artigo, senão a
primeira com tag em comum, senão a marcada com `padrao` (`src/utils/escolher-isca.mjs`). A mesma
regra escolhe o guia oferecido no `/links`, no WhatsApp, nos Shorts, nos vídeos longos e no Facebook. Para criar uma,
use a skill `isca-digital` (PDF em `assets/guias/`, páginas em `src/pages/guias/<nome>/` e o
endereço de obrigado em `ISCAS`, no `api/newsletter.js`).

## Pauta e palavras-chave

A pauta priorizada fica em `relatorios/seo/pauta.md` (skill `pauta-seo`). O workflow *Sugestões de
busca* (manual) grava o autocompletar do Google para os termos informados em
`pesquisas/sugestoes/`. As oportunidades do Search Console saem toda segunda em
`relatorios/semanal/oportunidades-seo.json` (skill `otimizar-artigo`).

## Skills do Claude (`.claude/skills/`)

| Objetivo | Skills |
|---|---|
| Produzir conteúdo | `artigo-blog`, `parasha-da-semana`, `professor-judaico`, `ilustracao`, `carrossel-instagram`, `videos-curtos`, `reel-com-voz`, `roteiro-youtube` |
| Visitas do Google | `pauta-seo` (o que escrever), `otimizar-artigo` (melhorar o que já está no ar) |
| Redes levando ao site | `redes-sociais` (um arquivo por rede) |
| Leads | `isca-digital` (guias grátis em PDF) |
| Receita | `adsense` |
| Decidir a semana | `analise-semanal` (lê o relatório de segunda e propõe de 3 a 5 ações) |

Todo conteúdo passa pelo agente `revisor` (`.claude/agents/revisor.md`) antes de publicar.

## AdSense

- O ID do editor e os IDs dos blocos de anúncio ficam em `src/config.ts`.
- **Os IDs de bloco atuais (`2222222222` e `3333333333`) parecem placeholders.** Substitua pelos IDs reais do painel do AdSense.
- `public/ads.txt` deve conter a mesma linha de editor do painel.
- **Receita no relatório semanal:** vincule o AdSense ao Google Analytics (Administrador >
  Vinculações de produtos > AdSense). Sem o vínculo, a seção AdSense do relatório só explica como vincular.
- Aprovação, políticas, blocos manuais e análise de RPM: skill `adsense`.

## Deploy

A Vercel faz o build a cada push na branch principal (`npm run build`, saída `dist/`).

## Newsletter (Brevo)

- **Inscrição:** formulário no fim de cada artigo, na página inicial e em `/newsletter`. Ele envia
  para a função da Vercel `api/newsletter.js`, que pede ao Brevo a confirmação por e-mail (dupla
  confirmação). Depois do clique, a pessoa cai em `/newsletter/confirmada/`. Variáveis na Vercel:
  `BREVO_API_KEY`, `BREVO_LIST_ID`, `BREVO_DOI_TEMPLATE_ID`.
- **Envio:** o workflow `newsletter.yml` roda todo domingo às 19:37 (reforço 21:23) e envia a edição
  com os artigos dos últimos 7 dias (`scripts/newsletter.mjs`). Registro em
  `conteudo-social/newsletter/<data>.json`. No GitHub: segredo `BREVO_API_KEY` e variáveis
  `BREVO_LIST_ID`, `BREVO_SENDER_EMAIL` e `BREVO_TEST_EMAIL`.
- **Prévia local:** `node scripts/newsletter.mjs --previa newsletter-previa.html`.
- **Medição:** o relatório semanal traz o total de inscritos, as inscrições novas da semana,
  a abertura e os cliques da última edição (`scripts/relatorio-newsletter.mjs`) e, pelo Google
  Analytics, quantas pessoas chegaram à página de obrigado de cada guia.
