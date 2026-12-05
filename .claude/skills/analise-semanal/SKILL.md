---
name: analise-semanal
description: Lê o relatório semanal da A Tela do Reino (site, Google, newsletter, AdSense, YouTube, Instagram, Facebook) e transforma os números em decisões, ou seja, um diagnóstico curto por objetivo (visitas, leads, receita) e de 3 a 5 ações para a semana, cada uma com quem faz e qual skill usar. Confere também se as ações da semana anterior foram feitas e se algum workflow falhou. Use quando pedirem a análise da semana, "como foi a semana", "o que fazer esta semana", "o que os números dizem" ou depois que o relatório de segunda sair.
---

O relatório semanal mostra **o que aconteceu**. Esta skill responde **o que fazer agora**.
O objetivo do projeto é levar conteúdo de qualidade a mais gente e sustentar o trabalho
com visitas (Google e redes), leads (newsletter) e AdSense. Toda ação proposta precisa
servir a um desses três e apontar o número que a justifica.

## 1. Ler os dados
- O relatório mais recente: `relatorios/semanal/AAAA-MM-DD.md` (o de maior data) e as
  últimas 4 entradas de `relatorios/semanal/historico.json`, para ver tendência e não só a
  semana.
- `relatorios/semanal/oportunidades-seo.json` (o que dá para ganhar no Google).
- `relatorios/seo/otimizacoes.md`: há otimização com 4 semanas ou mais sem resultado
  anotado? Compare a posição e a CTR de antes com as de agora e preencha a coluna.
- A análise anterior em `relatorios/analises/` (a de maior data): as ações dela foram
  feitas? Confira no repositório (commits, arquivos novos) e marque cada uma como feita, não
  feita ou sem como saber.
- Falhas de automação nos últimos 7 dias:
  `gh api "repos/leopaiva33/ateladoreino/actions/runs?status=failure&per_page=30" --jq '.workflow_runs[] | select(.created_at > "<data de 7 dias atrás>") | "\(.name) \(.created_at) \(.html_url)"'`.
  Workflow de publicação ou de relatório falhando é prioridade: sem ele, nada mais funciona.
- Se o relatório tem "Não foi possível gerar", leia o motivo (credencial vencida, escopo
  faltando) e diga ao usuário exatamente o que renovar.

## 2. Cuidados com os números
- **Amostra pequena:** com menos de cerca de 100 visitantes por semana, variações de
  "+260%" são ruído. Fale em números absolutos e em tendência de 4 semanas.
- O Google Analytics só conta quem aceitou os cookies: as visitas reais são maiores. Use-o
  para comparar semanas e origens, não como total exato.
- O Search Console tem atraso de 2 a 3 dias e cobre 28 dias: ele reage devagar a mudanças.
- Não atribua causa sem evidência ("subiu por causa do carrossel X") se os dados não
  mostram isso. Diga "coincide com" quando for o caso.

## 3. Diagnóstico pelo funil
Leia de cima para baixo e ache **o gargalo**, o primeiro degrau que está fraco:

| Degrau | Sinais no relatório | Se for o gargalo, a ação vem de |
|---|---|---|
| Ser encontrado | Impressões no Google, alcance no Instagram, visualizações no YouTube | `pauta-seo`, `artigo-blog`, `carrossel-instagram`, `videos-curtos` |
| Ser clicado | CTR no Google, toques no link da bio, visitas por origem | `otimizar-artigo` (CTR), `redes-sociais` (Stories, comentário fixado, vídeo relacionado) |
| Ler e continuar | Tempo de engajamento, páginas por visita | `otimizar-artigo` (links internos, introdução) |
| Virar inscrito | Chegadas às páginas de obrigado, inscrições novas no Brevo | `isca-digital` (oferta, guia do tema, chamada no meio do texto) |
| Voltar | Abertura e cliques da newsletter, visitas da newsletter | assunto e conteúdo da newsletter (`scripts/newsletter.mjs`) |
| Render | Receita e RPM do AdSense | `adsense` |

Mais esforço no degrau de baixo não adianta se o de cima está travado. Por exemplo,
caprichar no guia grátis não resolve nada se quase ninguém chega ao site.

## 4. Escrever a análise
Grave em `relatorios/analises/AAAA-MM-DD.md` (a data do relatório analisado):

```md
# Análise da semana: DD/MM/AAAA

## Em 3 frases
<o que melhorou, o que piorou, qual é o gargalo agora>

## Por objetivo
| Objetivo | Número-chave | Agora | 4 semanas atrás | Leitura |
|---|---|---:|---:|---|
| Visitas | visitantes / cliques do Google | | | |
| Leads | inscritos / inscrições novas | | | |
| Receita | receita / RPM do AdSense | | | |

## Ações da semana passada
- [x] / [ ] <ação>: <resultado ou motivo>

## Ações desta semana
1. **<ação>.** Por quê: <número>. Quem: Claude (skill `<nome>`) ou Leonardo (à mão, ~N min).
...

## Metas para as próximas 4 semanas
- <meta mensurável no relatório, ex.: "10 cliques do Google por semana", "5 inscrições novas por semana">

## Alertas
<workflows com falha, credenciais vencendo, iscas vencendo em `src/data/iscas.json`>
```

Regras das ações:
- **De 3 a 5, em ordem de impacto**, com pelo menos uma no gargalo. Nada de lista longa:
  quem executa é uma pessoa só.
- Ação concreta e verificável ("otimizar os 3 artigos de maior ganho em
  `oportunidades-seo.json`", "fixar comentário com o guia nos 4 vídeos longos"), não
  conselho genérico ("melhorar o engajamento").
- Separe o que o Claude faz (com qual skill) do que só o Leonardo faz (Stories, comentário
  fixado, painel do AdSense, gravação do Reel), com o tempo estimado.
- Metas pequenas e realistas para o tamanho atual do site, revistas a cada 4 semanas.
- Isca com `ate` vencendo nas próximas 3 semanas vira alerta: substituir ou criar outra
  (skill `isca-digital`).

## 5. Entregar
Mostre ao usuário as "3 frases", a tabela por objetivo e as ações desta semana, e pergunte
qual ação o Claude deve começar agora. Não execute as ações sem o usuário escolher. Não
faça commit nem push sem o usuário pedir.
