# WhatsApp (grupo da A Tela do Reino)

**Papel:** relacionamento com quem já conhece o site. É o canal em que a mensagem é mais
lida e o link mais clicado, e de onde o conteúdo se espalha (o público do site compartilha
pelo WhatsApp). Não tem API para grupos e canais: a postagem é à mão.

## O que já existe
`node scripts/whatsapp-canal.mjs AAAA-MM` gera `conteudo-social/whatsapp/AAAA-MM.md` com uma
mensagem por artigo do mês e o lembrete dos guias grátis válidos (lidos de
`src/data/iscas.json`). O convite do grupo fica em `SITE.whatsapp` (`src/config.ts`) e
aparece no rodapé, no fim dos artigos, no `/links` e na newsletter.

## Checklist
- **Frequência:** no máximo 1 mensagem por dia. Grupo que manda demais é silenciado ou
  abandonado.
- **Formato:** título em negrito (`*...*`), 2 a 3 linhas, o link sozinho na última linha.
  Um emoji no começo, no máximo.
- **Domingo:** o lembrete dos guias (já vem no arquivo do mês).
- **Pedido de compartilhamento** 1 vez por semana, natural: "Se este texto ajudou, envie
  para alguém que está precisando."
- **Links:** o script já acrescenta `?utm_source=whatsapp&utm_medium=social&utm_campaign=grupo`,
  para o relatório separar o WhatsApp das visitas diretas. Em link escrito à mão, use o mesmo.
- **Canal do WhatsApp** (diferente do grupo): se o usuário quiser abrir, reaproveite as
  mesmas mensagens. Divulgue o canal no `/links`.
