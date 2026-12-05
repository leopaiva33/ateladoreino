---
name: adsense
description: Cuida da monetização da A Tela do Reino com o Google AdSense: confere se o site está pronto para aprovação e dentro das políticas, liga os blocos manuais quando houver IDs reais, ajusta os anúncios automáticos sem prejudicar a leitura e analisa receita e RPM por página para orientar a pauta. Use quando falarem de AdSense, anúncios, aprovação, política, receita, RPM, "quanto o site rende", "por que não aparecem anúncios" ou "como ganhar mais com o site". Também é a referência de políticas do AdSense para as skills de conteúdo.
---

A receita do AdSense é **visualizações × RPM**. Num site de devocionais, o RPM é modesto, e
o que faz a receita crescer é volume de leitura vinda do Google (skills `pauta-seo` e
`otimizar-artigo`) e mais páginas por visita (links internos, "Leia também"). Esta skill
cuida da outra metade: estar aprovado, dentro das regras e com os anúncios no lugar certo,
sem estragar a leitura, que é o que traz o leitor de volta.

## Onde está cada coisa
| O quê | Onde |
|---|---|
| ID do editor, blocos manuais e o liga/desliga deles | `src/config.ts` → `SITE.adsense` (`client`, `showManualAds`, `slots`) |
| Script dos anúncios automáticos (todas as páginas) | `src/layouts/BaseLayout.astro` |
| Bloco manual (rótulo "Publicidade", espaço reservado) | `src/components/AdSlot.astro` e `.ad-slot` em `src/styles/global.css` |
| Posições dos blocos manuais | `src/pages/blog/[...slug].astro` (topo e rodapé do artigo) |
| Autorização dos vendedores | `public/ads.txt` (mesma linha do painel) |
| Aviso de anúncios e cookies | `src/components/Footer.astro`, `src/pages/privacidade.astro` |
| Receita e RPM | Relatório semanal → seção AdSense (Google Analytics vinculado ao AdSense) |

## 1. Diagnóstico (sempre o primeiro passo)
Pergunte ao usuário o que aparece no painel do AdSense, porque daqui não há acesso a ele:
o site está **aprovado**, **em análise** ou **recusado** (e qual o motivo)? Há aviso em
"Central de políticas"? O `ads.txt` aparece como "Autorizado"?

Depois confira no repositório:
- `public/ads.txt` com `google.com, pub-<id>, DIRECT, f08c47fec0942fa0` e o mesmo `pub-`
  de `SITE.adsense.client`.
- Páginas obrigatórias no ar e completas: Sobre (com quem escreve), Contato, Política de
  Privacidade (cita o AdSense e os cookies de terceiros) e Termos.
- O relatório semanal mais recente (seção AdSense). Se ela diz "vincule o AdSense", oriente
  o usuário: Analytics → Administrador → Vinculações de produtos → AdSense. Sem isso, não há
  como medir receita por página.

## 2. Aprovação (se ainda não aprovado ou recusado)
Motivos de recusa mais comuns e o que fazer neste site:
- **"Conteúdo de baixo valor":** artigos curtos, repetidos ou sem diferencial. Confira se
  todos os artigos publicados seguem a `artigo-blog` (1.000 palavras ou mais, exceto a série
  da parashá) e se não há dois artigos para a mesma busca. Fortaleça os mais fracos com a
  skill `otimizar-artigo`, em vez de publicar muitos novos às pressas.
- **"Site não disponível" ou "ads.txt":** confira o domínio exato cadastrado no painel (com
  ou sem `www`) e o `ads.txt`.
- **Navegação:** menu claro, páginas de categoria, nenhuma página quebrada (redirecione os
  endereços antigos em `src/data/redirecionamentos.json`).
Depois de corrigir, o usuário pede nova análise no painel. Não prometa prazo de aprovação.

## 3. Políticas (vale para todo conteúdo do site)
- **Nunca** pedir, sugerir ou incentivar clique em anúncio, nem chamar atenção para eles
  ("apoie clicando nos anúncios" é proibido). O rótulo é só "Publicidade".
- Anúncio não pode parecer conteúdo ou menu, nem ficar colado a botões, links de navegação
  ou ao formulário da newsletter (risco de clique acidental).
- Sem anúncio em página sem conteúdo próprio: páginas de obrigado, 404 e `/links` não devem
  ter bloco manual. (Os automáticos o Google decide; se aparecerem nelas, exclua essas URLs
  em Anúncios → Exclusões de página.)
- Conteúdo: o tema cristão é permitido. Cuidado com descrições gráficas de violência
  (algumas porções da Torá) e com promessas de saúde ou cura, que também ferem o guia da marca.
- Tráfego: nada de comprar visitas, trocar cliques ou usar robôs. Não clicar nos próprios
  anúncios (nem para testar).
- Privacidade: a política já cita o AdSense. Para visitantes da Europa, do Reino Unido e da
  Suíça, o Google exige uma plataforma de consentimento certificada para anúncios
  personalizados; como o público é brasileiro, a opção simples é a mensagem de consentimento
  do próprio AdSense (Privacidade e mensagens), sem código no site. Explique ao usuário e
  deixe a decisão com ele.

## 4. Ligar os blocos manuais (depois de aprovado)
Hoje só os anúncios automáticos estão ativos; os IDs de `slots` são provisórios.
1. O usuário cria no painel (Anúncios → Por bloco de anúncios → Display) dois blocos
   responsivos, "artigo-topo" e "artigo-rodape", e passa os números de `data-ad-slot`.
2. Troque os valores em `SITE.adsense.slots` e mude `showManualAds` para `true`.
3. `npm run build` e confira em `dist/blog/<slug>/index.html` que há 2 `<ins class="adsbygoogle"`
   com os IDs certos.
4. Recomende manter os automáticos ligados, com **carga de anúncios** média e sem o
   formato "vinheta" (a tela cheia entre páginas atrapalha a leitura no celular, onde está
   quase todo o público). Âncora e anúncios no conteúdo podem ficar.
5. Observe 2 semanas no relatório: se o tempo de engajamento médio cair de forma
   clara, reduza a carga.

## 5. Análise de receita (quando houver dados)
Com a seção AdSense do relatório semanal:
- **RPM por página:** liste as 5 páginas que mais rendem e as 5 com mais visitas e RPM
  baixo. Temas que rendem mais (em geral família, casamento, educação dos filhos) entram como
  prioridade de desempate na `pauta-seo`: anote em `relatorios/seo/pauta.md`.
- **Páginas por visita:** se a média for perto de 1, reforce os links internos dos artigos
  mais lidos (skill `otimizar-artigo`).
- Compare semana a semana, sem conclusões com poucos dias: com tráfego pequeno, a receita
  oscila muito.
- Não prometa valores. Mostre os números e a tendência.

## Ao terminar
Entregue: o estado (aprovado, pendências), o que foi mudado no código, o que o usuário
precisa fazer no painel e os números da última semana. Não faça commit nem push sem o
usuário pedir.
