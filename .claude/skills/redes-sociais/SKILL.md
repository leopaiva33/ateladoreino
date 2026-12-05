---
name: redes-sociais
description: Estratégia e boas práticas de cada rede social da A Tela do Reino (Instagram, Facebook, YouTube, Pinterest, Threads e WhatsApp), com o objetivo de levar quem segue ao site e à newsletter. Use quando pedirem para revisar perfil, bio ou destaques, planejar a semana nas redes, escrever um post, Story, comentário fixado ou mensagem que não sai automático, analisar o desempenho de uma rede ou entender "por que as redes não trazem visitas". Para produzir carrossel, Reel, Short ou vídeo longo, use as skills de produção (carrossel-instagram, videos-curtos, reel-com-voz, roteiro-youtube); esta skill dá a direção a elas.
---

As skills de produção fazem as peças. Esta skill diz **para que cada rede serve, o que já sai
automático e o que falta fazer à mão** para que as redes tragam visitas e inscritos, e não
só alcance.

Leia antes: `.claude/guia-da-marca.md`. Depois, só o arquivo da rede em questão:

| Rede | Arquivo | Papel principal |
|---|---|---|
| Instagram | `instagram.md` | Alcance e comunidade; leva ao site pelo link da bio e pelos Stories |
| Facebook | `facebook.md` | Link clicável no post; público mais velho, que compartilha |
| YouTube | `youtube.md` | Busca (vídeo longo) e descoberta (Shorts); leva ao site pela descrição |
| Pinterest | `pinterest.md` | Busca visual; cada pin é um link para o artigo, por meses |
| Threads | `threads.md` | Conversa em texto; link clicável |
| WhatsApp | `whatsapp.md` | Relacionamento com quem já segue; o canal mais forte para cliques |

## O caminho que importa
**Post na rede → artigo no site → guia grátis (isca) → newsletter.** Cada peça deve levar
ao passo seguinte com **um** pedido claro. Alcance sem clique não paga anúncio nem gera
inscrito.

- O site oferece sozinho, no fim de cada artigo, o guia do tema (`src/data/iscas.json`).
  Nas redes, a chamada pode ir direto para o guia (`/guias/<isca>/`) quando o post for sobre
  o tema dele. Use a skill `isca-digital` para saber quais guias existem.
- Alterne os pedidos ao longo da semana: salvar e compartilhar (alcance), ler o texto
  completo (visita) e baixar o guia grátis (inscrito). Um pedido só por peça.
- Links com UTM: os scripts de publicação já acrescentam
  (`scripts/lib/divulgacao.mjs`: `utm_source` = a rede, `utm_campaign` = short, video, post,
  reel, isca). Em link escrito à mão (Story, comentário, WhatsApp), use o mesmo padrão:
  `?utm_source=<rede>&utm_medium=social&utm_campaign=<formato>`.

## O que já sai automático (não refazer à mão)
| Peça | Onde sai | Workflow |
|---|---|---|
| Carrossel e Reel do artigo | Instagram e Página do Facebook | `instagram-agendado.yml`, `instagram-reels.yml` |
| Short (o mesmo Reel) | YouTube | `youtube-shorts.yml` |
| Post de texto | Threads | `threads.yml` |
| Pins 1 e 2 | Pinterest | `pinterest.yml` |
| Textos do mês | WhatsApp (colar à mão) | `node scripts/whatsapp-canal.mjs AAAA-MM` |
| Vídeo longo | YouTube (envio privado; publicar no Studio) | `gerar-video.yml` |

Detalhes e credenciais: `conteudo-social/PUBLICAR-INSTAGRAM.md`.

## Como trabalhar
1. **Diagnóstico:** leia o relatório semanal mais recente (`relatorios/semanal/`): visitas
   ao site por origem, toques no link da bio, salvamentos, compartilhamentos, inscrições por
   isca. Compare com a semana anterior. Diga em 2 ou 3 frases o que está funcionando e o
   que não está, com os números.
2. **Uma rede por vez:** abra o arquivo da rede e siga o checklist dele. Não proponha
   presença em rede nova (TikTok, Kwai) sem o usuário pedir: a equipe é uma pessoa só, e
   fazer bem as redes atuais rende mais.
3. **Entregue o que é à mão, pronto para copiar:** texto do Story, comentário fixado, bio,
   post da comunidade, mensagem do WhatsApp. Em arquivo:
   `conteudo-social/redes/AAAA-MM-DD-<rede>.md`, com a data sugerida de cada item.
4. **Mudança em peça automática** (legenda, chamada final, descrição): ajuste a skill de
   produção ou o script correspondente, e não a peça já publicada.

## Regras que valem em toda rede
- Guia da marca: ARC com referência, tom acolhedor, sem culpa ou medo como gancho, sem
  promessa de resultado, sem relato inventado, aviso em temas sensíveis.
- **Nada de** engajamento comprado, seguir para ser seguido, "comente AMÉM" ou corrente
  ("compartilhe ou..."): fere a marca e as regras das plataformas.
- Pergunta para comentário só quando a resposta interessa de verdade ("Qual salmo você lê
  antes de dormir?").
- Responder comentários e mensagens em até 24 horas é a parte humana que nenhum script
  faz; lembre o usuário disso no plano da semana.
- Não publique nem responda nada pelo usuário: entregue o texto para ele decidir.
