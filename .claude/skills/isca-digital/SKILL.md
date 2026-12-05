---
name: isca-digital
description: Cria uma isca digital da A Tela do Reino, ou seja, um guia gratuito em PDF entregue em troca do e-mail (lead da newsletter). Faz o PDF, a página de inscrição, a página de obrigado, liga a isca à função da newsletter e aos artigos do mesmo tema, e prepara a divulgação. Use quando pedirem um guia grátis, e-book, PDF, material para baixar, "isca", "lead magnet", ou quando for preciso aumentar as inscrições da newsletter.
---

A isca transforma o visitante de passagem em leitor que volta: quem baixa o guia entra na
newsletter (dupla confirmação no Brevo) e passa a receber a reflexão de domingo. Uma isca
boa resolve **uma** necessidade concreta de quem lê o artigo daquele tema e pode ser usada
no mesmo dia.

Leia antes: `.claude/guia-da-marca.md`, o catálogo `src/data/iscas.json` e o modelo completo
de uma isca já no ar: `assets/guias/hanuca.html` (PDF), `src/pages/guias/hanuca/index.astro`
(inscrição) e `src/pages/guias/hanuca/obrigado.astro` (entrega).

## 1. Escolher o tema
- **Comece pelos dados:** no relatório semanal mais recente (`relatorios/semanal/`), veja as
  páginas mais lidas, as buscas do Google e, em `oportunidades-seo.json`, os assuntos com
  mais impressões. A isca deve servir a artigos que **já recebem visitas**.
- **Cubra os temas sem isca:** conte as tags dos artigos
  (`grep -h "^tags" src/content/blog/*.md`) e compare com as `tags` do catálogo. Um tema com
  muitos artigos e nenhuma isca (por exemplo oração, contexto judaico, parashá) é a maior
  oportunidade.
- **Prefira isca permanente** (sem data de validade): ela trabalha o ano inteiro. Isca de
  data (festa, Páscoa, Advento, plano anual) entra no ar de 3 a 4 semanas antes e leva `ate`.
  Confirme datas de festas num calendário (Sefaria ou hebcal) e não de memória.
- Formatos que funcionam: plano de leitura, roteiro de X dias, guia de orações, checklist,
  glossário (palavras hebraicas), calendário das festas bíblicas com o sentido de cada uma.
- Mostre ao usuário 2 ou 3 ideias (tema, formato, artigos que vão oferecer a isca e por quê)
  e espere a escolha antes de produzir.

## 2. Conteúdo do PDF
- **De 6 a 15 páginas A5**, para ler no celular ou imprimir. Capa, uma página de "como usar",
  o conteúdo, uma página final com o convite para o site e a newsletter.
- Conteúdo **original e prático**: não copie trechos de artigos do site. Pode aprofundar o
  que um artigo resume.
- Regras do guia da marca: ARC com referência em toda citação (confira em
  `https://www.bibliaonline.com.br/arc/<livro>/<capítulo>`), tom acolhedor, nada de relato
  inventado ou promessa de resultado, aviso em temas sensíveis, neutralidade entre
  denominações. Contexto judaico com a skill `professor-judaico`.
- O título e a lista "o que tem no guia" só prometem o que o PDF entrega.

## 3. Arquivos (troque `<nome>` pelo nome curto, sem acento, ex.: `oracoes-7-dias`)
1. `assets/guias/<nome>.html`: copie a estrutura e o `<style>` de `hanuca.html` (fontes,
   cores, `.pagina`, `.capa`, `.versiculo`, `.caixa`). A imagem da capa é a ilustração de
   um artigo do tema (`../../public/images/posts/<slug>.png`) ou uma nova feita com a skill
   `ilustracao`.
2. `node scripts/gerar-pdf-guia.mjs <nome>` gera `public/guias/<nome>.pdf`. Confira o número
   de páginas, que nada foi cortado entre páginas e o tamanho (até 2 MB: `du -k`).
3. `src/pages/guias/<nome>/index.astro`: página de inscrição, no modelo da de Hanucá
   (rótulo "Guia gratuito em PDF", H1, imagem com `alt`, o que tem no guia em lista,
   `NewsletterForm` com `isca="<nome>"`, link para o artigo principal do tema). `title` até 60
   caracteres e `description` de 120 a 155, pensando na busca "<tema> pdf grátis".
4. `src/pages/guias/<nome>/obrigado.astro`: com `noindex`, botão para `/guias/<nome>.pdf`
   (`download`), uma frase de como começar a usar e um link para um artigo.
5. `api/newsletter.js`: acrescente `'<nome>': '/guias/<nome>/obrigado/'` em `ISCAS`. Sem
   isso, quem confirma o e-mail cai na página genérica e não recebe o guia.
6. `src/data/iscas.json`: a entrada com `titulo` (começa com "Grátis:"), `oferta` (o nome
   curto do guia, usado nas redes, no `/links` e no WhatsApp), `texto` (o que é, o que a
   pessoa recebe, e que também recebe a reflexão de domingo), `botao`, `tags` (reaproveite
   as **existentes** nos artigos) e `ate` só se for de data. `padrao: true` marca a isca que
   aparece nos artigos sem isca de tema (uma só). A ordem do catálogo é a prioridade quando
   um artigo combina com mais de uma isca.

## 4. Ligar aos artigos
- O fim de cada artigo já mostra sozinho a isca com tag em comum
  (`src/utils/iscas.ts`). Para forçar uma isca num artigo específico, use `isca: "<nome>"` no
  cabeçalho dele.
- Nos 2 a 5 artigos mais lidos do tema, acrescente **uma chamada no meio do texto**, no ponto
  em que o guia ajuda de verdade, em parágrafo próprio, por exemplo:
  `**Para praticar:** baixe grátis o [guia de 7 dias de oração](/guias/oracoes-7-dias/).`
  Nesses artigos não mude `updatedDate` (o texto do artigo não mudou de verdade).

## 5. Divulgação
- O `/links` (link da bio), o lembrete do WhatsApp, a descrição dos Shorts e vídeos longos e
  os posts do Facebook já leem o catálogo: a isca nova aparece neles sozinha.
- Proponha ao usuário (não publique sozinho): um carrossel com a skill `carrossel-instagram`
  cujo slide final chama para o guia ("Guia grátis no link da bio"), uma menção na próxima
  newsletter e uma mensagem para o grupo do WhatsApp.

## 6. Validar
1. `npm run build` passa; existem `dist/guias/<nome>/index.html` e
   `dist/guias/<nome>/obrigado/index.html`; a página de obrigado tem `noindex`.
2. Nos artigos do tema, o formulário do fim mostra a isca nova:
   `grep -o 'data-isca="[^"]*"' dist/blog/<slug>/index.html`.
3. O agente `revisor` revisa o HTML do guia (`assets/guias/<nome>.html`) e a página de
   inscrição, com foco em fidelidade bíblica, tom e promessa honesta. Corrija até APROVADO.
4. Diga ao usuário que só dá para testar a entrega de ponta a ponta **depois do deploy**:
   inscrever um e-mail próprio na página do guia, confirmar e ver se cai na página de obrigado.

## Medir
O relatório semanal mostra, por isca, quantas pessoas chegaram à página de obrigado
(Google Analytics) e o total de inscritos no Brevo. Uma isca sem nenhuma inscrição em 4
semanas, com o tema recebendo visitas, pede uma oferta mais clara (título, capa ou ponto da
chamada no texto) ou um tema mais útil.

Não faça commit nem push sem o usuário pedir.
