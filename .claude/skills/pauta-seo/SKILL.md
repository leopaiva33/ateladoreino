---
name: pauta-seo
description: Planeja o que a A Tela do Reino vai escrever, com base no que as pessoas buscam no Google. Pesquisa palavras-chave (autocompletar do Google e Search Console), agrupa os temas em grupos de artigos ligados entre si, encaixa as datas do ano (Páscoa, festas bíblicas, Advento) e mantém a pauta priorizada em relatorios/seo/pauta.md, que a skill artigo-blog usa para escolher o próximo artigo. Use quando pedirem pauta, calendário editorial, ideias de artigos, palavras-chave, "sobre o que escrever" ou o planejamento do mês ou do trimestre.
---

Objetivo: cada artigo novo mirar **uma busca real**, com chance de aparecer na 1ª página, e
fazer parte de um grupo de artigos que se ligam entre si. Isso traz visitas do Google por
anos (e com elas anúncios vistos e inscrições), em vez de um pico de um dia nas redes.

Leia antes: `.claude/guia-da-marca.md` (temas e limites da marca) e a pauta atual,
`relatorios/seo/pauta.md`.

## 1. O que já existe
- Liste os artigos (`src/content/blog/`) com título, `category`, `tags` e `pubDate`,
  incluindo os agendados, e os estudos (`src/content/estudos/`).
- Agrupe por assunto. Os grupos atuais giram em torno de: oração; ler e estudar a Bíblia;
  contexto judaico (Torá, parashá da semana, festas bíblicas, palavras hebraicas); Jesus e os
  evangelhos; avivamentos e história da igreja; esperança nas provações; Salmos; família.
- Equilibre o mês pelos **pilares editoriais** do guia da marca (35% estudos e contexto,
  25% Torá e raízes judaicas, 15% Jesus e NT, 10% profecias, 10% vida cristã, 5% história e
  avivamento). Os pesos orientam, não obrigam: uma busca forte ou uma data do ano pode
  pesar mais. Anote o pilar na coluna "Grupo" quando não for óbvio.
- Para cada grupo, defina o **artigo principal** (o mais completo, que responde à busca
  mais ampla, como "como orar") e os **artigos de apoio** (buscas mais específicas, como
  "oração da manhã"). Grupo sem artigo principal é a primeira lacuna a fechar.

## 2. Buscas reais
Use estas fontes, nesta ordem, e anote de onde veio cada ideia:
1. **Search Console:** em `relatorios/semanal/oportunidades-seo.json`, as buscas do tipo
   `lacuna`, e as anotadas em `relatorios/seo/pautas-sugeridas.md`. São buscas em que o
   Google **já** mostra o site; são as mais fáceis de ganhar.
2. **Autocompletar do Google:** veja se há arquivo recente em `pesquisas/sugestoes/`. Se não
   houver, peça ao usuário para rodar o workflow *Sugestões de busca* (Actions → Sugestões
   de busca → Run workflow) com de 3 a 6 termos-semente dos grupos, separados por vírgula,
   e espere o commit com os arquivos. (O Google não é acessível desta sessão; o workflow é.)
3. **WebSearch:** para cada busca candidata, olhe o que aparece na 1ª página: quem ranqueia
   (portais grandes ou blogs pequenos?), o formato (lista, guia, definição) e as perguntas
   de "Pessoas também perguntam". Se a 1ª página é só de portais enormes com textos muito
   completos, a chance é baixa; prefira uma variação mais específica.

Não invente volume de busca. Sem ferramenta de volume, use como sinais: a busca aparece no
autocompletar (há procura), aparece em várias variações (há interesse), já gera impressões
no Search Console (há demanda e o site tem chance).

## 3. Avaliar cada ideia
Para cada busca candidata, decida:
- **Intenção:** o que a pessoa quer (aprender, uma oração pronta, uma lista de versículos,
  entender um costume). Um artigo por intenção. Se um artigo do site já atende a essa
  intenção, a ideia vai para a skill `otimizar-artigo`, **não** vira artigo novo
  (canibalização).
- **Encaixe na marca:** está dentro do guia (nada de polêmica entre denominações, promessa
  de prosperidade ou sensacionalismo)? Dá para fazer algo melhor e mais simples que a
  1ª página, com o diferencial do site (contexto judaico de Jesus, explicado de forma
  simples)?
- **Prioridade** (alta, média, baixa), somando: já tem impressões no Search Console; fecha
  a lacuna de um grupo (falta o artigo principal); é sazonal e a data está chegando;
  concorrência fraca na 1ª página; combina com uma isca existente ou planejada
  (`src/data/iscas.json`).
- Temas de **família, casamento e educação dos filhos** costumam atrair mais anunciantes
  que a média do nicho. Dê preferência a eles quando estiverem empatados, sem sair da linha
  editorial.

## 4. Datas do ano
- Conteúdo sazonal precisa ser publicado de **3 a 4 semanas antes** do pico de buscas
  (Páscoa, Pentecostes, festas bíblicas, Dia das Mães e dos Pais, Advento, Natal, Ano Novo).
- Confirme as datas num calendário (Sefaria ou hebcal para as festas judaicas; para a
  Páscoa cristã, uma fonte de calendário), nunca de memória.
- A série da parashá (sexta-feira) e os artigos da segunda já ocupam o calendário: veja os
  `pubDate` agendados antes de propor datas.

## 5. Entregar a pauta
Atualize `relatorios/seo/pauta.md` (crie se não existir), mantendo o que ainda vale:

```md
# Pauta da A Tela do Reino

Atualizada em AAAA-MM-DD. Fontes: Search Console (28 dias até AAAA-MM-DD), autocompletar
(pesquisas/sugestoes/...), WebSearch.

## Próximos artigos (em ordem)
| # | Busca principal | Título provisório | Grupo | Papel | Intenção | Prioridade | Publicar em | Isca | Fonte |
|---|---|---|---|---|---|---|---|---|---|

## Grupos de artigos
### <Grupo>
- Principal: <artigo ou "falta">
- Apoio: <artigos>
- Faltam: <buscas>

## Para otimizar (já existe artigo)
| Busca | Artigo | Motivo |

## Descartadas
| Busca | Motivo |
```

- "Papel" é `principal` ou `apoio`. "Publicar em" segue o calendário de segundas-feiras do
  `artigo-blog` e as datas sazonais.
- Na seção "Grupos", indique quais links internos cada artigo novo deve receber e dar
  (o principal liga para os de apoio, e os de apoio ligam de volta para o principal).
- Mova para "Descartadas" o que saiu da pauta, com o motivo, para não reavaliar à toa.

Mostre ao usuário as 5 primeiras linhas da pauta, com a justificativa de cada uma, e
pergunte se pode seguir com a skill `artigo-blog` no primeiro item. Não faça commit nem
push sem o usuário pedir.
