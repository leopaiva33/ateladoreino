# Threads

**Papel:** conversa em texto, com link clicável. Rede secundária: mantenha só o que é
automático e uma interação leve.

## O que sai automático
Um post por artigo (`scripts/publicar-threads.mjs`): o título, o primeiro versículo com a
referência, o comentário, a pergunta e o link do artigo com UTM (`utm_source=threads`).
Limite de 500 caracteres.

## Checklist
- **Responder** a quem comenta, no mesmo dia, puxando a conversa para o tema.
- **Opcional, 1 por semana, à mão:** uma pergunta aberta sobre o tema da semana, sem link
  (posts sem link tendem a circular mais). As respostas viram pauta
  (`relatorios/seo/pautas-sugeridas.md`).
- O token vence a cada 60 dias e é renovado pelo workflow; se o relatório ou o log
  mostrarem falha de token, avise o usuário.
