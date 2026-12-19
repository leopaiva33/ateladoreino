---
name: reel-com-voz
description: Escreve os roteiros do Reel semanal gravado pelo próprio Leonardo (voz ou rosto, até 45 segundos), ligado à parashá da semana ou ao artigo principal. Use quando pedirem o roteiro do Reel da semana, "o que gravar" ou os Reels do mês.
---

O Reel com voz é o conteúdo **humano** da semana: o Leonardo grava no celular, em um
lugar calmo, olhando para a câmera ou só com a voz sobre uma imagem. Ele não substitui os
Reels automáticos dos carrosséis; é um a mais, publicado à mão.

Leia antes: `.claude/guia-da-marca.md` e o episódio da semana da skill `parasha-da-semana`
(ou o artigo indicado).

## Formato (até 45 segundos, cerca de 100 palavras faladas)
1. **Gancho (0 a 3 s):** uma pergunta ou frase curta que para o dedo. Nada de "olá, pessoal".
2. **O ponto (3 a 20 s):** uma ideia só, da porção ou do artigo, em linguagem de conversa,
   de preferência um contexto (costume, palavra hebraica, lugar) que ajuda a entender o texto.
   Alterne as séries "O Mundo de Jesus" e "Palavra para a Vida" entre as semanas (veja
   `.claude/skills/redes-sociais/instagram.md`).
3. **A Bíblia (20 a 30 s):** um versículo curto na ARC, com a referência dita em voz alta.
   Se não tiver certeza da redação, diga com as próprias palavras e cite a referência.
4. **Para a vida (30 a 40 s):** uma aplicação concreta para a semana.
5. **Chamada (40 a 45 s), um pedido só:** "O texto completo está no link da bio", "Salve para
   ler no sábado" ou, quando o tema tem isca em `src/data/iscas.json`, "O guia grátis está no
   link da bio". Alterne entre as semanas do mês.

Regras do guia valem: nada de relato pessoal inventado (só o que o Leonardo viveu de
verdade, e ele decide), nada de promessa de resultado, tom de amigo, sem jargão.

## Entrega
`conteudo-social/reels-voz/AAAA-MM.md`, um bloco por semana com:
- data sugerida de gravação (quinta) e de publicação (sábado ou domingo, depois do carrossel);
- o roteiro em frases curtas, uma por linha, para ler no teleprompter do celular;
- o texto na tela (3 a 5 palavras por cena);
- a legenda curta e 3 a 5 hashtags;
- o texto do Story que divulga o Reel, com o adesivo de link para o artigo ou o guia
  (veja a skill `redes-sociais`, `instagram.md`).

Dica de gravação para o Leonardo: luz de janela de frente, celular na altura dos olhos,
gravar 2 ou 3 vezes e escolher a mais natural; errar uma palavra não estraga o vídeo.
