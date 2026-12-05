---
name: otimizar-artigo
description: Melhora artigos já publicados da A Tela do Reino com base nos dados do Google (Search Console), para ganhar cliques e subir de posição. Escolhe os artigos com mais impressões e poucos cliques ou que estão na 2ª página, reescreve título, descrição e introdução, amplia o texto para a busca certa, acrescenta perguntas frequentes e links internos, e registra a mudança para medir o resultado. Use quando pedirem para otimizar, atualizar ou "melhorar o SEO" de artigos, aumentar cliques do Google, ou "o que melhorar esta semana no site".
---

Objetivo: mais visitas vindas do Google para o que **já está no ar**. Um artigo na posição 8
que passa para a 4 rende mais visitas (e mais anúncios vistos e mais inscrições) do que um
artigo novo que ainda vai levar meses para aparecer.

Antes de começar, leia `.claude/guia-da-marca.md` e a skill `artigo-blog`: todas as regras
de lá continuam valendo (ARC com referência, nada inventado, tom, temas sensíveis, formato
das perguntas frequentes, links internos com barra no final).

## 1. Dados
- Fonte principal: `relatorios/semanal/oportunidades-seo.json`, gravado toda segunda-feira
  pelo workflow *Relatório semanal* (pares página × busca do Search Console, 28 dias, com
  pelo menos 5 impressões). Veja `geradoEm`: se tiver mais de 10 dias, avise o usuário.
- Se o arquivo não existir, peça ao usuário uma exportação do Search Console
  (Desempenho → Resultados da pesquisa → Exportar, com as abas Consultas e Páginas) ou que
  cole a tabela na conversa. Não invente números.
- Endereços antigos (sem `/blog/`, como `/avivamento-dos-moravianos/`) são do site anterior.
  Encontre o artigo atual em `src/data/redirecionamentos.json` e junte os dados das duas
  URLs, porque o Google ainda está migrando.
- Leia também `relatorios/seo/otimizacoes.md` para ver o que já foi mexido.

## 2. Escolher o que otimizar
- Agrupe as oportunidades por artigo e some o `ganho` (cliques que faltam para a CTR
  esperada da posição). Escolha **até 3 artigos** por rodada, do maior ganho para o menor.
- **Pule** artigo otimizado há menos de 4 semanas (veja o registro): o Google leva esse
  tempo para reagir, e mexer de novo apaga o efeito da mudança anterior.
- Pule artigo agendado (`pubDate` no futuro) ou com `draft: true`.
- Mostre ao usuário a lista escolhida (artigo, buscas principais, posição, CTR e tipo)
  antes de editar, em poucas linhas.

## 3. O que fazer em cada tipo
Pesquise antes cada busca principal (WebSearch) para entender a **intenção**: o que os
primeiros resultados respondem, as perguntas de "Pessoas também perguntam" e o formato
(lista, passo a passo, definição). O artigo precisa responder a mesma coisa, melhor e
mais simples, sem copiar ninguém.

**`ctr` (já na 1ª página, poucos cliques): a vitrine não convence**
- `title` (até 60 caracteres): a busca, ou o termo central dela, logo no começo, mais o
  benefício concreto ("Salmo 91: significado, contexto e como orar com ele"). Nada de
  clickbait, culpa, promessa de resultado ou superlativo que o texto não sustenta.
- `description` (120 a 155 caracteres): responde à busca e diz o que a pessoa leva
  (passos, versículos, oração, contexto judaico). É o argumento para o clique.
- 1º parágrafo: a resposta direta, com a frase principal em **negrito**, como pede a
  `artigo-blog`.
- Busca com ano ("advento 2026") ou data: confirme que o texto traz o ano e as datas
  certas e deixe isso visível no título ou na descrição.

**`quase` (posição 10 a 20): o texto não cobre a busca o bastante**
- Um H2 que use a busca de forma natural e, logo abaixo, uma resposta direta de 40 a 60
  palavras (é o trecho que o Google costuma destacar). Depois, o aprofundamento.
- Amplie as seções fracas com o que falta para a intenção da busca (passo a passo,
  exemplo, contexto bíblico ou judaico). Para contexto judaico, use a skill
  `professor-judaico`. Tamanho final de 1.000 a 1.800 palavras; nada de encher linguiça.
- Acrescente às perguntas frequentes de 1 a 3 perguntas tiradas de "Pessoas também
  perguntam", no formato do site (pergunta em negrito numa linha, resposta na seguinte).
- **Links internos para o artigo:** em 2 ou 3 artigos publicados de tema vizinho, um
  link no corpo com texto que descreve a busca (`[o que é avivamento espiritual](/blog/o-que-e-avivamento-espiritual/)`).
  É o jeito mais barato de dizer ao Google que essa página é a referência do site no
  assunto. Nesses artigos, mexa só na frase do link, sem `updatedDate`.

**`lacuna` (posição acima de 20)**
- Se a busca é da mesma intenção do artigo, trate como `quase`.
- Se é outro assunto (o artigo aparece por acaso), **não force** no texto: anote a busca
  em `relatorios/seo/pautas-sugeridas.md` (busca, impressões, posição e qual artigo
  apareceu) como ideia de artigo novo.

**Em todos os tipos**
- Se o artigo combina com a isca em destaque (`SITE.iscaDestaque` em `src/config.ts`) ou
  com um guia de `src/pages/guias/`, coloque uma chamada curta no meio do texto com
  link para a página do guia (`/guias/<isca>/`), no ponto em que ele ajuda de verdade.
  É isso que transforma a visita em inscrito.
- Confira o `imageAlt` (descreve a cena) e as `tags` (reaproveitando as existentes).

## 4. O que não mudar
- **Slug e URL:** nunca. Mudar a URL zera o histórico no Google.
- `pubDate`: nunca. Preencha `updatedDate` com a data e a hora de hoje
  (`AAAA-MM-DDTHH:MM:00-03:00`), porque o texto mudou de verdade.
- O sentido e as citações que já estão corretas. Ao mexer numa citação, confira na ARC
  (`https://www.bibliaonline.com.br/arc/<livro>/<capítulo>`).
- Não crie seção de "experiência pessoal", relato ou dado sem fonte.

## 5. Validar
1. `SHOW_SCHEDULED=1 npm run build` passa e a página existe.
2. `title` até 60 e `description` de 120 a 155 caracteres (meça com `node -e`).
3. Chame o agente `revisor` com o caminho do artigo, dizendo que é uma **atualização para
   SEO** e quais buscas são o alvo. Se vier REPROVADO, corrija e chame de novo (até 3
   rodadas); só considere pronto com APROVADO.

## 6. Registrar
Acrescente uma linha por artigo em `relatorios/seo/otimizacoes.md` (o mais recente em
cima): data, artigo, buscas-alvo, tipo, posição e CTR **antes** e o que mudou em poucas
palavras. Quatro semanas depois, compare com o `oportunidades-seo.json` daquele momento e
preencha a coluna "Resultado". Isso mostra o que funciona neste site e orienta as
próximas rodadas.

## Ao terminar
Entregue ao usuário: os artigos alterados, o antes e depois do título e da descrição, as
buscas-alvo, os links internos acrescentados, o resultado do revisor e as pautas novas
anotadas. Lembre que o texto teve apoio de IA e merece uma leitura do autor. Não faça
commit nem push sem o usuário pedir.
